import { useState } from 'react';

export type BaseMode = 'decimal' | 'binary' | 'octal' | 'hexadecimal';

export interface CalculatorState {
  currentValue: string;
  previousValue: string;
  operator: string | null;
  isWaitingForOperand: boolean;
  memory: number;
  baseMode: BaseMode;
  isRadians: boolean;
}

export const useCalculatorState = () => {
  const [state, setState] = useState<CalculatorState>({
    currentValue: '0',
    previousValue: '',
    operator: null,
    isWaitingForOperand: false,
    memory: 0,
    baseMode: 'decimal',
    isRadians: true,
  });

  return { state, setState };
};