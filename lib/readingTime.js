import readingTime from 'reading-time';

export function getReadingTime(text) {
  const stats = readingTime(text);
  return stats.text; // e.g. "5 min read"
}
