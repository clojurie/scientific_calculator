import { getInitialState } from './useCalculatorStorage';
import { useCalculatorConversion } from './useCalculatorConversion';
import { useCalculatorInput } from './useCalculatorInput';
import { useCalculatorMemory } from './useCalculatorMemory';
import { useCalculatorOperations } from './useCalculatorOperations';
import { useCalculatorState } from './useCalculatorState';
import { useCalculatorStorage } from './useCalculatorStorage';
import { useEffect } from 'react';

export type BaseMode = 'decimal' | 'binary' | 'octal' | 'hexadecimal';

export const useCalculator = () => {
  const { state, setState } = useCalculatorState();
  
  // 从本地存储加载初始状态 - 只在组件挂载时执行一次
  useEffect(() => {
    const initialState = getInitialState();
    if (initialState.currentValue !== '0') {
      setState(initialState);
    }
  }, []); // 移除 setState 依赖，避免无限循环

  // 使用各个功能hook
  const { clearStorage } = useCalculatorStorage(state);
  const { convertToDecimal, convertFromDecimal, getValidChars } = useCalculatorConversion();
  const { performScientific, performOperation, calculate } = useCalculatorOperations(
    state, setState, convertToDecimal, convertFromDecimal
  );
  const { memoryRecall, memoryStore, memoryAdd, memoryClear } = useCalculatorMemory(
    state, setState, convertToDecimal, convertFromDecimal
  );
  const { inputDigit, inputDecimal, clear, backspace, setBaseMode } = useCalculatorInput(
    state, setState, convertToDecimal, convertFromDecimal, getValidChars
  );

  // 增强的清除存储函数
  const enhancedClearStorage = () => {
    clearStorage();
    setState({
      currentValue: '0',
      previousValue: '',
      operator: null,
      isWaitingForOperand: false,
      memory: 0,
      baseMode: 'decimal',
      isRadians: true,
    });
  };

  return {
    currentValue: state.currentValue,
    previousValue: state.previousValue,
    operator: state.operator,
    memory: state.memory,
    baseMode: state.baseMode as BaseMode,
    isRadians: state.isRadians,
    inputDigit,
    inputDecimal,
    clear,  // 直接使用clear函数
    backspace,
    performOperation,
    performScientific,
    calculate,
    setBaseMode,
    memoryStore,
    memoryRecall,
    memoryClear,
    memoryAdd,
    clearStorage: enhancedClearStorage,
  };
};