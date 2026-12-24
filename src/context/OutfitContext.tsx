import React, { createContext, useContext } from 'react';
import { RobotOutfitId } from '../types';

const OutfitContext = createContext<RobotOutfitId>('classic');

export const OutfitProvider: React.FC<{
  outfitId: RobotOutfitId;
  children: React.ReactNode;
}> = ({ outfitId, children }) => (
  <OutfitContext.Provider value={outfitId}>{children}</OutfitContext.Provider>
);

export function useEquippedOutfit(): RobotOutfitId {
  return useContext(OutfitContext);
}
