<script>
    import { stateData, components } from '../App.svelte';

    // 导出代码
    async function exportCode() {
        try {
            const response = await fetch('http://localhost:3000/api/export', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    stateFields: stateData,
                    components: components
                })
            });
            
            const result = await response.json();
            
            // 显示导出的代码
            const exportModal = document.getElementById('export-modal');
            const sharedStateCode = document.getElementById('shared-state-code');
            const componentsCode = document.getElementById('components-code');
            const htmlCode = document.getElementById('html-code');
            
            sharedStateCode.textContent = result.sharedState;
            componentsCode.textContent = result.components.join('\n\n');
            htmlCode.textContent = result.html;
            
            exportModal.style.display = 'block';
        } catch (error) {
            console.error('Failed to export code:', error);
        }
    }

    // 关闭导出模态框
    function closeExportModal() {
        const exportModal = document.getElementById('export-modal');
        exportModal.style.display = 'none';
    }
</script>

<div class="preview">
    <button on:click={exportCode}>导出代码</button>
    
    <div class="preview-content">
        <h3>共享状态代码:</h3>
        <pre>
import { $state } from 'svelte';

export const sharedState = $state({
    {#each stateData as field}
        {field.name}: {JSON.stringify(field.value)}{#if field !== stateData[stateData.length - 1]},{\/if}
    {/each}
});
        </pre>
        
        <h3>组件预览:</h3>
        {#each components as component}
            <div class="component-preview">
                <h4>{component.name}</h4>
                <div class="component-fields">
                    {#each stateData as field}
                        {#if component.stateFields.includes(field.id)}
                            <div class="field">
                                <label>{field.name}:</label>
                                <input 
                                    type="text" 
                                    value={field.value}
                                    on:input={(e) => {
                                        const stateField = stateData.find(f => f.id === field.id);
                                        if (stateField) {
                                            stateField.value = e.target.value;
                                        }
                                    }}
                                />
                            </div>
                        {/if}
                    {/each}
                </div>
            </div>
        {/each}
    </div>
</div>

<!-- 导出模态框 -->
<div id="export-modal" class="modal">
    <div class="modal-content">
        <span class="close" on:click={closeExportModal}>&times;</span>
        <h2>导出代码</h2>
        
        <div class="code-section">
            <h3>shared-state.js</h3>
            <pre id="shared-state-code"></pre>
        </div>
        
        <div class="code-section">
            <h3>组件代码</h3>
            <pre id="components-code"></pre>
        </div>
        
        <div class="code-section">
            <h3>index.html</h3>
            <pre id="html-code"></pre>
        </div>
    </div>
</div>

<style>
    .preview {
        display: flex;
        flex-direction: column;
    }

    button {
        margin-bottom: 1rem;
        padding: 0.5rem;
        cursor: pointer;
    }

    .preview-content {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    .component-preview {
        padding: 1rem;
        background-color: #f5f5f5;
        border-radius: 4px;
    }

    .component-fields {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        margin-top: 0.5rem;
    }

    .field {
        display: flex;
        gap: 0.5rem;
        align-items: center;
    }

    input {
        padding: 0.5rem;
        border: 1px solid #ccc;
        border-radius: 4px;
    }

    pre {
        background-color: #f0f0f0;
        padding: 1rem;
        border-radius: 4px;
        overflow-x: auto;
        white-space: pre-wrap;
    }

    /* 模态框样式 */
    .modal {
        display: none;
        position: fixed;
        z-index: 1;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        overflow: auto;
        background-color: rgba(0,0,0,0.4);
    }

    .modal-content {
        background-color: #fefefe;
        margin: 15% auto;
        padding: 20px;
        border: 1px solid #888;
        width: 80%;
        max-height: 80vh;
        overflow-y: auto;
        border-radius: 4px;
    }

    .close {
        color: #aaa;
        float: right;
        font-size: 28px;
        font-weight: bold;
        cursor: pointer;
    }

    .close:hover,
    .close:focus {
        color: black;
        text-decoration: none;
        cursor: pointer;
    }

    .code-section {
        margin-bottom: 1rem;
    }
</style>