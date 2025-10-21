import { createContext,useContext, useRef } from "react";

// 1)Создаем контекст

const ScrollContext = createContext();

// Создаем компонент ScrollProvider

export const ScrollProvider = ({ children }) => {
  const formsRef = useRef(null);

  const scrollToForms = () => {
    formsRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  };

  return (
    <ScrollContext.Provider value={{ formsRef, scrollToForms }}>
      {children}
    </ScrollContext.Provider>
  );
};

export const useScroll = () => {
  const context = useContext(ScrollContext);
  if (!context) {
    throw new Error('useScroll must be used within a ScrollProvider');
  }
  return context;
//   Мы возвращаем обьект!!!

};
