import { Tenant } from '../models/tenant.model';

export const MOCK_TENANTS: Tenant[] = [
  {
    id: 'tenant-aurora',
    slug: 'aurora-electronics',
    name: 'Aurora Electronics',
    tagline: 'Laptops & phones, sensibly priced.',
    logoInitials: 'AE',
    themeId: 'electric-blue',
    currency: { code: 'USD', locale: 'en-US', digitsInfo: '1.2-2' },
    address: '12 Circuit Lane, Springfield, ST 10001',
    phone: '(555) 010-2201',
    email: 'hello@aurora-electronics.example',
    isActive: true
  },
  {
    id: 'tenant-bloom',
    slug: 'bloom-boutique',
    name: 'Bloom Boutique',
    tagline: 'Everyday styles for everyone.',
    logoInitials: 'BB',
    themeId: 'rose-pop',
    currency: { code: 'USD', locale: 'en-US', digitsInfo: '1.2-2' },
    address: '48 Petal Street, Rosewood, ST 20002',
    phone: '(555) 010-4402',
    email: 'hello@bloom-boutique.example',
    isActive: true
  },
  {
    id: 'tenant-rani',
    slug: 'rani-jewels',
    name: 'V Collections',
    tagline: 'Handcrafted Indian-style jewellery, with free UK delivery.',
    logoInitials: 'VC',
    themeId: 'royal-gold',
    currency: { code: 'GBP', locale: 'en-GB', digitsInfo: '1.2-2' },
    address: '14 Silver Street, Leicester, LE1 5DN',
    phone: '+44 116 496 0182',
    email: 'hello@vcollections.example',
    isActive: true
  }
];
