import React, { createContext, useState, ReactNode } from "react";

type HistoryItem = {
  expression: string;
  result: string;
};

type HistoryContextType = {
  history: HistoryItem[];
  addHistory: (expression: string, result: string) => void;
};

export const HistoryContext = createContext<HistoryContextType>({
  history: [],
  addHistory: () => {},
});

export const HistoryProvider = ({ children }: { children: ReactNode }) => {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const addHistory = (expression: string, result: string) => {
    setHistory((prev) => [...prev, { expression, result }]);
  };

  return (
    <HistoryContext.Provider value={{ history, addHistory }}>
      {children}
    </HistoryContext.Provider>
  );
};
