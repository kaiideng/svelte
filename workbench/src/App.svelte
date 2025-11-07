<script>
    import { writable } from 'svelte/store';
    import RouteEditor from './components/RouteEditor.svelte';
    import CodePreview from './components/CodePreview.svelte';
    import TemplateLibrary from './components/TemplateLibrary.svelte';

    // 路由数据
    const routes = writable([
        {
            id: '1',
            name: '首页',
            path: '/',
            component: 'Home.svelte',
            children: []
        }
    ]);

    // 生成路由代码
    function generateRouteCode(currentRoutes) {
        // 生成导入语句
        const imports = new Set();
        imports.add('import { Router, Route } from \'svelte-routing\';');
        
        currentRoutes.forEach(route => {
            imports.add(`import ${route.component.replace('.svelte', '')} from './pages/${route.component}';`);
        });
        
        // 生成路由组件
        const routeComponents = currentRoutes.map(route => {
            return `    <Route path="${route.path}" component={${route.component.replace('.svelte', '')}} />`;
        }).join('\n');
        
        // 组合完整代码
        const code = `${Array.from(imports).join('\n')}

<Router>
${routeComponents}
</Router>`;
        
        return code;
    }

    // 路由代码
    const routeCode = writable(generateRouteCode($routes));

    // 处理添加模板
    function handleAddTemplate(template) {
        const newRoute = {
            id: Date.now().toString(),
            name: template.name,
            path: template.path,
            component: template.component,
            children: []
        };
        routes.update(currentRoutes => [...currentRoutes, newRoute]);
        routes.subscribe(currentRoutes => {
            routeCode.set(generateRouteCode(currentRoutes));
        })();
    }
</script>

<div class="app-container">
    <header class="app-header">
        <h1>Svelte 路由可视化编辑器</h1>
    </header>
    
    <div class="app-content">
        <div class="left-panel">
            <RouteEditor routes={$routes} on:change={() => routeCode.set(generateRouteCode($routes))} />
        </div>
        
        <div class="right-panel">
            <CodePreview code={$routeCode} />
            <TemplateLibrary on:add-template={handleAddTemplate} />
        </div>
    </div>
</div>

<style>
    .app-container {
        display: flex;
        flex-direction: column;
        height: 100vh;
        font-family: Arial, sans-serif;
    }

    .app-header {
        background-color: #333;
        color: white;
        padding: 1rem;
        text-align: center;
    }

    .app-content {
        display: flex;
        flex: 1;
        overflow: hidden;
    }

    .left-panel {
        flex: 1;
        padding: 1rem;
        border-right: 1px solid #ccc;
        overflow-y: auto;
    }

    .right-panel {
        flex: 1;
        display: flex;
        flex-direction: column;
        padding: 1rem;
        gap: 1rem;
    }
</style>