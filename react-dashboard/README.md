# React Dashboard

一个现代化的React管理后台系统，基于React 18、TypeScript、Vite、Ant Design和Tailwind CSS构建。

## 技术栈

- **React 18.3.1** - 用户界面库
- **TypeScript 5.8.3** - 类型系统
- **Vite 6.3.5** - 构建工具
- **Ant Design 5.26.7** - UI组件库
- **Tailwind CSS 3.4.17** - 原子化CSS框架
- **React Router DOM 7.7.1** - 路由管理
- **Zustand 5.0.3** - 状态管理
- **ECharts 5.5.1** - 图表库
- **Sonner 2.0.2** - 通知组件

## 功能特性

- 🔐 用户认证系统（登录/登出）
- 📊 响应式仪表盘
- 📈 数据可视化图表（折线图、柱状图）
- 🎨 现代化UI设计
- 📱 移动端适配
- 🌗 深色模式支持
- ⚡ 快速开发体验

## 项目结构

```
src/
├── components/          # 可复用组件
│   ├── Layout/         # 布局组件
│   └── Charts/         # 图表组件
├── pages/              # 页面组件
│   ├── Login.tsx       # 登录页面
│   ├── Dashboard.tsx   # 仪表盘页面
│   ├── System.tsx      # 系统管理页面
│   └── Analytics.tsx   # 数据分析页面
├── store/              # 状态管理
│   └── auth.ts         # 认证状态
├── types/              # TypeScript类型定义
├── utils/              # 工具函数
├── styles/             # 样式文件
└── routes/             # 路由配置
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建项目

```bash
npm run build
```

### 预览构建结果

```bash
npm run preview
```

## 默认登录信息

- 用户名：`admin`
- 密码：`123456`

## 开发规范

1. 使用TypeScript进行严格类型检查
2. 所有样式使用Tailwind CSS + clsx + tailwind-merge
3. 使用Zustand进行全局状态管理
4. 组件采用模块化设计，保持代码清晰可读
5. 每个文件都包含必要的注释说明

## 可用脚本

- `npm run dev` - 启动开发服务器
- `npm run build` - 构建生产版本
- `npm run lint` - 运行ESLint检查
- `npm run preview` - 预览构建结果

## 浏览器支持

- Chrome (最新版)
- Firefox (最新版)
- Safari (最新版)
- Edge (最新版)