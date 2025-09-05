# 主题切换功能指南

本项目已增加亮色和暗色主题切换功能，用户可以通过右上角的太阳/月亮图标按钮在两种主题间切换。

## 功能特点

### 1. 自动检测
- 首次加载时会自动检测系统主题偏好
- 如果用户之前设置过主题，会优先使用本地存储的设置

### 2. 持久化存储
- 主题选择会保存在浏览器的localStorage中
- 下次访问时会记住用户的主题偏好

### 3. 平滑过渡
- 主题切换时有平滑的颜色过渡动画
- 过渡时间为300毫秒，提供良好的视觉体验

## 主题颜色方案

### 暗色主题（默认）
- 背景：深灰色系（slate-900, slate-800）
- 按钮：深色背景配白色文字
- 强调色：蓝色、绿色、红色等标准色彩

### 亮色主题
- 背景：白色系（light-bg: #ffffff）
- 表面：浅灰色系（light-surface: #f8fafc）
- 文字：深色文字（light-text: #1e293b）
- 强调色：保持蓝色、绿色、红色等标准色彩

## 技术实现

### 核心文件
- `useTheme.ts` - 主题管理hook
- `ThemeToggle.tsx` - 主题切换按钮组件
- `styles.css` - 主题样式定义

### 样式类
使用Tailwind CSS的dark:前缀实现主题切换，例如：
- `bg-slate-900 dark:bg-light-bg`
- `text-white dark:text-light-text`
- `transition-colors duration-300`

## 使用方法

1. **自动切换**：点击右上角的太阳/月亮图标
2. **键盘快捷键**：暂无（可扩展）
3. **系统跟随**：会根据系统主题自动切换

## 组件支持

所有子组件都已更新支持主题切换：
- CalculatorDisplay
- BaseModeControls
- MemoryControls
- ScientificFunctions
- NumberPad

主题切换功能已完全集成，可通过 http://localhost:5173/ 测试使用。