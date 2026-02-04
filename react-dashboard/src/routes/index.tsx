import { createBrowserRouter, Navigate } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { Spin } from 'antd'
import { useAuthStore } from '@/store/auth'

// 懒加载页面组件
const LoginPage = lazy(() => import('@/pages/Login'))
const DashboardPage = lazy(() => import('@/pages/Dashboard'))
const SystemPage = lazy(() => import('@/pages/System'))
const AnalyticsPage = lazy(() => import('@/pages/Analytics'))
const TenantManagementPage = lazy(() => import('@/pages/TenantManagement'))

// 加载状态组件
const LoadingComponent = () => (
  <div className="flex items-center justify-center h-screen">
    <Spin size="large" />
  </div>
)

// 路由守卫组件
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuthStore()
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  
  return <>{children}</>
}

// 公共路由守卫
const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuthStore()
  
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }
  
  return <>{children}</>
}

export const router = createBrowserRouter([
  {
    path: '/login',
    element: (
      <Suspense fallback={<LoadingComponent />}>
        <PublicRoute>
          <LoginPage />
        </PublicRoute>
      </Suspense>
    ),
  },
  {
    path: '/dashboard',
    element: (
      <Suspense fallback={<LoadingComponent />}>
        <ProtectedRoute>
          <DashboardPage />
        </ProtectedRoute>
      </Suspense>
    ),
  },
  {
    path: '/system',
    element: (
      <Suspense fallback={<LoadingComponent />}>
        <ProtectedRoute>
          <SystemPage />
        </ProtectedRoute>
      </Suspense>
    ),
  },
  {
    path: '/analytics',
    element: (
      <Suspense fallback={<LoadingComponent />}>
        <ProtectedRoute>
          <AnalyticsPage />
        </ProtectedRoute>
      </Suspense>
    ),
  },
  {
    path: '/tenant-management',
    element: (
      <Suspense fallback={<LoadingComponent />}>
        <ProtectedRoute>
          <TenantManagementPage />
        </ProtectedRoute>
      </Suspense>
    ),
  },
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />,
  },
  {
    path: '*',
    element: <Navigate to="/dashboard" replace />,
  },
])