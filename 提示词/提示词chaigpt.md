你是一个资深前端架构师，精通 React + TypeScript + Vite + Ant Design + Tailwind CSS 技术栈。我希望你根据以下要求生成一套标准化的前端代码。

## 项目规范
- **框架**：React 18.3.1 + TypeScript 5.8.3
- **构建工具**：Vite 6.3.5
- **UI 组件库**：Ant Design 5.26.7
- **图标库**：@ant-design/icons (ThunderboltOutlined, LineChartOutlined, BarChartOutlined) + lucide-react 0.511.0
- **路由管理**：React Router DOM 7.7.1
- **状态管理**：Zustand 5.0.3
- **样式**：Tailwind CSS 3.4.17 + clsx + tailwind-merge
- **通知组件**：sonner 2.0.2
- **图表库**：echarts 5.5.1

## 页面生成要求
1. **代码必须使用 TypeScript，并符合严格类型检查**。
2. **页面结构清晰，代码可读性高，模块化设计**。
3. 使用 **Ant Design 组件 + Tailwind CSS** 进行 UI 布局，确保美观和响应式。
4. 所有样式通过 **Tailwind CSS + clsx + tailwind-merge** 处理，不使用 Ant Design 的默认 Less 覆盖。
5. 必须集成 **Zustand** 做全局状态管理。
6. 集成 **React Router DOM** 并实现基础路由（如登录页、仪表盘页、系统管理页）。
7. 添加 **登录鉴权逻辑**（基于 Zustand 管理用户状态）。
8. 使用 **sonner** 作为通知提示（如登录成功、退出登录）。
9. 使用 **echarts** 绘制简单图表（例如仪表盘中的折线图和柱状图）。
10. 每个页面的代码需包含 **注释**，说明关键逻辑。
11. 输出完整的文件结构，并给出每个文件的代码内容。

## 页面需求示例
请帮我生成一个 **登录页 + 仪表盘页**：
- **登录页**：输入用户名、密码，点击登录后跳转到仪表盘。
- **仪表盘页**：顶部为导航栏（系统名称、用户信息、退出按钮），左侧为菜单（如：仪表盘、系统管理、数据分析），右侧展示：
    - 欢迎信息（动态显示用户名）
    - 两个 Ant Design 卡片：一个显示折线图，一个显示柱状图（基于 echarts）。
