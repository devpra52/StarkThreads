import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from './layouts/RootLayout';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import AuthPage from './pages/AuthPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import OffersPage from './pages/OffersPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AccountPage from './pages/AccountPage';
import NotFoundPage from './pages/NotFoundPage';
import SizeGuidePage from './pages/SizeGuidePage';
import WishlistPage from './pages/WishlistPage';
import CategoriesPage from './pages/CategoriesPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'products', element: <ProductsPage /> },
      { path: 'products/:productId', element: <ProductDetailPage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'checkout', element: <CheckoutPage /> },
      { path: 'auth', element: <AuthPage /> },
      { path: 'orders/track', element: <OrderTrackingPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'offers', element: <OffersPage /> },
      { path: 'categories', element: <CategoriesPage /> },
      { path: 'wishlist', element: <WishlistPage /> },
      { path: 'admin', element: <AdminDashboardPage /> },
      { path: 'account', element: <AccountPage /> },
      { path: 'size-guide', element: <SizeGuidePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

