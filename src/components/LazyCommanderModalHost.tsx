import React from 'react';
import { HISTORICAL_COMMANDERS } from '../data/commanders';
import { WarRecord } from '../types/history';
import { MediaItem } from '../data/mediaCatalog';
import { CommanderDetailModal } from './CommanderDetailModal';

interface LazyCommanderModalHostProps {
  commanderId: string;
  onClose: () => void;
  onSelectWar: (war: WarRecord) => void;
  onOpenLightbox: (items: MediaItem[], idx: number) => void;
}

export const LazyCommanderModalHost: React.FC<LazyCommanderModalHostProps> = ({
  commanderId,
  onClose,
  onSelectWar,
  onOpenLightbox,
}) => {
  const commander = HISTORICAL_COMMANDERS.find((c) => c.id === commanderId);
  if (!commander) return null;

  return (
    <CommanderDetailModal
      commander={commander}
      onClose={onClose}
      onSelectWar={onSelectWar}
      onOpenLightbox={onOpenLightbox}
    />
  );
};

export default LazyCommanderModalHost;
