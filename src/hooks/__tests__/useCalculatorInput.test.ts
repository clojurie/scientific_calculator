import { describe, it, expect, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useCalculatorInput } from '../useCalculatorInput'

// Mock转换函数
const mockConvertToDecimal = (value: string, base: string) => {
  const radix = {
    binary: 2,
    octal: 8,
    decimal: 10,
    hexadecimal: 16
  }[base] || 10
  return parseInt(value, radix)
}

const mockConvertFromDecimal = (value: number, base: string) => {
  const radix = {
    binary: 2,
    octal: 8,
    decimal: 10,
    hexadecimal: 16
  }[base] || 10
  return value.toString(radix).toUpperCase()
}

const mockGetValidChars = (base: string) => {
  switch (base) {
    case 'binary': return '01'
    case 'octal': return '01234567'
    case 'decimal': return '0123456789'
    case 'hexadecimal': return '0123456789ABCDEF'
    default: return '0123456789'
  }
}

describe('useCalculatorInput', () => {
  it('should input digits', () => {
    const mockState = {
      currentValue: '0',
      previousValue: '',
      operator: null,
      isWaitingForOperand: false,
      memory: 0,
      baseMode: 'decimal' as const,
      isRadians: true,
    }
    const mockSetState = vi.fn()

    const { result } = renderHook(() => useCalculatorInput(mockState, mockSetState, mockConvertToDecimal, mockConvertFromDecimal, mockGetValidChars))

    act(() => {
      result.current.inputDigit('5')
    })

    expect(mockSetState).toHaveBeenCalledWith(expect.any(Function))
  })

  it('should handle decimal input', () => {
    const mockState = {
      currentValue: '0',
      previousValue: '',
      operator: null,
      isWaitingForOperand: false,
      memory: 0,
      baseMode: 'decimal' as const,
      isRadians: true,
    }
    const mockSetState = vi.fn()

    const { result } = renderHook(() => useCalculatorInput(mockState, mockSetState, mockConvertToDecimal, mockConvertFromDecimal, mockGetValidChars))

    act(() => {
      result.current.inputDecimal()
    })

    expect(mockSetState).toHaveBeenCalledWith(expect.any(Function))
  })

  it('should clear state', () => {
    const mockState = {
      currentValue: '123',
      previousValue: '45',
      operator: '+',
      isWaitingForOperand: false,
      memory: 0,
      baseMode: 'decimal' as const,
      isRadians: true,
    }
    const mockSetState = vi.fn()

    const { result } = renderHook(() => useCalculatorInput(mockState, mockSetState, mockConvertToDecimal, mockConvertFromDecimal, mockGetValidChars))

    act(() => {
      result.current.clear()
    })

    expect(mockSetState).toHaveBeenCalledWith(expect.any(Function))
  })

  it('should handle backspace', () => {
    const mockState = {
      currentValue: '123',
      previousValue: '',
      operator: null,
      isWaitingForOperand: false,
      memory: 0,
      baseMode: 'decimal' as const,
      isRadians: true,
    }
    const mockSetState = vi.fn()

    const { result } = renderHook(() => useCalculatorInput(mockState, mockSetState, mockConvertToDecimal, mockConvertFromDecimal, mockGetValidChars))

    act(() => {
      result.current.backspace()
    })

    expect(mockSetState).toHaveBeenCalledWith(expect.any(Function))
  })

  it('should handle base mode change', () => {
    const mockState = {
      currentValue: '10',
      previousValue: '',
      operator: null,
      isWaitingForOperand: false,
      memory: 0,
      baseMode: 'decimal' as const,
      isRadians: true,
    }
    const mockSetState = vi.fn()

    const { result } = renderHook(() => useCalculatorInput(mockState, mockSetState, mockConvertToDecimal, mockConvertFromDecimal, mockGetValidChars))

    act(() => {
      result.current.setBaseMode('binary')
    })

    expect(mockSetState).toHaveBeenCalledWith(expect.any(Function))
  })
})