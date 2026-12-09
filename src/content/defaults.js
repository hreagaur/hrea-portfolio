/* What the site shows before Sanity has anything. No dummy content:
   projects, artworks, field notes and doodles all come from Sanity. */

export const SITE = {
  resume: '/resume.pdf', // replaced by the PDF in Sanity → Site settings
  email: 'hrea.gaur11@gmail.com',
  links: {
    instagram: '',
    behance: 'https://www.behance.net/hreagaur',
    linkedin: 'https://www.linkedin.com/in/hrea-gaur-31451b263',
  },
  notes: [],
  noteBody: [],
}

/* Inside my head. Filled from Sanity → Doodle. */
export const DOODLES = []

/* Galleries. `items` are filled from Sanity (Project / Artwork / Chibi me page).
   title + intro come from content/copy.js (or Sanity → Site text). */
export const GAL = {
  art: { title: '', intro: '', strength: 0.78, items: [] },
  cases: {
    title: '', intro: '', strength: 0.9,
    // Chibi me: the animated page opened from the "me!" note. Text and sections come from Sanity → Chibi me page.
    items: [{ title: 'Chibi me', meta: 'Character design', color: '#8A6A5B', ratio: '16 / 10', anim: true }],
  },
  study: { title: '', intro: '', strength: 0.75, items: [] },
  web: { title: '', intro: '', strength: 0.9, items: [] },
  branding: { title: '', intro: '', strength: 0.9, items: [] },
}
