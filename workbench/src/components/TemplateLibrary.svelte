<script>
    import { templates, stateData } from '../App.svelte';

    // 使用模板
    function useTemplate(template) {
        // 解析模板代码，提取状态字段
        const stateMatch = template.code.match(/\$state\((\{[^}]*\})\)/);
        if (stateMatch) {
            try {
                const stateObject = JSON.parse(stateMatch[1]);
                // 清空现有状态字段
                stateData.length = 0;
                // 添加模板中的状态字段
                for (const [name, value] of Object.entries(stateObject)) {
                    stateData.push({
                        id: Date.now() + Math.random(),
                        name: name,
                        type: typeof value,
                        value: value
                    });
                }
            } catch (error) {
                console.error('Failed to parse template:', error);
            }
        }
    }

    // 创建新模板
    function createTemplate() {
        const name = prompt('请输入模板名称:');
        const description = prompt('请输入模板描述:');
        if (name && description) {
            // 生成模板代码
            const code = `
import { $state } from 'svelte';

export const ${name.toLowerCase()} = $state({
    ${stateData.map(field => `${field.name}: ${JSON.stringify(field.value)}`).join(', ')}
});
`;
            
            // 保存到后端
            fetch('http://localhost:3000/api/templates', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: name,
                    description: description,
                    code: code
                })
            })
            .then(response => response.json())
            .then(newTemplate => {
                templates.push(newTemplate);
            })
            .catch(error => {
                console.error('Failed to create template:', error);
            });
        }
    }
</script>

<div class="template-library">
    <button on:click={createTemplate}>创建新模板</button>
    
    <div class="templates">
        {#each templates as template}
            <div class="template">
                <h4>{template.name}</h4>
                <p>{template.description}</p>
                <pre>{template.code}</pre>
                <button on:click={() => useTemplate(template)}>使用模板</button>
            </div>
        {/each}
    </div>
</div>

<style>
    .template-library {
        display: flex;
        flex-direction: column;
    }

    button {
        margin-bottom: 1rem;
        padding: 0.5rem;
        cursor: pointer;
    }

    .templates {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    .template {
        padding: 1rem;
        background-color: #f5f5f5;
        border-radius: 4px;
    }

    pre {
        background-color: #f0f0f0;
        padding: 0.5rem;
        border-radius: 4px;
        overflow-x: auto;
        font-size: 0.8rem;
        margin: 0.5rem 0;
    }
</style>