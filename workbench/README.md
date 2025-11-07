# Svelte 路由可视化编辑器

一个可视化的Svelte路由编辑器，支持拖拽页面节点生成路由结构，并实时生成Svelte路由代码。

## 功能特性

- 🎨 **可视化编辑**: 通过拖拽方式创建和管理路由结构
- 🔧 **实时生成代码**: 自动生成Svelte路由代码
- 📦 **模板库**: 提供常用的路由模板
- 🔄 **版本管理**: 支持路由配置的版本控制
- 👥 **多人协作**: 路由冲突检测
- 🎯 **子路由支持**: 支持嵌套路由结构

## 技术栈

- **前端**: Svelte 5 + Vite
- **拖拽库**: @dnd-kit
- **路由**: svelte-routing
- **后端**: Node.js HTTP Server

## 安装和运行

### 前端

```bash
cd workbench
npm install
npm run dev
```

访问 http://localhost:5173

### 后端

```bash
node server.js
```

服务器将在 http://localhost:3000 运行

## 使用说明

1. **添加路由**: 点击"添加路由"按钮创建新路由
2. **编辑路由**: 直接修改路由名称、路径和组件名称
3. **拖拽排序**: 拖拽路由节点调整路由顺序
4. **查看代码**: 在右侧面板查看实时生成的Svelte路由代码
5. **使用模板**: 从模板库中选择模板快速添加路由

## 生成的路由代码示例

```svelte
import { Router, Route } from 'svelte-routing';
import Home from './pages/Home.svelte';
import About from './pages/About.svelte';

<Router>
    <Route path="/" component={Home} />
    <Route path="/about" component={About} />
</Router>
```

## API 接口

### 获取所有路由配置
```
GET /api/routes
```

### 创建路由配置
```
POST /api/routes
```

### 获取单个路由配置
```
GET /api/routes/:id
```

### 更新路由配置
```
PUT /api/routes/:id
```

### 删除路由配置
```
DELETE /api/routes/:id
```

### 获取路由配置版本
```
GET /api/routes/:id/versions
```

### 路由冲突检测
```
POST /api/routes/conflict
```

## 开发计划

- [ ] 支持子路由拖拽
- [ ] 支持路由守卫配置
- [ ] 支持路由参数配置
- [ ] 支持导出路由配置文件
- [ ] 支持导入路由配置文件
- [ ] 完善的版本比较功能

## 许可证

MIT