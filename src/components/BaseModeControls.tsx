interface BaseModeControlsProps {
  baseMode: 'decimal' | 'binary' | 'octal' | 'hexadecimal';
  setBaseMode: (mode: 'decimal' | 'binary' | 'octal' | 'hexadecimal') => void;
}

export const BaseModeControls: React.FC<BaseModeControlsProps> = ({
  baseMode,
  setBaseMode,
}) => {
  const modes: { mode: 'decimal' | 'binary' | 'octal' | 'hexadecimal'; label: string }[] = [
    { mode: 'decimal', label: 'DEC' },
    { mode: 'binary', label: 'BIN' },
    { mode: 'octal', label: 'OCT' },
    { mode: 'hexadecimal', label: 'HEX' },
  ];

  return (
    <div className="flex gap-2 mb-4">
      {modes.map(({ mode, label }) => (
        <button
          key={mode}
          onClick={() => setBaseMode(mode)}
          className={`px-3 py-2 rounded text-sm font-medium transition-colors duration-200 ${
            baseMode === mode
              ? 'calc-button calc-button-primary'
              : 'calc-button calc-button-secondary'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
};