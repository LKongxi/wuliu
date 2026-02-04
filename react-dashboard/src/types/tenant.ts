/**
 * 租户管理相关类型定义
 */

import { User } from './index'

// 租户类型定义
export interface Tenant {
  id: string;
  name: string; // 租户名称
  contactPerson: string; // 联系人
  contactEmail: string; // 联系邮箱
  contactPhone: string; // 联系电话
  planId: string; // 套餐ID
  status: 'active' | 'inactive' | 'expired'; // 状态
  createdAt: string; // 创建时间
  expiredAt: string; // 过期时间
  description?: string; // 描述
}

// 套餐类型定义
export interface Plan {
  id: string;
  name: string; // 套餐名称
  price: number; // 价格
  duration: number; // 有效期（天）
  features: string[]; // 功能列表
  maxUsers: number; // 最大用户数
  maxDataStorage: number; // 最大存储空间（GB）
  isDefault: boolean; // 是否默认套餐
}

// 租户用户类型扩展
export interface TenantUser extends User {
  tenantId: string; // 所属租户ID
  role: 'admin' | 'user' | 'readonly'; // 租户内角色
}

// 租户列表查询参数
export interface TenantQueryParams {
  page: number;
  pageSize: number;
  keyword?: string;
  status?: 'active' | 'inactive' | 'expired';
  planId?: string;
}

// 租户列表响应
export interface TenantListResponse {
  data: Tenant[];
  total: number;
  page: number;
  pageSize: number;
}