import type { CalculatorState } from './useCalculatorState';
import { useEffect } from 'react';

const STORAGE_KEY = 'calculator-state';

export const getInitialState = (): CalculatorState => {
  const savedState = localStorage.getItem(STORAGE_KEY);
  if (savedState) {
    try {
      return JSON.parse(savedState);
    } catch (error) {
      console.error('Failed to parse saved calculator state:', error);
    }
  }
  
  return {
    currentValue: '0',
    previousValue: '',
    operator: null,
    isWaitingForOperand: false,
    memory: 0,
    baseMode: 'decimal',
    isRadians: true,
  };
};

export const useCalculatorStorage = (state: CalculatorState) => {
  // 保存状态到本地存储
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const clearStorage = () => {
    localStorage.removeItem(STORAGE_KEY);
  };

  return { clearStorage };
};