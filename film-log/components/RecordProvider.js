'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { loadRecords, saveRecords } from '@/lib/records';

const RecordContext = createContext(null);

export default function RecordProvider({ children }) {
  const [records, setRecords] = useState(loadRecords);

  useEffect(() => {
    saveRecords(records);
  }, [records]);

  function changeRecord(id, field, value) {
    setRecords((prev) => ({
      ...prev,
      [id]: { ...prev[id], [field]: value },
    }));
  }

  return (
    <RecordContext.Provider value={{ records, changeRecord }}>
      {children}
    </RecordContext.Provider>
  );
}

export function useRecords() {
  return useContext(RecordContext);
}
