import type { CalculatorState } from './useCalculatorState';
import { useCallback } from 'react';

export const useCalculatorMemory = (
  _state: CalculatorState,
  setState: React.Dispatch<React.SetStateAction<CalculatorState>>,
  convertToDecimal: (value: string, base: string) => number,
  convertFromDecimal: (value: number, base: string) => string
) => {
  const memoryRecall = useCallback(() => {
    setState(prev => {
      const formattedValue = convertFromDecimal(prev.memory, prev.baseMode);
      return {
        ...prev,
        currentValue: formattedValue,
        isWaitingForOperand: false,
      };
    });
  }, [convertFromDecimal]);

  const memoryStore = useCallback(() => {
    setState(prev => {
      const decimalValue = convertToDecimal(prev.currentValue, prev.baseMode);
      return {
        ...prev,
        memory: decimalValue,
      };
    });
  }, [convertToDecimal]);

  const memoryAdd = useCallback(() => {
    setState(prev => {
      const decimalValue = convertToDecimal(prev.currentValue, prev.baseMode);
      return {
        ...prev,
        memory: prev.memory + decimalValue,
      };
    });
  }, [convertToDecimal]);

  const memoryClear = useCallback(() => {
    setState(prev => ({
      ...prev,
      memory: 0,
    }));
  }, []);

  return { memoryRecall, memoryStore, memoryAdd, memoryClear };
};