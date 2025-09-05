interface ScientificFunctionsProps {
  performScientific: (operation: string) => void;
  performOperation: (operation: string) => void;
  baseMode: 'decimal' | 'binary' | 'octal' | 'hexadecimal';
}

export const ScientificFunctions: React.FC<ScientificFunctionsProps> = ({
  performScientific,
  performOperation,
  baseMode,
}) => {
  if (baseMode !== 'decimal') {
    return null;
  }

  const handleClick = (operation: string) => {
    // xʸ是二元操作，使用performOperation
    if (operation === '^') {
      performOperation('^');
    } else {
      // 其他是单目操作，使用performScientific
      performScientific(operation);
    }
  };

  const functions = [
    { label: 'sin', op: 'sin' },
    { label: 'cos', op: 'cos' },
    { label: 'tan', op: 'tan' },
    { label: 'log', op: 'log' },
    { label: 'ln', op: 'ln' },
    { label: 'x²', op: 'x²' },
    { label: '√', op: 'sqrt' },
    { label: 'π', op: 'π' },
    { label: 'e', op: 'e' },
    { label: 'xʸ', op: '^' },
  ];

  return (
    <div className="grid grid-cols-5 gap-2 mb-4">
      {functions.map(({ label, op }) => (
        <button
          key={op}
          onClick={() => handleClick(op)}
          className="calc-button calc-button-secondary text-sm"
        >
          {label}
        </button>
      ))}
    </div>
  );
};