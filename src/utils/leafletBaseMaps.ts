import L from 'leaflet';

export type MapProviderId =
  | 'vector-atlas'
  | 'osm'
  | 'esri-topo'
  | 'esri-natgeo'
  | 'esri-satellite';

export interface MapProviderMeta {
  id: MapProviderId;
  shortName: string;
  fullName: string;
  url?: string;
  attribution: string;
  maxZoom: number;
  oceanBg: string;
}

export const MAP_PROVIDERS: Record<MapProviderId, MapProviderMeta> = {
  'vector-atlas': {
    id: 'vector-atlas',
    shortName: 'Atlas Nội Bộ (Offline)',
    fullName: 'Bản đồ Vector Địa Sử Tích Hợp Sẵn',
    attribution: 'Natural Earth 1:50m Vector Atlas',
    maxZoom: 14,
    oceanBg: '#0b192c',
  },
  'esri-topo': {
    id: 'esri-topo',
    shortName: 'Địa hình (Esri)',
    fullName: 'Esri World Topographic Map',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
    maxZoom: 18,
    oceanBg: '#cad2d3',
  },
  osm: {
    id: 'osm',
    shortName: 'OpenStreetMap',
    fullName: 'OpenStreetMap Quốc Tế',
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19,
    oceanBg: '#aad3df',
  },
  'esri-natgeo': {
    id: 'esri-natgeo',
    shortName: 'NatGeo Lịch sử',
    fullName: 'National Geographic World Atlas',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/NatGeo_World_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; National Geographic',
    maxZoom: 16,
    oceanBg: '#b5d0d0',
  },
  'esri-satellite': {
    id: 'esri-satellite',
    shortName: 'Vệ tinh Thực tế',
    fullName: 'Esri World Imagery Vệ Tinh + Biên giới',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
    maxZoom: 18,
    oceanBg: '#081424',
  },
};

// Singleton in-memory cache for local GeoJSON so it is fetched at most once across the entire session
let cachedCountriesGeo: GeoJSON.FeatureCollection | null = null;
let cachedRiversGeo: GeoJSON.FeatureCollection | null = null;
let loadingPromise: Promise<{
  countries: GeoJSON.FeatureCollection | null;
  rivers: GeoJSON.FeatureCollection | null;
}> | null = null;

export async function loadLocalWorldVectorData() {
  if (cachedCountriesGeo) {
    return { countries: cachedCountriesGeo, rivers: cachedRiversGeo };
  }
  if (!loadingPromise) {
    loadingPromise = Promise.all([
      fetch('/world-countries.json')
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
      fetch('/world-rivers.json')
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
    ]).then(([countries, rivers]) => {
      cachedCountriesGeo = countries;
      cachedRiversGeo = rivers;
      return { countries, rivers };
    });
  }
  return loadingPromise;
}

// Color palette for distinct neighboring countries in Vector Atlas mode
const COUNTRY_PALETTE = [
  '#1e2f48',
  '#243854',
  '#1b2b42',
  '#293e5c',
  '#21334d',
  '#19283d',
];

function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

/**
 * Renders the built-in 1:50m Natural Earth vector world map (countries, borders, rivers, graticules, Vietnamese labels)
 * into a dedicated Leaflet LayerGroup. Can operate either as the primary Vector Atlas or as a border/fallback overlay.
 */
export async function renderVectorWorldLayer(
  targetGroup: L.LayerGroup,
  renderer: L.Canvas,
  mode: 'full-dark' | 'hybrid-borders'
) {
  const { countries, rivers } = await loadLocalWorldVectorData();
  targetGroup.clearLayers();

  // 1. Subtle Latitude / Longitude Graticule Grid in full-dark mode
  if (mode === 'full-dark') {
    for (let lat = -60; lat <= 75; lat += 15) {
      L.polyline(
        [
          [lat, -180],
          [lat, 300],
        ],
        {
          renderer,
          color: lat === 0 ? '#38bdf8' : '#334155',
          weight: lat === 0 ? 1 : 0.6,
          opacity: lat === 0 ? 0.3 : 0.25,
          dashArray: '4 6',
          interactive: false,
        }
      ).addTo(targetGroup);
    }
    for (let lng = -180; lng <= 300; lng += 15) {
      L.polyline(
        [
          [-80, lng],
          [85, lng],
        ],
        {
          renderer,
          color: '#334155',
          weight: 0.6,
          opacity: 0.22,
          dashArray: '4 6',
          interactive: false,
        }
      ).addTo(targetGroup);
    }
  }

  // 2. Countries Polygon Layer
  if (countries) {
    const geoLayer = L.geoJSON(countries, {
      style: (feature) => {
        const name = feature?.properties?.en || '';
        const fill =
          COUNTRY_PALETTE[hashString(name) % COUNTRY_PALETTE.length];
        if (mode === 'hybrid-borders') {
          return {
            renderer,
            color: 'rgba(253, 224, 71, 0.45)',
            weight: 1.0,
            fillOpacity: 0,
            interactive: false,
          };
        }
        return {
          renderer,
          color: '#52698a',
          weight: 1.0,
          fillColor: fill,
          fillOpacity: 0.96,
        };
      },
      onEachFeature: (feature, layer) => {
        if (mode === 'full-dark' && feature.properties?.name) {
          layer.bindTooltip(feature.properties.name, {
            sticky: true,
            direction: 'top',
            className: 'country-vector-tooltip',
          });
        }
      },
    });
    geoLayer.addTo(targetGroup);

    // 3. Country Name Labels placed cleanly at Natural Earth LABEL_X / LABEL_Y centroids
    countries.features.forEach((f: any) => {
      const props = f.properties;
      if (
        props &&
        typeof props.lx === 'number' &&
        typeof props.ly === 'number' &&
        props.name &&
        (props.rank <= 4 || mode === 'full-dark')
      ) {
        if (props.rank > 5) return;
        const labelIcon = L.divIcon({
          className: 'bg-transparent border-0 pointer-events-none',
          iconSize: [100, 16],
          iconAnchor: [50, 8],
          html: `<div style="
            text-align:center;
            font-size:${props.rank <= 2 ? '10.5px' : '9px'};
            font-weight:700;
            letter-spacing:0.05em;
            text-transform:uppercase;
            color:${mode === 'hybrid-borders' ? '#fef08a' : '#94a3b8'};
            text-shadow:0 1px 3px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.9);
            white-space:nowrap;
            pointer-events:none;
          ">${props.name}</div>`,
        });
        L.marker([props.ly, props.lx], {
          icon: labelIcon,
          interactive: false,
          keyboard: false,
        }).addTo(targetGroup);
      }
    });
  }

  // 4. Major Historical Rivers (Nile, Tigris, Euphrates, Danube, Rhine, Yangtze, Red River, Mekong...)
  if (rivers && mode === 'full-dark') {
    L.geoJSON(rivers, {
      style: {
        renderer,
        color: '#38bdf8',
        weight: 1.1,
        opacity: 0.42,
        interactive: false,
      },
    }).addTo(targetGroup);
  }
}
