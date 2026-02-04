/**
 * 全局类型定义
 */

// 用户类型
export interface User {
  id: string
  username: string
  email?: string
  avatar?: string
}

// 登录请求类型
export interface LoginRequest {
  username: string
  password: string
}

// 登录响应类型
export interface LoginResponse {
  user: User
  token: string
}

// 路由类型
export interface RouteConfig {
  path: string
  name: string
  component: React.ComponentType
  icon?: React.ComponentType
  children?: RouteConfig[]
  hideInMenu?: boolean
}

// 图表数据类型
export interface ChartData {
  xAxis: string[]
  series: {
    name: string
    data: number[]
    type: 'line' | 'bar'
  }[]
}