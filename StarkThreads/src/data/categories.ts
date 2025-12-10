interface CategoryGroup {
  title: string;
  items: string[];
  description?: string;
  highlight?: string;
}

export const mainCategories: CategoryGroup[] = [
  {
    title: 'Men',
    description: 'Engineered fits and bold graphics built for every day wear.',
    items: [
      'T-Shirts',
      'Oversized Tees',
      'Shirts',
      'Bottoms',
      'Hoodies & Sweatshirts',
      'Co-ords',
      'Shorts',
      'Jerseys',
      'Accessories (Caps, Socks, Backpacks, etc.)',
    ],
    highlight: 'Explore the Menswear edit',
  },
  {
    title: 'Women',
    description: 'Premium fabrics with elevated street silhouettes.',
    items: [
      'T-Shirts',
      'Oversized Tees',
      'Tops',
      'Dresses',
      'Bottoms',
      'Co-ords',
      'Hoodies',
      'Nightwear',
      'Accessories',
    ],
    highlight: 'New arrivals drop weekly',
  },
  {
    title: 'Kids',
    description: 'High-energy prints and breathable fabrics for mini trendsetters.',
    items: ['T-Shirts', 'Shorts', 'Nightwear', 'Dresses (Girl)', 'Hoodies'],
    highlight: 'Match with the fam',
  },
  {
    title: 'Shoes',
    description: 'Comfort-first footwear for streets, courts, and studios.',
    items: ['Sneakers', 'Slip-ons', 'Accessories'],
    highlight: 'Comfort engineered soles',
  },
  {
    title: 'Accessories',
    description: 'Layer your fits with statement gear and everyday essentials.',
    items: ['Phone Cases', 'Bags & Backpacks', 'Caps', 'Socks', 'Bottles', 'Badges & Stickers', 'Stationery'],
    highlight: 'Gift-ready bundles now live',
  },
];

export const fandomCollections = [
  'Marvel',
  'DC',
  'Naruto',
  'Anime Collection',
  'Harry Potter',
  'WWE',
  'IPL Teams',
  'Disney',
  'Friends',
  'Money Heist',
];

