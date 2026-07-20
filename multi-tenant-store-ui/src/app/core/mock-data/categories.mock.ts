import { Category } from '../models/category.model';
import { stockPhoto } from './image';

export const MOCK_CATEGORIES: Category[] = [
  // Aurora Electronics
  {
    id: 'cat-ae-electronics',
    tenantId: 'tenant-aurora',
    name: 'Electronics',
    parentId: null,
    imageUrl: stockPhoto('1496181133206-80ce9b88a853')
  },
  {
    id: 'cat-ae-laptops',
    tenantId: 'tenant-aurora',
    name: 'Laptops',
    parentId: 'cat-ae-electronics',
    imageUrl: stockPhoto('1517336714731-489689fd1ca8')
  },
  {
    id: 'cat-ae-phones',
    tenantId: 'tenant-aurora',
    name: 'Phones',
    parentId: 'cat-ae-electronics',
    imageUrl: stockPhoto('1511707171634-5f897ff02aa9')
  },
  {
    id: 'cat-ae-audio',
    tenantId: 'tenant-aurora',
    name: 'Audio',
    parentId: 'cat-ae-electronics',
    imageUrl: stockPhoto('1505740420928-5e560c06d30e')
  },

  // Bloom Boutique
  {
    id: 'cat-bb-clothing',
    tenantId: 'tenant-bloom',
    name: 'Clothing',
    parentId: null,
    imageUrl: stockPhoto('1595777457583-95e059d581b8')
  },
  {
    id: 'cat-bb-women',
    tenantId: 'tenant-bloom',
    name: "Women's",
    parentId: 'cat-bb-clothing',
    imageUrl: stockPhoto('1595777457583-95e059d581b8')
  },
  {
    id: 'cat-bb-men',
    tenantId: 'tenant-bloom',
    name: "Men's",
    parentId: 'cat-bb-clothing',
    imageUrl: stockPhoto('1602810318383-e386cc2a3ccf')
  },
  {
    id: 'cat-bb-accessories',
    tenantId: 'tenant-bloom',
    name: 'Accessories',
    parentId: null,
    imageUrl: stockPhoto('1611652022419-a9419f74343d')
  },

  // V Collections
  {
    id: 'cat-rj-necklaces',
    tenantId: 'tenant-rani',
    name: 'Necklace',
    parentId: null,
    imageUrl: stockPhoto('1599643478518-a784e5dc4c8f')
  },
  {
    id: 'cat-rj-earrings',
    tenantId: 'tenant-rani',
    name: 'Earrings',
    parentId: null,
    imageUrl: stockPhoto('1535632066927-ab7c9ab60908')
  },
  {
    id: 'cat-rj-bangles',
    tenantId: 'tenant-rani',
    name: 'Bangles',
    parentId: null,
    imageUrl: stockPhoto('1611591437281-460bfbe1220a')
  }
];
