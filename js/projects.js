// 项目数据 - 在这里添加或修改你的项目
const projects = [
    {
        title: "项目一：智能任务管理器",
        description: "一款基于 AI 的智能任务管理工具，能够自动分类任务、预测完成时间，并与日历同步。",
        client: "个人项目",
        date: "2026",
        technologies: ["React", "TypeScript", "Node.js", "PostgreSQL"],
        liveUrl: "https://example.com/project1",
        githubUrl: "https://github.com/username/project1"
    },
    {
        title: "项目二：数据可视化仪表板",
        description: "实时数据可视化平台，支持多种图表类型，可自定义布局和导出报告。",
        client: "企业客户",
        date: "2025",
        technologies: ["Vue.js", "D3.js", "Python", "FastAPI"],
        liveUrl: "https://example.com/project2",
        githubUrl: "https://github.com/username/project2"
    },
    {
        title: "项目三：电商网站重构",
        description: "对现有电商平台进行全面重构，提升性能和用户体验，实现移动端优先设计。",
        client: "某电商平台",
        date: "2025",
        technologies: ["Next.js", "Tailwind CSS", "Stripe", "MongoDB"],
        liveUrl: "https://example.com/project3",
        githubUrl: "https://github.com/username/project3"
    },
    {
        title: "项目四：移动端健康追踪 App",
        description: "iOS 健康追踪应用，支持运动记录、饮食追踪和健康数据分析。",
        client: "创业团队",
        date: "2024",
        technologies: ["Swift", "SwiftUI", "HealthKit", "CloudKit"],
        liveUrl: "https://apps.apple.com/example/healthapp",
        githubUrl: null
    },
    {
        title: "项目五：AI 图像生成工具",
        description: "基于 Stable Diffusion 的图像生成工具，支持多种风格和自定义参数调节。",
        client: "个人项目",
        date: "2026",
        technologies: ["Python", "Gradio", "Stable Diffusion", "AWS"],
        liveUrl: "https://example.com/project5",
        githubUrl: "https://github.com/username/project5"
    },
    {
        title: "项目六：团队协作平台",
        description: "面向远程团队的协作平台，集成即时通讯、文件共享和项目看板功能。",
        client: "中型企业",
        date: "2024",
        technologies: ["React", "WebSocket", "Redis", "Docker"],
        liveUrl: "https://example.com/project6",
        githubUrl: null
    }
];

// 渲染项目卡片
function renderProjects() {
    const grid = document.getElementById('projects-grid');
    
    projects.forEach((project, index) => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.style.animationDelay = `${index * 0.1}s`;
        
        const techTags = project.technologies
            .map(tech => `<span class="tech-tag">${tech}</span>`)
            .join('');
        
        const links = [];
        if (project.liveUrl) {
            links.push(`<a href="${project.liveUrl}" target="_blank" class="project-link">查看演示</a>`);
        }
        if (project.githubUrl) {
            links.push(`<a href="${project.githubUrl}" target="_blank" class="project-link secondary">GitHub</a>`);
        }
        
        card.innerHTML = `
            <div class="project-header">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
            </div>
            <div class="project-body">
                <div class="project-meta">
                    <div class="meta-item">
                        <span class="label">客户：</span>
                        <span>${project.client}</span>
                    </div>
                    <div class="meta-item">
                        <span class="label">时间：</span>
                        <span>${project.date}</span>
                    </div>
                </div>
                <div class="tech-stack">${techTags}</div>
                <div class="project-links">${links.join('')}</div>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

// 页面加载完成后渲染项目
document.addEventListener('DOMContentLoaded', renderProjects);
