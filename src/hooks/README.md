# 科学计算器 Hooks 重构文档

## 重构概述

原始的单体 `useCalculator.ts` 文件已被重构为6个功能独立的hooks，每个hook负责特定的功能模块。

## 文件结构

### 1. useCalculatorState.ts
**功能**: 状态管理
- 定义 `CalculatorState` 接口
- 提供基础状态管理hook
- 包含计算器所有状态字段的初始值设置

### 2. useCalculatorStorage.ts
**功能**: 本地存储管理
- `getInitialState()`: 从localStorage加载初始状态
- `useCalculatorStorage()`: 自动保存状态到localStorage
- 提供清除存储功能

### 3. useCalculatorConversion.ts
**功能**: 进制转换
- `convertToDecimal()`: 将任意进制转换为十进制
- `convertFromDecimal()`: 将十进制转换为任意进制
- `getValidChars()`: 获取当前进制允许输入的字符

### 4. useCalculatorOperations.ts
**功能**: 计算操作
- `performScientific()`: 科学计算函数（三角函数、双曲函数等）
- `performOperation()`: 基础运算（加减乘除等）
- `calculate()`: 计算最终结果

### 5. useCalculatorMemory.ts
**功能**: 内存操作
- `memoryRecall()`: 从内存召回数值
- `memoryStore()`: 存储当前值到内存
- `memoryAdd()`: 将当前值加到内存
- `memoryClear()`: 清除内存

### 6. useCalculatorInput.ts
**功能**: 输入处理
- `inputDigit()`: 输入数字
- `inputDecimal()`: 输入小数点
- `clear()`: 清除当前计算
- `backspace()`: 退格删除
- `setBaseMode()`: 切换进制模式

### 7. useCalculator.ts (主hook)
**功能**: 统一入口
- 整合所有子hooks
- 提供统一的API接口
- 保持向后兼容性

## 使用示例

```typescript
// 在主组件中使用
const {
  currentValue,
  previousValue,
  operator,
  memory,
  baseMode,
  isRadians,
  inputDigit,
  inputDecimal,
  clear,
  backspace,
  performOperation,
  performScientific,
  calculate,
  setBaseMode,
  memoryStore,
  memoryRecall,
  memoryClear,
  memoryAdd,
  clearStorage,
} = useCalculator();
```

## 重构优势

1. **单一职责原则**: 每个hook只负责一个功能模块
2. **代码复用**: 功能模块可以独立使用
3. **可测试性**: 每个功能可以单独测试
4. **可维护性**: 修改特定功能不会影响其他模块
5. **类型安全**: 完整的TypeScript支持

## 本地存储功能

重构后的计算器仍保持完整的本地存储功能：
- 自动保存所有计算状态到localStorage
- 页面刷新后自动恢复状态
- CLS按钮清除存储并重置计算器
- 存储键名: `calculator-state`