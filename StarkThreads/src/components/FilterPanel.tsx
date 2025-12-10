import { useMemo } from 'react';
import type { Category, Color, Size } from '../types';

interface FilterState {
  categories: Category[];
  sizes: Size[];
  colors: Color[];
  priceRange: [number, number];
  sort: 'price-asc' | 'price-desc' | 'new';
}

interface FilterPanelProps {
  state: FilterState;
  onChange: (next: Partial<FilterState>) => void;
}

const categoryOptions: Category[] = ['T-Shirts', 'Oversized T-Shirts', 'Shirts', 'Bottoms', 'Hoodies', 'Sweatshirts', 'Co-ords', 'Shorts', 'Jerseys', 'Watches', 'Shoes', 'Sneakers', 'Premium Socks'];
const sizeOptions: Size[] = ['S', 'M', 'L', 'XL', 'UK7', 'UK8', 'UK9', 'Free'];
const colorOptions: Color[] = ['Black', 'White', 'Blue', 'Grey', 'Brown', 'Olive', 'Multi'];

export const FilterPanel = ({ state, onChange }: FilterPanelProps) => {
  const priceLabel = useMemo(() => `₹${state.priceRange[0]} - ₹${state.priceRange[1]}`, [state.priceRange]);

  const toggleValue = <T,>(current: T[], value: T) =>
    current.includes(value) ? current.filter((item) => item !== value) : [...current, value];

  return (
    <aside className="filters">
      <div>
        <div className="filters__header">
          <h4>Filters</h4>
          <button onClick={() => onChange({ categories: [], sizes: [], colors: [], priceRange: [500, 8000] })}>Reset</button>
        </div>
        <p className="filters__label">Category</p>
        <div className="filters__chips">
          {categoryOptions.map((category) => (
            <button
              key={category}
              className={state.categories.includes(category) ? 'chip chip--active' : 'chip'}
              onClick={() => onChange({ categories: toggleValue(state.categories, category) })}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="filters__label">Size</p>
        <div className="filters__chips">
          {sizeOptions.map((size) => (
            <button
              key={size}
              className={state.sizes.includes(size) ? 'chip chip--active' : 'chip'}
              onClick={() => onChange({ sizes: toggleValue(state.sizes, size) })}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="filters__label">Color</p>
        <div className="filters__chips">
          {colorOptions.map((color) => (
            <button
              key={color}
              className={state.colors.includes(color) ? 'chip chip--active' : 'chip'}
              onClick={() => onChange({ colors: toggleValue(state.colors, color) })}
            >
              {color}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="filters__label">Price Range</p>
        <p className="filters__value">{priceLabel}</p>
        <input
          type="range"
          min={500}
          max={8000}
          value={state.priceRange[1]}
          onChange={(event) => onChange({ priceRange: [500, Number(event.target.value)] })}
        />
      </div>

      <div>
        <p className="filters__label">Sort by</p>
        <select value={state.sort} onChange={(e) => onChange({ sort: e.target.value as FilterState['sort'] })}>
          <option value="new">New Arrivals</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
    </aside>
  );
};

