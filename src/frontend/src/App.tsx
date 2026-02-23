import { RouterProvider, createRouter, createRoute, createRootRoute, Outlet } from '@tanstack/react-router';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './hooks/useUserProfile';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import PatientDetail from './pages/PatientDetail';
import Layout from './components/Layout';
import ProfileSetup from './components/ProfileSetup';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from 'next-themes';

// Root layout component
function RootLayout() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const isAuthenticated = !!identity;

  // Show profile setup modal for authenticated users without a profile
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  return (
    <>
      {isAuthenticated ? (
        <Layout>
          <Outlet />
        </Layout>
      ) : (
        <Outlet />
      )}
      {showProfileSetup && <ProfileSetup />}
    </>
  );
}

// Protected route wrapper component
function ProtectedDashboard() {
  const { identity } = useInternetIdentity();
  if (!identity) {
    window.location.href = '/';
    return null;
  }
  return <Dashboard />;
}

// Protected patient detail wrapper component
function ProtectedPatientDetail() {
  const { identity } = useInternetIdentity();
  if (!identity) {
    window.location.href = '/';
    return null;
  }
  return <PatientDetail />;
}

// Root route with layout for authenticated pages
const rootRoute = createRootRoute({
  component: RootLayout,
});

// Login route (public)
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Login,
});

// Dashboard route (protected)
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  component: ProtectedDashboard,
});

// Patient detail route (protected)
const patientDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/patient/$patientId',
  component: ProtectedPatientDetail,
});

const routeTree = rootRoute.addChildren([loginRoute, dashboardRoute, patientDetailRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}
