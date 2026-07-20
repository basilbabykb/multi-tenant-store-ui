import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TenantService } from '../../core/services/tenant.service';
import { ThemeService } from '../../core/services/theme.service';
import { Tenant } from '../../core/models/tenant.model';
import { PlaceholderImageComponent } from '../../shared/components/placeholder-image/placeholder-image.component';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterLink, PlaceholderImageComponent],
  templateUrl: './landing.component.html'
})
export class LandingComponent {
  private readonly tenantService = inject(TenantService);
  private readonly themeService = inject(ThemeService);
  readonly tenants = this.tenantService.getAllTenants();

  themeColorsFor(tenant: Tenant) {
    return this.themeService.getById(tenant.themeId).colors;
  }
}
