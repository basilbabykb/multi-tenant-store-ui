export interface Category {
  id: string;
  tenantId: string;
  name: string;
  parentId: string | null;
  imageUrl: string;
}
