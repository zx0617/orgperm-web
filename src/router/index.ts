import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { useUserStore } from '@/stores/useUserStore'
import MainLayout from '@/layouts/MainLayout.vue'
import BlankLayout from '@/layouts/BlankLayout.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    component: BlankLayout,
    children: [{ path: '', name: 'Login', component: () => import('@/views/login/LoginPage.vue') }],
  },
  {
    path: '/',
    component: MainLayout,
    redirect: '/dashboard',
    meta: { requiresAuth: true },
    children: [
      { path: 'dashboard', name: 'Dashboard', component: () => import('@/views/dashboard/DashboardPage.vue'), meta: { title: '首页' } },
      { path: 'institution', name: 'Institution', component: () => import('@/views/institution/InstitutionPage.vue'), meta: { title: '组织架构管理' } },
      { path: 'user', name: 'User', component: () => import('@/views/user/UserPage.vue'), meta: { title: '用户权限管理' } },
      { path: 'approval-config', name: 'ApprovalConfig', component: () => import('@/views/approval-config/ApprovalConfigPage.vue'), meta: { title: '审批流程配置' } },
      { path: 'biz-data', name: 'BizData', component: () => import('@/views/biz-data/BizDataPage.vue'), meta: { title: '报表数据管理' } },
      { path: 'approval-workbench', name: 'ApprovalWorkbench', component: () => import('@/views/approval-workbench/ApprovalWorkbenchPage.vue'), meta: { title: '分级审批工作台' } },
      { path: 'snapshot', name: 'Snapshot', component: () => import('@/views/snapshot/SnapshotPage.vue'), meta: { title: '数据快照管理' } },
      { path: 'compare', name: 'Compare', component: () => import('@/views/compare/ComparePage.vue'), meta: { title: '上报前比对校验' } },
      { path: 'audit-log', name: 'AuditLog', component: () => import('@/views/audit-log/AuditLogPage.vue'), meta: { title: '审计日志中心' } },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, _from, next) => {
  const userStore = useUserStore()
  if (to.meta.requiresAuth && !userStore.token) {
    next('/login')
  } else if (to.path === '/login' && userStore.token) {
    next('/')
  } else {
    next()
  }
})

export default router
