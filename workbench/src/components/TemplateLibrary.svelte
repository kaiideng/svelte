<script>
    import { createEventDispatcher } from 'svelte';

    const dispatch = createEventDispatcher();

    // 路由模板
    const templates = [
        {
            id: 'home',
            name: '首页',
            path: '/',
            component: 'Home.svelte',
            description: '默认首页模板'
        },
        {
            id: 'about',
            name: '关于',
            path: '/about',
            component: 'About.svelte',
            description: '关于页面模板'
        },
        {
            id: 'contact',
            name: '联系我们',
            path: '/contact',
            component: 'Contact.svelte',
            description: '联系我们页面模板'
        },
        {
            id: 'dashboard',
            name: '仪表板',
            path: '/dashboard',
            component: 'Dashboard.svelte',
            description: '仪表板页面模板'
        }
    ];

    // 添加模板到路由
    function addTemplate(template) {
        dispatch('add-template', template);
    }
</script>

<div class="template-library">
    <h3>路由模板库</h3>
    <div class="templates">
        {#each templates as template}
            <div class="template-card">
                <h4>{template.name}</h4>
                <p>{template.description}</p>
                <div class="template-info">
                    <span>路径: {template.path}</span>
                    <span>组件: {template.component}</span>
                </div>
                <button class="add-template-btn" on:click={() => addTemplate(template)}>添加到路由</button>
            </div>
        {/each}
    </div>
</div>

<style>
    .template-library {
        flex: 1;
        min-height: 200px;
    }

    .templates {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        gap: 1rem;
    }

    .template-card {
        padding: 1rem;
        background-color: #f5f5f5;
        border: 1px solid #ddd;
        border-radius: 4px;
    }

    .template-info {
        margin: 0.5rem 0;
        font-size: 12px;
        color: #666;
    }

    .add-template-btn {
        margin-top: 0.5rem;
        padding: 0.5rem 1rem;
        background-color: #4CAF50;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
    }
</style>