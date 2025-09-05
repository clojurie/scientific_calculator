import type { CalculatorState } from './useCalculatorState';
import { useCallback } from 'react';

export const useCalculatorOperations = (
  _state: CalculatorState,
  setState: React.Dispatch<React.SetStateAction<CalculatorState>>,
  convertToDecimal: (value: string, base: string) => number,
  convertFromDecimal: (value: number, base: string) => string
) => {
  const factorial = useCallback((n: number): number => {
    if (n < 0) return NaN;
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
  }, []);

  const performScientific = useCallback((operation: string) => {
    setState(prev => {
      if (operation === 'toggleRadians') {
        return {
          ...prev,
          isRadians: !prev.isRadians,
        };
      }
      
      // 科学函数仅在十进制模式下可用
      if (prev.baseMode !== 'decimal') return prev;
      
      const value = parseFloat(prev.currentValue);
      let result: number;

      switch (operation) {
        case 'sin':
          result = prev.isRadians ? Math.sin(value) : Math.sin(value * Math.PI / 180);
          break;
        case 'cos':
          result = prev.isRadians ? Math.cos(value) : Math.cos(value * Math.PI / 180);
          break;
        case 'tan':
          result = prev.isRadians ? Math.tan(value) : Math.tan(value * Math.PI / 180);
          break;
        case 'asin':
          result = prev.isRadians ? Math.asin(value) : Math.asin(value) * 180 / Math.PI;
          break;
        case 'acos':
          result = prev.isRadians ? Math.acos(value) : Math.acos(value) * 180 / Math.PI;
          break;
        case 'atan':
          result = prev.isRadians ? Math.atan(value) : Math.atan(value) * 180 / Math.PI;
          break;
        case 'sinh':
          result = prev.isRadians ? Math.sinh(value) : Math.sinh(value * Math.PI / 180);
          break;
        case 'cosh':
          result = prev.isRadians ? Math.cosh(value) : Math.cosh(value * Math.PI / 180);
          break;
        case 'tanh':
          result = prev.isRadians ? Math.tanh(value) : Math.tanh(value * Math.PI / 180);
          break;
        case 'log':
          result = Math.log10(value);
          break;
        case 'ln':
          result = Math.log(value);
          break;
        case 'sqrt':
          result = Math.sqrt(value);
          break;
        case 'x²':
          result = Math.pow(value, 2);
          break;
        case 'x³':
          result = Math.pow(value, 3);
          break;
        case '1/x':
          result = 1 / value;
          break;
        case 'π':
          result = Math.PI;
          break;
        case 'e':
          result = Math.E;
          break;
        case 'exp':
          result = Math.exp(value);
          break;
        case 'fact':
          result = value >= 0 ? factorial(value) : NaN;
          break;
        case '±':
          result = -value;
          break;
        default:
          return prev;
      }

      const formattedValue = convertFromDecimal(result, prev.baseMode);

      return {
        ...prev,
        currentValue: formattedValue,
        isWaitingForOperand: true,
      };
    });
  }, [convertFromDecimal, factorial]);

  const performOperation = useCallback((nextOperator: string) => {
    setState(prev => {
      const decimalValue = convertToDecimal(prev.currentValue, prev.baseMode);

      if (prev.previousValue === '') {
        return {
          ...prev,
          previousValue: prev.currentValue,
          isWaitingForOperand: true,
          operator: nextOperator,
        };
      }

      // 如果已经有操作符，先执行当前计算
      if (prev.operator) {
        const previousValue = convertToDecimal(prev.previousValue, prev.baseMode);
        let newValue: number;

        switch (prev.operator) {
          case '+':
            newValue = previousValue + decimalValue;
            break;
          case '-':
            newValue = previousValue - decimalValue;
            break;
          case '×':
            newValue = previousValue * decimalValue;
            break;
          case '÷':
            newValue = previousValue / decimalValue;
            break;
          case '^':
          case 'power':
            newValue = Math.pow(previousValue, decimalValue);
            break;
          default:
            return prev;
        }

        const formattedValue = convertFromDecimal(newValue, prev.baseMode);

        return {
          ...prev,
          currentValue: formattedValue,
          previousValue: formattedValue,
          isWaitingForOperand: true,
          operator: nextOperator,
        };
      } else {
        // 没有操作符，只是设置新的操作符
        return {
          ...prev,
          previousValue: prev.currentValue,
          isWaitingForOperand: true,
          operator: nextOperator,
        };
      }
    });
  }, [convertToDecimal, convertFromDecimal]);

  const calculate = useCallback(() => {
    setState(prev => {
      if (prev.operator && prev.previousValue !== '') {
        const decimalValue = convertToDecimal(prev.currentValue, prev.baseMode);
        const previousValue = convertToDecimal(prev.previousValue, prev.baseMode);
        let newValue: number;

        switch (prev.operator) {
          case '+':
            newValue = previousValue + decimalValue;
            break;
          case '-':
            newValue = previousValue - decimalValue;
            break;
          case '×':
            newValue = previousValue * decimalValue;
            break;
          case '÷':
            newValue = previousValue / decimalValue;
            break;
          case '^':
            newValue = Math.pow(previousValue, decimalValue);
            break;
          default:
            return prev;
        }

        const formattedValue = convertFromDecimal(newValue, prev.baseMode);

        return {
          ...prev,
          currentValue: formattedValue,
          previousValue: '',
          operator: null,
          isWaitingForOperand: true,
        };
      }
      return prev;
    });
  }, [convertToDecimal, convertFromDecimal]);

  return { performScientific, performOperation, calculate, factorial };
};