<script>
    import { $state } from 'svelte';
    import StateEditor from './components/StateEditor.svelte';
    import ComponentList from './components/ComponentList.svelte';
    import Preview from './components/Preview.svelte';
    import TemplateLibrary from './components/TemplateLibrary.svelte';

    // 状态数据
    export const stateData = $state([]);
    export const components = $state([]);
    export const templates = $state([]);

    // 从后端加载模板库
    async function loadTemplates() {
        try {
            const response = await fetch('http://localhost:3000/api/templates');
            const data = await response.json();
            templates.length = 0;
            templates.push(...data);
        } catch (error) {
            console.error('Failed to load templates:', error);
        }
    }

    // 初始化
    loadTemplates();
</script>

<main>
    <header>
        <h1>Svelte 组件状态共享工作台</h1>
    </header>

    <div class="workbench">
        <div class="panel">
            <h2>状态管理</h2>
            <StateEditor />
        </div>

        <div class="panel">
            <h2>组件列表</h2>
            <ComponentList />
        </div>

        <div class="panel">
            <h2>实时预览</h2>
            <Preview />
        </div>

        <div class="panel">
            <h2>状态模板库</h2>
            <TemplateLibrary />
        </div>
    </div>
</main>

<style>
    main {
        display: flex;
        flex-direction: column;
        height: 100vh;
        font-family: Arial, sans-serif;
        margin: 0;
        padding: 0;
    }

    header {
        background-color: #333;
        color: white;
        padding: 1rem;
        text-align: center;
    }

    .workbench {
        display: flex;
        flex: 1;
        overflow: hidden;
    }

    .panel {
        flex: 1;
        padding: 1rem;
        border-right: 1px solid #ccc;
        overflow-y: auto;
    }

    .panel:last-child {
        border-right: none;
    }
</style>