import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useCalculatorState } from '../useCalculatorState'

describe('useCalculatorState', () => {
  it('should initialize with default state', () => {
    const { result } = renderHook(() => useCalculatorState())
    
    expect(result.current.state.currentValue).toBe('0')
    expect(result.current.state.previousValue).toBe('')
    expect(result.current.state.operator).toBe(null)
    expect(result.current.state.isWaitingForOperand).toBe(false)
    expect(result.current.state.memory).toBe(0)
    expect(result.current.state.baseMode).toBe('decimal')
    expect(result.current.state.isRadians).toBe(true)
  })

  it('should update state values', () => {
    const { result } = renderHook(() => useCalculatorState())
    
    act(() => {
      result.current.setState(prevState => ({
        ...prevState,
        currentValue: '42',
        previousValue: '10',
        operator: '+'
      }))
    })
    
    expect(result.current.state.currentValue).toBe('42')
    expect(result.current.state.previousValue).toBe('10')
    expect(result.current.state.operator).toBe('+')
  })

  it('should handle complex state updates', () => {
    const { result } = renderHook(() => useCalculatorState())
    
    act(() => {
      result.current.setState(prevState => ({
        ...prevState,
        currentValue: '999',
        memory: 100
      }))
    })
    
    expect(result.current.state.currentValue).toBe('999')
    expect(result.current.state.memory).toBe(100)
    expect(result.current.state.baseMode).toBe('decimal')
  })
})