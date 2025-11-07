<script>
    import { stateData } from '../App.svelte';

    // 添加状态字段
    function addStateField() {
        const id = Date.now();
        stateData.push({
            id: id,
            name: `state${id}`,
            type: 'string',
            value: ''
        });
    }

    // 更新状态字段
    function updateStateField(id, property, value) {
        const field = stateData.find(f => f.id === id);
        if (field) {
            field[property] = value;
        }
    }

    // 删除状态字段
    function deleteStateField(id) {
        const index = stateData.findIndex(f => f.id === id);
        if (index !== -1) {
            stateData.splice(index, 1);
        }
    }
</script>

<div class="state-editor">
    <button on:click={addStateField}>添加状态字段</button>
    
    <div class="state-fields">
        {#each stateData as field}
            <div class="state-field">
                <input 
                    type="text" 
                    value={field.name} 
                    on:change={(e) => updateStateField(field.id, 'name', e.target.value)}
                    placeholder="字段名"
                />
                
                <select 
                    value={field.type} 
                    on:change={(e) => updateStateField(field.id, 'type', e.target.value)}
                >
                    <option value="string">字符串</option>
                    <option value="number">数字</option>
                    <option value="boolean">布尔值</option>
                    <option value="array">数组</option>
                    <option value="object">对象</option>
                </select>
                
                <input 
                    type="text" 
                    value={field.value} 
                    on:change={(e) => updateStateField(field.id, 'value', e.target.value)}
                    placeholder="默认值"
                />
                
                <button on:click={() => deleteStateField(field.id)}>删除</button>
            </div>
        {/each}
    </div>
</div>

<style>
    .state-editor {
        display: flex;
        flex-direction: column;
    }

    button {
        margin-bottom: 1rem;
        padding: 0.5rem;
        cursor: pointer;
    }

    .state-fields {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }

    .state-field {
        display: flex;
        gap: 0.5rem;
        align-items: center;
        padding: 0.5rem;
        background-color: #f5f5f5;
        border-radius: 4px;
    }

    input, select {
        padding: 0.5rem;
        border: 1px solid #ccc;
        border-radius: 4px;
    }
</style>