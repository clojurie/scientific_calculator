import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import type { CalculatorState } from '../useCalculatorState'
import { useCalculatorOperations } from '../useCalculatorOperations'
import { useState } from 'react'

describe('useCalculatorOperations', () => {
  const setupHook = (initialState?: Partial<CalculatorState>) => {
    return renderHook(() => {
      const [state, setState] = useState<CalculatorState>({
        currentValue: '0',
        previousValue: '',
        operator: null,
        isWaitingForOperand: false,
        memory: 0,
        baseMode: 'decimal',
        isRadians: true,
        ...initialState
      })

      const convertToDecimal = (value: string, base: string) => {
        const baseMap: Record<string, number> = {
          binary: 2,
          octal: 8,
          decimal: 10,
          hexadecimal: 16
        }
        return parseInt(value, baseMap[base] || 10)
      }

      const convertFromDecimal = (value: number, base: string) => {
        const baseMap: Record<string, number> = {
          binary: 2,
          octal: 8,
          decimal: 10,
          hexadecimal: 16
        }
        return value.toString(baseMap[base] || 10)
      }

      const operations = useCalculatorOperations(state, setState, convertToDecimal, convertFromDecimal)
      
      return { state, setState, ...operations }
    })
  }

  it('should perform addition', () => {
    const { result } = setupHook({
      currentValue: '3',
      previousValue: '5',
      operator: '+',
      isWaitingForOperand: false,
      baseMode: 'decimal'
    })

    act(() => {
      result.current.calculate()
    })

    expect(result.current.state.currentValue).toBe('8')
  })

  it('should perform subtraction', () => {
    const { result } = setupHook({
      currentValue: '2',
      previousValue: '5',
      operator: '-',
      isWaitingForOperand: false,
      baseMode: 'decimal'
    })

    act(() => {
      result.current.calculate()
    })

    expect(result.current.state.currentValue).toBe('3')
  })

  it('should perform multiplication', () => {
    const { result } = setupHook({
      currentValue: '4',
      previousValue: '3',
      operator: '×',
      isWaitingForOperand: false,
      baseMode: 'decimal'
    })

    act(() => {
      result.current.calculate()
    })

    expect(result.current.state.currentValue).toBe('12')
  })

  it('should perform division', () => {
    const { result } = setupHook({
      currentValue: '2',
      previousValue: '10',
      operator: '÷',
      isWaitingForOperand: false,
      baseMode: 'decimal'
    })

    act(() => {
      result.current.calculate()
    })

    expect(result.current.state.currentValue).toBe('5')
  })

  it('should handle division by zero', () => {
    const { result } = setupHook({
      currentValue: '0',
      previousValue: '5',
      operator: '÷',
      isWaitingForOperand: false,
      baseMode: 'decimal'
    })

    act(() => {
      result.current.calculate()
    })

    expect(result.current.state.currentValue).toBe('Infinity')
  })

  it('should perform scientific square root', () => {
    const { result } = setupHook({
      currentValue: '9',
      baseMode: 'decimal'
    })

    act(() => {
      result.current.performScientific('sqrt')
    })

    expect(result.current.state.currentValue).toBe('3')
  })

  it('should toggle radians/degrees', () => {
    const { result } = setupHook({
      isRadians: true
    })

    act(() => {
      result.current.performScientific('toggleRadians')
    })

    expect(result.current.state.isRadians).toBe(false)
  })

  it('should calculate factorial', () => {
    const { result } = setupHook({
      currentValue: '5',
      baseMode: 'decimal'
    })

    act(() => {
      result.current.performScientific('fact')
    })

    expect(result.current.state.currentValue).toBe('120')
  })
})