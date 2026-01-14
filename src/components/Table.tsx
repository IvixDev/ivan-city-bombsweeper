"use client";

import { generateBombArray } from "@/helpers/bombs.helper";
import {
  addIconToTable,
  gameIsLost,
  gameIsWon,
  markCell,
  openBombsInTable,
  openCell,
} from "@/helpers/table.helper";
import { selectorCursor } from "@/models/CursorSelector.models";
import { CursorEnum, ICursor } from "@/types/CursorSelector.types";
import React, { Dispatch, SetStateAction, useEffect, useLayoutEffect, useState } from "react";
import CursorSelector from "./CursorSelector";
import FlagCounter from "./FlagCounter";

import { useMediaQuery } from "react-responsive";

const TableComponent = ({
  maxBombs,
  maxRow,
  maxCol,
}: {
  maxBombs: number;
  maxRow: number;
  maxCol: number;
}) => {
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });
  const columns = Array(maxCol).fill("");
  const table = Array(maxRow).fill(columns);

  const [visibleTable, setVisibleTable] = useState(table);

  const [bombsArray, setBombsArray] = useState<number[][]>([]);

  const [selectedCursor, setSelectedCursor] = useState<ICursor>(
    selectorCursor.find((cursor) => cursor.cursor === CursorEnum.OPEN) ??
    selectorCursor[0]
  );

  const [hasMaxFlags, setHasMaxFlags] = useState<boolean>(false);

  const [isWon, setIsWon] = useState<boolean>(false);

  const [isLost, setIsLost] = useState<boolean>(false);

  const resetTable = () => {
    setBombsArray([]);
    setIsLost(false);
    setIsWon(false);
  };

  const onClickCell = (indexRow: number, indexColumn: number) => {
    const generatedBombArray = !bombsArray.length
      ? generateBombArray(indexRow, indexColumn, maxCol, maxRow, maxBombs)
      : bombsArray;

    if (!bombsArray.length) {
      setBombsArray(generatedBombArray);
    }

    if (selectedCursor.cursor === CursorEnum.OPEN) {
      if (
        visibleTable[indexRow][indexColumn] !== "🚩" &&
        visibleTable[indexRow][indexColumn] !== "❓"
      ) {
        return openCell(
          indexRow,
          indexColumn,
          generatedBombArray,
          visibleTable,
          maxCol,
          maxRow
        );
      }
    } else {
      return markCell(
        indexRow,
        indexColumn,
        visibleTable,
        selectedCursor,
        hasMaxFlags
      );
    }
    return visibleTable;
  };

  const initTable = () => {
    const newColumns = Array(maxCol).fill("");
    const newTable = Array(maxRow).fill(newColumns);
    setVisibleTable(newTable);
  };

  const newIconWhenRightClick = (indexRow: number, indexColumn: number) => {
    switch (visibleTable[indexRow][indexColumn]) {
      case "":
        return hasMaxFlags ? "❓" : "🚩";
      case "🚩":
        return "❓";
      case "❓":
        return "";
      default:
        return -1;
    }
  };

  const onRightClick = (indexRow: number, indexColumn: number) => {
    const newIcon = newIconWhenRightClick(indexRow, indexColumn);
    if (newIcon !== -1) {
      setVisibleTable(
        addIconToTable(visibleTable, indexRow, indexColumn, newIcon)
      );
    }
  };

  useEffect(() => {
    resetTable();
  }, [maxBombs, maxCol, maxRow]);

  useEffect(() => {
    if (!bombsArray.length) {
      initTable();
    }
  }, [bombsArray]);

  useEffect(() => {
    if (bombsArray.length) {
      setIsWon(gameIsWon(visibleTable, bombsArray));
      setIsLost(gameIsLost(visibleTable));
    }
  }, [visibleTable, bombsArray]);

  useEffect(() => {
    if (isLost) {
      setVisibleTable(openBombsInTable(visibleTable, bombsArray, "💣"));
    }
  }, [isLost]);

  useEffect(() => {
    if (isWon) {
      setVisibleTable(openBombsInTable(visibleTable, bombsArray, "🚩"));
    }
  }, [isWon]);

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1rem',
    width: '100%',
  };

  const messageStyle: React.CSSProperties = {
    fontSize: isMobile ? '1.25rem' : '1.5rem',
    fontWeight: 700,
    padding: '1rem 2rem',
    borderRadius: 'var(--radius-lg)',
    background: 'var(--surface)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    border: '2px solid rgba(255, 255, 255, 0.15)',
    boxShadow: 'var(--shadow-lg)',
    textAlign: 'center',
    maxWidth: '90%',
  };

  const winMessageStyle: React.CSSProperties = {
    ...messageStyle,
    background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(16, 185, 129, 0.2))',
    borderColor: 'rgba(34, 197, 94, 0.5)',
    boxShadow: '0 0 30px rgba(34, 197, 94, 0.3)',
  };

  const loseMessageStyle: React.CSSProperties = {
    ...messageStyle,
    background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.2), rgba(220, 38, 38, 0.2))',
    borderColor: 'rgba(239, 68, 68, 0.5)',
    boxShadow: '0 0 30px rgba(239, 68, 68, 0.3)',
  };

  const controlsStyle: React.CSSProperties = {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
    justifyContent: 'center',
    width: 'fit-content',
    flexWrap: 'wrap',
  };

  /* Logic to fit board in screen by resizing cells */
  const [cellSize, setCellSize] = useState(32);
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    // Initial width
    setWindowWidth(window.innerWidth);

    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useLayoutEffect(() => {
    if (windowWidth === 0) return;

    // Calculate optimal cell size to fit EXACTLY in width
    const padding = 16; // Container padding (8px * 2)
    const border = 4; // Container border
    const gap = 2; // Gap between cells
    const margin = 10; // Extra safety margin

    // Formula: availableWidth = n * size + (n-1) * gap + padding + border + margin
    const availableWidth = windowWidth;

    // optimalSize = (available - padding - border - margin - (n-1)*gap) / n
    const optimalSize = (availableWidth - padding - border - margin - (maxCol - 1) * gap) / maxCol;

    // Floor to stay safe, max 32px (desktop size)
    // No minimum limit -> "Must fit without scroll"
    const finalSize = Math.min(Math.floor(optimalSize), 32);

    // Ensure at least 1px just in case
    setCellSize(Math.max(finalSize, 1));
  }, [maxCol, windowWidth]);

  const boardStyle: React.CSSProperties = {
    display: 'inline-flex',
    gap: '2px',
    flexDirection: 'column',
    padding: '8px',
    background: 'var(--surface)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    border: '2px solid rgba(255, 255, 255, 0.1)',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-lg)',
    maxWidth: '100vw',
    boxSizing: 'border-box', // Ensure padding is included
  };

  const rowStyle: React.CSSProperties = {
    display: 'flex',
    gap: '2px',
    width: 'fit-content',
  };

  const getCellStyle = (isUnopened: boolean): React.CSSProperties => ({
    fontFamily: "'Inter', sans-serif",
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: `${cellSize}px`,
    height: `${cellSize}px`,
    borderRadius: Math.max(2, cellSize / 5) + 'px', // Dynamic radius
    cursor: 'pointer',
    transition: 'all var(--transition-fast)',
    fontWeight: 800,
    fontSize: `${Math.max(10, cellSize * 0.6)}px`, // Dynamic font size
    position: 'relative',
    background: isUnopened ? 'var(--cell-unopened)' : 'var(--cell-opened)',
    border: isUnopened
      ? '1px solid rgba(255, 255, 255, 0.1)'
      : '1px solid rgba(255, 255, 255, 0.05)',
    flexShrink: 0,
  });

  return (
    <div style={containerStyle}>
      {isWon && (
        <div style={winMessageStyle}>
          👏✨ ¡Enhorabuena, has ganado titán! 👏✨
        </div>
      )}
      {isLost && (
        <div style={loseMessageStyle}>
          💥 Has perdido 💥
        </div>
      )}
      <div style={controlsStyle}>
        {!isWon && !isLost && (
          <FlagCounter
            visibleTable={visibleTable}
            maxBombs={maxBombs}
            setHasMaxFlags={setHasMaxFlags}
            hasMaxFlags={hasMaxFlags}
          />
        )}
        <CursorSelector
          resetTable={resetTable}
          selectedCursor={selectedCursor}
          setSelectedCursor={setSelectedCursor}
        />
      </div>
      <div style={boardStyle}>
        {visibleTable.map((row, indexRow) => {
          return (
            <div key={indexRow} style={rowStyle}>
              {row.map((item: string, idx: number) => {
                const isUnopened = item === "" || item === "🚩" || item === "❓";
                return (
                  <div
                    style={getCellStyle(isUnopened)}
                    key={idx}
                    onContextMenu={() => onRightClick(indexRow, idx)}
                    onClick={() => {
                      if (!isLost && !isWon) {
                        setVisibleTable(onClickCell(indexRow, idx));
                      }
                    }}
                    onMouseEnter={(e) => {
                      if (isUnopened) {
                        e.currentTarget.style.background = 'var(--cell-hover)';
                        e.currentTarget.style.transform = 'scale(1.05)';
                        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (isUnopened) {
                        e.currentTarget.style.background = 'var(--cell-unopened)';
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                      }
                    }}
                  >
                    <CellSwitch item={item} />
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const CellSwitch = ({ item }: { item: string | number }) => {
  const getCellColor = () => {
    switch (item) {
      case 1:
        return "var(--num-1)";
      case 2:
        return "var(--num-2)";
      case 3:
        return "var(--num-3)";
      case 4:
        return "var(--num-4)";
      case 5:
        return "var(--num-5)";
      case 6:
        return "var(--num-6)";
      case 7:
        return "var(--num-7)";
      case 8:
        return "var(--num-8)";
      default:
        return "var(--text-primary)";
    }
  };

  switch (item) {
    case 0:
      return null;
    case "💥":
    case "❓":
    case "💣":
    case "🚩":
      return <span style={{ fontSize: '1.25rem' }}>{item}</span>;
    case "":
      return null;
    default:
      return (
        <span style={{
          fontSize: '1.125rem',
          color: getCellColor(),
          fontWeight: 800,
          textShadow: `0 0 10px ${getCellColor()}40`
        }}>
          {item}
        </span>
      );
  }
};

export default TableComponent;
