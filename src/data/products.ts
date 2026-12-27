import type { ProductGradeCode } from '../lib/enquiryValidation';

export type ProductGradeId = ProductGradeCode;
export type ProductGradeOption = ProductGradeId | '';

export interface MakhanaGrade {
  id: ProductGradeId;
  code: string;
  name: string;
  shortName: string;
  image: string;
  alt: string;
  summary: string;
  gradeInfo: string;
  characteristics: string[];
  applications: string[];
  packagingAvailability: string;
}

export interface GeneralProductSpec {
  label: string;
  value: string;
}

export interface GradeComparisonRow {
  gradeId: ProductGradeId;
  gradeName: string;
  visualProfile: string;
  typicalBuyerFit: string;
  packagingApproach: string;
  supplyBasis: string;
}

export const GENERAL_PRODUCT_INFO: readonly GeneralProductSpec[] = [
  {
    label: 'Botanical Name',
    value: 'Euryale ferox (Popped Lotus Seeds / Fox Nuts)',
  },
  {
    label: 'Origin',
    value: 'Sourced from wetland pond harvests in Bihar, India',
  },
  {
    label: 'Natural Appearance',
    value: 'Natural white to warm ivory popped whole kernels',
  },
  {
    label: 'Product Form',
    value: 'Clean, raw popped Makhana ready for roasting, seasoning, or retail packing',
  },
  {
    label: 'Packaging',
    value: 'Bulk export cartons or buyer specified packing subject to confirmation',
  },
  {
    label: 'Supply Availability',
    value: 'Prepared to order subject to seasonal harvest availability and specification',
  },
];

export const MAKHANA_GRADES: readonly MakhanaGrade[] = [
  {
    id: '5-suta',
    code: '01',
    name: '5 Suta Makhana',
    shortName: '5 Suta',
    image: '/images/makhana-5-suta.jpg',
    alt: 'Natural white 5 Suta popped Indian Makhana kernels arranged cleanly on dark stone',
    summary:
      'Versatile commercial grade whole popped kernels suited to roasted snack production, foodservice kitchens, and wholesale bulk distribution.',
    gradeInfo:
      'Sorted cleanly for consistent batch roasting, even seasoning coverage, and reliable kernel integrity across bulk export shipments.',
    characteristics: [
      'Cleanly graded whole popped kernels with natural ivory finish',
      'Consistent kernel density suited for commercial roasting and seasoning',
      'Hygienically inspected and packed for moisture protection during transit',
    ],
    applications: [
      'Roasted and seasoned snack manufacturing',
      'Wholesale distribution and foodservice supply',
      'Everyday retail snack assortments',
    ],
    packagingAvailability:
      'Available in export grade bulk packs or custom formats upon buyer specification.',
  },
  {
    id: '6-suta',
    code: '02',
    name: '6 Suta Makhana',
    shortName: '6 Suta',
    image: '/images/makhana-6-suta.jpg',
    alt: 'Well rounded 6 Suta popped Indian Makhana kernels presented in stoneware bowl',
    summary:
      'Well rounded, visually prominent Makhana offering strong visual appeal for premium retail shelves and everyday gourmet snack brands.',
    gradeInfo:
      'Balances generous popped presentation with reliable seasoning performance for retail and specialty grocery distribution.',
    characteristics: [
      'Fuller popped profile with crisp, light texture',
      'Uniform visual appearance suited to retail pouches and clear windows',
      'Carefully sorted to reduce broken pieces and surface husk',
    ],
    applications: [
      'Premium consumer snack brands',
      'Specialty grocery and health food retail',
      'Private label snack assortments',
    ],
    packagingAvailability:
      'Prepared in moisture protective bulk cartons or buyer specified packaging formats.',
  },
  {
    id: '6-plus-suta',
    code: '03',
    name: '6+ Suta Makhana',
    shortName: '6+ Suta',
    image: '/images/makhana-6-plus-suta.jpg',
    alt: 'Bold flagship 6+ Suta popped Indian Makhana kernels presented in dark ceramic bowl',
    summary:
      'Bold, extra full popped Makhana selection curated for flagship gourmet lines, gifting assortments, and discerning specialty importers.',
    gradeInfo:
      'Selected from larger sieve fractions for standout kernel presence and clean white appearance where shelf impact leads.',
    characteristics: [
      'Bold popped kernel presence with clean natural colour',
      'Careful hand and sieve selection focused on whole kernel appearance',
      'Low debris sorting tailored for flagship consumer facing packs',
    ],
    applications: [
      'Flagship gourmet and artisan snack collections',
      'Curated gifting and specialty food hampers',
      'Premium international retail labels',
    ],
    packagingAvailability:
      'Supplied in protective bulk export packaging subject to harvest availability and buyer confirmation.',
  },
];

export const GRADE_COMPARISON_ROWS: readonly GradeComparisonRow[] = [
  {
    gradeId: '5-suta',
    gradeName: '5 Suta Makhana',
    visualProfile: 'Compact to mid sized whole popped kernels',
    typicalBuyerFit: 'Snack manufacturers, wholesalers, and foodservice buyers',
    packagingApproach: 'Bulk export cartons or buyer specified packs',
    supplyBasis: 'Prepared to order subject to harvest availability',
  },
  {
    gradeId: '6-suta',
    gradeName: '6 Suta Makhana',
    visualProfile: 'Balanced, plump everyday premium kernel profile',
    typicalBuyerFit: 'Retail food brands, specialty importers, and private labels',
    packagingApproach: 'Bulk export cartons or buyer specified packs',
    supplyBasis: 'Prepared to order subject to harvest availability',
  },
  {
    gradeId: '6-plus-suta',
    gradeName: '6+ Suta Makhana',
    visualProfile: 'Bold flagship kernel selection with prominent presence',
    typicalBuyerFit: 'Gourmet retail lines, specialty gifting, and flagship brands',
    packagingApproach: 'Protective bulk export packs subject to buyer confirmation',
    supplyBasis: 'Prepared to order subject to seasonal grade availability',
  },
];

export function normalizeGradeParam(value: string | null): ProductGradeOption {
  if (!value) {
    return '';
  }
  const normalized = value.trim().toLowerCase();
  if (normalized === '5-suta' || normalized === '6-suta' || normalized === '6-plus-suta') {
    return normalized;
  }
  return '';
}
