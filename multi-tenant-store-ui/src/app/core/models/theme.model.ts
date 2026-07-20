export interface Theme {
  id: string;
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    /** Soft section background tint (e.g. hero panel). Falls back to transparent when unset. */
    background: string;
  };
  fontDisplay: string;
  /** 'full' = pill buttons, 'sharp' = rectangular buttons — lets a theme carry its own button language. */
  buttonStyle: 'full' | 'sharp';
  /** Selects which home page layout variant a store renders — themes don't just recolor one template, they change its shape. */
  layout: 'tech' | 'lifestyle' | 'luxury';
}
