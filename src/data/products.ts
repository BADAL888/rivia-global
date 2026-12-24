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
    id: '6-suta',
    code: 'GRADE 01',
    name: '6 Suta Makhana',
    shortName: '6 Suta',
    image: '/images/makhana-6-suta.png',
    alt: 'Natural white 6 Suta popped Indian Makhana kernels arranged on warm ivory stone',
    summary:
      'Consistent whole popped kernels suited to commercial snack seasoning lines, foodservice kitchens, and high volume retail assortments.',
    gradeInfo:
      'Sorted cleanly for uniform batch handling, steady roasting response, and dependable kernel integrity across bulk shipments.',
    characteristics: [
      'Cleanly graded whole popped kernels with natural ivory finish',
      'Balanced kernel structure suited for flavoured roasting and seasoning',
      'Hygienically inspected and packed for moisture protection during transit',
    ],
    applications: [
      'Roasted and seasoned snack manufacturing',
      'Wholesale distribution and foodservice supply',
      'Value focused retail snack packs',
    ],
    packagingAvailability:
      'Available in export grade bulk packs or custom formats upon buyer specification.',
  },
  {
    id: '7-suta',
    code: 'GRADE 02',
    name: '7 Suta Makhana',
    shortName: '7 Suta',
    image: '/images/makhana-7-suta.png',
    alt: 'Plump rounded 7 Suta popped Makhana kernels in balanced studio lighting',
    summary:
      'Well rounded, visually prominent Makhana offering strong visual appeal for premium retail shelves and gourmet snack brands.',
    gradeInfo:
      'Positioned between everyday commercial grading and flagship jumbo selection, balancing visual presentation with versatile processing performance.',
    characteristics: [
      'Fuller popped profile with crisp, light texture',
      'Uniform visual appearance suited to transparent retail windows and pouches',
      'Carefully sorted to reduce broken pieces and surface husk',
    ],
    applications: [
      'Premium consumer snack brands',
      'Specialty grocery and health food retail',
      'Private label snack ranges',
    ],
    packagingAvailability:
      'Prepared in moisture protective bulk cartons or buyer specified packaging formats.',
  },
  {
    id: '8-suta',
    code: 'GRADE 03',
    name: '8 Suta Makhana',
    shortName: '8 Suta',
    image: '/images/makhana-8-suta.png',
    alt: 'Large bold 8 Suta flagship popped Makhana kernels presented on neutral surface',
    summary:
      'Bold, standout Makhana selection curated for flagship gourmet lines, gifting assortments, and discerning specialty importers.',
    gradeInfo:
      'Selected for prominent kernel size and clean white appearance where visual presentation defines shelf positioning.',
    characteristics: [
      'Bold popped kernel presence with clean natural colour',
      'Careful hand and sieve selection focused on whole kernel appearance',
      'Low debris sorting tailored for premium consumer facing packs',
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
    gradeId: '6-suta',
    gradeName: '6 Suta Makhana',
    visualProfile: 'Compact to mid sized whole popped kernels',
    typicalBuyerFit: 'Snack manufacturers, wholesalers, and foodservice buyers',
    packagingApproach: 'Bulk export cartons or buyer specified packs',
    supplyBasis: 'Prepared to order subject to harvest availability',
  },
  {
    gradeId: '7-suta',
    gradeName: '7 Suta Makhana',
    visualProfile: 'Balanced, plump everyday premium kernel profile',
    typicalBuyerFit: 'Retail food brands, specialty importers, and private labels',
    packagingApproach: 'Bulk export cartons or buyer specified packs',
    supplyBasis: 'Prepared to order subject to harvest availability',
  },
  {
    gradeId: '8-suta',
    gradeName: '8 Suta Makhana',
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
  if (normalized === '6-suta' || normalized === '7-suta' || normalized === '8-suta') {
    return normalized;
  }
  return '';
}
