import { parseSiteConfig } from '@/config/schema';
import { siteConfig } from '@/site.config';

/** The validated config the page renders. */
export const site = parseSiteConfig(siteConfig);
