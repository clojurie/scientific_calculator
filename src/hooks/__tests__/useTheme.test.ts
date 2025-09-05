import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useTheme } from '../useTheme'

describe('useTheme', () => {
  beforeEach(() => {
    localStorage.clear()
    // 重置 document.documentElement 的 className
    document.documentElement.className = ''
  })

  afterEach(() => {
    localStorage.clear()
    document.documentElement.className = ''
  })

  it('should initialize with dark theme by default', () => {
    const { result } = renderHook(() => useTheme())
    
    expect(result.current.theme).toBe('dark')
  })

  it('should load theme from localStorage', () => {
    localStorage.setItem('calculator-theme', 'light')
    
    const { result } = renderHook(() => useTheme())
    
    expect(result.current.theme).toBe('light')
  })

  it('should toggle theme from dark to light', () => {
    const { result } = renderHook(() => useTheme())
    const { toggleTheme } = result.current

    act(() => {
      toggleTheme()
    })

    expect(result.current.theme).toBe('light')
    expect(localStorage.getItem('calculator-theme')).toBe('light')
  })

  it('should toggle theme from light to dark', () => {
    localStorage.setItem('calculator-theme', 'light')
    
    const { result } = renderHook(() => useTheme())
    const { toggleTheme } = result.current

    act(() => {
      toggleTheme()
    })

    expect(result.current.theme).toBe('dark')
    expect(localStorage.getItem('calculator-theme')).toBe('dark')
  })

  it('should handle invalid theme in localStorage', () => {
    localStorage.setItem('calculator-theme', 'invalid')
    
    const { result } = renderHook(() => useTheme())
    
    expect(result.current.theme).toBe('dark')
  })

  it('should handle empty localStorage', () => {
    const { result } = renderHook(() => useTheme())
    
    expect(result.current.theme).toBe('dark')
  })
})