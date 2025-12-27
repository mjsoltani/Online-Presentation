import { createContext, useContext, useMemo, useState } from 'react';
import { InfoDialog } from './ui/info-dialog';

const ModalContext = createContext(null);

export function ModalProvider({ children }) {
  const [modal, setModal] = useState(null);

  const api = useMemo(() => {
    return {
      open: (next) => setModal(next),
      close: () => setModal(null),
    };
  }, []);

  return (
    <ModalContext.Provider value={api}>
      {children}
      <InfoDialog
        open={Boolean(modal)}
        title={modal?.title}
        subtitle={modal?.subtitle}
        onClose={api.close}
      >
        {modal?.content}
      </InfoDialog>
    </ModalContext.Provider>
  );
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error('useModal must be used within ModalProvider');
  }
  return ctx;
}

