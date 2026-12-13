/* بيانات الأصناف والأسعار — من منيو المحل المطبوع */
window.ZAARAB = {
  brand: 'زعرب',
  brandSub: 'للكنافة النابلسية',
  phoneLocal: '01010205071',
  phoneIntl: '201010205071',
  branches: [
    { name: 'فرع المساعيد', address: 'شارع البحر، أمام مسجد الخير والبركة' },
    { name: 'فرع الشيخ زويد', address: 'الطريق الدولي، بجوار أسواق أبو علي ومخبز الصعيدي' }
  ],
  sizes: {
    small:   { label: 'طبق صغير', short: 'صغير' },
    large:   { label: 'طبق كبير', short: 'كبير' },
    quarter: { label: 'ربع كيلو',  short: 'ربع كيلو' },
    half:    { label: 'نص كيلو',   short: 'نص كيلو' },
    kilo:    { label: 'كيلو',      short: 'كيلو' }
  },
  sizeOrder: ['small', 'large', 'quarter', 'half', 'kilo'],
  categories: [
    { id: 'all',     label: 'الكل' },
    { id: 'kunafa',  label: 'كنافة' },
    { id: 'baklava', label: 'بقلاوة' },
    { id: 'qishta',  label: 'بالقشطة' },
    { id: 'namoura', label: 'نمورة' }
  ],
  items: [
    {
      slug: 'kunafa-nabulsi',
      name: 'كنافة نابلسية',
      cat: 'kunafa',
      img: 'kunafa-nabulsi.jpg',
      alt: 'صينية كنافة نابلسية برتقالي وعليها فستق',
      desc: 'شعر كنافة ناعم وجبنة مطاطية، بتطلع سخنة على الصينية بالسمنة والقشطة.',
      prices: { small: 40, large: 60, quarter: 95, half: 190, kilo: 380 }
    },
    {
      slug: 'kunafa-arabia',
      name: 'كنافة عربية بالجوز',
      cat: 'kunafa',
      img: null,
      alt: '',
      desc: 'كنافة عربية محمصة، محشية جوز مجروش وسمنة، تقيلة ومقرمشة.',
      prices: { small: 40, large: 60, quarter: 95, half: 190, kilo: 380 }
    },
    {
      slug: 'baklava-asabea',
      name: 'بقلاوة أصابع سوداني ومكسرات',
      cat: 'baklava',
      img: 'baklava.jpg',
      alt: 'أصابع بقلاوة محشية مكسرات',
      desc: 'أصابع بقلاوة رقيقة، محشية سوداني ومكسرات، ومشربة شربات.',
      prices: { small: 40, quarter: 60, half: 125, kilo: 250 }
    },
    {
      slug: 'gulash-qishta',
      name: 'جلاش بالقشطة',
      cat: 'qishta',
      img: null,
      alt: '',
      desc: 'جلاش رقيق محشو قشطة طازة، طري من جوه ومقرمش من برة.',
      prices: { small: 40, quarter: 60, half: 125, kilo: 250 }
    },
    {
      slug: 'burma-qishta',
      name: 'بورما بالقشطة',
      cat: 'qishta',
      img: null,
      alt: '',
      desc: 'بورما ملفوفة بالقشطة، سودة من برة بالقشطة الطازة.',
      prices: { quarter: 45, half: 90, kilo: 180 }
    },
    {
      slug: 'asawer-esh-belbul',
      name: 'أساور عش بلبل لوز',
      cat: 'baklava',
      img: null,
      alt: '',
      desc: 'أساور عش البلبل باللوز، مشربة شربات ومقرمشة.',
      prices: { small: 40, large: 60, quarter: 100, half: 200, kilo: 400 }
    },
    {
      slug: 'asawer-nutella',
      name: 'أساور الست بقلاوة نوتيلا',
      cat: 'baklava',
      img: null,
      alt: '',
      desc: 'أساور بقلاوة محشية نوتيلا، للي بيحبوا الشوكولاتة.',
      prices: { small: 40, quarter: 60, half: 125, kilo: 250 }
    },
    {
      slug: 'namoura',
      name: 'نمورة بالقرفة',
      cat: 'namoura',
      img: 'namoura.jpg',
      alt: 'نمورة مرشوشة جوز هند',
      desc: 'نمورة سميد بالقرفة، مرشوشة جوز هند ومشربة شربات.',
      prices: { small: 40, quarter: 60, half: 125, kilo: 250 }
    }
  ]
};
