import { createServer } from 'http';
import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

// 路由配置存储
let routeConfigs = [];

// 版本管理
let versions = [];

// 创建HTTP服务器
const server = createServer((req, res) => {
    // 设置CORS头
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // 处理OPTIONS请求
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    // API路由
    // 获取所有路由配置
    if (req.url === '/api/routes' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(routeConfigs));
        return;
    }

    // 创建新路由配置
    if (req.url === '/api/routes' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            const config = JSON.parse(body);
            config.id = Date.now().toString();
            config.createdAt = new Date().toISOString();
            config.updatedAt = new Date().toISOString();
            routeConfigs.push(config);
            
            // 创建版本
            const version = {
                id: Date.now().toString(),
                routeConfigId: config.id,
                version: 1,
                data: config,
                createdAt: new Date().toISOString()
            };
            versions.push(version);
            
            res.writeHead(201, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(config));
        });
        return;
    }

    // 获取单个路由配置
    if (req.url?.startsWith('/api/routes/') && req.method === 'GET') {
        const id = req.url.split('/')[3];
        const config = routeConfigs.find(c => c.id === id);
        if (config) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(config));
        } else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Route config not found' }));
        }
        return;
    }

    // 更新路由配置
    if (req.url?.startsWith('/api/routes/') && req.method === 'PUT') {
        const id = req.url.split('/')[3];
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            const updatedConfig = JSON.parse(body);
            const index = routeConfigs.findIndex(c => c.id === id);
            if (index !== -1) {
                const oldConfig = routeConfigs[index];
                updatedConfig.id = id;
                updatedConfig.createdAt = oldConfig.createdAt;
                updatedConfig.updatedAt = new Date().toISOString();
                routeConfigs[index] = updatedConfig;
                
                // 创建新版本
                const version = {
                    id: Date.now().toString(),
                    routeConfigId: id,
                    version: oldConfig.version ? oldConfig.version + 1 : 2,
                    data: updatedConfig,
                    createdAt: new Date().toISOString()
                };
                versions.push(version);
                
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(updatedConfig));
            } else {
                res.writeHead(404, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Route config not found' }));
            }
        });
        return;
    }

    // 删除路由配置
    if (req.url?.startsWith('/api/routes/') && req.method === 'DELETE') {
        const id = req.url.split('/')[3];
        routeConfigs = routeConfigs.filter(c => c.id !== id);
        versions = versions.filter(v => v.routeConfigId !== id);
        res.writeHead(204);
        res.end();
        return;
    }

    // 获取路由配置版本
    if (req.url?.startsWith('/api/routes/') && req.url?.endsWith('/versions') && req.method === 'GET') {
        const id = req.url.split('/')[3];
        const routeVersions = versions.filter(v => v.routeConfigId === id);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(routeVersions));
        return;
    }

    // 路由冲突检测
    if (req.url === '/api/routes/conflict' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            const { routeConfig, projectId } = JSON.parse(body);
            
            // 简单的冲突检测：检查路径是否重复
            const conflicts = routeConfigs
                .filter(c => c.projectId === projectId)
                .filter(c => c.id !== routeConfig.id)
                .filter(c => c.path === routeConfig.path);
            
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ conflicts }));
        });
        return;
    }

    // 默认响应
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
});

// 启动服务器
const PORT = 3001;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});