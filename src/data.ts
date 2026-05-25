import { Product, LookbookItem } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'sae-oversized-tee',
    name: 'SAE Oversized Heavyweight Tee',
    category: 'T-Shirts',
    price: 189000,
    compareAtPrice: 249000,
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Kaos oversized premium berbahan 100% Heavy Comfort Cotton 20s (240 GSM). Potongan boxy fit yang modern dengan kerah tebal (rib collar 3cm) yang tidak mudah melar. Sangat adem saat digunakan namun tetap kokoh menjaga siluet tubuh.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Krem Vintage', 'Charcoal Hitam'],
    rating: 4.8,
    reviewsCount: 142,
    tags: ['Limited Drop', 'Best Seller', 'Diskon 24%'],
    details: [
      'Bahan: 100% Premium Cotton 20s (240 GSM) Heavyweight',
      'Kerah: Double seam rib collar setebal 3cm',
      'Potongan: Boxy Oversized Fit khas Japanese Streetwear',
      'Pre-shrunken fabric (tidak akan menyusut setelah dicuci)',
      'Diproduksi secara lokal dengan jahitan rantai standar ekspor'
    ],
    stock: {
      'S': 12,
      'M': 3, // Urgensi: Sisa sedikit!
      'L': 5,
      'XL': 2  // Urgensi: Sisa 2!
    },
    reviews: [
      {
        id: 'r1',
        name: 'Rian Syah',
        rating: 5,
        comment: 'Gokil bahannya tebel parah mirip brand Jepang yang harga 400 ribuan. Kerahnya kenceng, udah dicuci 3 kali ga melar sama sekali. Sizenya pas banget oversized-nya di saya tinggi 175cm berat 70kg pake size L.',
        date: '2026-05-18',
        sizePurchased: 'L',
        fitsWell: 'Sesuai'
      },
      {
        id: 'r2',
        name: 'Daffa K.',
        rating: 5,
        comment: 'Warna Krem Vintage-nya bagus banget, mewah ga norak. Cutting-nya beneran boxy jadi ga keliatan kepanjangan ke bawah. Mantap SAECLOTH, next drop bakal beli warna Charcoal-nya.',
        date: '2026-05-14',
        sizePurchased: 'M',
        fitsWell: 'Sesuai'
      },
      {
        id: 'r3',
        name: 'Siti Nurhaliza',
        rating: 4,
        comment: 'Bagus bgt, dicuci ga luntur. Aku pake size S buat cewe masih dapet kesan hijaber street-style yg sopan dan keren.',
        date: '2026-05-10',
        sizePurchased: 'S',
        fitsWell: 'Kebesaran'
      }
    ]
  },
  {
    id: 'sae-camp-collar',
    name: 'SAE Camp Collar Linen Shirt',
    category: 'Shirts',
    price: 249000,
    compareAtPrice: 320000,
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1624805173030-227be0f1f831?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Kemeja kerah terbuka (relaxed camp collar) berbahan premium Pure Soft Linen-Rayon blend. Sangat sejuk di kulit dengan tekstur serat drape yang jatuh dengan anggun. Sangat cocok dipakai santai di pantai maupun hangout sore di perkotaan.',
    sizes: ['M', 'L', 'XL'],
    colors: ['Sand Beige', 'Sage Green'],
    rating: 4.9,
    reviewsCount: 88,
    tags: ['Restock', 'Hot Item'],
    details: [
      'Bahan: 60% Pure Linen, 40% Viscose Rayon (BreatheTech)',
      'Kerah: Relaxed Cuban Camp Collar',
      'Kancing: High-grade Wood-textured buttons',
      'Jahitan: Side slit hem bagian bawah untuk pergerakan bebas',
      'Karakteristik: Ringan, sejuk, cepat menyerap keringat'
    ],
    stock: {
      'M': 8,
      'L': 2, // Sisa 2!
      'XL': 4
    },
    reviews: [
      {
        id: 'rc1',
        name: 'Faisal J.',
        rating: 5,
        comment: 'Suka banget sama teksturnya, adem pool pas dipake liburan ke Bali kemaren. Kancing kayunya ngasih aksen etnik premium. Pas dipake badan keliatan tegap tapi santai.',
        date: '2026-05-20',
        sizePurchased: 'L',
        fitsWell: 'Sesuai'
      },
      {
        id: 'rc2',
        name: 'Wira Wijaya',
        rating: 5,
        comment: 'Tinggi saya 170cm, berat 65kg dapet fit yang pas banget pake size M. Jahitan rapi, gada benang sisa.',
        date: '2026-05-15',
        sizePurchased: 'M',
        fitsWell: 'Sesuai'
      }
    ]
  },
  {
    id: 'sae-utility-cargo',
    name: 'SAE Earthy Utility Cargo Pants',
    category: 'Pants',
    price: 349000,
    compareAtPrice: 429000,
    images: [
      'https://images.unsplash.com/photo-1517423568366-8b83523034fd?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Celana cargo fungsional dengan material Canvas Cotton Twill Stretch yang tebal namun lentur. Dilengkapi dengan 6 saku serbaguna (utility pocket 3D) berkapasitas besar serta buckle strap pinggang adjuster instan.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Taupe Brown', 'Olive Green'],
    rating: 4.7,
    reviewsCount: 110,
    tags: ['Earthy Edition', 'Best Seller'],
    details: [
      'Bahan: Canvas Cotton Twill 12oz Premium dengan serat elastis 2%',
      'Saku: 2 Side Slit pockets, 2 Back Envelope pockets, 2 3D Cargo pockets',
      'Hardware: YKK Zipper & Duraflex Quick-adjust Buckle',
      'Fit: Relaxed Straight-leg dengan drawcord adjuster di ujung kaki (bisa diserut)',
      'Ketahanan: Reinforced knee pads (jahitan lutut ganda) anti sobek'
    ],
    stock: {
      'S': 6,
      'M': 9,
      'L': 1, // Sisa 1!
      'XL': 3
    },
    reviews: [
      {
        id: 'ru1',
        name: 'Bagus S.',
        rating: 5,
        comment: 'Gila sih ini celana cargo terbaik yang pernah gw punya. Bahannya melar dikit jd duduk ato jongkok enak bgt ga seret. Bagian bawahnya bisa diketatin jd model jogger. Worth every rupiah!',
        date: '2026-05-22',
        sizePurchased: 'L',
        fitsWell: 'Sesuai'
      },
      {
        id: 'ru2',
        name: 'Aris Pratama',
        rating: 4,
        comment: 'Kantongnya gede-gede beneran muat hp, dompet, kunci, powerbank sekaligus bener-bener fungsional. Warna Taupe-nya cakep bgt dipasangin sama kaos polos putih.',
        date: '2026-05-19',
        sizePurchased: 'M',
        fitsWell: 'Sesuai'
      }
    ]
  },
  {
    id: 'sae-canvas-jacket',
    name: 'SAE Earthy Canvas Chore Jacket',
    category: 'Jackets',
    price: 399000,
    compareAtPrice: 499000,
    images: [
      'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Chore Jacket luar ruangan klasik bernuansa vintage. Dibuat menggunakan 14oz Washed Duck Canvas Cotton yang sangat tebal tapi berkarakter kasual lembut karena proses washed. Dilengkapi dengan detail saku tempel dan kerah Corduroy yang kontras nan elegan.',
    sizes: ['M', 'L', 'XL'],
    colors: ['Clay Tan', 'Midnight Charcoal'],
    rating: 4.9,
    reviewsCount: 75,
    tags: ['Cozy Outerwear', 'Highly Demanded'],
    details: [
      'Bahan Utama: 14oz Heavyweight Washed Duck Canvas',
      'Kerah: Retro Corduroy Collar vintage accent berkontur lembut',
      'Kancing: Metal antique silver rivets buttons',
      'Saku: 3 Front patch pockets & 1 hidden internal wallet pocket',
      'Inner layer: furing katun jaring setengah badan premium agar tidak gerah'
    ],
    stock: {
      'M': 3,
      'L': 2, // Sisa 2!
      'XL': 1  // Sisa 1!
    },
    reviews: [
      {
        id: 'rj1',
        name: 'Heri Gunawan',
        rating: 5,
        comment: 'Jaket paling mantap! Tekstur canvas washed-nya lembut tp berbobot dan keliatan gagah. Kerah corduroy brown-nya ngasih kontras warna vintage yang bener-bener kerasa aura Stayhoop premiumnya.',
        date: '2026-05-24',
        sizePurchased: 'L',
        fitsWell: 'Sesuai'
      }
    ]
  },
  {
    id: 'sae-pleated-pants',
    name: 'SAE Tailored Pleated Smart Pants',
    category: 'Pants',
    price: 299000,
    compareAtPrice: 380000,
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Celana potong formal-kasual berpleat ganda bagian depan dengan lingkar paha rileks tapi mengerucut rapi ke bagian bawah (tapered loose fit). Terbuat dari bahan Wool-blend polyester premium yang memiliki fitur anti-kusut permanen sehabis dicuci.',
    sizes: ['S', 'M', 'L'],
    colors: ['Charcoal Grey', 'Sand Khaki'],
    rating: 4.8,
    reviewsCount: 64,
    tags: ['Smart Casual', 'Anti-Kusut'],
    details: [
      'Bahan: 70% TR Poly, 30% Premium Cotton Wool-blend',
      'Fitur: Double front pleats (lipitan ganda) semi-formal look',
      'Saku: deep slash pockets samping & dual rear button pockets',
      'Pinggang: Hidden elastic waistband inside (bisa molor 3-4cm tanpa merusak proporsi luar)',
      'Perawatan: Iron-free wrinkle-resistant fabric'
    ],
    stock: {
      'S': 4,
      'M': 1, // Sisa 1!
      'L': 5
    },
    reviews: [
      {
        id: 'rp1',
        name: 'Andika R.',
        rating: 5,
        comment: 'Gokil beneran anti kusut, digantung semalem kerutan lgsg pudar. Dingin dipake kerja seharian di kantor Ac, terus langsung dipake nongkrong juga ga bikin gerah. Gampang dipaduin sama sepatu docmart.',
        date: '2026-05-21',
        sizePurchased: 'M',
        fitsWell: 'Sesuai'
      }
    ]
  },
  {
    id: 'sae-corduroy-cap',
    name: 'SAE Vintage Corduroy Cap',
    category: 'Caps & Bags',
    price: 129000,
    compareAtPrice: 179000,
    images: [
      'https://images.unsplash.com/photo-1534215754734-18e55d13ce3a?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Topi baseball klasik 6-panel unconstructed berbahan Corduroy serat halus premium. Dilengkapi dengan detail bordir minimalis logo SAE tonal di samping serta strap kuningan antik di belakang untuk ukuran kepala universal.',
    sizes: ['All Size'],
    colors: ['Oatmeal Krem', 'Midnight Black'],
    rating: 4.6,
    reviewsCount: 95,
    tags: ['Aksesori', 'Streetwear Accent'],
    details: [
      'Bahan: Premium fine-wale Corduroy (Lembut & Bertekstur)',
      'Desain: 6-Panel Unconstructed (lemes ngikutin bentuk kepala)',
      'Strap belakang: Adjustable brass metal buckle strap',
      'Eyelets bordir lubang angin sirkulasi udara baik',
      'Bordir logo SAE estetis benang satin halus'
    ],
    stock: {
      'All Size': 15
    },
    reviews: [
      {
        id: 'rcp1',
        name: 'Genta M.',
        rating: 5,
        comment: 'Topinya adem dipake seharian, ga bikin gatel kepala karena bahannya lemes n lembut. Suka banget ama model brass strap-nya keliatan rustik vintage.',
        date: '2026-05-23',
        sizePurchased: 'All Size',
        fitsWell: 'Sesuai'
      }
    ]
  },
  {
    id: 'sae-canvas-tote',
    name: 'SAE Canvas Utility Tote Bag',
    category: 'Caps & Bags',
    price: 159000,
    compareAtPrice: 219000,
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1622560880296-6d5dfdf8db2b?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Tas jinjing unisex modular dengan daya tampung ekstra besar. Terbuat dari bahan 16oz Super Thick Canvas tebal anti cipratan air ringan. Bagian dalam telah dilengkapi dengan saku laptop khusus berproteksi busa empuk serta gantungan kunci magnet.',
    sizes: ['One Size'],
    colors: ['Natural Canvas', 'Steel Grey'],
    rating: 4.8,
    reviewsCount: 77,
    tags: ['Best Utility', 'Unisex'],
    details: [
      'Bahan: 16oz Heavy Repellent Waxed Canvas',
      'Dimensi: 42cm x 35cm x 12cm (Volume ~18L)',
      'Saku Laptop: Muat maksimal Macbook Pro 16 inch dilengkapi padding',
      'Kancing penutup: Magnetic heavy-snap buttons',
      'Tali jinjing nyaman menggunakan anyaman webbing katun tebal'
    ],
    stock: {
      'One Size': 8
    },
    reviews: [
      {
        id: 'rt1',
        name: 'Larasati A.',
        rating: 5,
        comment: 'Cari tote bag yg kokoh bwt kuliah akhirnya dapet iniii. Bahannya tebel tegak berdiri ga mleot sepoi-sepoi, trs bagian dlm banyak sekat jd barang ga kecampur aduk. Saku laptopnya beneran aman dipake.',
        date: '2026-05-22',
        sizePurchased: 'One Size',
        fitsWell: 'Sesuai'
      }
    ]
  }
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'look-1',
    title: 'Earthy Workwear Drop',
    image: 'https://images.unsplash.com/photo-1505022610485-0249ba5b3675?w=1200&auto=format&fit=crop&q=80',
    description: 'Kombinasi klasik Washed Canvas Chore Jacket warna Clay bersama Earthy Utility Cargo Pants menciptakan siluet kokoh bernuansa vintage modern.',
    activeProducts: ['sae-canvas-jacket', 'sae-utility-cargo']
  },
  {
    id: 'look-2',
    title: 'Relaxed City Transit',
    image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=1200&auto=format&fit=crop&q=80',
    description: 'Tampilan kasual transit perkotaan memadukan Oversized Heavyweight Tee sand tonal dengan celana pleated santai serta Vintage Corduroy Cap.',
    activeProducts: ['sae-oversized-tee', 'sae-pleated-pants', 'sae-corduroy-cap']
  },
  {
    id: 'look-3',
    title: 'Linen Leisure Rituals',
    image: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=1200&auto=format&fit=crop&q=80',
    description: 'Menyambut angin senja perkotaan dengan super sejuk Linen Camp Collar Shirt dipasang bersama Canvas Tote Bag serbaguna.',
    activeProducts: ['sae-camp-collar', 'sae-canvas-tote']
  }
];
