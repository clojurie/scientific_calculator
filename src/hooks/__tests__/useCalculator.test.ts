import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'

import { useCalculator } from '../useCalculator'

describe('useCalculator Integration Tests', () => {
  beforeEach(() => {
    // 清除 localStorage 以避免测试间的状态污染
    if (typeof window !== 'undefined') {
      localStorage.clear();
    }
  });

  it('should initialize with default values', () => {
    const { result } = renderHook(() => useCalculator())
    
    expect(result.current.currentValue).toBe('0')
    expect(result.current.previousValue).toBe('')
    expect(result.current.operator).toBe(null)
    expect(result.current.memory).toBe(0)
    expect(result.current.baseMode).toBe('decimal')
    expect(result.current.isRadians).toBe(true)
  })

  it('should input digits', () => {
    const { result } = renderHook(() => useCalculator())

    act(() => {
      result.current.inputDigit('5')
    })

    expect(result.current.currentValue).toBe('5')
  })

  it('should perform basic addition', () => {
    const { result } = renderHook(() => useCalculator())

    // 清除任何可能的状态污染
    act(() => {
      result.current.clear()
    })

    act(() => {
      result.current.inputDigit('5')
      result.current.performOperation('+')
      result.current.inputDigit('3')
      result.current.calculate()
    })

    expect(result.current.currentValue).toBe('8')
  })

  it('should perform multiplication', () => {
    const { result } = renderHook(() => useCalculator())

    // 清除任何可能的状态污染
    act(() => {
      result.current.clear()
    })

    act(() => {
      result.current.inputDigit('6')
      result.current.performOperation('×')
      result.current.inputDigit('7')
      result.current.calculate()
    })

    expect(result.current.currentValue).toBe('42')
  })

  it('should perform division', () => {
    const { result } = renderHook(() => useCalculator())

    // 清除任何可能的状态污染
    act(() => {
      result.current.clear()
    })

    act(() => {
      result.current.inputDigit('1')
      result.current.inputDigit('0')
      result.current.performOperation('÷')
      result.current.inputDigit('2')
      result.current.calculate()
    })

    expect(result.current.currentValue).toBe('5')
  })

  it('should perform scientific square root', () => {
    const { result } = renderHook(() => useCalculator())

    // 清除任何可能的状态污染
    act(() => {
      result.current.clear()
    })

    act(() => { 
      result.current.inputDigit('9')
      result.current.performScientific('sqrt')
    })

    expect(result.current.currentValue).toBe('3')
  })

  it('should handle backspace', () => {
    const { result } = renderHook(() => useCalculator())

    act(() => {
      result.current.inputDigit('1')
      result.current.inputDigit('2')
      result.current.inputDigit('3')
      result.current.backspace()
    })

    expect(result.current.currentValue).toBe('12')
  })

  it('should clear state', () => {
    const { result } = renderHook(() => useCalculator())

    act(() => {
      result.current.inputDigit('9')
      result.current.inputDigit('9')
      result.current.performOperation('+')
      result.current.clear()
    })

    expect(result.current.currentValue).toBe('0')
    expect(result.current.previousValue).toBe('')
    expect(result.current.operator).toBe(null)
  })

  it('should handle decimal numbers', () => {
    const { result } = renderHook(() => useCalculator())

    act(() => {
      result.current.inputDigit('3')
      result.current.inputDecimal()
      result.current.inputDigit('5')
      result.current.performOperation('+')
      result.current.inputDigit('1')
      result.current.inputDecimal()
      result.current.inputDigit('5')
      result.current.calculate()
    })

    expect(result.current.currentValue).toBe('5')
  })

  it('should handle memory store and recall', () => {
    const { result } = renderHook(() => useCalculator())

    // 清除任何可能的状态污染
    act(() => {
      result.current.clear()
    })

    act(() => {
      result.current.inputDigit('7')
      result.current.memoryStore()
      result.current.clear()
      result.current.memoryRecall()
    })

    expect(result.current.currentValue).toBe('7')
  })
})