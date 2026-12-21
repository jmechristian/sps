'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import MapboxMap, {
  Marker,
  NavigationControl,
  Popup,
  type MapRef,
} from 'react-map-gl/mapbox';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Icon } from '@/components/Icon';
import type { BrandPlace } from '@/lib/brand-map';

const TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || '';
const FRAME_NORTH = 37;

const CATEGORY_COLORS: Record<string, string> = {
  'Consumer Goods': '#e54926',
  Industrial: '#15345e',
  'Durable Goods': '#d4920a',
};

function categoryColor(category: string) {
  return CATEGORY_COLORS[category] || '#15345e';
}

function placeColor(place: BrandPlace) {
  const categories = new Set(
    place.brands.map((brand) => brand.category).filter(Boolean),
  );
  if (categories.size === 1) return categoryColor([...categories][0]);
  return '#15345e';
}

export function BrandMap({ places }: { places: BrandPlace[] }) {
  const mapRef = useRef<MapRef>(null);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    setActive(true);
    return () => {
      setActive(false);
      setReady(false);
    };
  }, []);

  const regions = useMemo(
    () => [...new Set(places.map((place) => place.region).filter(Boolean))].sort(),
    [places],
  );

  const scoped = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return places.flatMap((place) => {
      if (region !== 'All' && place.region !== region) return [];
      const where = `${place.city} ${place.region}`.toLowerCase();
      if (!needle || where.includes(needle)) return [place];
      const brands = place.brands.filter((brand) => brand.name.toLowerCase().includes(needle));
      return brands.length ? [{ ...place, brands, count: brands.length }] : [];
    });
  }, [places, query, region]);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const place of scoped) {
      for (const brand of place.brands) {
        if (brand.category)
          counts.set(brand.category, (counts.get(brand.category) || 0) + 1);
      }
    }
    return [...counts.entries()].sort(
      (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
    );
  }, [scoped]);

  const visible = useMemo(() => {
    if (filter === 'All') return scoped;
    return scoped
      .map((place) => ({
        ...place,
        brands: place.brands.filter((brand) => brand.category === filter),
      }))
      .filter((place) => place.brands.length > 0);
  }, [filter, scoped]);

  const selected = visible.find((place) => place.id === selectedId) || null;

  useEffect(() => {
    if (!ready || visible.length === 0) return;
    const map = mapRef.current;
    if (!map) return;
    const framed = visible.filter((place) => place.latitude <= FRAME_NORTH);
    const frame = framed.length > 0 ? framed : visible;
    const first = frame[0];
    let west = first.longitude;
    let east = first.longitude;
    let south = first.latitude;
    let north = first.latitude;
    for (const place of frame) {
      west = Math.min(west, place.longitude);
      east = Math.max(east, place.longitude);
      south = Math.min(south, place.latitude);
      north = Math.max(north, place.latitude);
    }
    map.fitBounds(
      [
        [west, south],
        [east, north],
      ],
      { padding: 36, maxZoom: 7, duration: 600 },
    );
  }, [ready, visible]);

  if (!TOKEN) {
    return (
      <p className='text-muted'>The map token is not configured.</p>
    );
  }

  return (
    <div className='regional-map' style={{ marginTop: 28, background: '#fffdf9', border: '1px solid var(--line)' }}>
      <div className='regional-map-controls' style={{ display: 'flex', gap: 15, padding: 22, borderBottom: '1px solid var(--line)', flexWrap: 'wrap' }}>
        <label className='search-input' style={{ flex: 1, maxWidth: 'none' }}>
          <Icon name='search' />
          <span className='sr-only'>Search the map by company or city</span>
          <input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelectedId(null);
            }}
            placeholder='Search company or city'
          />
        </label>
        <label className='map-state-field' style={{ minWidth: 205 }}>
          <span className='sr-only'>Filter the map by state</span>
          <select
            value={region}
            onChange={(event) => {
              setRegion(event.target.value);
              setSelectedId(null);
            }}
            style={{ width: '100%', height: 51, border: '1px solid #c9bfae', padding: '12px 15px', background: '#fff' }}
          >
            <option value='All'>All states</option>
            {regions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <button
          type='button'
          onClick={() => {
            setQuery('');
            setRegion('All');
            setFilter('All');
            setSelectedId(null);
          }}
          className='map-reset'
        >
          Reset map
        </button>
      </div>
      <div className='regional-map-categories' style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '15px 22px', background: '#f7f4ef', borderBottom: '1px solid var(--line)' }}>
        <FilterChip
          active={filter === 'All'}
          color='#f7f4ef'
          label='All'
          onClick={() => {
            setFilter('All');
            setSelectedId(null);
          }}
        />
        {categories.map(([name]) => (
          <FilterChip
            key={name}
            active={filter === name}
            color={categoryColor(name)}
            label={name}
            onClick={() => {
              setFilter(name);
              setSelectedId(null);
            }}
          />
        ))}
      </div>
      <div>
        {active ? (
        <MapboxMap
          ref={mapRef}
          mapboxAccessToken={TOKEN}
          initialViewState={{ longitude: -82.4, latitude: 34.7, zoom: 5.2 }}
          style={{ width: '100%', height: 560 }}
          mapStyle='mapbox://styles/mapbox/light-v11'
          cooperativeGestures
          onLoad={() => setReady(true)}
          onClick={() => setSelectedId(null)}
        >
          {ready && <NavigationControl position='top-right' showCompass={false} />}
          {ready && visible.map((place) => {
            const where = [place.city, place.region].filter(Boolean).join(', ');
            const count = filter === 'All' ? place.count : place.brands.length;
            const color =
              filter === 'All' ? placeColor(place) : categoryColor(filter);
            return (
              <Marker
                key={place.id}
                longitude={place.longitude}
                latitude={place.latitude}
                anchor='center'
              >
                <button
                  type='button'
                  aria-label={
                    count === 1
                      ? place.brands[0]?.name || where
                      : `${count} in ${where}`
                  }
                  onClick={(event) => {
                    event.stopPropagation();
                    setSelectedId(place.id);
                  }}
                  className={
                    count === 1
                      ? 'block h-3.5 w-3.5 rounded-full border-2 border-white shadow'
                      : 'grid h-7 min-w-7 place-items-center rounded-full border-2 border-white px-1 text-[11px] font-semibold text-white shadow'
                  }
                  style={{ background: color }}
                >
                  {count > 1 ? count : ''}
                </button>
              </Marker>
            );
          })}
          {ready && selected && (
            <Popup
              longitude={selected.longitude}
              latitude={selected.latitude}
              anchor='bottom'
              offset={14}
              closeOnClick={false}
              onClose={() => setSelectedId(null)}
              className='brand-map-popup'
              maxWidth='280px'
            >
              <p className='text-sm font-semibold text-[#071e36]'>
                {[selected.city, selected.region].filter(Boolean).join(', ')}
              </p>
              <ul className='mt-2 max-h-56 space-y-2 overflow-y-auto pr-1'>
                {selected.brands.map((brand) => (
                  <li key={brand.name} className='flex items-start gap-2'>
                    <span
                      className='mt-1.5 h-2 w-2 shrink-0 rounded-full'
                      style={{ background: categoryColor(brand.category) }}
                    />
                    <span>
                      <span className='block text-sm font-semibold leading-snug text-[#071e36]'>
                        {brand.name}
                      </span>
                      {brand.category && (
                        <span className='block text-xs text-[#071e36]/60'>
                          {brand.category}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </Popup>
          )}
        </MapboxMap>
        ) : (
          <div className='h-[560px] bg-cream-deep' />
        )}
      </div>
    </div>
  );
}

function FilterChip({
  active,
  color,
  label,
  onClick,
}: {
  active: boolean;
  color: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type='button'
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-2 border px-3 py-1.5 text-xs font-semibold tracking-wide ${
        active ? 'border-navy bg-navy text-cream' : 'border-[#c9bfae] bg-white text-deep'
      }`}
    >
      <span className='h-2 w-2 rounded-full' style={{ background: color }} />
      {label}
    </button>
  );
}
