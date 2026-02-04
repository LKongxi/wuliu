// 用户相关类型
export interface User {
  id: string;
  username: string;
  phone?: string;
  email?: string;
  avatar?: string;
  vipLevel: number;
  createdAt: string;
}

// 坟头相关类型
export interface Grave {
  id: string;
  userId: string;
  name: string;
  deceasedName: string;
  gender: 'male' | 'female';
  birthDate: string;
  deathDate: string;
  relationship: string;
  biography: string;
  coverImage?: string;
  photos: GravePhoto[];
  incenseValue: number;
  hasBuddhaLight: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface GravePhoto {
  id: string;
  graveId: string;
  photoUrl: string;
  sortOrder: number;
  createdAt: string;
}

// 商品相关类型
export interface Product {
  id: string;
  name: string;
  category: 'incense' | 'offering';
  price: number;
  imageUrl: string;
  description: string;
  incenseValue: number;
  effectType?: string;
  isLimited: boolean;
}

// 祭拜记录类型
export interface WorshipRecord {
  id: string;
  userId: string;
  graveId: string;
  productIds: string[];
  message?: string;
  incenseValue: number;
  createdAt: string;
}

// 提醒类型
export interface Reminder {
  id: string;
  userId: string;
  graveId: string;
  type: 'festival' | 'birthday' | 'deathday' | 'custom';
  title: string;
  date: string;
  enabled: boolean;
  createdAt: string;
}

// 传统节日枚举
export enum Festival {
  QINGMING = 'qingming', // 清明节
  ZHONGYUAN = 'zhongyuan', // 中元节
  HANYI = 'hanyi', // 寒衣节
  DONGZHI = 'dongzhi', // 冬至
  SPRING = 'spring', // 春节
}
