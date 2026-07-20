import { ProductVariant } from './product-variant.model';

export interface Product {
  id: string;
  tenantId: string;
  categoryId: string;
  title: string;
  description: string;
  imageUrl: string;
  price: number;
  /** Original pre-discount price, shown struck through with a sale badge when set and higher than price. */
  compareAtPrice: number | null;
  inStock: boolean;
  variants: ProductVariant[];
}
