export type Article = { id: string; title: string; summary: string; body: string };

// Sample content: replace with text reviewed by a doctor.
export const articles: Article[] = [
  {
    id: '1',
    title: 'When should you see a doctor about a cough?',
    summary: 'Warning signs that need medical attention.',
    body: 'A cough lasting more than 3 weeks should be checked by a doctor. Seek urgent care if you cough up blood, have trouble breathing, chest pain, or a high fever.',
  },
  {
    id: '2',
    title: 'Dry cough vs wet cough',
    summary: 'What the type of cough can tell you.',
    body: 'A dry cough produces no mucus and is often linked to irritation or allergies. A wet cough brings up mucus and often follows infections. Neither type can be diagnosed from sound alone.',
  },
  {
    id: '3',
    title: 'Why a long-lasting cough matters',
    summary: 'Some conditions, including TB, cause persistent coughs.',
    body: 'A cough that lasts for weeks, especially with night sweats, weight loss or fever, should be tested. Early testing makes treatment easier.',
  },
];