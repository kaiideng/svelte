<script>
    import { stateData, components } from '../App.svelte';

    // 添加组件
    function addComponent() {
        const id = Date.now();
        components.push({
            id: id,
            name: `Component${id}`,
            stateFields: []
        });
    }

    // 更新组件
    function updateComponent(id, property, value) {
        const component = components.find(c => c.id === id);
        if (component) {
            component[property] = value;
        }
    }

    // 关联/取消关联状态字段
    function toggleStateField(componentId, fieldId) {
        const component = components.find(c => c.id === componentId);
        if (component) {
            const index = component.stateFields.indexOf(fieldId);
            if (index !== -1) {
                component.stateFields.splice(index, 1);
            } else {
                component.stateFields.push(fieldId);
            }
        }
    }

    // 删除组件
    function deleteComponent(id) {
        const index = components.findIndex(c => c.id === id);
        if (index !== -1) {
            components.splice(index, 1);
        }
    }
</script>

<div class="component-list">
    <button on:click={addComponent}>添加组件</button>
    
    <div class="components">
        {#each components as component}
            <div class="component">
                <input 
                    type="text" 
                    value={component.name} 
                    on:change={(e) => updateComponent(component.id, 'name', e.target.value)}
                    placeholder="组件名"
                />
                
                <div class="state-fields">
                    <h4>关联状态字段:</h4>
                    {#each stateData as field}
                        <label>
                            <input 
                                type="checkbox" 
                                checked={component.stateFields.includes(field.id)}
                                on:change={() => toggleStateField(component.id, field.id)}
                            />
                            {field.name}
                        </label>
                    {/each}
                </div>
                
                <button on:click={() => deleteComponent(component.id)}>删除</button>
            </div>
        {/each}
    </div>
</div>

<style>
    .component-list {
        display: flex;
        flex-direction: column;
    }

    button {
        margin-bottom: 1rem;
        padding: 0.5rem;
        cursor: pointer;
    }

    .components {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    .component {
        padding: 1rem;
        background-color: #f5f5f5;
        border-radius: 4px;
    }

    .state-fields {
        margin-top: 0.5rem;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }

    input, select {
        padding: 0.5rem;
        border: 1px solid #ccc;
        border-radius: 4px;
    }
</style>