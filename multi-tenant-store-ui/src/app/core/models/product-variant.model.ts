export interface ProductVariant {
  id: string;
  sku: string;
  color: string;
  size: string;
  priceOverride: number | null;
  inStock: boolean;
}
