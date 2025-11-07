<script>
    export let code;

    // 复制代码
    function copyCode() {
        navigator.clipboard.writeText(code).then(() => {
            alert('代码已复制到剪贴板');
        }).catch(err => {
            console.error('复制失败:', err);
        });
    }
</script>

<div class="code-preview">
    <div class="code-header">
        <h3>Svelte 路由代码</h3>
        <button class="copy-btn" on:click={copyCode}>复制代码</button>
    </div>
    <pre class="code-content">
        <code>{code}</code>
    </pre>
</div>

<style>
    .code-preview {
        flex: 1;
        min-height: 300px;
        display: flex;
        flex-direction: column;
    }

    .code-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 0.5rem;
    }

    .copy-btn {
        padding: 0.5rem 1rem;
        background-color: #2196F3;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
    }

    .code-content {
        flex: 1;
        padding: 1rem;
        background-color: #f5f5f5;
        border: 1px solid #ddd;
        border-radius: 4px;
        overflow-y: auto;
        font-family: 'Courier New', Courier, monospace;
        font-size: 14px;
        line-height: 1.5;
    }
</style>