import React, { createContext, useContext, useState } from 'react';
import { BranchId } from '../types';

interface BranchContextValue {
  selectedBranch: BranchId;
  setSelectedBranch: (branch: BranchId) => void;
}

const BranchContext = createContext<BranchContextValue | undefined>(undefined);

export const BranchProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedBranch, setSelectedBranch] = useState<BranchId>('zamalek');

  return (
    <BranchContext.Provider value={{ selectedBranch, setSelectedBranch }}>
      {children}
    </BranchContext.Provider>
  );
};

export const useBranch = () => {
  const ctx = useContext(BranchContext);
  if (!ctx) throw new Error('useBranch must be used within BranchProvider');
  return ctx;
};
