// Product catalog for Terra & Clay.
// Icons are small inline SVGs (no external image requests — keeps the page fast).

function potIcon(kind, color) {
  const stroke = color;
  switch (kind) {
    case 'mug':
      return `<svg viewBox="0 0 64 64" fill="none" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M14 20h28v26a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6V20Z"/>
        <path d="M42 26h4a6 6 0 0 1 0 12h-4"/>
        <path d="M20 12c1-2 3-2 4 0" />
      </svg>`;
    case 'bowl':
      return `<svg viewBox="0 0 64 64" fill="none" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M10 28h44a22 14 0 0 1-44 0Z"/>
        <path d="M18 42l-2 6h32l-2-6"/>
      </svg>`;
    case 'vase':
      return `<svg viewBox="0 0 64 64" fill="none" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M26 10h12l2 8-6 8 8 12a10 10 0 0 1-20 0l8-12-6-8 2-8Z"/>
      </svg>`;
    case 'planter':
      return `<svg viewBox="0 0 64 64" fill="none" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M16 24h32l-4 26a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4L16 24Z"/>
        <path d="M12 24h40"/>
        <path d="M32 24c-4-8-2-14 0-16 2 2 4 8 0 16Z"/>
      </svg>`;
    case 'plate':
      return `<svg viewBox="0 0 64 64" fill="none" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="32" cy="32" r="20"/>
        <circle cx="32" cy="32" r="12"/>
      </svg>`;
    default:
      return '';
  }
}

const PRODUCTS = [
  { id: 'p01', name: 'Ash Speckle Mug', cat: 'Mugs', price: 24, rating: 4.8, icon: 'mug', color: '#5b6c5d' },
  { id: 'p02', name: 'Midnight Glaze Mug', cat: 'Mugs', price: 26, rating: 4.6, icon: 'mug', color: '#22241f' },
  { id: 'p03', name: 'Oat Milk Mug', cat: 'Mugs', price: 22, rating: 4.7, icon: 'mug', color: '#a8552e' },
  { id: 'p04', name: 'Nested Stoneware Bowl', cat: 'Bowls', price: 32, rating: 4.9, icon: 'bowl', color: '#5b6c5d' },
  { id: 'p05', name: 'Shallow Pasta Bowl', cat: 'Bowls', price: 28, rating: 4.5, icon: 'bowl', color: '#a8552e' },
  { id: 'p06', name: 'Speckled Cereal Bowl', cat: 'Bowls', price: 19, rating: 4.4, icon: 'bowl', color: '#22241f' },
  { id: 'p07', name: 'Long-Neck Bud Vase', cat: 'Vases', price: 38, rating: 4.9, icon: 'vase', color: '#5b6c5d' },
  { id: 'p08', name: 'Rounded Table Vase', cat: 'Vases', price: 44, rating: 4.6, icon: 'vase', color: '#a8552e' },
  { id: 'p09', name: 'Terra Planter, Small', cat: 'Planters', price: 30, rating: 4.7, icon: 'planter', color: '#5b6c5d' },
  { id: 'p10', name: 'Terra Planter, Large', cat: 'Planters', price: 52, rating: 4.8, icon: 'planter', color: '#22241f' },
  { id: 'p11', name: 'Glazed Side Plate', cat: 'Plates', price: 18, rating: 4.3, icon: 'plate', color: '#a8552e' },
  { id: 'p12', name: 'Dinner Plate Set (x2)', cat: 'Plates', price: 46, rating: 4.9, icon: 'plate', color: '#5b6c5d' },
];
