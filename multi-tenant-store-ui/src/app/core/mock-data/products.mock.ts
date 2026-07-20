import { Product } from '../models/product.model';
import { stockPhoto } from './image';

export const MOCK_PRODUCTS: Product[] = [
  // ---- Aurora Electronics ----
  {
    id: 'prod-ae-1',
    tenantId: 'tenant-aurora',
    categoryId: 'cat-ae-laptops',
    title: 'Aurora Slim 14 Laptop',
    description: 'A lightweight 14" laptop with a full day of battery life, perfect for work on the go.',
    imageUrl: stockPhoto('1496181133206-80ce9b88a853'),
    price: 899,
    compareAtPrice: null,
    inStock: true,
    variants: [
      { id: 'var-ae-1-a', sku: 'AE-SLIM14-SLV-256', color: 'Silver', size: '256GB', priceOverride: null, inStock: true },
      { id: 'var-ae-1-b', sku: 'AE-SLIM14-SLV-512', color: 'Silver', size: '512GB', priceOverride: 999, inStock: true },
      { id: 'var-ae-1-c', sku: 'AE-SLIM14-BLK-256', color: 'Black', size: '256GB', priceOverride: null, inStock: false }
    ]
  },
  {
    id: 'prod-ae-2',
    tenantId: 'tenant-aurora',
    categoryId: 'cat-ae-laptops',
    title: 'Aurora Pro 16 Laptop',
    description: 'Our most powerful laptop, built for creators and heavy multitaskers.',
    imageUrl: stockPhoto('1517336714731-489689fd1ca8'),
    price: 1499,
    compareAtPrice: null,
    inStock: true,
    variants: [
      { id: 'var-ae-2-a', sku: 'AE-PRO16-GRY-512', color: 'Space Grey', size: '512GB', priceOverride: null, inStock: true },
      { id: 'var-ae-2-b', sku: 'AE-PRO16-GRY-1TB', color: 'Space Grey', size: '1TB', priceOverride: 1699, inStock: true }
    ]
  },
  {
    id: 'prod-ae-3',
    tenantId: 'tenant-aurora',
    categoryId: 'cat-ae-phones',
    title: 'Aurora Phone X',
    description: 'A fast, reliable smartphone with an all-day battery and a great camera.',
    imageUrl: stockPhoto('1511707171634-5f897ff02aa9'),
    price: 649,
    compareAtPrice: 749,
    inStock: true,
    variants: [
      { id: 'var-ae-3-a', sku: 'AE-PHX-BLK-128', color: 'Black', size: '128GB', priceOverride: null, inStock: true },
      { id: 'var-ae-3-b', sku: 'AE-PHX-BLU-128', color: 'Blue', size: '128GB', priceOverride: null, inStock: true },
      { id: 'var-ae-3-c', sku: 'AE-PHX-BLK-256', color: 'Black', size: '256GB', priceOverride: 729, inStock: true }
    ]
  },
  {
    id: 'prod-ae-4',
    tenantId: 'tenant-aurora',
    categoryId: 'cat-ae-phones',
    title: 'Aurora Phone Mini',
    description: 'A compact smartphone that still packs a punch.',
    imageUrl: stockPhoto('1592750475338-74b7b21085ab'),
    price: 449,
    compareAtPrice: null,
    inStock: false,
    variants: [{ id: 'var-ae-4-a', sku: 'AE-PHMINI-WHT-64', color: 'White', size: '64GB', priceOverride: null, inStock: false }]
  },
  {
    id: 'prod-ae-5',
    tenantId: 'tenant-aurora',
    categoryId: 'cat-ae-audio',
    title: 'Aurora Buds',
    description: 'Wireless earbuds with active noise cancellation.',
    imageUrl: stockPhoto('1590658268037-6bf12165a8df'),
    price: 129,
    compareAtPrice: 159,
    inStock: true,
    variants: [
      { id: 'var-ae-5-a', sku: 'AE-BUDS-WHT', color: 'White', size: 'One Size', priceOverride: null, inStock: true },
      { id: 'var-ae-5-b', sku: 'AE-BUDS-BLK', color: 'Black', size: 'One Size', priceOverride: null, inStock: true }
    ]
  },
  {
    id: 'prod-ae-6',
    tenantId: 'tenant-aurora',
    categoryId: 'cat-ae-audio',
    title: 'Aurora Over-Ear Headphones',
    description: 'Studio-quality over-ear headphones for home and travel.',
    imageUrl: stockPhoto('1505740420928-5e560c06d30e'),
    price: 199,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-ae-6-a', sku: 'AE-HEAD-BLK', color: 'Black', size: 'One Size', priceOverride: null, inStock: true }]
  },

  // ---- Bloom Boutique ----
  {
    id: 'prod-bb-1',
    tenantId: 'tenant-bloom',
    categoryId: 'cat-bb-women',
    title: 'Linen Wrap Dress',
    description: 'A breathable linen dress, perfect for warm days.',
    imageUrl: stockPhoto('1595777457583-95e059d581b8'),
    price: 68,
    compareAtPrice: null,
    inStock: true,
    variants: [
      { id: 'var-bb-1-a', sku: 'BB-WRAP-RED-S', color: 'Red', size: 'S', priceOverride: null, inStock: true },
      { id: 'var-bb-1-b', sku: 'BB-WRAP-RED-M', color: 'Red', size: 'M', priceOverride: null, inStock: true },
      { id: 'var-bb-1-c', sku: 'BB-WRAP-GRN-M', color: 'Green', size: 'M', priceOverride: null, inStock: false }
    ]
  },
  {
    id: 'prod-bb-2',
    tenantId: 'tenant-bloom',
    categoryId: 'cat-bb-women',
    title: 'Everyday Knit Sweater',
    description: 'A soft, cozy knit sweater for cooler days.',
    imageUrl: stockPhoto('1434389677669-e08b4cac3105'),
    price: 54,
    compareAtPrice: null,
    inStock: true,
    variants: [
      { id: 'var-bb-2-a', sku: 'BB-KNIT-CRM-S', color: 'Cream', size: 'S', priceOverride: null, inStock: true },
      { id: 'var-bb-2-b', sku: 'BB-KNIT-CRM-L', color: 'Cream', size: 'L', priceOverride: null, inStock: true }
    ]
  },
  {
    id: 'prod-bb-3',
    tenantId: 'tenant-bloom',
    categoryId: 'cat-bb-men',
    title: 'Classic Oxford Shirt',
    description: 'A tailored oxford shirt that works for the office or the weekend.',
    imageUrl: stockPhoto('1602810318383-e386cc2a3ccf'),
    price: 46,
    compareAtPrice: 62,
    inStock: true,
    variants: [
      { id: 'var-bb-3-a', sku: 'BB-OXF-BLU-M', color: 'Blue', size: 'M', priceOverride: null, inStock: true },
      { id: 'var-bb-3-b', sku: 'BB-OXF-BLU-L', color: 'Blue', size: 'L', priceOverride: null, inStock: true },
      { id: 'var-bb-3-c', sku: 'BB-OXF-WHT-M', color: 'White', size: 'M', priceOverride: null, inStock: true }
    ]
  },
  {
    id: 'prod-bb-4',
    tenantId: 'tenant-bloom',
    categoryId: 'cat-bb-men',
    title: 'Relaxed Chino Pants',
    description: 'Comfortable chinos with a relaxed fit.',
    imageUrl: stockPhoto('1473966968600-fa801b869a1a'),
    price: 58,
    compareAtPrice: null,
    inStock: false,
    variants: [{ id: 'var-bb-4-a', sku: 'BB-CHINO-KHK-32', color: 'Khaki', size: '32', priceOverride: null, inStock: false }]
  },
  {
    id: 'prod-bb-5',
    tenantId: 'tenant-bloom',
    categoryId: 'cat-bb-accessories',
    title: 'Woven Tote Bag',
    description: 'A durable woven tote for everyday errands.',
    imageUrl: stockPhoto('1611652022419-a9419f74343d'),
    price: 32,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-bb-5-a', sku: 'BB-TOTE-TAN', color: 'Tan', size: 'One Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-bb-6',
    tenantId: 'tenant-bloom',
    categoryId: 'cat-bb-accessories',
    title: 'Wool Blend Scarf',
    description: 'A warm wool-blend scarf in a versatile neutral tone.',
    imageUrl: stockPhoto('1520903920243-00d872a2d1c9'),
    price: 24,
    compareAtPrice: null,
    inStock: true,
    variants: [
      { id: 'var-bb-6-a', sku: 'BB-SCARF-GRY', color: 'Grey', size: 'One Size', priceOverride: null, inStock: true },
      { id: 'var-bb-6-b', sku: 'BB-SCARF-BLK', color: 'Black', size: 'One Size', priceOverride: null, inStock: true }
    ]
  },

  // ---- V Collections ----
  {
    id: 'prod-rj-1',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-earrings',
    title: 'Chandbali earrings with blue/red/green stones and pearls',
    description: 'Statement chandbali hoops set with blue, red and green stones and finished with delicate pearl drops.',
    imageUrl: stockPhoto('1535632066927-ab7c9ab60908'),
    price: 12.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-1-a', sku: 'VC-EAR-001', color: 'Multicolour', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-2',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-earrings',
    title: 'Traditional gold-tone pink/green stone jhumka',
    description: 'Classic bell-shaped jhumkas in a gold-tone finish, set with pink and green stones.',
    imageUrl: stockPhoto('1600721391776-b5cd0e0048f9'),
    price: 15.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-2-a', sku: 'VC-EAR-002', color: 'Gold-tone', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-3',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-earrings',
    title: 'Temple style silver Jhumkas',
    description: 'Temple-inspired silver jhumkas with fine detailing, a timeless everyday-to-festive staple.',
    imageUrl: stockPhoto('1535632066927-ab7c9ab60908'),
    price: 6.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-3-a', sku: 'VC-EAR-003', color: 'Silver', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-4',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-earrings',
    title: 'Chandbali Jhumka earrings',
    description: 'A chandbali silhouette paired with a jhumka bell drop, for everyday and festive wear alike.',
    imageUrl: stockPhoto('1600721391776-b5cd0e0048f9'),
    price: 10.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-4-a', sku: 'VC-EAR-004', color: 'Gold-tone', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-5',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-earrings',
    title: 'Crimson Petal drop earrings',
    description: 'Petal-shaped drop earrings finished in a rich crimson tone.',
    imageUrl: stockPhoto('1535632066927-ab7c9ab60908'),
    price: 12.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-5-a', sku: 'VC-EAR-005', color: 'Red', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-6',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-earrings',
    title: 'Stone-studded silver Jhumkas',
    description: 'Silver-tone jhumkas studded with sparkling stones, light enough for all-day wear.',
    imageUrl: stockPhoto('1600721391776-b5cd0e0048f9'),
    price: 5.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-6-a', sku: 'VC-EAR-006', color: 'Silver', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-7',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-earrings',
    title: 'Cushion-cut blue stone earrings',
    description: 'A single cushion-cut blue stone set into a simple gold-tone drop.',
    imageUrl: stockPhoto('1535632066927-ab7c9ab60908'),
    price: 9.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-7-a', sku: 'VC-EAR-007', color: 'Blue', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-8',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-earrings',
    title: 'Pearl with black/white bead Jhumka earrings',
    description: 'Jhumka drops finished with pearl accents and contrasting black and white beadwork.',
    imageUrl: stockPhoto('1600721391776-b5cd0e0048f9'),
    price: 8.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-8-a', sku: 'VC-EAR-008', color: 'Pearl', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-9',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-earrings',
    title: 'Temple design multi-colour Chandbali earrings',
    description: 'Temple-motif chandbali earrings finished in a lively multicolour palette.',
    imageUrl: stockPhoto('1535632066927-ab7c9ab60908'),
    price: 8.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-9-a', sku: 'VC-EAR-009', color: 'Multicolour', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-10',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-earrings',
    title: 'Classic small pearl Jhumka earrings',
    description: 'A dainty, small-scale jhumka finished with a single pearl drop for understated everyday wear.',
    imageUrl: stockPhoto('1600721391776-b5cd0e0048f9'),
    price: 7.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-10-a', sku: 'VC-EAR-010', color: 'Pearl', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-11',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-earrings',
    title: 'Ruby Filigree Jhumka earrings',
    description: 'Fine gold-tone filigree work wraps a ruby-red centre stone on this jhumka pair.',
    imageUrl: stockPhoto('1535632066927-ab7c9ab60908'),
    price: 9.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-11-a', sku: 'VC-EAR-011', color: 'Ruby Red', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-12',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-earrings',
    title: 'Minimalist Silver Jhumkas',
    description: 'A pared-back silver jhumka for shoppers who want the silhouette without the sparkle.',
    imageUrl: stockPhoto('1600721391776-b5cd0e0048f9'),
    price: 4.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-12-a', sku: 'VC-EAR-012', color: 'Silver', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-13',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-earrings',
    title: 'Floral stone-studded chain drop earrings',
    description: 'A floral stone cluster suspended from a fine chain drop.',
    imageUrl: stockPhoto('1535632066927-ab7c9ab60908'),
    price: 7.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-13-a', sku: 'VC-EAR-013', color: 'Gold-tone', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-14',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-earrings',
    title: 'Floral Chandbali bead earrings',
    description: 'A floral chandbali design finished with intricate beadwork detailing.',
    imageUrl: stockPhoto('1600721391776-b5cd0e0048f9'),
    price: 15.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-14-a', sku: 'VC-EAR-014', color: 'Multicolour', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-15',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-earrings',
    title: 'Hoop Jhumka earrings',
    description: 'A hoop-and-jhumka hybrid that pairs easy everyday wear with a festive bell drop.',
    imageUrl: stockPhoto('1535632066927-ab7c9ab60908'),
    price: 9.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-15-a', sku: 'VC-EAR-015', color: 'Gold-tone', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-16',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-earrings',
    title: 'Lotus Jhumka earrings',
    description: 'A lotus-motif cap tops this jhumka pair, finished in a soft gold tone.',
    imageUrl: stockPhoto('1600721391776-b5cd0e0048f9'),
    price: 4.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-16-a', sku: 'VC-EAR-016', color: 'Gold-tone', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-17',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-earrings',
    title: 'Peacock Dangler earrings',
    description: 'Peacock-shaped danglers with a hand-painted finish for a festive statement look.',
    imageUrl: stockPhoto('1535632066927-ab7c9ab60908'),
    price: 9.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-17-a', sku: 'VC-EAR-017', color: 'Multicolour', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-18',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-necklaces',
    title: 'Silver peacock choker set',
    description: 'A silver-tone choker set with a peacock motif centrepiece, paired with matching earrings.',
    imageUrl: stockPhoto('1591561954557-26941169b49e'),
    price: 14.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-18-a', sku: 'VC-NEC-001', color: 'Silver', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-19',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-necklaces',
    title: 'Gold-tone braided necklace',
    description: 'A braided gold-tone chain necklace that layers well or wears alone.',
    imageUrl: stockPhoto('1611085583191-a3b181a88401'),
    price: 9.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-19-a', sku: 'VC-NEC-002', color: 'Gold-tone', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-20',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-necklaces',
    title: 'Floral choker necklace set',
    description: 'A floral-motif choker set with matching earrings, finished in a warm gold tone.',
    imageUrl: stockPhoto('1599643478518-a784e5dc4c8f'),
    price: 10.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-20-a', sku: 'VC-NEC-003', color: 'Gold-tone', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-21',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-necklaces',
    title: 'Black bead necklace with embellished pendant',
    description: 'A black beaded strand finished with an embellished gold-tone pendant.',
    imageUrl: stockPhoto('1611085583191-a3b181a88401'),
    price: 10.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-21-a', sku: 'VC-NEC-004', color: 'Black', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-22',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-bangles',
    title: 'Adjustable gold-tone open bangle',
    description: 'An open-back bangle with an adjustable fit, finished in a warm gold tone.',
    imageUrl: stockPhoto('1611591437281-460bfbe1220a'),
    price: 8.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-22-a', sku: 'VC-BNG-001', color: 'Gold-tone', size: 'Adjustable', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-23',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-bangles',
    title: 'Floral ruby-accented bangle set',
    description: 'A floral-pattern bangle set accented with ruby-red stones.',
    imageUrl: stockPhoto('1596944924616-7b38e7cfac36'),
    price: 8.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-23-a', sku: 'VC-BNG-002', color: 'Gold-tone', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-24',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-bangles',
    title: 'Multicolour Filigree Bangles',
    description: 'A set of filigree-worked bangles finished in a lively multicolour palette.',
    imageUrl: stockPhoto('1611591437281-460bfbe1220a'),
    price: 14.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-24-a', sku: 'VC-BNG-003', color: 'Multicolour', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-25',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-bangles',
    title: 'Pearl and stone-studded Bangle set',
    description: 'A bangle set finished with pearls and studded stones for a festive layered look.',
    imageUrl: stockPhoto('1596944924616-7b38e7cfac36'),
    price: 14.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-25-a', sku: 'VC-BNG-004', color: 'Gold-tone', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-26',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-bangles',
    title: 'Gold-toned Indian Bangles',
    description: 'Classic gold-toned bangles with fine engraved detailing, sold as a set.',
    imageUrl: stockPhoto('1611591437281-460bfbe1220a'),
    price: 8.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-26-a', sku: 'VC-BNG-005', color: 'Gold-tone', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-27',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-bangles',
    title: 'Gold-tone stone studded bangles',
    description: 'A stone-studded bangle set in a warm gold tone, dressy enough for festive wear.',
    imageUrl: stockPhoto('1596944924616-7b38e7cfac36'),
    price: 8.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-27-a', sku: 'VC-BNG-006', color: 'Gold-tone', size: 'Free Size', priceOverride: null, inStock: true }]
  },
  {
    id: 'prod-rj-28',
    tenantId: 'tenant-rani',
    categoryId: 'cat-rj-bangles',
    title: 'Traditional ornate Indian Bangle set',
    description: 'An ornately detailed bangle set inspired by traditional Indian craftsmanship.',
    imageUrl: stockPhoto('1611591437281-460bfbe1220a'),
    price: 8.99,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'var-rj-28-a', sku: 'VC-BNG-007', color: 'Gold-tone', size: 'Free Size', priceOverride: null, inStock: true }]
  }
];
