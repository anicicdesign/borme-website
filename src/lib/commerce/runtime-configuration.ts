import { readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';
import {
  type CheckoutReturnUrls,
  createRuntimeCommerceConfiguration,
  type CommerceConfiguration,
} from '@godaddy/gd-commerce-server';

const MANAGED_CONFIG_PATHS: readonly string[] = [
  '/local/config.json',
  '/alloc/config.json',
];
const DOTENV_PATHS: readonly string[] = ['.env', '.env.local'];

interface ManagedConfigEntry {
  VALUE?: unknown;
}

function isMissingFile(cause: unknown): boolean {
  return cause instanceof Error && 'code' in cause && cause.code === 'ENOENT';
}

function readManagedEnvironment(): NodeJS.ProcessEnv {
  for (const path of MANAGED_CONFIG_PATHS) {
    try {
      const parsed: unknown = JSON.parse(readFileSync(path, 'utf8'));
      if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
        throw new Error(`Commerce runtime configuration at ${path} must be an object.`);
      }
      return Object.fromEntries(
        Object.entries(parsed).flatMap(([key, entry]: [string, unknown]): [string, string][] => {
          if (
            typeof entry === 'object' &&
            entry !== null &&
            'VALUE' in entry &&
            typeof (entry as ManagedConfigEntry).VALUE === 'string'
          ) {
            return [[key, (entry as ManagedConfigEntry).VALUE as string]];
          }
          return [];
        })
      );
    } catch (cause: unknown) {
      if (isMissingFile(cause)) continue;
      throw new Error(`Commerce runtime configuration could not be read from ${path}.`, {
        cause,
      });
    }
  }
  return {};
}

function readDotenvEnvironment(paths: readonly string[] = DOTENV_PATHS): NodeJS.ProcessEnv {
  const environment: NodeJS.ProcessEnv = {};
  for (const path of paths) {
    try {
      Object.assign(environment, parseEnv(readFileSync(path, 'utf8')));
    } catch (cause: unknown) {
      if (isMissingFile(cause)) continue;
      throw new Error(`Commerce runtime environment could not be read from ${path}.`, { cause });
    }
  }
  return environment;
}

function loadEnvironment(): NodeJS.ProcessEnv {
  const dotenvEnvironment: NodeJS.ProcessEnv = readDotenvEnvironment();
  const managedEnvironment: NodeJS.ProcessEnv = readManagedEnvironment();
  const environment: NodeJS.ProcessEnv = {
    ...dotenvEnvironment,
    ...process.env,
    ...managedEnvironment,
  };
  const validatedCheckout: string | undefined =
    readDotenvEnvironment(['.env']).AIRO_COMMERCE_CHECKOUT_CONFIGURATION ??
    environment.AIRO_COMMERCE_CHECKOUT_CONFIGURATION;
  if (validatedCheckout !== undefined) {
    environment.GODADDY_CHECKOUT_CONFIGURATION = validatedCheckout;
  }
  const apiBaseUrl: string | undefined =
    process.env.GODADDY_API_BASE_URL ??
    managedEnvironment.GODADDY_API_BASE_URL ??
    dotenvEnvironment.GODADDY_API_BASE_URL;
  const apiHost: string | undefined =
    process.env.VITE_GODADDY_API_HOST ??
    managedEnvironment.VITE_GODADDY_API_HOST ??
    dotenvEnvironment.VITE_GODADDY_API_HOST;
  environment.GODADDY_API_BASE_URL =
    apiBaseUrl ?? (apiHost ? `https://${apiHost.replace(/^https?:\/\//, '')}` : undefined);
  return environment;
}

function publicAppOrigins(environment: NodeJS.ProcessEnv): readonly string[] {
  const origins: Set<string> = new Set();
  const publicUrl: string | undefined = environment.VITE_PUBLIC_URL;
  const frontendDomain: string | undefined = environment.FRONTEND_DOMAIN;
  for (const value of [publicUrl, frontendDomain ? `https://${frontendDomain}` : undefined]) {
    if (!value) continue;
    const parsed: URL = new URL(value);
    if (parsed.protocol !== 'https:' || parsed.username || parsed.password) {
      throw new Error('Commerce checkout requires trusted HTTPS app origins.');
    }
    origins.add(parsed.origin);
  }
  if (origins.size > 0) return [...origins];

  const parentOrigin: string | undefined = environment.VITE_PARENT_ORIGIN;
  const proxyPort: string | undefined = environment.DEV_SUPERVISOR_PROXY_PORT;
  if (parentOrigin && proxyPort && /^\d+$/.test(proxyPort)) {
    const parsedParentOrigin: URL = new URL(parentOrigin);
    const port: number = Number(proxyPort);
    if (
      parsedParentOrigin.protocol === 'https:' &&
      parsedParentOrigin.hostname === 'local.gasket.dev-godaddy.com' &&
      !parsedParentOrigin.username && !parsedParentOrigin.password &&
      port > 0 && port <= 65_535
    ) {
      parsedParentOrigin.port = proxyPort;
      return [parsedParentOrigin.origin];
    }
  }

  throw new Error(
    'Commerce checkout requires an HTTPS VITE_PUBLIC_URL, FRONTEND_DOMAIN, or a local preview origin with DEV_SUPERVISOR_PROXY_PORT.'
  );
}

function trustedApiBaseUrl(value: string | undefined): string | undefined {
  if (value === undefined) return undefined;
  const origin: string = new URL(value).origin;
  if (
    !['https://api.godaddy.com', 'https://api.dev-godaddy.com', 'https://api.test-godaddy.com'].includes(origin)
  ) {
    throw new Error('Commerce configuration requires a trusted GoDaddy API origin.');
  }
  return value;
}

function currentConfiguration(): CommerceConfiguration {
  const environment: NodeJS.ProcessEnv = loadEnvironment();
  return createRuntimeCommerceConfiguration({
    environment,
    apiBaseUrl: trustedApiBaseUrl(environment.GODADDY_API_BASE_URL),
  });
}

export function createAiroCommerceConfiguration(): CommerceConfiguration {
  return {
    read: () => currentConfiguration().read(),
    readCheckout: () => currentConfiguration().readCheckout(),
  };
}

export function createAiroCheckoutReturnUrls(): CheckoutReturnUrls {
  const origins: readonly string[] = publicAppOrigins(loadEnvironment());
  return {
    returnUrls: origins.map((origin: string): string => new URL('/shop', `${origin}/`).href),
    successUrls: origins.map((origin: string): string => new URL('/checkout/return', `${origin}/`).href),
  };
}
