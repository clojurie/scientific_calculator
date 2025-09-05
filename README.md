# 科学计算器

一个基于React和TypeScript的现代化科学计算器，支持多种进制转换、科学计算、主题切换等功能。经过全面重构，采用模块化Hook架构，提供更好的代码组织和可维护性。

## 📋 更新日志

### v2.0.0 - 架构重构版本
- ✅ **模块化重构**：将单体Hook拆分为6个功能独立的hooks
- ✅ **测试完善**：添加完整的单元测试覆盖，所有测试通过
- ✅ **性能优化**：修复React Hook闭包陷阱，使用函数式状态更新
- ✅ **代码质量**：修复所有TypeScript错误和ESLint警告
- ✅ **构建优化**：项目可正常构建和部署
- ✅ **文档完善**：更新完整的架构文档和开发指南

### 主要改进
- 修复了基本运算、科学函数、内存功能的逻辑错误
- 解决了状态管理和依赖项问题
- 优化了代码结构和可维护性
- 提高了测试覆盖率和代码质量

## 🚀 功能特性

### 基础计算功能
- **四则运算**：加、减、乘、除
- **小数支持**：十进制模式下的浮点运算
- **清除功能**：C按钮一键清除当前计算
- **退格功能**：←按钮删除最后一位

### 进制转换系统
- **支持进制**：
  - 十进制 (Decimal)
  - 二进制 (Binary)
  - 八进制 (Octal)
  - 十六进制 (Hexadecimal)
- **自动转换**：切换进制时自动转换当前数值
- **输入验证**：根据当前进制限制有效输入字符

### 科学计算功能
- **三角函数**：sin, cos, tan, asin, acos, atan
- **对数运算**：log, ln
- **幂运算**：平方、立方、任意次方
- **常数**：π, e
- **角度模式**：弧度/角度切换

### 内存管理
- **内存操作**：MC (清除), MR (读取), M+ (累加), MS (存储)
- **本地存储**：自动保存计算器状态
- **状态清除**：一键清除所有本地存储数据

### 主题系统
- **双主题支持**：
  - 深色主题（默认）
  - 浅色主题
- **平滑过渡**：CSS变量实现的主题切换动画
- **持久化**：主题偏好本地存储

### 响应式设计
- **移动适配**：支持各种屏幕尺寸
- **触控优化**：按钮悬停和点击效果
- **网格布局**：灵活的计算器布局

## 🛠️ 技术栈

- **前端框架**：React 19 + TypeScript
- **样式系统**：TailwindCSS v4 + CSS变量主题
- **构建工具**：Vite
- **状态管理**：React Hooks (useState, useEffect, useCallback)
- **代码规范**：ESLint + TypeScript严格模式
- **测试框架**：Vitest + React Testing Library
- **架构模式**：模块化Hook架构

## 📁 项目结构

```
src/
├── components/          # React组件
│   ├── ScientificCalculator.tsx  # 主计算器组件
│   ├── CalculatorDisplay.tsx    # 显示屏组件
│   ├── NumberPad.tsx           # 数字键盘
│   ├── ScientificFunctions.tsx # 科学函数面板
│   ├── BaseModeControls.tsx    # 进制切换控件
│   ├── MemoryControls.tsx      # 内存操作控件
│   ├── ThemeToggle.tsx         # 主题切换按钮
│   └── THEME_GUIDE.md          # 主题开发指南
├── hooks/               # 自定义Hooks (模块化架构)
│   ├── useCalculator.ts        # 主计算器Hook (统一入口)
│   ├── useCalculatorState.ts   # 状态管理
│   ├── useCalculatorInput.ts   # 输入处理
│   ├── useCalculatorOperations.ts # 运算逻辑
│   ├── useCalculatorConversion.ts # 进制转换
│   ├── useCalculatorMemory.ts     # 内存管理
│   ├── useCalculatorStorage.ts    # 本地存储
│   ├── useTheme.ts              # 主题管理
│   └── __tests__/              # Hook单元测试
│       ├── useCalculator.test.ts
│       ├── useCalculatorState.test.ts
│       ├── useCalculatorInput.test.ts
│       ├── useCalculatorOperations.test.ts
│       ├── useCalculatorConversion.test.ts
│       ├── useCalculatorMemory.test.ts
│       └── useCalculatorStorage.test.ts
├── styles/              # 样式文件
│   ├── index.css        # 主样式文件
│   └── styles.css       # 组件样式
└── App.tsx              # 应用入口
```

## 🏗️ 架构设计

### 模块化Hook架构

项目采用模块化Hook架构，将原始的单体`useCalculator.ts`重构为6个功能独立的hooks：

#### 1. useCalculatorState.ts
**功能**: 状态管理
- 定义 `CalculatorState` 接口
- 提供基础状态管理hook
- 包含计算器所有状态字段的初始值设置

#### 2. useCalculatorStorage.ts
**功能**: 本地存储管理
- `getInitialState()`: 从localStorage加载初始状态
- `useCalculatorStorage()`: 自动保存状态到localStorage
- 提供清除存储功能

#### 3. useCalculatorConversion.ts
**功能**: 进制转换
- `convertToDecimal()`: 将任意进制转换为十进制
- `convertFromDecimal()`: 将十进制转换为任意进制
- `getValidChars()`: 获取当前进制允许输入的字符

#### 4. useCalculatorOperations.ts
**功能**: 计算操作
- `performScientific()`: 科学计算函数（三角函数、双曲函数等）
- `performOperation()`: 基础运算（加减乘除等）
- `calculate()`: 计算最终结果

#### 5. useCalculatorMemory.ts
**功能**: 内存操作
- `memoryRecall()`: 从内存召回数值
- `memoryStore()`: 存储当前值到内存
- `memoryAdd()`: 将当前值加到内存
- `memoryClear()`: 清除内存

#### 6. useCalculatorInput.ts
**功能**: 输入处理
- `inputDigit()`: 输入数字
- `inputDecimal()`: 输入小数点
- `clear()`: 清除当前计算
- `backspace()`: 退格删除
- `setBaseMode()`: 切换进制模式

#### 7. useCalculator.ts (主hook)
**功能**: 统一入口
- 整合所有子hooks
- 提供统一的API接口
- 保持向后兼容性

### 架构优势

1. **单一职责原则**: 每个hook只负责一个功能模块
2. **代码复用**: 功能模块可以独立使用
3. **可测试性**: 每个功能可以单独测试
4. **可维护性**: 修改特定功能不会影响其他模块
5. **类型安全**: 完整的TypeScript支持
6. **性能优化**: 使用函数式状态更新避免闭包陷阱

## 🎯 使用指南

### 基础操作
1. **数字输入**：点击数字按钮输入数值
2. **运算操作**：点击运算符按钮进行计算
3. **结果显示**：点击"="查看计算结果
4. **清除计算**：点击"C"清除当前计算

### 进制转换
1. 点击进制切换按钮（DEC/BIN/OCT/HEX）
2. 当前数值会自动转换为目标进制
3. 输入将限制为当前进制的有效字符

### 科学计算
1. **三角函数**：仅在十进制模式下可用
2. **角度模式**：点击RAD/DEG切换弧度/角度
3. **科学函数**：点击对应函数按钮直接计算

### 内存操作
- **MC**：清除内存值
- **MR**：读取内存值到当前显示
- **M+**：将当前值加到内存
- **MS**：将当前值存入内存

### 主题切换
- 点击右上角的主题切换按钮
- 在深色/浅色主题间切换

## 🔧 开发提示

### 添加新功能
1. **新运算**：在`useCalculatorOperations.ts`中添加
2. **新进制**：扩展`BaseMode`类型和相关转换逻辑
3. **新主题**：参考`THEME_GUIDE.md`添加主题配置

### 状态管理
- 使用`useCalculatorState.ts`统一管理计算器状态
- 通过`useCalculatorStorage.ts`实现状态持久化
- 使用`useCallback`优化性能
- **重要**：使用函数式状态更新避免闭包陷阱

### 样式系统
- CSS变量定义主题颜色
- TailwindCSS工具类快速布局
- 响应式断点适配移动端

### Hook开发规范
- 每个Hook只负责单一功能
- 使用`useCallback`缓存函数引用
- 使用函数式状态更新：`setState(prev => newState)`
- 避免在依赖数组中直接使用`state`对象

### 测试开发
- 每个Hook都有对应的单元测试
- 使用`@testing-library/react`进行Hook测试
- 测试覆盖所有主要功能和边界情况

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 开发环境
```bash
npm run dev
```

### 生产构建
```bash
npm run build
```

### 代码检查
```bash
npm run lint
```

### 运行测试
```bash
# 运行所有测试
npm run test

# 运行特定测试文件
npm run test -- src/hooks/__tests__/useCalculator.test.ts

# 运行测试并生成覆盖率报告
npm run test -- --coverage
```

## 🐛 已修复问题与解决方案

### ✅ 计算器运算逻辑错误 (已修复)
**问题**：基本运算、科学函数、内存功能测试失败
**原因**：React Hook闭包陷阱导致状态更新异常
**解决**：使用函数式状态更新 `setState(prev => newState)` 替代直接依赖state

### ✅ 状态管理问题 (已修复)
**问题**：useEffect依赖项导致无限循环
**原因**：setState函数被包含在依赖数组中
**解决**：移除setState依赖，使用空依赖数组

### ✅ 类型导入问题 (已修复)
**问题**：TypeScript严格模式下类型导入错误
**原因**：未使用type-only导入
**解决**：使用 `import type` 语法导入类型

### ✅ 未使用变量警告 (已修复)
**问题**：构建时出现未使用变量和函数的警告
**原因**：重构后遗留的未使用代码
**解决**：清理所有未使用的变量、函数和导入

### 主题切换延迟
**问题**：主题切换动画不流畅
**原因**：CSS过渡设置不当
**解决**：检查CSS变量和transition属性配置

## 📊 性能优化

- **组件优化**：使用React.memo避免不必要的重渲染
- **Hook优化**：使用useCallback缓存函数引用
- **状态优化**：合理拆分状态减少重渲染范围
- **样式优化**：使用CSS变量减少样式重计算
- **架构优化**：模块化Hook架构提高代码复用性
- **闭包优化**：使用函数式状态更新避免闭包陷阱
- **依赖优化**：精确控制useCallback和useEffect的依赖项

## 🎨 主题定制

### 添加新主题
1. 在`index.css`中定义新的CSS变量
2. 在`useTheme.ts`中添加主题切换逻辑
3. 更新`ThemeToggle.tsx`添加切换按钮

### 颜色变量
```css
:root {
  --color-background: #0f172a;
  --color-surface: #1e293b;
  --color-text: #ffffff;
  /* 更多颜色变量... */
}
```

## 🤝 贡献指南

1. Fork项目
2. 创建功能分支
3. 提交代码前运行lint检查
4. 添加测试用例（每个Hook都需要对应测试）
5. 确保所有测试通过
6. 提交Pull Request

### 开发流程
```bash
# 1. 安装依赖
npm install

# 2. 运行测试确保环境正常
npm run test

# 3. 开发新功能
# 4. 添加测试用例
# 5. 运行测试
npm run test

# 6. 代码检查
npm run lint

# 7. 构建验证
npm run build
```

## 📄 许可证

MIT License - 详见LICENSE文件