/**
 * Editable business configuration.
 * Update contact placeholders, store locations, and social URLs here.
 */

export interface StoreLocation {
  id: string;
  label: string;
  region: string;
  status: string;
  address: string;
  phone: string;
  isHeadOffice?: boolean;
  isEditablePlaceholder?: boolean;
  /** Approximate map position in percentage coordinates for the world map graphic */
  mapX: number;
  mapY: number;
}

export const SITE_CONFIG = {
  businessName: 'Indus Auto Parts',
  shortMark: 'IAP',
  establishedYear: 2006,
  headOfficeShort: 'Karachi (KHI), Pakistan',
  headOfficeCity: 'Karachi, Pakistan',
  globalStoresLabel: '3+ Stores Worldwide',
  contact: {
    phone: '[Add Business Phone Number]',
    whatsapp: '[Add WhatsApp Number]',
    /** Digits only for wa.me link; replace once real number is configured */
    whatsappDigits: '',
    email: '[Add Business Email]',
    address: '[Add Complete Office Address]',
    hours: 'Monday – Saturday · 9:30 AM – 7:30 PM PKT (Editable)',
  },
  socialLinks: [
    { label: 'Facebook', href: '#contact' },
    { label: 'Instagram', href: '#contact' },
    { label: 'LinkedIn', href: '#contact' },
    { label: 'YouTube', href: '#contact' },
  ],
};

/**
 * Editable global store directory.
 * Only Head Office (Karachi, Pakistan) is fixed per business profile.
 * Replace the additional branch placeholders with actual store details.
 */
export const STORE_LOCATIONS: StoreLocation[] = [
  {
    id: 'khi-hq',
    label: 'Head Office',
    region: 'Karachi (KHI), Pakistan',
    status: 'Primary Hub · Est. 2006',
    address: '[Add Complete Office Address]',
    phone: '[Add Business Phone Number]',
    isHeadOffice: true,
    mapX: 66.8,
    mapY: 42.5,
  },
  {
    id: 'branch-02',
    label: 'International Store 2',
    region: '[Add City & Country]',
    status: 'Editable Branch Slot',
    address: '[Add Branch Street Address]',
    phone: '[Add Branch Phone Number]',
    isEditablePlaceholder: true,
    mapX: 60.5,
    mapY: 44.2,
  },
  {
    id: 'branch-03',
    label: 'International Store 3',
    region: '[Add City & Country]',
    status: 'Editable Branch Slot',
    address: '[Add Branch Street Address]',
    phone: '[Add Branch Phone Number]',
    isEditablePlaceholder: true,
    mapX: 76.4,
    mapY: 49.0,
  },
];

export function buildWhatsAppUrl(message: string): string | null {
  const digits = SITE_CONFIG.contact.whatsappDigits.replace(/\D/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
