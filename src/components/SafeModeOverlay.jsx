import { useState } from 'react';
import { useSafeMode } from '../context/SafeModeContext';

export default function SafeModeOverlay() {
  const { isSafeMode, deactivateSafeMode } = useSafeMode();
  const [display, setDisplay] = useState('0');
  const [memory, setMemory] = useState(null);
  const [operator, setOperator] = useState(null);
  const [resetNext, setResetNext] = useState(false);

  // Secret exit: press "=" 5 times quickly
  const [exitTaps, setExitTaps] = useState(0);

  if (!isSafeMode) return null;

  const handleNumber = (num) => {
    if (resetNext) {
      setDisplay(String(num));
      setResetNext(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
    setExitTaps(0);
  };

  const handleOperator = (op) => {
    setMemory(parseFloat(display));
    setOperator(op);
    setResetNext(true);
    setExitTaps(0);
  };

  const handleEquals = () => {
    const newTaps = exitTaps + 1;
    setExitTaps(newTaps);

    // Secret exit: 5 rapid taps on equals
    if (newTaps >= 5) {
      deactivateSafeMode();
      setExitTaps(0);
      return;
    }

    if (memory !== null && operator) {
      const current = parseFloat(display);
      let result = 0;
      switch (operator) {
        case '+': result = memory + current; break;
        case '-': result = memory - current; break;
        case '×': result = memory * current; break;
        case '÷': result = current !== 0 ? memory / current : 'Error'; break;
        default: result = current;
      }
      setDisplay(String(result));
      setMemory(null);
      setOperator(null);
      setResetNext(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setMemory(null);
    setOperator(null);
    setResetNext(false);
    setExitTaps(0);
  };

  const handlePercent = () => {
    setDisplay(String(parseFloat(display) / 100));
    setExitTaps(0);
  };

  const handleToggleSign = () => {
    setDisplay(String(parseFloat(display) * -1));
    setExitTaps(0);
  };

  const buttons = [
    { label: 'AC', action: handleClear, type: 'function' },
    { label: '+/-', action: handleToggleSign, type: 'function' },
    { label: '%', action: handlePercent, type: 'function' },
    { label: '÷', action: () => handleOperator('÷'), type: 'operator' },
    { label: '7', action: () => handleNumber('7'), type: 'number' },
    { label: '8', action: () => handleNumber('8'), type: 'number' },
    { label: '9', action: () => handleNumber('9'), type: 'number' },
    { label: '×', action: () => handleOperator('×'), type: 'operator' },
    { label: '4', action: () => handleNumber('4'), type: 'number' },
    { label: '5', action: () => handleNumber('5'), type: 'number' },
    { label: '6', action: () => handleNumber('6'), type: 'number' },
    { label: '-', action: () => handleOperator('-'), type: 'operator' },
    { label: '1', action: () => handleNumber('1'), type: 'number' },
    { label: '2', action: () => handleNumber('2'), type: 'number' },
    { label: '3', action: () => handleNumber('3'), type: 'number' },
    { label: '+', action: () => handleOperator('+'), type: 'operator' },
    { label: '0', action: () => handleNumber('0'), type: 'number', wide: true },
    { label: '.', action: () => handleNumber('.'), type: 'number' },
    { label: '=', action: handleEquals, type: 'operator' },
  ];

  return (
    <div className="safe-overlay" id="safe-mode-overlay">
      <div className="calc-container">
        <div className="calc-display">
          <span className="calc-value">{display}</span>
        </div>
        <div className="calc-grid">
          {buttons.map((btn, i) => (
            <button
              key={i}
              className={`calc-btn ${btn.type} ${btn.wide ? 'wide' : ''}`}
              onClick={btn.action}
            >
              {btn.label}
            </button>
          ))}
        </div>
        <p className="calc-hint">Press = five times to return</p>
      </div>

      <style>{`
        .safe-overlay {
          position: fixed;
          inset: 0;
          background: #1c1c1e;
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fadeIn 0.3s ease;
        }

        .calc-container {
          width: 100%;
          max-width: 380px;
          padding: 20px;
        }

        .calc-display {
          background: #2c2c2e;
          border-radius: 16px;
          padding: 24px 20px;
          margin-bottom: 16px;
          text-align: right;
          min-height: 100px;
          display: flex;
          align-items: flex-end;
          justify-content: flex-end;
        }

        .calc-value {
          font-size: 3rem;
          font-weight: 300;
          color: white;
          font-family: -apple-system, 'SF Pro Display', 'Inter', sans-serif;
          line-height: 1;
          word-break: break-all;
        }

        .calc-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
        }

        .calc-btn {
          height: 72px;
          border-radius: 50%;
          font-size: 1.5rem;
          font-weight: 500;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.15s ease;
          user-select: none;
          -webkit-tap-highlight-color: transparent;
        }

        .calc-btn:active {
          transform: scale(0.92);
        }

        .calc-btn.number {
          background: #3a3a3c;
          color: white;
        }

        .calc-btn.number:hover {
          background: #4a4a4c;
        }

        .calc-btn.function {
          background: #a5a5a5;
          color: #1c1c1e;
        }

        .calc-btn.function:hover {
          background: #b5b5b5;
        }

        .calc-btn.operator {
          background: #ff9f0a;
          color: white;
        }

        .calc-btn.operator:hover {
          background: #ffb340;
        }

        .calc-btn.wide {
          grid-column: span 2;
          border-radius: 36px;
          padding-left: 28px;
          justify-content: flex-start;
        }

        .calc-hint {
          text-align: center;
          color: #3a3a3c;
          font-size: 11px;
          margin-top: 20px;
          user-select: none;
        }
      `}</style>
    </div>
  );
}
