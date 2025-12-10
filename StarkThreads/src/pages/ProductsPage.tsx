import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { FilterPanel } from '../components/FilterPanel';
import type { Category, Color, Size } from '../types';

interface FilterState {
  categories: Category[];
  sizes: Size[];
  colors: Color[];
  priceRange: [number, number];
  sort: 'price-asc' | 'price-desc' | 'new';
}

const defaultState: FilterState = {
  categories: [],
  sizes: [],
  colors: [],
  priceRange: [500, 8000],
  sort: 'new',
};

const ProductsPage = () => {
  const [params] = useSearchParams();
  const [state, setState] = useState<FilterState>(() => {
    const category = params.get('category') as Category | null;
    return category ? { ...defaultState, categories: [category] } : defaultState;
  });

  const query = params.get('query')?.toLowerCase() ?? '';

  const filteredProducts = useMemo(() => {
    let output = [...products];

    if (query) {
      output = output.filter(
        (product) =>
          product.name.toLowerCase().includes(query) || product.description.toLowerCase().includes(query),
      );
    }

    if (state.categories.length) {
      output = output.filter((product) => state.categories.includes(product.category));
    }
    if (state.sizes.length) {
      output = output.filter((product) => product.sizes.some((size) => state.sizes.includes(size as Size)));
    }
    if (state.colors.length) {
      output = output.filter((product) => product.colors.some((color) => state.colors.includes(color as Color)));
    }
    output = output.filter(
      (product) => product.price >= state.priceRange[0] && product.price <= state.priceRange[1],
    );

    if (state.sort === 'price-asc') {
      output.sort((a, b) => a.price - b.price);
    } else if (state.sort === 'price-desc') {
      output.sort((a, b) => b.price - a.price);
    } else {
      output.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
    }

    return output;
  }, [state]);

  return (
    <div className="page page--products">
      <FilterPanel state={state} onChange={(next) => setState((prev) => ({ ...prev, ...next }))} />
      <section>
        <header className="section__header">
          <div>
            <p className="eyebrow">All Products</p>
            <h2>Clothing & Footwear Catalog</h2>
          </div>
          <p>{filteredProducts.length} results</p>
        </header>
        <div className="grid grid--products">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;

