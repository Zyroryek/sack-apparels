/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ApparelItem } from './types';

export const APPAREL_CATALOG: ApparelItem[] = [
  {
    id: 'sportswear',
    name: 'Pro-Fit Sportswear',
    category: 'Sportswear',
    description: 'High-performance, breathable, and moisture-wicking sportswear built for maximum athletic performance in active environments.',
    price: 450, // in INR
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKECC7oMhiJFkkHjKXdz-zxN5accMPkpzm5jbXKuaQaPIkDyxTED7IYSIud2HYcQRZlSuaJtaPfdbjjrCpOnAhzRP5AMZ6ZM4hbFga9r2Q6z8QqCgANp0IB8CmZ65Gw1VGlwCskqrJWKVeIksCeJ5bz5Hm7CFBLjaG734QnTIH8FaMatkOAhPHwhEvzAgn18HupKn37PGZxM1uPErLqo4GNU50i989WlR5705k4Jb5tlOenGhtmndc',
    colors: [
      { name: 'Electric Blue', hex: '#00c0f7' },
      { name: 'Tamil Saffron', hex: '#ff9933' },
      { name: 'Deep Charcoal', hex: '#313030' },
      { name: 'Clean White', hex: '#ffffff' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    specifications: [
      'Moisture-wicking, fast-drying dry-fit polyester knit',
      'Anti-bacterial and anti-odor fabric treatment',
      'Reflective highlights for low-light athletic safety',
      'Underarm mesh-ventilation zone'
    ]
  },
  {
    id: 'corporate-polo',
    name: 'Elite Corporate Polo',
    category: 'Corporate Wear',
    description: 'Elevated polo uniforms that reflect your brand\'s professionalism, structured elegance, and corporate identity.',
    price: 650,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0PGMY85Rd8OwZ9g1EZPvm17bsNKcttKEMADP-3zqKQn4n2WqfDfRQg3dBnygTeFDcjovFIJEeNNLpH2jloGkVGraBBqApo5MpF20Utr_OUxckbaoU_YIPhJkYvgowhTbnMeRJ6l1RoCnTJqX6j2FChAnbp-vi_tMZUp1eVxRGAO0kZWHi7ekNgSheWvHHrHU8EyrZgQh8_liozjpN-FE7C38nQ8rxEasMx8NDoSwuKXKP5NZkwM8F',
    colors: [
      { name: 'Navy Blue', hex: '#096969' },
      { name: 'Classic Slate', hex: '#554336' },
      { name: 'Deep Teal', hex: '#004f4f' },
      { name: 'Pure White', hex: '#ffffff' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
    specifications: [
      '100% long-staple combed cotton pique knit',
      'Double-needle hemmed sleeves and bottom',
      'Reinforced 3-button placket with color-matched buttons',
      'Excellent dimensional stability, resistant to shrinking'
    ]
  },
  {
    id: 'sports-uniforms',
    name: 'Championship Sports Uniforms',
    category: 'Team Kits',
    description: 'Fully customizable sports kits with custom player numbering, vibrant team colors, and durable performance-driven build.',
    price: 550,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXgqOhl5oBKVtbF302BScwCnAjAabonMYZGtajO0aEuc4-47qgpVZKNuOlkHjdqCO37AX5QMUqRuySdU7QiIR6axXyXyJyacwDfJRwwF4Tmk79I15wubj4xLW2WkCTPr4emKhUKeTvay118VazxT5kXf7YhUxK6Y4gB58h_Tuq6mrxTSRvOXxE0O2kpiKq0d1GlMsiZoFJbAPhoACGvPxnktHcWzKhWhnXVBf_VKdT-DhsiOIrs6Wo',
    colors: [
      { name: 'Forest Green & Olive', hex: '#004d65' },
      { name: 'Saffron Orange', hex: '#ffdcc2' },
      { name: 'Crimson Red', hex: '#ba1a1a' },
      { name: 'Teal Blue', hex: '#166f6f' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    specifications: [
      'Breathable interlocking poly-spandex mesh',
      'Advanced digital dye-sublimation print for lifetime color lock',
      'Ergonomic athletic flatlock stitch lines for friction reduction',
      'Available in full matchday custom kits (T-shirt & Shorts)'
    ]
  },
  {
    id: 'group-tshirts',
    name: 'Vibrant Community Crewneck',
    category: 'Bulk Orders',
    description: 'Perfect for local events, college festivals, family reunions, and marketing campaigns with competitive bulk order pricing.',
    price: 320,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDBYysfQs8uC0nfLyWldvjnrtg3zOfCASlU-D3qNOEbExTY5nbdBOSQykAfqFOw3cbcR7okOECOGJcevlo74eO_IHS7SmlvVPWpJH6ButT8ePkA73HMNCxE6KzbaTiLEhwYwIGtJ0B0E9_gQ79ldK1TSwhQsCqmjJ0_2m9scBoihaOdW-f3xhsK2fcb4DevwducaDHA4eHI_TplrWmPkhTG6S6ZbK2DdDqD69lZRiDpOn1K21PTK6h',
    colors: [
      { name: 'Assorted Warm Tones', hex: '#ff9933' },
      { name: 'Sky Blue', hex: '#6cd2ff' },
      { name: 'Teal Green', hex: '#096969' },
      { name: 'Crimson Wine', hex: '#ba1a1a' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    specifications: [
      '100% premium ring-spun organic cotton, 180 GSM',
      'Soft-hand screen printing with water-based Oeko-Tex inks',
      'Ribbed collar with Lycra for excellent stretch recovery',
      'Superb wash-resistance, perfect for everyday heavy wear'
    ]
  }
];

export const IMAGES = {
  heroMockup: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqGCgI7GzRUlgK1XeVQqIRNGclUw9Id6RRhdpwQ4-3KABRlAlarTimBeXBzc4G7-n4WDAnRh7cyJZ5epS4errjbe5m90HIWIxBTkHdTUSUxcuFAQC4qi5HG0JbKWnziBYKLUTmiZMhtbIRdCddQyxOJWXXDbGL8Iok0gZMOD2esdZ-irxZfkvK7ulM8WM7Dz5BMKEDi3fQTfiYs97PmXHivr64gLX3LPyZOJ9lxpEHWWSaBiUAWE2X',
  artisanHands: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhR8tzpISKVLQmQVnHf0ljcNHT_640fKeBJ6E9cRQ2I9V8CiwVDsOnbRY6qRybsW9qkgBQwvypn-3lGYYkvejoyWjkPIvINjFZAUkSIzk4GVT2GVUEjilC5DqEE4TQfGRAp1BO0l7ezxmvmqK8TVHj4PXpf5kt6u9aHaaCFWqsZJwwbTYHWZMPD2Mm0iNCYr6223C_I_bGYF_AUxfQlQOoyO4YpOjkfVFArtzZ3Z2K7U4Ix6_L3nWs',
  ecoInks: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtnZIC4iOh6xQTbfrCXf_EUcr2D90QijimzrUDtDfjy9wFTxTa--3qxtO8pHnUbb7zflrvxuTn2Azoq9Gh_z282kJ1wPK22XJ1RcmWKfCTfhHEeyOQLH1hFdLT6fCgahmMQIHo4y2ZVOLAe5sfJjAyGsXfGhY2h8XmpqoglOIq7cD4neDzku4200NVWCJQj2wRyaqTYr_cAK-3fLQciNdwYNA0Y-cbyD-TNzEZr_QrAzzRjDq9RRHu',
  closeUpPrint: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHQheZrs6C_jaAeC88eNC8fk1bzA1yPZFyk8OyWCPp4uLhXa68ZMUD28HsJN1VKX5IuOeDSURPS_8jpwYPSZmxt6_Zo9uIbbIb94q_jKIF1n9xAddcxD-sLSoKF_5kQancve4U2Do4KoFwy2YiJ2sREDFNCYdYImbpwIlqFaXol17myVY4f74HuhR2KoASS-2TWLi39wviYs5kKX8VMqMzEu0ldNLhQ1TDqLmU_w1XJjIepi1DVRCn',
  cottonField: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_JX_mhljdV09geKZ_G0NEqD9rH-Wip90kRzPb8-2cguLMqZ4enFQLmYbXH2NITIAE2hw9uc0AfwlvHr_iBeleHZZYHniiXfiFnQRUI40rOQgMAsh7KEMXVpvOiynSUUN-rY7ceBqeesGZNztrsNUw5foA-bi1lGkezaf6hjfkFELslzbfG2_pC4RIoHqZsFDPotCuKuDrK7rc2Dj_QVceodFUiNdixhzOFnvUaP-GJqvnZSZsoxyM',
  fabricTexture: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBBeNgBQCWuUPvBikZkOHLOxmh0rFUYpCIplUX9EVkPuwydDeY8bp8qGiucLS1YGdt0_rwabKK5wmbJ1_FkDTivilkjw2ijXfwBJHD6VZFqyy_oV8ni-deSaxrWShu0n5W_JrpXrNwow6g_MjGFSslbX_Ha5fGbb5_l26U1OFiMrFBEivSCrSTXqTiYLsDMD-jEdk1h08PxZvC-GWWG9iR2uQEassgToEEzFlhX5c1LlZbm7jjb0h12',
  storyFabric: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2UhudAJwt-ypuXCSGmd29uNx2gy0E9086fxbUd-uztT3EdgpBNgR2yT8-7wkDKjHeKg-EJ8b5u1PaG3hJq1j5v058NYtRDbCx0h_Ywqwyo4_tnDmPwRMC-PYtrbrSWHBklrWuBL5l7cXpy3DGsr22sl2HDX14F8F61dLrPYnwCurp2vxB112WVx8fjHHFW1bb5O_JRMwwfUc0RYMC2tyAMqNhiGy3mxsy5PAESGbSqgsDnr96Wc1E',
  tirupurWorkshop: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQ6ny9P6rzdaYddV35IxdYt9bS_23ycmu-psX9YYqtSXK0tb6s8ANpgBmDu_B18IHXuSUa8ZAaVipkv85U7jm5XCjd7Zo2LRhgLmUOCjErlH23zj1e9x12Qp_-xsCFXZbVkKfDYX8LShxKoQgMixB8K-k4ZnRkTgX17j5mEnNMhiLslhCGoHoeUR1S4Ft3C8ynfe-7-wFLxRlscjjns2VLgdsf8BHcYV2fjd40NP-lvAjEeEE5_xsv',
  screenPrinting: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAwEYaVSqW0Wnwqo6YLdLXUWhuUv8FxjKqvFVJff4lX_A_HhfbqRFunco7W2G18w7R829lkcy2rm0j5mVOF4oWTOAb-dwk7l4mQ56lB1M3q3l-jfTYzI2eZnxwz_sSwwpic_M-ZIauOkMsJUHcb7jZ7SmlcY65NaYbVVCyEXBATPVuMzZKBn_99-KEY1pjirtF7hnnggnZJRwhKp16SgtNY5TloLZ4mLTV0dWnLEfx1cqOc_NnWG9Sg',
  mapPlaceholder: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXscpzzpefrnR_LUcdTF5NPcH4xxy4AgIw1uKwg6e3Cg2FGO8chn-uRCFrfAluH6GadIrJTzoS0v_jjS2VZWu6AAQ-D7UjccseKE6mET9tyyAs3RI-MctO76NfxZPmIHuQ3uevaWWioKgm6wIz1zA2WVi0n5JYVwV_X3YGa1RasDxw0g1ofgSqc5v_WV77iaXWk0x8gteBIPNmB2Pce0MC7ElJg1zVU4OohygtL5RKnWY9cdE1Dnv8'
};

export const CUSTOMIZER_COLORS = [
  { name: 'Tamil Saffron', hex: '#ff9933' },
  { name: 'Deep Teal', hex: '#006666' },
  { name: 'Classic Navy', hex: '#096969' },
  { name: 'Sunset Saffron', hex: '#ffdcc2' },
  { name: 'Dusk Charcoal', hex: '#313030' },
  { name: 'Alabaster White', hex: '#ffffff' },
  { name: 'Crimson Red', hex: '#ba1a1a' },
  { name: 'Olive Green', hex: '#004d65' }
];

export const DESIGN_MOTIFS = [
  { id: 'kolam', name: 'Traditional Geometric Kolam', description: 'Intricate, symmetrical Tamil line drawing symbolizing prosperity.' },
  { id: 'athletic-stripes', name: 'Speedline Athletic Stripes', description: 'Dynamic parallel accent lines for sports teams.' },
  { id: 'corporate-crest', name: 'Noble Corporate Crest', description: 'Clean minimalist shield suited for corporate identity.' },
  { id: 'modernist-circle', name: 'Contemporary Minimalist Ring', description: 'Pure geo shapes representing unity and process.' }
];

export const BRAND_FONTS = [
  { id: 'Plus Jakarta Sans', name: 'Plus Jakarta Sans (Modern Display)' },
  { id: 'Hanken Grotesk', name: 'Hanken Grotesk (Elegant Body)' },
  { id: 'Space Grotesk', name: 'Space Grotesk (Tech Editorial)' },
  { id: 'Playfair Display', name: 'Playfair Display (Premium Serif)' }
];
