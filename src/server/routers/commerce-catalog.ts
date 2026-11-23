// @airo-server-router
import {
  createCommerceCatalogRouter,
} from '@godaddy/gd-commerce-server';
import { createAiroCommerceConfiguration } from '@/lib/commerce/runtime-configuration';

export default {
  path: '/api/commerce',
  router: createCommerceCatalogRouter(createAiroCommerceConfiguration()),
};
