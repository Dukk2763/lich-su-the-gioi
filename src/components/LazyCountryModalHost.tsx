import React from 'react';
import {
  COUNTRY_BY_ID,
  WORLD_COUNTRIES_HISTORY,
} from '../data/worldCountriesHistory';
import { WarRecord } from '../types/history';
import { CommanderProfile } from '../data/commanders';
import { MediaItem } from '../data/mediaCatalog';
import { CountryDetailModal } from './CountryDetailModal';
import type { CountryRulerRouteFocus } from '../utils/router';

interface LazyCountryModalHostProps {
  countryId: string;
  focusRulerTarget?: CountryRulerRouteFocus | null;
  onClose: () => void;
  onChangeCountryId: (nextId: string) => void;
  onSelectWar: (war: WarRecord) => void;
  onSelectCommander: (commander: CommanderProfile) => void;
  onOpenLightbox: (items: MediaItem[], index?: number) => void;
  onOpenCountryGenealogy?: (countryIso: string) => void;
}

export const LazyCountryModalHost: React.FC<LazyCountryModalHostProps> = ({
  countryId,
  focusRulerTarget = null,
  onClose,
  onChangeCountryId,
  onSelectWar,
  onSelectCommander,
  onOpenLightbox,
  onOpenCountryGenealogy,
}) => {
  const country = COUNTRY_BY_ID[countryId];
  if (!country) return null;

  const handleNavigate = (dir: 'prev' | 'next') => {
    const idx = WORLD_COUNTRIES_HISTORY.findIndex((c) => c.id === country.id);
    if (idx === -1) return;
    const nextIdx =
      dir === 'next'
        ? (idx + 1) % WORLD_COUNTRIES_HISTORY.length
        : (idx - 1 + WORLD_COUNTRIES_HISTORY.length) %
          WORLD_COUNTRIES_HISTORY.length;
    onChangeCountryId(WORLD_COUNTRIES_HISTORY[nextIdx].id);
  };

  return (
    <CountryDetailModal
      country={country}
      focusRulerTarget={focusRulerTarget}
      onClose={onClose}
      onSelectWar={onSelectWar}
      onSelectCommander={onSelectCommander}
      onOpenLightbox={onOpenLightbox}
      onNavigateCountry={handleNavigate}
      onOpenCountryGenealogy={onOpenCountryGenealogy}
    />
  );
};

export default LazyCountryModalHost;
