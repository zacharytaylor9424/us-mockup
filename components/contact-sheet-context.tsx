'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

interface ContactSheetContextType {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const ContactSheetContext = createContext<ContactSheetContextType | undefined>(undefined);

export function ContactSheetProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <ContactSheetContext.Provider value={{ open, setOpen }}>
      {children}
    </ContactSheetContext.Provider>
  );
}

export function useContactSheet() {
  const context = useContext(ContactSheetContext);
  if (context === undefined) {
    throw new Error('useContactSheet must be used within a ContactSheetProvider');
  }
  return context;
}

