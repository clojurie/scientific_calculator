import { useCallback } from 'react';

export const useCalculatorConversion = () => {
  const convertToDecimal = useCallback((value: string, base: string): number => {
    if (!value || value === '0') return 0;
    
    const cleanValue = value.toUpperCase();
    
    switch (base) {
      case 'binary':
        return parseInt(cleanValue, 2);
      case 'octal':
        return parseInt(cleanValue, 8);
      case 'hexadecimal':
        return parseInt(cleanValue, 16);
      default:
        return parseFloat(cleanValue) || 0;
    }
  }, []);

  const convertFromDecimal = useCallback((value: number, base: string): string => {
    if (isNaN(value)) return '0';
    
    switch (base) {
      case 'binary':
        return value.toString(2);
      case 'octal':
        return value.toString(8);
      case 'hexadecimal':
        return value.toString(16).toUpperCase();
      default:
        return value.toString();
    }
  }, []);

  const getValidChars = useCallback((base: string): string => {
    switch (base) {
      case 'binary': return '01';
      case 'octal': return '01234567';
      case 'hexadecimal': return '0123456789ABCDEF';
      default: return '0123456789';
    }
  }, []);

  return { convertToDecimal, convertFromDecimal, getValidChars };
};