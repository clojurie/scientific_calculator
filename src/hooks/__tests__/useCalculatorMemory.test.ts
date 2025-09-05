import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import type { CalculatorState } from '../useCalculatorState'
import { useCalculatorMemory } from '../useCalculatorMemory'
import { useState } from 'react'

describe('useCalculatorMemory', () => {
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

      const memoryOperations = useCalculatorMemory(state, setState, convertToDecimal, convertFromDecimal)
      
      return { state, setState, ...memoryOperations }
    })
  }

  it('should store value in memory', () => {
    const { result } = setupHook({ currentValue: '42' })
    const { memoryStore } = result.current

    act(() => {
      memoryStore()
    })

    expect(result.current.state.memory).toBe(42)
  })

  it('should recall value from memory', () => {
    const { result } = setupHook({ currentValue: '100', memory: 100 })
    const { memoryRecall } = result.current

    act(() => {
      memoryRecall()
    })

    expect(result.current.state.currentValue).toBe('100')
  })

  it('should add to memory', () => {
    const { result } = setupHook({ currentValue: '10', memory: 25 })
    const { memoryAdd } = result.current

    act(() => {
      memoryAdd()
    })

    expect(result.current.state.memory).toBe(35)
  })

  it('should clear memory', () => {
    const { result } = setupHook({ memory: 99 })
    const { memoryClear } = result.current

    expect(result.current.state.memory).toBe(99)

    act(() => {
      memoryClear()
    })

    expect(result.current.state.memory).toBe(0)
  })

  it('should handle invalid memory recall', () => {
    const { result } = setupHook()
    const { memoryRecall } = result.current

    act(() => {
      memoryRecall()
    })

    expect(result.current.state.currentValue).toBe('0')
  })
})