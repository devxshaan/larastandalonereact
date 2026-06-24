import { createContext, useContext, useRef } from 'react';

const LoadingContext = createContext(null);

export function LoadingProvider({ children }) {
  const barRef = useRef(null);

  const start = () => barRef.current?.continuousStart();
  const finish = () => barRef.current?.complete();

  return (
    <LoadingContext.Provider value={{ barRef, start, finish }}>
      {children}
    </LoadingContext.Provider>
  );
}

export function useLoadingBar() {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error('useLoadingBar must be used within LoadingProvider');
  }
  return context;
}