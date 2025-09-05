# 科学计算器项目

## 项目概述

请帮我创建一个基于 React + TypeScript 的现代化科学计算器项目，采用模块化 Hook 架构，支持多种进制转换、科学计算、主题切换等功能。

## 技术栈要求

- **前端框架**: React 19 + TypeScript
- **样式系统**: TailwindCSS v4 + CSS 变量主题
- **构建工具**: Vite
- **状态管理**: React Hooks (useState, useEffect, useCallback)
- **测试框架**: Vitest + React Testing Library
- **代码规范**: ESLint + TypeScript 严格模式

## 核心功能需求

### 1. 基础计算功能
- 四则运算：加、减、乘、除
- 小数支持：十进制模式下的浮点运算
- 清除功能：C 按钮一键清除当前计算
- 退格功能：← 按钮删除最后一位

### 2. 进制转换系统
- 支持进制：十进制、二进制、八进制、十六进制
- 自动转换：切换进制时自动转换当前数值
- 输入验证：根据当前进制限制有效输入字符

### 3. 科学计算功能
- 三角函数：sin, cos, tan, asin, acos, atan
- 双曲函数：sinh, cosh, tanh
- 对数运算：log, ln
- 幂运算：平方、立方、任意次方
- 常数：π, e
- 角度模式：弧度/角度切换
- 阶乘运算

### 4. 内存管理
- 内存操作：MC (清除), MR (读取), M+ (累加), MS (存储)
- 本地存储：自动保存计算器状态
- 状态清除：一键清除所有本地存储数据

### 5. 主题系统
- 双主题支持：深色主题（默认）、浅色主题
- 平滑过渡：CSS 变量实现的主题切换动画
- 持久化：主题偏好本地存储

### 6. 响应式设计
- 移动适配：支持各种屏幕尺寸
- 触控优化：按钮悬停和点击效果
- 网格布局：灵活的计算器布局

## 架构设计要求

### 模块化 Hook 架构

请将计算器功能拆分为以下 7 个独立的 Hooks：

#### 1. useCalculatorState.ts
- 定义 `CalculatorState` 接口
- 提供基础状态管理 hook
- 包含计算器所有状态字段的初始值设置

#### 2. useCalculatorStorage.ts
- `getInitialState()`: 从 localStorage 加载初始状态
- `useCalculatorStorage()`: 自动保存状态到 localStorage
- 提供清除存储功能

#### 3. useCalculatorConversion.ts
- `convertToDecimal()`: 将任意进制转换为十进制
- `convertFromDecimal()`: 将十进制转换为任意进制
- `getValidChars()`: 获取当前进制允许输入的字符

#### 4. useCalculatorOperations.ts
- `performScientific()`: 科学计算函数
- `performOperation()`: 基础运算（加减乘除等）
- `calculate()`: 计算最终结果

#### 5. useCalculatorMemory.ts
- `memoryRecall()`: 从内存召回数值
- `memoryStore()`: 存储当前值到内存
- `memoryAdd()`: 将当前值加到内存
- `memoryClear()`: 清除内存

#### 6. useCalculatorInput.ts
- `inputDigit()`: 输入数字
- `inputDecimal()`: 输入小数点
- `clear()`: 清除当前计算
- `backspace()`: 退格删除
- `setBaseMode()`: 切换进制模式

#### 7. useCalculator.ts (主 hook)
- 整合所有子 hooks
- 提供统一的 API 接口
- 保持向后兼容性

## 组件设计要求

### 主要组件
1. **ScientificCalculator.tsx**: 主计算器组件
2. **CalculatorDisplay.tsx**: 显示屏组件
3. **NumberPad.tsx**: 数字键盘
4. **ScientificFunctions.tsx**: 科学函数面板
5. **BaseModeControls.tsx**: 进制切换控件
6. **MemoryControls.tsx**: 内存操作控件
7. **ThemeToggle.tsx**: 主题切换按钮

### 布局要求
- 标准计算器布局（4x5 网格）
- 科学函数面板（可折叠）
- 进制切换按钮组
- 内存操作按钮组
- 主题切换按钮

## 状态管理要求

### CalculatorState 接口
```typescript
interface CalculatorState {
  currentValue: string;
  previousValue: string;
  operator: string | null;
  isWaitingForOperand: boolean;
  memory: number;
  baseMode: 'decimal' | 'binary' | 'octal' | 'hexadecimal';
  isRadians: boolean;
}
```

### 状态管理原则
- 使用函数式状态更新：`setState(prev => newState)`
- 避免在依赖数组中直接使用 `state` 对象
- 使用 `useCallback` 缓存函数引用
- 每个 Hook 只负责单一功能

## 样式设计要求

### CSS 变量主题
```css
:root {
  --color-background: #0f172a;
  --color-surface: #1e293b;
  --color-text: #ffffff;
  --color-primary: #3b82f6;
  --color-secondary: #64748b;
  --color-accent: #f59e0b;
  --color-danger: #ef4444;
  --color-success: #10b981;
}
```

### 响应式设计
- 移动端优先设计
- 使用 TailwindCSS 工具类
- 按钮悬停和点击效果
- 平滑的过渡动画

## 测试要求

### 单元测试
- 每个 Hook 都需要对应的单元测试
- 使用 `@testing-library/react` 进行 Hook 测试
- 测试覆盖所有主要功能和边界情况
- 所有测试必须通过

### 测试用例示例
```typescript
describe('useCalculator Integration Tests', () => {
  it('should perform basic addition', () => {
    // 测试 5 + 3 = 8
  });
  
  it('should perform scientific square root', () => {
    // 测试 √9 = 3
  });
  
  it('should handle memory store and recall', () => {
    // 测试内存存储和召回
  });
});
```

## 性能优化要求

- 使用 React.memo 避免不必要的重渲染
- 使用 useCallback 缓存函数引用
- 合理拆分状态减少重渲染范围
- 使用 CSS 变量减少样式重计算
- 使用函数式状态更新避免闭包陷阱

## 代码质量要求

- TypeScript 严格模式
- ESLint 代码规范检查
- 所有 TypeScript 错误必须修复
- 所有 ESLint 警告必须处理
- 项目必须能够正常构建

## 项目结构要求

```
src/
├── components/          # React 组件
│   ├── ScientificCalculator.tsx
│   ├── CalculatorDisplay.tsx
│   ├── NumberPad.tsx
│   ├── ScientificFunctions.tsx
│   ├── BaseModeControls.tsx
│   ├── MemoryControls.tsx
│   └── ThemeToggle.tsx
├── hooks/               # 自定义 Hooks
│   ├── useCalculator.ts
│   ├── useCalculatorState.ts
│   ├── useCalculatorInput.ts
│   ├── useCalculatorOperations.ts
│   ├── useCalculatorConversion.ts
│   ├── useCalculatorMemory.ts
│   ├── useCalculatorStorage.ts
│   ├── useTheme.ts
│   └── __tests__/      # Hook 单元测试
├── styles/              # 样式文件
│   ├── index.css
│   └── styles.css
└── App.tsx              # 应用入口
```

## 开发流程要求

1. 创建项目基础结构
2. 实现状态管理 Hooks
3. 实现计算逻辑 Hooks
4. 实现 UI 组件
5. 添加单元测试
6. 修复所有 TypeScript 和 ESLint 错误
7. 确保项目能够正常构建和运行

## 特殊要求

### 闭包陷阱修复
- 必须使用函数式状态更新避免 React Hook 闭包陷阱
- 示例：`setState(prev => ({ ...prev, newValue }))`

### 本地存储
- 自动保存计算器状态到 localStorage
- 页面刷新后自动恢复状态
- 提供清除存储功能

### 进制转换
- 支持二进制、八进制、十进制、十六进制
- 切换进制时自动转换当前数值
- 根据进制限制输入字符

### 科学计算
- 科学函数仅在十进制模式下可用
- 支持弧度/角度模式切换
- 包含完整的三角函数、对数函数、幂函数

## 验收标准

1. ✅ 所有基础计算功能正常工作
2. ✅ 进制转换功能完整
3. ✅ 科学计算功能完整
4. ✅ 内存管理功能完整
5. ✅ 主题切换功能正常
6. ✅ 响应式设计适配移动端
7. ✅ 所有单元测试通过
8. ✅ 项目能够正常构建
9. ✅ 代码质量符合规范
10. ✅ 性能优化到位

## 注意事项

- 请确保所有功能都经过充分测试
- 代码必须符合 TypeScript 严格模式要求
- 遵循 React Hooks 最佳实践
- 注意处理边界情况和错误状态
- 保持代码的可读性和可维护性

请按照以上要求创建完整的科学计算器项目，确保所有功能正常工作，代码质量高，测试覆盖完整。
