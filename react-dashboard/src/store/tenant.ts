import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Tenant, Plan, TenantQueryParams, TenantListResponse } from '@/types/tenant'

interface TenantState {
  // 租户数据
  tenants: Tenant[]
  plans: Plan[]
  loading: boolean
  error: string | null
  currentPage: number
  pageSize: number
  total: number
  filters: TenantQueryParams

  // 租户操作
  getTenants: () => Promise<void>
  getTenantById: (id: string) => Tenant | undefined
  createTenant: (tenant: Omit<Tenant, 'id' | 'createdAt'>) => Promise<void>
  updateTenant: (id: string, tenant: Partial<Tenant>) => Promise<void>
  deleteTenant: (id: string) => Promise<void>
  toggleTenantStatus: (id: string) => Promise<void>
  setFilters: (filters: Partial<TenantQueryParams>) => void
  setPage: (page: number) => void
  setPageSize: (pageSize: number) => void

  // 套餐操作
  getPlans: () => Promise<void>
  createPlan: (plan: Omit<Plan, 'id'>) => Promise<void>
  updatePlan: (id: string, plan: Partial<Plan>) => Promise<void>
  deletePlan: (id: string) => Promise<void>
}

// Mock数据
const mockPlans: Plan[] = [
  {
    id: '1',
    name: '基础版',
    price: 99,
    duration: 30,
    features: ['基础功能', '最多5用户', '10GB存储空间'],
    maxUsers: 5,
    maxDataStorage: 10,
    isDefault: true
  },
  {
    id: '2',
    name: '企业版',
    price: 299,
    duration: 30,
    features: ['全部功能', '最多50用户', '100GB存储空间', '优先支持'],
    maxUsers: 50,
    maxDataStorage: 100,
    isDefault: false
  },
  {
    id: '3',
    name: '高级版',
    price: 599,
    duration: 30,
    features: ['全部功能', '无限用户', '500GB存储空间', '专属客户经理', '定制开发'],
    maxUsers: 0,
    maxDataStorage: 500,
    isDefault: false
  }
]

const generateMockTenants = (): Tenant[] => {
  const statuses: ('active' | 'inactive' | 'expired')[] = ['active', 'inactive', 'expired']
  const tenants: Tenant[] = []
  
  for (let i = 1; i <= 20; i++) {
    const today = new Date()
    const createdAt = new Date(today.getTime() - Math.random() * 365 * 24 * 60 * 60 * 1000)
    const expiredDays = 90 + Math.random() * 180
    const expiredAt = new Date(createdAt.getTime() + expiredDays * 24 * 60 * 60 * 1000)
    
    const status = expiredAt < today ? 'expired' : statuses[Math.floor(Math.random() * 2)] as 'active' | 'inactive'
    
    tenants.push({
      id: `tenant_${i}`,
      name: `租户企业${i}`,
      contactPerson: `联系人${i}`,
      contactEmail: `contact${i}@example.com`,
      contactPhone: `1380013800${i}`,
      planId: mockPlans[Math.floor(Math.random() * mockPlans.length)].id,
      status,
      createdAt: createdAt.toISOString(),
      expiredAt: expiredAt.toISOString(),
      description: `这是租户企业${i}的描述信息`
    })
  }
  
  return tenants
}

export const useTenantStore = create<TenantState>()(
  persist(
    (set, get) => ({
      tenants: [],
      plans: mockPlans,
      loading: false,
      error: null,
      currentPage: 1,
      pageSize: 10,
      total: 0,
      filters: {
        page: 1,
        pageSize: 10
      },

      // 租户操作
      getTenants: async () => {
        set({ loading: true, error: null })
        try {
          // 模拟API请求延迟
          await new Promise(resolve => setTimeout(resolve, 500))
          
          let mockTenants = get().tenants
          if (mockTenants.length === 0) {
            mockTenants = generateMockTenants()
            set({ tenants: mockTenants })
          }
          
          const { filters } = get()
          let filteredTenants = [...mockTenants]
          
          // 应用搜索筛选
          if (filters.keyword) {
            const keyword = filters.keyword.toLowerCase()
            filteredTenants = filteredTenants.filter(
              tenant => 
                tenant.name.toLowerCase().includes(keyword) ||
                tenant.contactPerson.toLowerCase().includes(keyword) ||
                tenant.contactEmail.toLowerCase().includes(keyword)
            )
          }
          
          // 应用状态筛选
          if (filters.status) {
            filteredTenants = filteredTenants.filter(tenant => tenant.status === filters.status)
          }
          
          // 应用套餐筛选
          if (filters.planId) {
            filteredTenants = filteredTenants.filter(tenant => tenant.planId === filters.planId)
          }
          
          // 分页
          const start = (filters.page - 1) * filters.pageSize
          const end = start + filters.pageSize
          const paginatedTenants = filteredTenants.slice(start, end)
          
          set({
            total: filteredTenants.length,
            currentPage: filters.page,
            pageSize: filters.pageSize,
            loading: false
          })
        } catch (error) {
          set({ error: '获取租户列表失败', loading: false })
        }
      },

      getTenantById: (id: string) => {
        return get().tenants.find(tenant => tenant.id === id)
      },

      createTenant: async (tenant: Omit<Tenant, 'id' | 'createdAt'>) => {
        set({ loading: true, error: null })
        try {
          await new Promise(resolve => setTimeout(resolve, 500))
          
          const newTenant: Tenant = {
            ...tenant,
            id: `tenant_${Date.now()}`,
            createdAt: new Date().toISOString()
          }
          
          set(state => ({
            tenants: [newTenant, ...state.tenants],
            loading: false
          }))
        } catch (error) {
          set({ error: '创建租户失败', loading: false })
        }
      },

      updateTenant: async (id: string, tenant: Partial<Tenant>) => {
        set({ loading: true, error: null })
        try {
          await new Promise(resolve => setTimeout(resolve, 500))
          
          set(state => ({
            tenants: state.tenants.map(t => 
              t.id === id ? { ...t, ...tenant } : t
            ),
            loading: false
          }))
        } catch (error) {
          set({ error: '更新租户失败', loading: false })
        }
      },

      deleteTenant: async (id: string) => {
        set({ loading: true, error: null })
        try {
          await new Promise(resolve => setTimeout(resolve, 500))
          
          set(state => ({
            tenants: state.tenants.filter(tenant => tenant.id !== id),
            loading: false
          }))
        } catch (error) {
          set({ error: '删除租户失败', loading: false })
        }
      },

      toggleTenantStatus: async (id: string) => {
        set({ loading: true, error: null })
        try {
          await new Promise(resolve => setTimeout(resolve, 500))
          
          set(state => ({
            tenants: state.tenants.map(tenant => 
              tenant.id === id 
                ? { ...tenant, status: tenant.status === 'active' ? 'inactive' : 'active' }
                : tenant
            ),
            loading: false
          }))
        } catch (error) {
          set({ error: '切换租户状态失败', loading: false })
        }
      },

      setFilters: (filters: Partial<TenantQueryParams>) => {
        set(state => ({
          filters: { ...state.filters, ...filters, page: 1 }
        }))
        // 重新获取数据
        get().getTenants()
      },

      setPage: (page: number) => {
        set(state => ({
          filters: { ...state.filters, page },
          currentPage: page
        }))
        // 重新获取数据
        get().getTenants()
      },

      setPageSize: (pageSize: number) => {
        set(state => ({
          filters: { ...state.filters, pageSize, page: 1 },
          pageSize
        }))
        // 重新获取数据
        get().getTenants()
      },

      // 套餐操作
      getPlans: async () => {
        set({ loading: true, error: null })
        try {
          await new Promise(resolve => setTimeout(resolve, 300))
          // 已经在初始化时设置了mock数据
          set({ loading: false })
        } catch (error) {
          set({ error: '获取套餐列表失败', loading: false })
        }
      },

      createPlan: async (plan: Omit<Plan, 'id'>) => {
        set({ loading: true, error: null })
        try {
          await new Promise(resolve => setTimeout(resolve, 500))
          
          const newPlan: Plan = {
            ...plan,
            id: `plan_${Date.now()}`
          }
          
          set(state => ({
            plans: [newPlan, ...state.plans],
            loading: false
          }))
        } catch (error) {
          set({ error: '创建套餐失败', loading: false })
        }
      },

      updatePlan: async (id: string, plan: Partial<Plan>) => {
        set({ loading: true, error: null })
        try {
          await new Promise(resolve => setTimeout(resolve, 500))
          
          set(state => ({
            plans: state.plans.map(p => 
              p.id === id ? { ...p, ...plan } : p
            ),
            loading: false
          }))
        } catch (error) {
          set({ error: '更新套餐失败', loading: false })
        }
      },

      deletePlan: async (id: string) => {
        set({ loading: true, error: null })
        try {
          await new Promise(resolve => setTimeout(resolve, 500))
          
          set(state => ({
            plans: state.plans.filter(plan => plan.id !== id),
            loading: false
          }))
        } catch (error) {
          set({ error: '删除套餐失败', loading: false })
        }
      }
    }),
    {
      name: 'tenant-storage',
      partialize: (state) => ({
        tenants: state.tenants,
        plans: state.plans
      })
    }
  )
)