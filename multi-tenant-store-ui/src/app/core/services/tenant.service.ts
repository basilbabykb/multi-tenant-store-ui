import { Injectable, signal } from '@angular/core';
import { Tenant } from '../models/tenant.model';
import { MOCK_TENANTS } from '../mock-data/tenants.mock';

@Injectable({ providedIn: 'root' })
export class TenantService {
  readonly currentTenant = signal<Tenant | null>(null);

  getAllTenants(): Tenant[] {
    return MOCK_TENANTS.filter((tenant) => tenant.isActive);
  }

  findBySlug(slug: string): Tenant | undefined {
    return MOCK_TENANTS.find((tenant) => tenant.slug === slug && tenant.isActive);
  }

  setCurrentTenant(tenant: Tenant): void {
    this.currentTenant.set(tenant);
  }
}
