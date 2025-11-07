import { createServer } from 'http';
import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

// 状态模板库
const stateTemplates = [
    {
        id: 'cart',
        name: '购物车',
        description: '购物车状态模型',
        code: `
import { $state } from 'svelte';

export const cart = $state({
    items: [],
    total: 0
});

// 添加商品到购物车
export function addToCart(item) {
    cart.items = [...cart.items, item];
    cart.total = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

// 从购物车移除商品
export function removeFromCart(itemId) {
    cart.items = cart.items.filter(item => item.id !== itemId);
    cart.total = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

// 更新商品数量
export function updateQuantity(itemId, quantity) {
    cart.items = cart.items.map(item => {
        if (item.id === itemId) {
            return { ...item, quantity };
        }
        return item;
    });
    cart.total = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
`
    },
    {
        id: 'user',
        name: '用户信息',
        description: '用户信息状态模型',
        code: `
import { $state } from 'svelte';

export const user = $state({
    id: null,
    name: '',
    email: '',
    isLoggedIn: false
});

// 登录
export function login(userData) {
    user.id = userData.id;
    user.name = userData.name;
    user.email = userData.email;
    user.isLoggedIn = true;
}

// 登出
export function logout() {
    user.id = null;
    user.name = '';
    user.email = '';
    user.isLoggedIn = false;
}
`
    },
    {
        id: 'counter',
        name: '计数器',
        description: '简单的计数器状态模型',
        code: `
import { $state } from 'svelte';

export const counter = $state(0);

export function increment() {
    counter++;
}

export function decrement() {
    counter--;
}

export function reset() {
    counter = 0;
}
`
    }
];

// 创建HTTP服务器
const server = createServer((req, res) => {
    // 设置CORS头
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // 处理OPTIONS请求
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    // API路由
    if (req.url === '/api/templates' && req.method === 'GET') {
        // 获取所有状态模板
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(stateTemplates));
        return;
    }

    if (req.url === '/api/templates' && req.method === 'POST') {
        // 创建新的状态模板
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            const template = JSON.parse(body);
            template.id = Date.now().toString();
            stateTemplates.push(template);
            res.writeHead(201, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(template));
        });
        return;
    }

    if (req.url?.startsWith('/api/templates/') && req.method === 'GET') {
        // 获取单个状态模板
        const id = req.url.split('/')[3];
        const template = stateTemplates.find(t => t.id === id);
        if (template) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(template));
        } else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Template not found' }));
        }
        return;
    }

    if (req.url === '/api/export' && req.method === 'POST') {
        // 导出状态配置代码
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            const config = JSON.parse(body);
            
            // 生成共享状态代码
            const stateCode = `
import { $state } from 'svelte';

export const sharedState = $state({
    ${config.stateFields.map(field => `${field.name}: ${JSON.stringify(field.value)}`).join(', ')}
});
`;
            
            // 生成组件代码
            const componentCodes = config.components.map(component => {
                const componentStateFields = config.stateFields.filter(field => component.stateFields.includes(field.id));
                return `
<script>
    import { sharedState } from './shared-state.js';
</script>

<div class="${component.name.toLowerCase()}">
    <h3>${component.name}</h3>
    ${componentStateFields.map(field => `
        <div>
            <label>${field.name}:</label>
            <input type="text" 
                   value="{sharedState.${field.name}}"
                   oninput="sharedState.${field.name} = this.value">
        </div>
    `).join('')}
</div>
`;
            });
            
            // 生成HTML入口文件
            const htmlCode = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Svelte 状态共享示例</title>
</head>
<body>
    ${componentCodes.map((code, index) => `<div id="app${index}"></div>`).join('')}
    
    <script type="module">
        ${componentCodes.map((code, index) => `
            import Component${index} from './Component${index}.svelte';
            new Component${index}({ target: document.getElementById('app${index}') });
        `).join('')}
    </script>
</body>
</html>
`;
            
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                sharedState: stateCode,
                components: componentCodes,
                html: htmlCode
            }));
        });
        return;
    }

    // 默认响应
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
});

// 启动服务器
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});