import { Injectable } from '@angular/core';

export interface PostcodeLookupResult {
  postcode: string;
  town: string;
  county: string | null;
}

const UK_POSTCODE_PATTERN = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;

@Injectable({ providedIn: 'root' })
export class AddressLookupService {
  isValidFormat(postcode: string): boolean {
    return UK_POSTCODE_PATTERN.test(postcode.trim());
  }

  /** Looks up a UK postcode via postcodes.io (free, no key) — validates it's real and returns its town/county. */
  async lookupPostcode(postcode: string): Promise<PostcodeLookupResult> {
    const normalized = postcode.trim();
    if (!this.isValidFormat(normalized)) {
      throw new Error("That doesn't look like a valid UK postcode.");
    }

    const response = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(normalized)}`);

    if (response.status === 404) {
      throw new Error("We couldn't find that postcode. Please check it and try again.");
    }
    if (!response.ok) {
      throw new Error('Postcode lookup is unavailable right now — please enter your address manually.');
    }

    const body = await response.json();
    const result = body.result;
    return {
      postcode: result.postcode,
      town: result.admin_district ?? '',
      county: result.admin_county ?? result.region ?? null
    };
  }
}
