import { BaseModeControls } from './BaseModeControls';
import { CalculatorDisplay } from './CalculatorDisplay';
import { MemoryControls } from './MemoryControls';
import { NumberPad } from './NumberPad';
import React from 'react';
import { ScientificFunctions } from './ScientificFunctions';
import { ThemeToggle } from './ThemeToggle';
import { useCalculator } from '../hooks/useCalculator';

const ScientificCalculator: React.FC = () => {
  const {
    currentValue,
    previousValue,
    operator,
    memory,
    baseMode,
    isRadians,
    inputDigit,
    inputDecimal,
    clear,
    backspace,
    performOperation,
    performScientific,
    calculate,
    setBaseMode,
    memoryStore,
    memoryRecall,
    memoryClear,
    memoryAdd,
    clearStorage,
  } = useCalculator();

  return (
    <div className="min-h-screen transition-colors duration-300 flex flex-col" 
         style={{ backgroundColor: 'var(--color-background)' }}>
           {/* Theme Toggle */}
          <ThemeToggle />
      {/* 主要内容区域 */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="rounded-2xl shadow-2xl p-6 w-full max-w-lg transition-colors duration-300"
             style={{ backgroundColor: 'var(--color-surface)' }}>
          {/* Display */}
          <CalculatorDisplay
            currentValue={currentValue}
            previousValue={previousValue}
            operator={operator}
            memory={memory}
            baseMode={baseMode}
            isRadians={isRadians}
          />

          {/* Base Mode Controls */}
          <BaseModeControls
            baseMode={baseMode}
            setBaseMode={setBaseMode}
          />

          {/* Memory and Mode Controls */}
          <MemoryControls
            memoryClear={memoryClear}
            memoryRecall={memoryRecall}
            memoryAdd={memoryAdd}
            memoryStore={memoryStore}
            toggleRadians={() => performScientific('toggleRadians')}
            clearStorage={clearStorage}
            isRadians={isRadians}
          />

          {/* Scientific Functions - 仅在十进制模式下显示 */}
          <ScientificFunctions
            performScientific={performScientific}
            performOperation={performOperation}
            baseMode={baseMode}
          />

          {/* Number Pad */}
          <NumberPad
            baseMode={baseMode}
            inputDigit={inputDigit}
            inputDecimal={inputDecimal}
            clear={clear}
            backspace={backspace}
            performOperation={performOperation}
            performScientific={performScientific}
            calculate={calculate}
          />
        </div>
      </div>

      {/* 底部版权信息 - 放在容器外面 */}
      <div className="text-center py-4 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
        Power By Trae
      </div>
    </div>
  );
};

export default ScientificCalculator;