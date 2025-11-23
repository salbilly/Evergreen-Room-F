import { createContext, useContext, useEffect, useState } from "react";

const LevelContext = createContext(null);

const LEVELS = [
  { id: 1, name: "Forest Wanderer", xp: 0 },
  { id: 2, name: "Soft Mage", xp: 30 },
  { id: 3, name: "Night Guardian", xp: 80 },
  { id: 4, name: "Evergreen Hero", xp: 150 },
  { id: 5, name: "Ancient Evergreen Spirit", xp: 300 }
];

function getLevelForXp(xp) {
  let current = LEVELS[0];
  for (const level of LEVELS) {
    if (xp >= level.xp) current = level;
  }
  return current;
}

export function LevelProvider({ children }) {
  const [xp, setXp] = useState(0);

  // Load XP from localStorage once
  useEffect(() => {
    const saved = localStorage.getItem("evergreen_xp");
    if (saved) {
      const value = Number(saved);
      if (!Number.isNaN(value)) {
        setXp(value);
      }
    }
  }, []);

  // Save XP whenever it changes
  useEffect(() => {
    localStorage.setItem("evergreen_xp", String(xp));
  }, [xp]);

  function addXp(amount, source = "unknown") {
    if (!amount || amount <= 0) return;
    setXp((prev) => prev + amount);
    // If you ever want to debug:
    // console.log(`Gained ${amount} XP from ${source}`);
  }

  const currentLevel = getLevelForXp(xp);
  const nextLevel = LEVELS.find((lvl) => lvl.xp > xp) || null;
  const xpToNext = nextLevel ? nextLevel.xp - xp : null;

  return (
    <LevelContext.Provider
      value={{
        xp,
        addXp,
        currentLevel,
        nextLevel,
        xpToNext,
        levels: LEVELS
      }}
    >
      {children}
    </LevelContext.Provider>
  );
}

export function useLevel() {
  const ctx = useContext(LevelContext);
  if (!ctx) {
    throw new Error("useLevel must be used inside a LevelProvider");
  }
  return ctx;
}
