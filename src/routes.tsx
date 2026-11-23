import { RouteObject, Navigate, useParams } from 'react-router';
import { lazy } from 'react';
import HomePage from './pages/index';
import ProductsPage from './pages/products';
import ProductPage from './pages/product';
import AboutPage from './pages/about';
import InteriorsPage from './pages/interiors';
import ContactPage from './pages/contact';
import ProcessPage from './pages/process';
import ProdNotFoundPage from './pages/_404';
import LanguageWrapper from './components/LanguageWrapper';
import { defaultLanguage } from './lib/i18n/config';

const NotFoundPage = ProdNotFoundPage;

function ProductRedirect() {
  const { productId } = useParams<{ productId: string }>();
  return <Navigate to={`/${defaultLanguage}/products/${productId}`} replace />;
}

export const routes: RouteObject[] = [
  { path: '/', element: <Navigate to={`/${defaultLanguage}`} replace /> },
  { path: '/products/:productId', element: <ProductRedirect /> },
  { path: '/:lang', element: <LanguageWrapper><HomePage /></LanguageWrapper> },
  { path: '/:lang/shop', element: <LanguageWrapper><ProductsPage /></LanguageWrapper> },
  { path: '/:lang/products/:productId', element: <LanguageWrapper><ProductPage /></LanguageWrapper> },
  { path: '/:lang/about', element: <LanguageWrapper><AboutPage /></LanguageWrapper> },
  { path: '/:lang/interiors', element: <LanguageWrapper><InteriorsPage /></LanguageWrapper> },
  { path: '/:lang/contact', element: <LanguageWrapper><ContactPage /></LanguageWrapper> },
  { path: '/:lang/process', element: <LanguageWrapper><ProcessPage /></LanguageWrapper> },
  { id: 'airo-not-found', path: '*', element: <NotFoundPage /> },
];

export type Path = '/' | '/:lang' | '/:lang/shop' | '/:lang/products/:productId' | '/:lang/about' | '/:lang/interiors' | '/:lang/contact' | '/:lang/process';
export type Params = Record<string, string | undefined>;
