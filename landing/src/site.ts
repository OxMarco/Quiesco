// External links used across the page.
export const LINKS = {
  hackaday: 'https://hackaday.io/project/207079-quiesco',
  mastodon: 'https://fosstodon.org/@oxmarco',
  github: 'https://github.com/OxMarco/Quiesco',
  releases: 'https://github.com/OxMarco/Quiesco/releases',
  // Where "Get yours" leads. Until the campaign's pre-launch page exists, the Hackaday page carries
  // build logs and launch news. TODO: point it at the pre-launch page, then at the campaign.
  campaign: 'https://hackaday.io/project/207079-quiesco',
  playStore: 'https://play.google.com/store/apps/details?id=rest.quiesco.app',
  maker: 'https://impossiblelabs.xyz',
  // With the slash: GitHub Pages redirects /privacy to /privacy/.
  privacy: '/privacy/',
  co2Guide: '/guides/bedroom-co2-level/',
  buildGuide: '/guides/build-a-bedroom-co2-monitor/',
  aranetGuide: '/guides/quiesco-vs-aranet4/',
  support: 'mailto:info@impossiblelabs.xyz',
};

export const SITE = {
  /** Canonical address, used by astro.config.mjs and the meta tags. */
  url: 'https://quiesco.rest',
  name: 'Quiesco',
  title: 'Quiesco · Bedroom CO₂ and sleep environment monitor',
  description:
    'Open-source bedroom monitor for CO₂, temperature, humidity, light and noise. It judges your nights against sleep research and tells you what to fix.',
  /** Shared-link preview, 1200 × 630, in public/. */
  image: '/social-card.jpg',
  imageAlt: 'A Quiesco unit on a table, its e-ink screen showing CO₂, temperature, humidity, light and noise',
};
