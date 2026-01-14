import { Dispatch, SetStateAction, useEffect, useState } from "react";

const FlagCounter = ({
  visibleTable,
  maxBombs,
  setHasMaxFlags,
  hasMaxFlags,
}: {
  visibleTable: any[];
  maxBombs: number;
  setHasMaxFlags: Dispatch<SetStateAction<boolean>>;
  hasMaxFlags: boolean;
}) => {
  const [count, setCount] = useState<number>(maxBombs);

  useEffect(() => {
    setCount(maxBombs - countFlagsOnTable());
  }, [visibleTable]);

  useEffect(() => {
    if (count <= 0) {
      setHasMaxFlags(true);
    } else {
      if (hasMaxFlags) {
        setHasMaxFlags(false);
      }
    }
  }, [count]);

  const countFlagsOnTable = () => {
    return visibleTable.reduce((rowAcc: number, row: any[]) => {
      return (
        rowAcc +
        row.reduce((acc: number, item) => {
          if (item === "🚩") {
            return acc + 1;
          }
          return acc;
        }, 0)
      );
    }, 0);
  };

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '1.25rem',
    fontWeight: 800,
    minWidth: '4rem',
    height: '3rem',
    padding: '0 1rem',
    background: 'var(--surface)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    border: '2px solid rgba(255, 255, 255, 0.15)',
    borderRadius: 'var(--radius-md)',
    boxShadow: 'var(--shadow-md), inset 0 0 20px rgba(139, 92, 246, 0.1)',
    color: 'var(--text-primary)',
    position: 'relative',
  };

  const valueStyle: React.CSSProperties = {
    marginLeft: '0.5rem',
    background: 'linear-gradient(135deg, var(--primary-light), var(--secondary-light))',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  };

  return (
    <div style={containerStyle}>
      <span style={{ fontSize: '1rem', opacity: 0.6 }}>🚩</span>
      <span style={valueStyle}>{count}</span>
    </div>
  );
};

export default FlagCounter;
