import { createContext, useContext } from 'react';

export interface ListSaveContextType {
  saveRef: React.MutableRefObject<() => Promise<void>>;
}

// Context
export const ListSaveContext = createContext<{
  saveRef: React.MutableRefObject<(() => void) | null>;
} | null>(null);

export const useListSave = () => {
  const context = useContext(ListSaveContext);
  if (!context)
    throw new Error('useListSave must be used within ListSaveProvider');
  return context;
};
