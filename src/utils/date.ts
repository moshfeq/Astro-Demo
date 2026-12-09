/** "December 9, 2026" — dates come from frontmatter as UTC midnight, so format in UTC. */
export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

/** "2026-12-09" for <time datetime> and structured data. */
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
