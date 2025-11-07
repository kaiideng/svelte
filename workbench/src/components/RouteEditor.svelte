<script>
    import { createEventDispatcher } from 'svelte';
    import { writable } from 'svelte/store';

    const dispatch = createEventDispatcher();

    export let routes;

    // 添加路由
    function addRoute() {
        const newRoute = {
            id: Date.now().toString(),
            name: `新页面${routes.length + 1}`,
            path: `/page${routes.length + 1}`,
            component: `Page${routes.length + 1}.svelte`,
            children: []
        };
        routes = [...routes, newRoute];
        dispatch('change');
    }

    // 删除路由
    function deleteRoute(id) {
        routes = routes.filter(route => route.id !== id);
        dispatch('change');
    }

    // 更新路由
    function updateRoute(id, field, value) {
        routes = routes.map(route => {
            if (route.id === id) {
                return { ...route, [field]: value };
            }
            return route;
        });
        dispatch('change');
    }

    // 添加子路由
    function addChildRoute(parentId) {
        const parentRoute = routes.find(route => route.id === parentId);
        if (parentRoute) {
            const newChildRoute = {
                id: Date.now().toString(),
                name: `子页面${parentRoute.children.length + 1}`,
                path: `${parentRoute.path}/child${parentRoute.children.length + 1}`,
                component: `Child${parentRoute.children.length + 1}.svelte`,
                children: []
            };
            parentRoute.children = [...parentRoute.children, newChildRoute];
            routes = [...routes];
            dispatch('change');
        }
    }

    // 删除子路由
    function deleteChildRoute(parentId, childId) {
        const parentRoute = routes.find(route => route.id === parentId);
        if (parentRoute) {
            parentRoute.children = parentRoute.children.filter(child => child.id !== childId);
            routes = [...routes];
            dispatch('change');
        }
    }

    // 更新子路由
    function updateChildRoute(parentId, childId, field, value) {
        const parentRoute = routes.find(route => route.id === parentId);
        if (parentRoute) {
            parentRoute.children = parentRoute.children.map(child => {
                if (child.id === childId) {
                    return { ...child, [field]: value };
                }
                return child;
            });
            routes = [...routes];
            dispatch('change');
        }
    }
</script>

<div class="route-editor">
    <h2>路由结构</h2>
    <button class="add-route-btn" on:click={addRoute}>添加路由</button>
    <div class="route-list">
        {#each routes as route}
            <div class="route-item">
                <div class="route-header">
                    <div class="route-info">
                        <input type="text" placeholder="路由名称" value={route.name} on:input={e => updateRoute(route.id, 'name', e.target.value)} />
                        <input type="text" placeholder="路径" value={route.path} on:input={e => updateRoute(route.id, 'path', e.target.value)} />
                        <input type="text" placeholder="组件" value={route.component} on:input={e => updateRoute(route.id, 'component', e.target.value)} />
                    </div>
                    <div class="route-actions">
                        <button class="add-child-btn" on:click={() => addChildRoute(route.id)}>添加子路由</button>
                        <button class="delete-btn" on:click={() => deleteRoute(route.id)}>删除</button>
                    </div>
                </div>
                {#if route.children.length > 0}
                    <div class="child-routes">
                        {#each route.children as childRoute}
                            <div class="child-route-item">
                                <div class="child-route-info">
                                    <input type="text" placeholder="子路由名称" value={childRoute.name} on:input={e => updateChildRoute(route.id, childRoute.id, 'name', e.target.value)} />
                                    <input type="text" placeholder="路径" value={childRoute.path} on:input={e => updateChildRoute(route.id, childRoute.id, 'path', e.target.value)} />
                                    <input type="text" placeholder="组件" value={childRoute.component} on:input={e => updateChildRoute(route.id, childRoute.id, 'component', e.target.value)} />
                                </div>
                                <div class="child-route-actions">
                                    <button class="delete-btn" on:click={() => deleteChildRoute(route.id, childRoute.id)}>删除</button>
                                </div>
                            </div>
                        {/each}
                    </div>
                {/if}
            </div>
        {/each}
    </div>
</div>

<style>
    .route-editor {
        width: 100%;
    }

    .add-route-btn {
        padding: 0.5rem 1rem;
        background-color: #4CAF50;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        margin-bottom: 1rem;
    }

    .route-list {
        margin-bottom: 1rem;
    }

    .route-item {
        border: 1px solid #ccc;
        border-radius: 4px;
        padding: 1rem;
        margin-bottom: 0.5rem;
    }

    .route-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 0.5rem;
    }

    .route-info {
        display: flex;
        gap: 0.5rem;
        flex: 1;
    }

    .route-info input {
        flex: 1;
        padding: 0.5rem;
        border: 1px solid #ccc;
        border-radius: 4px;
    }

    .route-actions {
        display: flex;
        gap: 0.5rem;
    }

    .add-child-btn {
        padding: 0.5rem 1rem;
        background-color: #2196F3;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
    }

    .delete-btn {
        padding: 0.5rem 1rem;
        background-color: #f44336;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
    }

    .child-routes {
        margin-left: 2rem;
        margin-top: 0.5rem;
    }

    .child-route-item {
        border: 1px solid #eee;
        border-radius: 4px;
        padding: 0.5rem;
        margin-bottom: 0.5rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .child-route-info {
        display: flex;
        gap: 0.5rem;
        flex: 1;
    }

    .child-route-info input {
        flex: 1;
        padding: 0.5rem;
        border: 1px solid #ccc;
        border-radius: 4px;
    }
</style>