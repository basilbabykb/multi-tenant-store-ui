import { Injectable, signal } from '@angular/core';
import { Theme } from '../models/theme.model';
import { Tenant } from '../models/tenant.model';
import themesData from '../mock-data/themes.json';

const THEMES = themesData as Theme[];

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly activeTheme = signal<Theme>(THEMES[0]);

  getById(themeId: string): Theme {
    return THEMES.find((theme) => theme.id === themeId) ?? THEMES[0];
  }

  /** Applies the tenant's configured theme as CSS custom properties so any component can read `var(--brand-*)`. */
  applyForTenant(tenant: Tenant): void {
    const theme = this.getById(tenant.themeId);
    this.activeTheme.set(theme);

    const root = document.documentElement.style;
    root.setProperty('--brand-primary', theme.colors.primary);
    root.setProperty('--brand-secondary', theme.colors.secondary);
    root.setProperty('--brand-accent', theme.colors.accent);
    root.setProperty('--brand-background', theme.colors.background);
    root.setProperty('--font-display', theme.fontDisplay);
    root.setProperty('--button-radius', theme.buttonStyle === 'sharp' ? '2px' : '9999px');
  }
}
