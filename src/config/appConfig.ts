import type { BrandMode, CopyTone, ThemeId } from '../types/cycle';

/**
 * Single-file customization for deploying your own Kuhu cycle journal.
 * Edit these defaults to personalize Kuhu for yourself or someone you care about—
 * all settings can also be changed anytime inside the app's Profile tab.
 */
export const APP_CONFIG = {
  appName: 'Kuhu',
  tagline: 'Private Cycle Journal',
  defaultRecipientName: 'Friend',
  defaultTheme: 'rose_cream' as ThemeId,
  defaultCopyTone: 'warm_cheeky' as CopyTone,
  /**
   * 'classic'  -> "Kuhu"
   * 'personal' -> "<Name>'s Kuhu"
   * 'discreet' -> "Bloom"
   */
  defaultBrandMode: 'classic' as BrandMode,
  defaultCycleMin: 26,
  defaultCycleMax: 30,
  defaultPeriodLength: 5,
  defaultPepNote: 'Hydrate, rest when you need to, and never apologize for needing snacks.',
  repoUrl: 'https://github.com/ishanpwork/kuhu-cycle-journal',
  /**
   * Paste your cheapest 0%-platform-fee tip/payment link here (e.g. Ko-fi 'https://ko-fi.com/yourname',
   * GitHub Sponsors, or a Stripe Payment Link). Leave empty to fall back to the public GitHub repo.
   */
  supportUrl: 'https://ko-fi.com/ishanpwork',
  proWaitlistUrl: 'https://kuhu-waitlist.ishanpwork.workers.dev/interest',
} as const;
