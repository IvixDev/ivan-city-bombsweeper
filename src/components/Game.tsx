"use client";

import ModeSelector from "@/components/ModeSelector";
import TableComponent from "@/components/Table";
import { selectorModes } from "@/models/ModeSelector.models";
import { IMode, ModesEnum } from "@/types/ModeSelector.types";
import { useState } from "react";

import { useMediaQuery } from "react-responsive";

const Game = () => {
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });

  const [selectedMode, setSelectedMode] = useState<IMode>(
    selectorModes.find((mode) => mode.mode === ModesEnum.EASY) ??
    selectorModes[0]
  );

  const containerStyle: React.CSSProperties = {
    userSelect: 'none',
    minHeight: '100vh',
    padding: isMobile ? '1rem 0.5rem' : '2rem 1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: isMobile ? '1rem' : '2rem',
    alignItems: 'center',
    justifyContent: 'flex-start',
    position: 'relative',
    zIndex: 1,
  };

  const titleStyle: React.CSSProperties = {
    fontFamily: "'Outfit', sans-serif",
    fontSize: isMobile ? '2.5rem' : 'clamp(2.5rem, 8vw, 4.5rem)',
    fontWeight: 900,
    background: 'linear-gradient(135deg, var(--primary), var(--secondary), var(--accent))',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    margin: 0,
    letterSpacing: '-0.02em',
    filter: 'drop-shadow(0 0 20px rgba(139, 92, 246, 0.4))',
    padding: '0 0.5rem',
  };

  const contentStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: 'fit-content',
  };

  return (
    <div
      style={containerStyle}
      onContextMenu={(e) => e.preventDefault()}
    >
      <h1 style={titleStyle}>💣 Buscaminas</h1>
      <div style={contentStyle}>
        <ModeSelector
          setSelectedMode={setSelectedMode}
          selectedMode={selectedMode}
        />
        <TableComponent {...selectedMode} />
      </div>
    </div>
  );
};

export default Game;
