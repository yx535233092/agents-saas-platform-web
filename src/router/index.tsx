import { createBrowserRouter, Navigate } from 'react-router-dom';
import { MainLayout } from '@/layouts/main';
import { AdminLayout } from '@/layouts/admin';
import { LoginLayout } from '@/layouts/login';
import DashboardPage from '@/pages/admin/dashboard';
import LoginPage from '@/pages/login';
import LandingPage from '@/pages/main/landing';

// 懒加载页面占位符
const UserPage = () => <div>用户管理</div>;
const RolePage = () => <div>角色管理</div>;
const DeptPage = () => <div>部门管理</div>;
const PermPage = () => <div>权限管理</div>;
const AppPage = () => <div>应用管理</div>;
const SettingsPage = () => <div>系统设置</div>;

export const router = createBrowserRouter([
  // 前台官网 (Main Layout)
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true, // 默认首页
        element: <LandingPage />
      },
      {
        path: 'features',
        element: <div>功能特性页 (Construction)</div>
      },
      {
        path: 'pricing',
        element: <div>定价页 (Construction)</div>
      },
      {
        path: 'docs',
        element: <div>文档页 (Construction)</div>
      }
    ]
  },
  
  // 登录 (Login Layout)
  {
    path: '/login',
    element: <LoginLayout />,
    children: [
      {
        index: true,
        element: <LoginPage />
      }
    ]
  },
  
  // 后台 (Admin Layout)
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="dashboard" replace />
      },
      {
        path: 'dashboard',
        element: <DashboardPage />
      },
      {
        path: 'users',
        element: <UserPage />
      },
      {
        path: 'roles',
        element: <RolePage />
      },
      {
        path: 'departments',
        element: <DeptPage />
      },
      {
        path: 'permissions',
        element: <PermPage />
      },
      {
        path: 'apps',
        element: <AppPage />
      },
      {
        path: 'settings',
        element: <SettingsPage />
      }
    ]
  }
]);
