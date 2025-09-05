interface NumberPadProps {
  baseMode: 'decimal' | 'binary' | 'octal' | 'hexadecimal';
  inputDigit: (digit: string) => void;
  inputDecimal: () => void;
  clear: () => void;
  backspace: () => void;
  performOperation: (operator: string) => void;
  performScientific: (operation: string) => void;
  calculate: () => void;
}

export const NumberPad: React.FC<NumberPadProps> = ({
  baseMode,
  inputDigit,
  inputDecimal,
  clear,
  backspace,
  performOperation,
  calculate,
}) => {



  // 标准计算器布局（4x5网格）
  const renderStandardLayout = () => (
    <div className="grid grid-cols-4 gap-2">
      {/* 第一行 - 清除和删除 */}
      <button onClick={clear} className="calc-button calc-button-danger">
        C
      </button>
      <button onClick={backspace} className="calc-button calc-button-secondary">
        ←
      </button>
      <button onClick={() => performOperation('÷')} className="calc-button calc-button-secondary">
        ÷
      </button>
      <button onClick={() => performOperation('×')} className="calc-button calc-button-secondary">
        ×
      </button>

      {/* 数字和操作按钮 - 根据进制调整 */}
      {baseMode === 'hexadecimal' && (
        <>
          {/* 十六进制布局 */}
          <button onClick={() => inputDigit('7')} className="calc-button calc-button-primary">7</button>
          <button onClick={() => inputDigit('8')} className="calc-button calc-button-primary">8</button>
          <button onClick={() => inputDigit('9')} className="calc-button calc-button-primary">9</button>
          <button onClick={() => performOperation('-')} className="calc-button calc-button-secondary">−</button>

          <button onClick={() => inputDigit('4')} className="calc-button calc-button-primary">4</button>
          <button onClick={() => inputDigit('5')} className="calc-button calc-button-primary">5</button>
          <button onClick={() => inputDigit('6')} className="calc-button calc-button-primary">6</button>
          <button onClick={() => performOperation('+')} className="calc-button calc-button-secondary">+</button>

          <button onClick={() => inputDigit('1')} className="calc-button calc-button-primary">1</button>
          <button onClick={() => inputDigit('2')} className="calc-button calc-button-primary">2</button>
          <button onClick={() => inputDigit('3')} className="calc-button calc-button-primary">3</button>
          <button onClick={calculate} className="calc-button calc-button-success row-span-2">=</button>

          <button onClick={() => inputDigit('0')} className="calc-button calc-button-primary col-span-2">0</button>
          <button onClick={() => inputDigit('A')} className="calc-button calc-button-primary">A</button>

          <button onClick={() => inputDigit('B')} className="calc-button calc-button-primary">B</button>
          <button onClick={() => inputDigit('C')} className="calc-button calc-button-primary">C</button>
          <button onClick={() => inputDigit('D')} className="calc-button calc-button-primary">D</button>
          <button onClick={() => inputDigit('E')} className="calc-button calc-button-primary">E</button>
          <button onClick={() => inputDigit('F')} className="calc-button calc-button-primary">F</button>
        </>
      )}

      {baseMode === 'decimal' && (
        <>
          {/* 十进制布局 */}
          <button onClick={() => inputDigit('7')} className="calc-button calc-button-primary">7</button>
          <button onClick={() => inputDigit('8')} className="calc-button calc-button-primary">8</button>
          <button onClick={() => inputDigit('9')} className="calc-button calc-button-primary">9</button>
          <button onClick={() => performOperation('-')} className="calc-button calc-button-secondary">−</button>

          <button onClick={() => inputDigit('4')} className="calc-button calc-button-primary">4</button>
          <button onClick={() => inputDigit('5')} className="calc-button calc-button-primary">5</button>
          <button onClick={() => inputDigit('6')} className="calc-button calc-button-primary">6</button>
          <button onClick={() => performOperation('+')} className="calc-button calc-button-secondary">+</button>

          <button onClick={() => inputDigit('1')} className="calc-button calc-button-primary">1</button>
          <button onClick={() => inputDigit('2')} className="calc-button calc-button-primary">2</button>
          <button onClick={() => inputDigit('3')} className="calc-button calc-button-primary">3</button>
          <button onClick={calculate} className="calc-button calc-button-success row-span-2">=</button>

          <button onClick={() => inputDigit('0')} className="calc-button calc-button-primary col-span-2">0</button>
          <button onClick={inputDecimal} className="calc-button calc-button-primary">.</button>
        </>
      )}

      {baseMode === 'octal' && (
        <>
          {/* 八进制布局 */}
          <button onClick={() => inputDigit('7')} className="calc-button calc-button-primary">7</button>
          <button onClick={() => performOperation('-')} className="calc-button calc-button-secondary">−</button>
          <button onClick={() => performOperation('+')} className="calc-button calc-button-secondary">+</button>
          <button onClick={calculate} className="calc-button calc-button-success">=</button>

          <button onClick={() => inputDigit('4')} className="calc-button calc-button-primary">4</button>
          <button onClick={() => inputDigit('5')} className="calc-button calc-button-primary">5</button>
          <button onClick={() => inputDigit('6')} className="calc-button calc-button-primary">6</button>
          <button onClick={() => performOperation('×')} className="calc-button calc-button-secondary">×</button>

          <button onClick={() => inputDigit('1')} className="calc-button calc-button-primary">1</button>
          <button onClick={() => inputDigit('2')} className="calc-button calc-button-primary">2</button>
          <button onClick={() => inputDigit('3')} className="calc-button calc-button-primary">3</button>
          <button onClick={() => performOperation('÷')} className="calc-button calc-button-secondary">÷</button>

          <button onClick={() => inputDigit('0')} className="calc-button calc-button-primary col-span-2">0</button>
          <button onClick={clear} className="calc-button calc-button-danger">C</button>
          <button onClick={backspace} className="calc-button calc-button-secondary">←</button>
        </>
      )}

      {baseMode === 'binary' && (
        <>
          {/* 二进制布局 */}
          <button onClick={() => inputDigit('1')} className="calc-button calc-button-primary">1</button>
          <button onClick={() => performOperation('-')} className="calc-button calc-button-secondary">−</button>
          <button onClick={() => performOperation('+')} className="calc-button calc-button-secondary">+</button>
          <button onClick={calculate} className="calc-button calc-button-success">=</button>

          <button onClick={() => inputDigit('0')} className="calc-button calc-button-primary">0</button>
          <button onClick={() => performOperation('×')} className="calc-button calc-button-secondary">×</button>
          <button onClick={() => performOperation('÷')} className="calc-button calc-button-secondary">÷</button>
          <button onClick={clear} className="calc-button calc-button-danger">C</button>

          <button onClick={backspace} className="calc-button calc-button-secondary col-span-4">←</button>
        </>
      )}
    </div>
  );

  // 使用标准布局
  return renderStandardLayout();
};