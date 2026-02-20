# 🐢 龟兔赛跑 🐰

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

**一个完整的HTML5游戏，包含难度选择、成就系统、智能AI对手**

[在线试玩](#) · [报告问题](../../issues) · [功能建议](../../issues)

</div>

---

## 📸 游戏截图

![游戏界面](screenshots/1-initial.png)
![难度选择](screenshots/2-selected-turtle.png)
![成就系统](screenshots/3-start-game.png)

---

## ✨ 功能特性

### 🎮 完整的游戏系统

- **3个难度级别** - 简单/普通/困难，适应不同玩家
- **智能AI兔子** - 随机睡觉机制，醒来后追击
- **计时系统** - 0.1秒精度，实时显示
- **统计系统** - 总局数、胜率、最佳时间

### 🏆 成就系统（8个成就）

| 成就 | 图标 | 解锁条件 |
|------|------|----------|
| 首次获胜 | 🏆 | 赢得第一场比赛 |
| 速度之星 | ⚡ | 30秒内获胜 |
| 坚持不懈 | 🐢 | 选择乌龟获胜 |
| 完美胜利 | 🎯 | 20步内获胜 |
| 连胜大师 | 🔥 | 连续获胜3场 |
| 逆风翻盘 | 💪 | 落后后获胜 |
| 困难征服者 | 👑 | 困难模式获胜 |
| 极速恶魔 | 🚀 | 20秒内获胜 |

### 🎨 精美的视觉效果

- 游戏机风格UI
- Confetti庆祝动画
- 弹性缓动效果
- 动态背景滚动
- 响应式设计

### 💾 数据持久化

- LocalStorage本地存储
- 自动保存游戏进度
- 跨会话数据持久化
- 成就进度保存

---

## 🚀 快速开始

### 在线试玩

访问游戏页面，选择难度，点击开始，按空格键前进！

### 本地运行

```bash
# 克隆仓库
git clone https://github.com/zbxffly/turtle-rabbit-race.git

# 进入目录
cd turtle-rabbit-race

# 直接打开
open index.html

# 或启动本地服务器
python3 -m http.server 8000
```

访问 http://localhost:8000

---

## 🎯 游戏玩法

1. **选择难度** - 简单/普通/困难
2. **开始比赛** - 点击"开始比赛"按钮
3. **选择角色** - 乌龟（稳）或兔子（快）
4. **前进** - 按空格键或点击"前进"按钮
5. **获胜** - 先到终点者胜
6. **解锁成就** - 完成挑战解锁成就

---

## 📊 技术栈

- **HTML5** - 语义化标签
- **CSS3** - 动画、Grid、Flexbox
- **JavaScript ES6+** - 模块化、箭头函数
- **LocalStorage** - 数据持久化

---

## 🎯 项目特色

### 性能优化
- ✅ `requestAnimationFrame` 批量DOM操作
- ✅ `will-change` 属性提示
- ✅ 避免layout thrashing
- ✅ 60fps流畅动画

### 可访问性
- ✅ WCAG 2.1 AA级标准
- ✅ 语义化HTML
- ✅ 完整ARIA标签
- ✅ 键盘/触摸支持

### 代码质量
- ✅ 应用Vercel Web Interface Guidelines
- ✅ 模块化架构
- ✅ 响应式设计
- ✅ 跨浏览器兼容

---

## 📁 项目结构

```
turtle-rabbit-race/
├── index.html              # 游戏主文件
├── README.md               # 项目说明
├── CHANGELOG.md            # 更新日志
├── LICENSE                 # MIT许可证
├── FINAL_REPORT.md         # 开发报告
├── FULL_GAME_PLAN.md       # 开发计划
├── PHASE1_COMPLETE.md      # Phase 1报告
├── DESIGN_UPGRADE_PLAN.md  # 设计升级计划
├── GITHUB_RELEASE_GUIDE.md # 发布指南
└── screenshots/            # 游戏截图
```

---

## 🔮 未来计划

### v1.1.0
- [ ] 音效系统
- [ ] 背景音乐
- [ ] 在线排行榜
- [ ] 更多成就

### v1.2.0
- [ ] 多人对战模式
- [ ] 更多赛道
- [ ] 角色皮肤
- [ ] 自定义模式

---

## 🤝 贡献指南

欢迎提交Issue和Pull Request！

1. Fork本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启Pull Request

---

## 📝 更新日志

查看 [CHANGELOG.md](CHANGELOG.md) 了解版本更新详情。

---

## 👥 作者

**小龙虾** 🦞

- GitHub: [@zbxffly](https://github.com/zbxffly)

---

## 📜 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

---

## 🙏 致谢

感谢所有为本项目提供反馈和建议的朋友！

---

<div align="center">

**如果觉得这个项目不错，请给个⭐️支持一下！**

Made with ❤️ by 小龙虾 🦞

</div>
