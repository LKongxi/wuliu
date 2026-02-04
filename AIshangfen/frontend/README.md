# AI上坟系统 - 前端

## 项目简介

AI上坟系统是一个数字化祭奠平台，提供坟头管理、祭拜、提醒等功能。

## 技术栈

- React 18
- TypeScript
- Vite
- React Router
- Zustand (状态管理)
- Tailwind CSS
- Lucide React (图标)

## 安装依赖

```bash
npm install
```

## 开发

```bash
npm run dev
```

## 构建

```bash
npm run build
```

## 功能模块

### 第一阶段（MVP）

- ✅ 用户注册登录
- ✅ 坟头管理（创建、编辑、查看、删除）
- ✅ 基础祭拜功能（免费香火）
- ✅ 定时提醒（传统节日、生日、纪念日）

### 待开发功能

- 商品系统（付费商品）
- 支付系统
- 香火值系统（完整版）
- 佛光系统（完整版）
- 宗祠系统
- 宗祠PK系统
- AI问候系统
- 社交功能

## 项目结构

```
src/
  ├── components/     # 公共组件
  ├── pages/          # 页面组件
  ├── store/          # 状态管理
  ├── types/          # TypeScript类型定义
  ├── utils/          # 工具函数
  └── styles/         # 样式文件
```

## 数据存储

当前版本使用 localStorage 进行数据存储（开发阶段）。生产环境需要连接后端API。

## 注意事项

- 当前为MVP版本，部分功能使用模拟数据
- 需要安装 Node.js 和 npm
- 建议使用现代浏览器（Chrome、Firefox、Safari、Edge）
