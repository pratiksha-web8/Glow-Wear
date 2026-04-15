export const PRODUCTS = [
  {
    id: '1',
    name: 'Silk Evening Gown',
    price: 299,
    category: 'Gowns',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    reviews: 124,
    fabric: 'Silk',
    color: 'Lavender',
    size: ['S', 'M', 'L']
  },
  {
    id: '2',
    name: 'Peach Summer Dress',
    price: 159,
    category: 'Dresses',
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&q=80&w=800',
    rating: 4.5,
    reviews: 89,
    fabric: 'Cotton',
    color: 'Peach',
    size: ['XS', 'S', 'M']
  },
  {
    id: '3',
    name: 'Velvet Party Wear',
    price: 349,
    category: 'Party',
    image: 'https://images.unsplash.com/photo-1539109132382-381bb3f1c2b3?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    reviews: 56,
    fabric: 'Velvet',
    color: 'Dark Purple',
    size: ['M', 'L', 'XL']
  },
  {
    id: '4',
    name: 'Linen Casual Suit',
    price: 199,
    category: 'Suits',
    image: 'https://images.unsplash.com/photo-1594932224456-75a779401e28?auto=format&fit=crop&q=80&w=800',
    rating: 4.2,
    reviews: 45,
    fabric: 'Linen',
    color: 'White',
    size: ['S', 'M', 'L', 'XL']
  }
];

export const TAILORS = [
  {
    id: 't1',
    name: 'Master Ji Designs',
    rating: 4.9,
    location: 'Mumbai',
    image: 'https://images.unsplash.com/photo-1558222218-b7b54eede3f3?auto=format&fit=crop&q=80&w=400',
    specialty: ['Gowns', 'Suits'],
    stats: {
      completed: 1240,
      received: 45,
      ongoing: 12
    },
    portfolio: [
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1594932224456-75a779401e28?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1539109132382-381bb3f1c2b3?auto=format&fit=crop&q=80&w=400'
    ],
    reviews: [
      { id: 1, user: 'Priya S.', rating: 5, comment: 'Amazing fitting! Master Ji really knows his craft.', date: '2 days ago' },
      { id: 2, user: 'Rahul M.', rating: 4, comment: 'Great suit tailoring, slightly delayed but worth it.', date: '1 week ago' }
    ]
  },
  {
    id: 't2',
    name: 'The Stitch Studio',
    rating: 4.7,
    location: 'Delhi',
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&q=80&w=400',
    specialty: ['Dresses', 'Casual'],
    stats: {
      completed: 850,
      received: 30,
      ongoing: 8
    },
    portfolio: [
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1598559069352-3d8437b0d42c?auto=format&fit=crop&q=80&w=400'
    ],
    reviews: [
      { id: 1, user: 'Anjali K.', rating: 5, comment: 'The best studio in Delhi for summer dresses!', date: '3 days ago' }
    ]
  },
  {
    id: 't3',
    name: 'Elite Couture',
    rating: 5.0,
    location: 'Mumbai',
    image: 'https://images.unsplash.com/photo-1595533613382-351d394793a5?auto=format&fit=crop&q=80&w=400',
    specialty: ['Luxury Gowns', 'Bridal Wear'],
    isPremium: true,
    experience: '20+ years',
    stats: {
      completed: 5000,
      received: 120,
      ongoing: 25
    },
    portfolio: [
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=400'
    ],
    reviews: [
      { id: 1, user: 'Sonia V.', rating: 5, comment: 'Exquisite work. Truly elite.', date: '1 month ago' }
    ]
  },
  {
    id: 't4',
    name: 'Royal Stitches',
    rating: 4.9,
    location: 'Delhi',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=400',
    specialty: ['Sherwanis', 'Tuxedos'],
    isPremium: true,
    experience: '15+ years',
    stats: {
      completed: 3200,
      received: 85,
      ongoing: 15
    },
    portfolio: [
      'https://images.unsplash.com/photo-1594932224456-75a779401e28?auto=format&fit=crop&q=80&w=400'
    ],
    reviews: [
      { id: 1, user: 'Amit K.', rating: 5, comment: 'The fit is royal indeed.', date: '2 weeks ago' }
    ]
  }
];

export const MOCK_ORDERS = [
  {
    id: 'ord1',
    userId: 'u1',
    items: [PRODUCTS[0]],
    status: 'stitching',
    total: 299,
    date: '2024-03-20'
  }
];
