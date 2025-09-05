interface CalculatorDisplayProps {
  currentValue: string;
  previousValue: string;
  operator: string | null;
  memory: number;
  baseMode: 'decimal' | 'binary' | 'octal' | 'hexadecimal';
  isRadians: boolean;
}

export const CalculatorDisplay: React.FC<CalculatorDisplayProps> = ({
  currentValue,
  previousValue,
  operator,
  memory,
  baseMode,
  isRadians,
}) => {
  return (
    <div className="mb-6">
      {/* 顶部状态栏 */}
      <div className="flex justify-between items-center mb-2">
        <div className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
          {baseMode.toUpperCase()} • {isRadians ? 'RAD' : 'DEG'}
        </div>
        {memory !== 0 && (
          <div className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
            M
          </div>
        )}
      </div>

      {/* 显示区域 */}
      <div className="rounded-lg p-4 mb-2" style={{ backgroundColor: 'var(--color-surface-secondary)' }}>
        {/* 上一行显示 */}
        {previousValue && (
          <div className="text-right text-sm mb-1" style={{ color: 'var(--color-text-secondary)' }}>
            {previousValue} {operator}
          </div>
        )}
        
        {/* 当前值显示 */}
        <div 
          className="text-right text-3xl font-bold truncate"
          style={{ color: 'var(--color-text)' }}
        >
          {currentValue}
        </div>
      </div>
    </div>
  );
};