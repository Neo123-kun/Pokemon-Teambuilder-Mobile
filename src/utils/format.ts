export const capitalize = (s: string) =>
  s.charAt(0).toUpperCase() + s.slice(1);

export const formatName = (slug: string) =>
  slug.split('-').map(capitalize).join(' ');