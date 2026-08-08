import { registerLocaleData } from '@angular/common';
import localeEnIn from '@angular/common/locales/en-IN';
import localeEnGb from '@angular/common/locales/en-GB';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

registerLocaleData(localeEnIn);
// The GBP tenant formats its base-currency totals with the en-GB locale (see checkout's formatBaseCurrency).
registerLocaleData(localeEnGb);

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
