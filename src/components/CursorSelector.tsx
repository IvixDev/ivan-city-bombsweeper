"use client";

import { selectorCursor } from "@/models/CursorSelector.models";
import { ICursor } from "@/types/CursorSelector.types";
import { Dispatch, SetStateAction } from "react";
import { useMediaQuery } from "react-responsive";

const CursorSelector = ({
  resetTable,
  setSelectedCursor,
  selectedCursor,
}: {
  resetTable: () => void;
  setSelectedCursor: Dispatch<SetStateAction<ICursor>>;
  selectedCursor: ICursor;
}) => {
  const isDesktop = useMediaQuery({ query: "(min-width: 1020px)" });

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'row',
    gap: '0.5rem',
  };

  const getCursorButtonStyle = (isActive: boolean): React.CSSProperties => ({
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.25rem',
    width: '3rem',
    height: '3rem',
    border: '2px solid rgba(255, 255, 255, 0.15)',
    background: isActive
      ? 'linear-gradient(135deg, var(--primary), var(--secondary))'
      : 'var(--surface)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderRadius: 'var(--radius-md)',
    transition: 'all var(--transition-base)',
    boxShadow: isActive ? 'var(--glow-primary)' : 'var(--shadow-sm)',
    borderColor: isActive ? 'var(--primary-light)' : 'rgba(255, 255, 255, 0.15)',
  });

  const resetButtonStyle: React.CSSProperties = {
    borderRadius: 'var(--radius-md)',
    fontFamily: "'Inter', sans-serif",
    fontWeight: 700,
    fontSize: '1rem',
    padding: '0.75rem 1.5rem',
    background: 'linear-gradient(135deg, var(--accent), var(--accent-light))',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
    transition: 'all var(--transition-base)',
    boxShadow: 'var(--shadow-md)',
  };

  return (
    <div style={containerStyle}>
      {selectorCursor.map((cursor) => {
        const isActive = selectedCursor.cursor === cursor.cursor;
        return (
          !isDesktop && (
            <button
              style={getCursorButtonStyle(isActive)}
              key={cursor.cursor}
              onClick={() => setSelectedCursor(cursor)}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                }
              }}
            >
              {cursor.icon}
            </button>
          )
        );
      })}
      <button
        style={resetButtonStyle}
        onClick={resetTable}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = 'var(--glow-accent)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'var(--shadow-md)';
        }}
      >
        🔄 Reiniciar
      </button>
    </div>
  );
};

export default CursorSelector;
