import type { Request, Response } from 'express';
import { getSecret } from '#airo/secrets';

interface MediaObject {
  id: string;
  url: string;
  type: string;
  position: number;
}

interface FeaturedProduct {
  id: string;
  name: string;
  label: string;
  priceRange: { min: number; max: number };
  mediaObjects: MediaObject[];
}

interface SkuGroupNode {
  id: string;
  name: string;
  label: string;
  priceRange: { min: number; max: number };
  mediaObjects?: MediaObject[];
}

export default async function handler(_req: Request, res: Response): Promise<void> {
  try {
    const storeId = getSecret('GODADDY_STORE_ID') as string | undefined;
    const channelId = getSecret('GODADDY_CHANNEL_ID') as string | undefined;

    if (!storeId || !channelId) {
      res.status(503).json({ error: 'Commerce not configured' });
      return;
    }

    // Use the Commerce catalog REST API — same endpoint the catalog router proxies
    const url = `https://api.godaddy.com/v1/commerce/stores/${storeId}/catalog/sku-groups?status=ACTIVE&first=3`;

    const response = await fetch(url, {
      headers: {
        'X-Commerce-Channel-Id': channelId as string,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      // Fall back to the internal catalog endpoint
      res.status(502).json({ error: 'Commerce API unavailable', status: response.status });
      return;
    }

    const json = await response.json() as { skuGroups?: { edges?: Array<{ node: SkuGroupNode }> } };
    const edges = json.skuGroups?.edges ?? [];

    const products: FeaturedProduct[] = edges.map((e) => ({
      id: e.node.id,
      name: e.node.name,
      label: e.node.label,
      priceRange: e.node.priceRange,
      mediaObjects: e.node.mediaObjects ?? [],
    }));

    res.json({ products });
  } catch (err) {
    console.error('featured-products error', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}
