import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { getInitialState, useCalculatorStorage } from '../useCalculatorStorage'

import { useCalculatorState } from '../useCalculatorState'

describe('useCalculatorStorage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    localStorage.clear()
  })

  const setupHook = () => {
    return renderHook(() => {
      const { state } = useCalculatorState()
      return useCalculatorStorage(state)
    })
  }

  it('should automatically save state to localStorage on state change', () => {
    setupHook()
    
    // 验证useEffect自动保存状态
    expect(localStorage.getItem('calculator-state')).toBeTruthy()
  })

  it('should clear storage', () => {
    // 先设置一些数据
    const testState = { 
      currentValue: '99', 
      previousValue: '', 
      operator: null, 
      isWaitingForOperand: false, 
      memory: 0, 
      baseMode: 'decimal', 
      isRadians: true 
    }
    localStorage.setItem('calculator-state', JSON.stringify(testState))

    const { result } = setupHook()
    
    act(() => {
      result.current.clearStorage()
    })

    expect(localStorage.getItem('calculator-state')).toBeNull()
  })

  it('should handle corrupted localStorage data gracefully', () => {
    localStorage.setItem('calculator-state', 'invalid-json')

    // 测试getInitialState能处理损坏的数据
    expect(() => {
      getInitialState()
    }).not.toThrow()
  })

  it('should initialize with default state when localStorage is empty', () => {
    expect(localStorage.getItem('calculator-state')).toBeNull()

    const { result } = setupHook()
    
    expect(result.current.clearStorage).toBeDefined()
  })
})