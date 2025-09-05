import { describe, expect, it } from 'vitest'

import type { CalculatorState } from '../useCalculatorState'
import { renderHook } from '@testing-library/react'
import { useCalculatorConversion } from '../useCalculatorConversion'
import { useState } from 'react'

describe('useCalculatorConversion', () => {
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

      const { convertToDecimal, convertFromDecimal, getValidChars } = useCalculatorConversion()
      
      return { state, setState, convertToDecimal, convertFromDecimal, getValidChars }
    })
  }

  it('should convert decimal to binary', () => {
    const { result } = setupHook({ currentValue: '10', baseMode: 'decimal' })
    
    const decimalValue = result.current.convertToDecimal(result.current.state.currentValue, result.current.state.baseMode)
    const binaryValue = result.current.convertFromDecimal(decimalValue, 'binary')

    expect(binaryValue).toBe('1010')
  })

  it('should convert binary to decimal', () => {
    const { result } = setupHook({ currentValue: '1010', baseMode: 'binary' })
    
    const decimalValue = result.current.convertToDecimal(result.current.state.currentValue, result.current.state.baseMode)
    const decimalString = result.current.convertFromDecimal(decimalValue, 'decimal')

    expect(decimalString).toBe('10')
  })

  it('should convert decimal to hexadecimal', () => {
    const { result } = setupHook({ currentValue: '255', baseMode: 'decimal' })
    
    const decimalValue = result.current.convertToDecimal(result.current.state.currentValue, result.current.state.baseMode)
    const hexValue = result.current.convertFromDecimal(decimalValue, 'hexadecimal')

    expect(hexValue).toBe('FF')
  })

  it('should convert hexadecimal to octal', () => {
    const { result } = setupHook({ currentValue: 'FF', baseMode: 'hexadecimal' })
    
    const decimalValue = result.current.convertToDecimal(result.current.state.currentValue, result.current.state.baseMode)
    const octalValue = result.current.convertFromDecimal(decimalValue, 'octal')

    expect(octalValue).toBe('377')
  })

  it('should handle invalid input gracefully', () => {
    const { result } = setupHook({ currentValue: 'invalid', baseMode: 'decimal' })
    
    const decimalValue = result.current.convertToDecimal(result.current.state.currentValue, result.current.state.baseMode)
    const binaryValue = result.current.convertFromDecimal(decimalValue, 'binary')

    expect(binaryValue).toBe('0')
  })

  it('should handle empty input', () => {
    const { result } = setupHook({ currentValue: '', baseMode: 'decimal' })
    
    const decimalValue = result.current.convertToDecimal(result.current.state.currentValue, result.current.state.baseMode)
    const binaryValue = result.current.convertFromDecimal(decimalValue, 'binary')

    expect(binaryValue).toBe('0')
  })
})