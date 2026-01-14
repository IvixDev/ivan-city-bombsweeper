"use client";

import { selectorModes } from "@/models/ModeSelector.models";
import { IMode } from "@/types/ModeSelector.types";
import { Dispatch, SetStateAction } from "react";

import { useMediaQuery } from "react-responsive";

const ModeSelector = ({
  setSelectedMode,
  selectedMode,
}: {
  setSelectedMode: Dispatch<SetStateAction<IMode>>;
  selectedMode: IMode;
}) => {
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    gap: '0.5rem',
    padding: '0.5rem',
    background: 'var(--surface)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-md)',
    flexWrap: 'wrap',
    justifyContent: 'center',
  };

  const getButtonStyle = (isActive: boolean): React.CSSProperties => ({
    cursor: 'pointer',
    fontSize: isMobile ? '0.875rem' : '1rem',
    fontWeight: 600,
    padding: isMobile ? '0.5rem 1rem' : '0.75rem 1.5rem',
    borderRadius: 'var(--radius-md)',
    transition: 'all var(--transition-base)',
    color: isActive ? 'white' : 'var(--text-secondary)',
    border: 'none',
    background: isActive
      ? 'linear-gradient(135deg, var(--primary), var(--secondary))'
      : 'transparent',
    boxShadow: isActive ? 'var(--glow-primary)' : 'none',
  });

  return (
    <div style={containerStyle}>
      {selectorModes.map((mode) => {
        const isActive = selectedMode.mode === mode.mode;
        return (
          <button
            style={getButtonStyle(isActive)}
            key={mode.mode}
            onClick={() => setSelectedMode(mode)}
            onMouseEnter={(e) => {
              if (!isActive) {
                e.currentTarget.style.color = 'var(--text-primary)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                e.currentTarget.style.color = 'var(--text-secondary)';
                e.currentTarget.style.transform = 'translateY(0)';
              }
            }}
          >
            {mode.mode}
          </button>
        );
      })}
    </div>
  );
};

export default ModeSelector;
