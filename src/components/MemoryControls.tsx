interface MemoryControlsProps {
  memoryClear: () => void;
  memoryRecall: () => void;
  memoryAdd: () => void;
  memoryStore: () => void;
  toggleRadians: () => void;
  clearStorage: () => void;
  isRadians: boolean;
}

export const MemoryControls: React.FC<MemoryControlsProps> = ({
  memoryClear,
  memoryRecall,
  memoryAdd,
  memoryStore,
  toggleRadians,
// Removed unused prop 'clearStorage' as it was defined but never used
  isRadians,
}) => {
  return (
    <div className="grid grid-cols-5 gap-2 mb-4">
      <button onClick={memoryClear} className="calc-button calc-button-secondary text-sm">
        MC
      </button>
      <button onClick={memoryRecall} className="calc-button calc-button-secondary text-sm">
        MR
      </button>
      <button onClick={memoryAdd} className="calc-button calc-button-secondary text-sm">
        M+
      </button>
      <button onClick={memoryStore} className="calc-button calc-button-secondary text-sm">
        MS
      </button>
      <button onClick={toggleRadians} className="calc-button calc-button-primary text-sm">
        {isRadians ? 'RAD' : 'DEG'}
      </button>
    </div>
  );
};