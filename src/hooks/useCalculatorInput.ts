import { useCallback } from 'react';
import type { CalculatorState } from './useCalculatorState';

export const useCalculatorInput = (
  state: CalculatorState,
  setState: React.Dispatch<React.SetStateAction<CalculatorState>>,
  convertToDecimal: (value: string, base: string) => number,
  convertFromDecimal: (value: number, base: string) => string,
  getValidChars: (base: string) => string
) => {
  const inputDigit = useCallback((digit: string) => {
    setState(prev => {
      if (prev.isWaitingForOperand) {
        return {
          ...prev,
          currentValue: digit,
          isWaitingForOperand: false,
        };
      }
      
      if (prev.currentValue === '0') {
        return {
          ...prev,
          currentValue: digit,
        };
      }
      
      // 验证输入字符是否适合当前进制
      if (!getValidChars(prev.baseMode).includes(digit.toUpperCase())) {
        return prev;
      }
      
      return {
        ...prev,
        currentValue: prev.currentValue + digit,
      };
    });
  }, [getValidChars]);

  const inputDecimal = useCallback(() => {
    // 非十进制模式下不允许小数点
    if (state.baseMode !== 'decimal') return;
    
    setState(prev => {
      if (prev.isWaitingForOperand) {
        return {
          ...prev,
          currentValue: '0.',
          isWaitingForOperand: false,
        };
      }
      
      if (prev.currentValue.indexOf('.') !== -1) {
        return prev;
      }
      
      return {
        ...prev,
        currentValue: prev.currentValue + '.',
      };
    });
  }, [state.baseMode]);

  const setBaseMode = useCallback((mode: 'decimal' | 'binary' | 'octal' | 'hexadecimal') => {
    setState(prev => {
      // 转换当前值到新进制
      const decimalValue = convertToDecimal(prev.currentValue, prev.baseMode);
      const newValue = convertFromDecimal(decimalValue, mode);
      
      return {
        ...prev,
        baseMode: mode,
        currentValue: newValue,
        previousValue: '',
        operator: null,
        isWaitingForOperand: false,
      };
    });
  }, [convertToDecimal, convertFromDecimal]);

  const clear = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentValue: '0',
      previousValue: '',
      operator: null,
      isWaitingForOperand: false,
    }));
  }, []);

  const backspace = useCallback(() => {
    setState(prev => {
      if (prev.isWaitingForOperand) {
        return prev;
      }
      
      if (prev.currentValue.length === 1) {
        return {
          ...prev,
          currentValue: '0',
        };
      }
      
      return {
        ...prev,
        currentValue: prev.currentValue.slice(0, -1),
      };
    });
  }, []);

  return { inputDigit, inputDecimal, clear, backspace, setBaseMode };
};