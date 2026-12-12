import type { Payload } from 'payload'
import path from 'node:path'
import { doc, h2, p, ul } from './lexical'

// Starter pages, adapted from the existing wsofestival.com site for the 2027 TV & Film festival.
// They are created once, then belong to the staff: edit or delete them freely in the admin.
const TEAM_MEMBERS = [
  { name: 'Tangie Beaty', role: 'Executive Producer' },
  { name: 'Tamara Finkbeiner', role: 'Executive Producer' },
  { name: 'Josetra Baxter', role: 'Executive Producer' },
  { name: 'Donna Johnson', role: 'Producer' },
  { name: 'Tanisha Brown', role: 'Festival Producer' },
  { name: 'Shayne Johnson', role: 'Visual Communications Director' },
  { name: 'Open position', role: 'Festival Coordinator' },
  { name: 'Open position', role: 'Festival Coordinator' },
  { name: 'Open position', role: 'Festival Administrative Assistant' },
]

// Plain-text version, used only to recognise and upgrade an older About page.
const TEAM = TEAM_MEMBERS.map((m) => (m.name === 'Open position' ? `${m.role} (position open)` : `${m.name}, ${m.role}`))

const PAGES = [
  {
    slug: 'about',
    title: 'About WSO',
    intro:
      'The WSO TV & Film Festival is a celebration of storytelling, creativity and opportunity, produced by WOW Studio One in downtown Columbia, South Carolina.',
    sections: [
      {
        blockType: 'text',
        content: doc(
          h2('Welcome to the WSO TV & Film Festival'),
          p(
            'The WSO TV & Film Festival is a bold, four-day celebration of storytelling, creativity, and opportunity, bringing together filmmakers, television creators, actors, and creative visionaries from across South Carolina and beyond.',
          ),
          p(
            'Produced by WOW Studio One, a leading force in television and film, the festival transforms downtown Columbia into a vibrant hub for artists and audiences alike. Throughout the festival, attendees can experience film screenings, celebrity-led workshops, professional pitch competitions, live audition showcases, lunch-and-learn sessions, networking mixers, and the WSO Honors Awards Ceremony.',
          ),
          p(
            'With producers, directors, actors, casting professionals, distributors, agents, media representatives, and major publications in attendance, the festival is far more than an event. It is a launchpad for emerging and established storytellers to connect, collaborate, and unlock new opportunities in film and television.',
          ),
        ),
      },
      {
        blockType: 'text',
        content: doc(
          h2("Who it's for"),
          ul([
            'Artists ready to share their work',
            'Industry professionals looking for fresh voices',
            'Supporters of powerful storytelling',
          ]),
          p('Whether you are sharing your work or looking for it, this is where creativity meets opportunity. Join us and be part of the movement shaping the future of storytelling.'),
        ),
      },
      { blockType: 'teamGrid', heading: 'Meet the team', members: TEAM_MEMBERS },
      {
        blockType: 'cta',
        heading: 'Learn more about WOW Studio One',
        text: 'The festival is produced by WOW Studio One, a leading force in television and film.',
        label: 'Visit WOW Studio One',
        url: 'https://www.wowstudioone.com/aboutus',
      },
    ],
  },
  {
    slug: 'experience-columbia',
    title: 'Experience Columbia',
    intro: 'Hotels, dining, and local attractions during the festival.',
    sections: [
      {
        blockType: 'text',
        content: doc(
          h2('Welcome to Columbia, SC!'),
          p(
            'This vibrant city is brimming with exciting sights, sounds, and activities for everyone to enjoy. Use this guide to plan where to stay and what to explore while you are in town for the festival.',
          ),
          h2('Where to stay'),
          p(
            'Official festival host hotels and a discounted festival room rate will be announced here soon. Check back for booking links, or get in touch with any questions about travel and lodging.',
          ),
          h2('Festival venues'),
          p(
            'Screenings, workshops and events take place at venues around downtown Columbia. Venues and times are listed on the Schedule page as they are confirmed.',
          ),
        ),
      },
      {
        blockType: 'cta',
        heading: 'Ready to plan your visit?',
        text: "See what's happening and get your pass.",
        label: 'View schedule',
        url: '/schedule',
      },
    ],
  },
  {
    slug: 'get-involved',
    title: 'Get Involved',
    intro: "Don't just watch the magic. Create it!",
    sections: [
      {
        blockType: 'text',
        content: doc(
          p(
            'The WSO TV & Film Festival is a celebration built by a passionate community, and we want you on the team! This is your chance to directly empower the next generation of storytellers and make sure groundbreaking films and performances shine.',
          ),
          p('Find the role that matches your passion: sponsor, become a strategic partner, volunteer your skills, or make a powerful donation. Together, we will deliver an unforgettable festival.'),
        ),
      },
      {
        blockType: 'cardGrid',
        heading: 'Find your role',
        cards: [
          {
            title: 'Become a sponsor or partner',
            text: 'Partnering with WOW Studio One means aligning your brand with innovation, inspiration, and impact. Sponsors gain premium visibility and meaningful engagement with artists, influencers, and attendees through events, media coverage, and marketing campaigns. Partner with purpose. Sponsor the story.',
            label: 'Become a sponsor',
            url: '/contact?topic=sponsorship',
          },
          {
            title: 'Become a volunteer',
            text: 'From guest check-ins and red carpet events to assisting with workshops, screenings, and networking mixers, volunteers create a welcoming, high-energy experience for artists and audiences. Gain behind-the-scenes experience and help bring one of South Carolina’s most inspiring arts events to life.',
            label: 'Volunteer with us',
            url: '/contact?topic=volunteer',
          },
          {
            title: 'Join THE CALL',
            text: 'Stay in the loop. Join the free THE CALL Newsletter for updates from WOW Studio One, festival news, and upcoming events.\n\nGet listed. Become a Network Member to share your work, search for collaborators, and sign up for project alerts. Choose Featured Member for an expanded profile that’s easier for producers and casting directors to find.\n\nFind your cast or crew. Join as a Producer Member to share approved opportunities with the network. Choose Featured Producer if you post regularly and want a quarterly spotlight for your company or project.',
            label: 'Join THE CALL',
            url: '/contact?topic=general',
          },
          {
            title: 'Submit your film',
            text: 'Have a film or television project? Film submissions are opening soon. Get notified the moment they open.',
            label: 'Get notified',
            url: '/film-submissions',
          },
          {
            tag: 'Competitions',
            title: 'The Monologue Slam',
            text: 'Actors, bring us the monologue that shows what you can do. Give us three minutes that make us lean in, laugh out loud, or sit a little longer with what you just said.\n\nSubmit a short self-tape, headshot, and acting résumé or brief bio for a chance to compete live in Columbia, South Carolina. Selected actors will perform before a panel of industry professionals and a festival audience. Comedy and drama are welcome.\n\nThe grand prize winner will receive $200 cash and a private 15-minute career conversation with a participating casting director. The top three performers will be recognized at The Awards, the festival’s Saturday evening gala.',
            label: 'Sign up for the Monologue Slam',
            url: '/monologue-slam',
          },
          {
            title: 'Make a donation',
            text: 'Support the next generation of storytellers and help us deliver an unforgettable festival with a donation.',
            label: 'Donate today',
            url: 'https://www.paypal.com/donate/?hosted_button_id=8JY5CZSWZBYPC',
          },
        ],
      },
      {
        blockType: 'cta',
        heading: 'Want more information first?',
        text: "Email us and let's talk.",
        label: 'Contact us',
        url: '/contact',
      },
    ],
  },
]

/** Creates the starter pages once. Safe to run on every start: it does nothing after the first successful run. */
export async function seedDefaults(payload: Payload) {
  try {
    const settings: any = await payload.findGlobal({ slug: 'site-settings' })
    if (settings?.contentSeeded) return
    for (const page of PAGES) {
      const existing = await payload.find({ collection: 'pages', where: { slug: { equals: page.slug } }, limit: 1 })
      if (existing.docs.length) continue
      await payload.create({
        collection: 'pages',
        data: { ...page, _status: 'published' } as any,
        draft: false,
      })
    }
    await payload.updateGlobal({ slug: 'site-settings', data: { contentSeeded: true } as any })
    payload.logger.info('Starter pages created (About, Experience Columbia, Get Involved).')
  } catch (err) {
    // Tables may not exist yet (e.g. while migrations are running). The next start tries again.
    payload.logger.warn('Starter pages were not created this time; will retry on the next start.')
  }
}

/** One-time tidy-up for sites that already saved the old wording: drops theatre from the stored defaults. Only touches values still equal to the old defaults. */
export async function removeTheatreDefaults(payload: Payload) {
  try {
    const home: any = await payload.findGlobal({ slug: 'home-page', depth: 0 })
    const homeData: any = {}
    if (home?.tagline === 'A celebration of film, theatre and creative storytelling.')
      homeData.tagline = 'A celebration of film, television and creative storytelling.'
    const cats: any[] = home?.categories ?? []
    if (cats.some((c) => c.icon === 'theatre')) {
      const kept = cats.filter((c) => c.icon !== 'theatre').map(({ id, ...c }) => c)
      if (kept.length && !kept.some((c) => c.highlighted)) kept[0].highlighted = true
      homeData.categories = kept
    }
    if (Object.keys(homeData).length) await payload.updateGlobal({ slug: 'home-page', data: homeData })

    const settings: any = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
    if (typeof settings?.footerTagline === 'string' && settings.footerTagline.replace(/\s+/g, ' ') === 'A creative community for film, theatre and culture')
      await payload.updateGlobal({ slug: 'site-settings', data: { footerTagline: 'A creative community\nfor film and television' } as any })
  } catch {
    // Nothing to tidy, or tables not ready yet.
  }
}

/** One-time update of the About page team list on sites that still have the original 2026-based list. */
export async function updateTeamList(payload: Payload) {
  try {
    const found = await payload.find({ collection: 'pages', where: { slug: { equals: 'about' } }, limit: 1, depth: 0 })
    const page: any = found.docs[0]
    if (!page || !JSON.stringify(page.sections).includes('Josetra Baxter, Marketing & PR Director')) return
    const sections = (page.sections ?? []).map((b: any) =>
      b.blockType === 'text' && JSON.stringify(b.content).includes('Josetra Baxter, Marketing & PR Director')
        ? { ...b, content: doc(h2('Meet the team'), ul(TEAM)) }
        : b,
    )
    await payload.update({ collection: 'pages', id: page.id, data: { sections, _status: 'published' } as any, draft: false })
    payload.logger.info('About page team list updated.')
  } catch {
    // Nothing to update.
  }
}

/** Adds the Monologue Slam card to Get Involved on sites that already have that page. Runs once (staff can delete it afterwards). */
export async function addMonologueSlamCard(payload: Payload) {
  try {
    const settings: any = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
    const applied: string = settings?.appliedPatches || ''
    if (applied.includes('monologue-slam')) return
    const page: any = (await payload.find({ collection: 'pages', where: { slug: { equals: 'get-involved' } }, limit: 1, depth: 0 })).docs[0]
    const card = (PAGES.find((x) => x.slug === 'get-involved')!.sections as any[])
      .find((b) => b.blockType === 'cardGrid').cards.find((c: any) => c.title === 'The Monologue Slam')
    if (page) {
      const sections = (page.sections ?? []).map((b: any) => {
        if (b.blockType !== 'cardGrid' || (b.cards ?? []).some((c: any) => c.title === card.title)) return b
        const cards = [...(b.cards ?? [])]
        const at = cards.findIndex((c: any) => c.title === 'Make a donation')
        cards.splice(at >= 0 ? at : cards.length, 0, card)
        return { ...b, cards }
      })
      await payload.update({ collection: 'pages', id: page.id, data: { sections, _status: 'published' } as any, draft: false })
    }
    await payload.updateGlobal({ slug: 'site-settings', data: { appliedPatches: `${applied} monologue-slam`.trim() } as any })
    payload.logger.info('Monologue Slam card added to Get Involved.')
  } catch {
    // Nothing to add yet.
  }
}

/** Points the existing Monologue Slam card at the new signup page (only if it still has the old Contact link). */
export async function linkMonologueSignup(payload: Payload) {
  try {
    const page: any = (await payload.find({ collection: 'pages', where: { slug: { equals: 'get-involved' } }, limit: 1, depth: 0 })).docs[0]
    if (!page) return
    let changed = false
    const sections = (page.sections ?? []).map((b: any) => {
      if (b.blockType !== 'cardGrid') return b
      return {
        ...b,
        cards: (b.cards ?? []).map((c: any) => {
          if (c.title === 'The Monologue Slam' && c.url === '/contact?topic=general') {
            changed = true
            return { ...c, label: 'Sign up for the Monologue Slam', url: '/monologue-slam' }
          }
          return c
        }),
      }
    })
    if (changed) await payload.update({ collection: 'pages', id: page.id, data: { sections, _status: 'published' } as any, draft: false })
  } catch {
    // Nothing to update.
  }
}

/** Replaces the old "Industry Directory" card with the THE CALL network card (only if the old card is still there). */
export async function replaceDirectoryCard(payload: Payload) {
  try {
    const page: any = (await payload.find({ collection: 'pages', where: { slug: { equals: 'get-involved' } }, limit: 1, depth: 0 })).docs[0]
    if (!page) return
    const fresh = (PAGES.find((x) => x.slug === 'get-involved')!.sections as any[])
      .find((b) => b.blockType === 'cardGrid').cards.find((c: any) => c.title === 'Join THE CALL')
    let changed = false
    const sections = (page.sections ?? []).map((b: any) => {
      if (b.blockType !== 'cardGrid') return b
      return { ...b, cards: (b.cards ?? []).map((c: any) => (c.title === 'Join the Industry Directory' ? ((changed = true), fresh) : c)) }
    })
    if (changed) await payload.update({ collection: 'pages', id: page.id, data: { sections, _status: 'published' } as any, draft: false })
  } catch {
    // Nothing to replace.
  }
}

/** Points the "Submit your film" card at the new Film Submissions page (only if it still has the old FilmFreeway link). */
export async function linkFilmSubmissions(payload: Payload) {
  try {
    const page: any = (await payload.find({ collection: 'pages', where: { slug: { equals: 'get-involved' } }, limit: 1, depth: 0 })).docs[0]
    if (!page) return
    let changed = false
    const sections = (page.sections ?? []).map((b: any) => {
      if (b.blockType !== 'cardGrid') return b
      return {
        ...b,
        cards: (b.cards ?? []).map((c: any) => {
          if (c.title === 'Submit your film' && String(c.url || '').includes('filmfreeway.com')) {
            changed = true
            return { ...c, text: 'Have a film or television project? Film submissions are opening soon. Get notified the moment they open.', label: 'Get notified', url: '/film-submissions' }
          }
          return c
        }),
      }
    })
    if (changed) await payload.update({ collection: 'pages', id: page.id, data: { sections, _status: 'published' } as any, draft: false })
  } catch {
    // Nothing to update.
  }
}

/** Upgrades the About page's plain team list to the photo grid, so photos can be uploaded for each person. Runs once the list is the current one. */
export async function upgradeTeamToPhotoGrid(payload: Payload) {
  try {
    const page: any = (await payload.find({ collection: 'pages', where: { slug: { equals: 'about' } }, limit: 1, depth: 0 })).docs[0]
    if (!page || (page.sections ?? []).some((b: any) => b.blockType === 'teamGrid')) return
    let changed = false
    const sections = (page.sections ?? []).map((b: any) => {
      if (b.blockType === 'text' && JSON.stringify(b.content).includes('Tangie Beaty, Executive Producer')) {
        changed = true
        return { blockType: 'teamGrid', heading: 'Meet the team', members: TEAM_MEMBERS }
      }
      return b
    })
    if (changed) await payload.update({ collection: 'pages', id: page.id, data: { sections, _status: 'published' } as any, draft: false })
  } catch {
    // Nothing to upgrade.
  }
}

const MONOLOGUE_SIDE =
  'Submit a short self-tape, headshot, and acting résumé or brief bio for a chance to compete live in Columbia, South Carolina.\n\nSelected actors will perform before a panel of industry professionals and a festival audience.\n\nThe prize: the grand prize winner receives $200 cash and a private 15-minute career conversation with a participating casting director. The top three performers will be recognized at The Awards, the festival’s Saturday evening gala.'

/** Pages that used to be built into the site. They are now normal pages staff can edit; the live parts are blocks. */
export function functionalPages(settings: any = {}) {
  return [
    { slug: 'schedule', title: 'Schedule', intro: 'Screenings, panels, workshops and more. Times are Eastern.', sections: [{ blockType: 'scheduleList' }] },
    {
      slug: 'passes',
      title: 'Passes',
      intro: settings?.passesIntro || 'Choose the pass that fits how you want to experience the festival.',
      sections: [{ blockType: 'passesList' }],
    },
    {
      slug: 'sponsors',
      title: 'Sponsors & Partners',
      intro: 'Thank you to the organizations that make the festival possible.',
      sections: [
        { blockType: 'sponsorsList' },
        {
          blockType: 'cta',
          heading: 'Become a sponsor',
          text: 'Partner with the WSO TV & Film Festival and put your brand in front of filmmakers, storytellers and audiences.',
          label: 'Get in touch',
          url: settings?.sponsorInquiryUrl || '/contact?topic=sponsorship',
        },
      ],
    },
    { slug: 'guests', title: 'Guests', intro: 'Actors, producers, directors and industry leaders joining the festival.', sections: [{ blockType: 'guestGrid' }] },
    {
      slug: 'contact',
      title: 'Contact',
      intro:
        settings?.contactIntro ||
        'Questions about the festival, sponsorship, volunteering or submissions? Send us a message and the WSO team will get back to you.',
      sections: [{ blockType: 'contactForm', heading: 'WSO TV & Film Festival' }],
    },
    { slug: 'film-submissions', title: 'Film Submissions', intro: '', sections: [{ blockType: 'notifyForm' }] },
    {
      slug: 'monologue-slam',
      title: 'The Monologue Slam',
      intro: 'Actors, bring us the monologue that shows what you can do. Three minutes. Comedy or drama.',
      sections: [{ blockType: 'monologueForm', sideHeading: 'How it works', sideText: MONOLOGUE_SIDE }],
    },
  ]
}

/** Creates the editable versions of the built-in pages once. Staff can edit or delete them afterwards. */
export async function seedFunctionalPages(payload: Payload) {
  try {
    const settings: any = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
    const applied: string = settings?.appliedPatches || ''
    if (applied.includes('functional-pages')) return
    for (const page of functionalPages(settings)) {
      const existing = await payload.find({ collection: 'pages', where: { slug: { equals: page.slug } }, limit: 1 })
      if (existing.docs.length) continue
      await payload.create({ collection: 'pages', data: { ...page, _status: 'published' } as any, draft: false })
    }
    await payload.updateGlobal({ slug: 'site-settings', data: { appliedPatches: `${applied} functional-pages`.trim() } as any })
    payload.logger.info('Editable pages created for Schedule, Passes, Sponsors, Guests, Contact, Film Submissions and Monologue Slam.')
  } catch {
    payload.logger.warn('Editable built-in pages were not created this time; will retry on the next start.')
  }
}

const POSTERS = [
  { key: 'festival', file: 'festival-poster.webp', alt: 'WSO TV & Film Festival, April 22 to 25, 2027, Columbia, SC. Join us for screenings, master classes, workshops, celebrity and industry panels, the WSO Honors Awards Ceremony, an opening night networking party, the Monologue Slam competition and Shoot Your Shot (pitch your project, open casting call).' },
  { key: 'monologue', file: 'monologue-slam-poster.webp', alt: 'The WSO Monologue Slam, a competition for actors. Submit a self-tape up to 3 minutes (comedy, drama or poetry), a headshot or recent photo, and a résumé or brief bio. Top 12 finalists perform live in front of an audience and judges. Top 4 finalists receive awards, with one grand prize winner announced at the WSO Honors Awards Ceremony. Prizes: cash prizes, juried awards, a professional photoshoot, a professionally produced acting reel and an exclusive one-on-one with a casting director.' },
  { key: 'sponsor', file: 'sponsor-poster.webp', alt: 'Partner with purpose. Sponsor the story. Maximize your visibility with a reach of over 20,000 regional consumers, creatives and industry professionals. Make powerful connections. Create lasting impact. Become a sponsor of the WSO TV & Film Festival, April 22 to 25, 2027, Columbia, SC.' },
  { key: 'donate', file: 'donate-poster.webp', alt: 'Donate to the next generation of storytellers. Scan the QR code to donate. Donations support the next generation of storytellers and the production of the WSO TV & Film Festival.' },
  { key: 'submissions', file: 'submissions-open-poster.webp', alt: 'Submissions open for the WSO TV & Film Festival, April 22 to 25, 2027. Early deadline December 15 to January 14, regular January 15 to February 19, late February 20 to March 6.' },
] as const

async function posterMedia(payload: Payload, key: (typeof POSTERS)[number]['key']): Promise<any | null> {
  const poster = POSTERS.find((x) => x.key === key)!
  try {
    const found = await payload.find({ collection: 'media', where: { filename: { equals: poster.file } }, limit: 1, depth: 0 })
    if (found.docs[0]) return found.docs[0]
    return await payload.create({
      collection: 'media',
      data: { alt: poster.alt } as any,
      filePath: path.resolve(process.cwd(), 'public', 'brand', poster.file),
    })
  } catch {
    return null
  }
}

/** One time: puts the 2027 poster graphics on the Monologue Slam, Sponsors and About pages, and creates a Donate page. */
export async function addPosters(payload: Payload) {
  try {
    const settings: any = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
    const applied: string = settings?.appliedPatches || ''
    if (applied.includes('posters-2027')) return
    if (!applied.includes('functional-pages')) return // wait until the built-in pages exist

    const img = async (key: any) => {
      const m = await posterMedia(payload, key)
      return m ? { blockType: 'image', image: m.id, width: 'narrow' } : null
    }
    const addToTop = async (slug: string, key: any) => {
      const page: any = (await payload.find({ collection: 'pages', where: { slug: { equals: slug } }, limit: 1, depth: 0 })).docs[0]
      if (!page) return
      const block = await img(key)
      if (!block) return
      const sections = [block, ...(page.sections ?? [])]
      await payload.update({ collection: 'pages', id: page.id, data: { sections, _status: 'published' } as any, draft: false })
    }
    await addToTop('monologue-slam', 'monologue')
    await addToTop('sponsors', 'sponsor')
    await addToTop('about', 'festival')

    const hasDonate = (await payload.find({ collection: 'pages', where: { slug: { equals: 'donate' } }, limit: 1, depth: 0 })).docs.length > 0
    if (!hasDonate) {
      const block = await img('donate')
      await payload.create({
        collection: 'pages',
        data: {
          slug: 'donate',
          title: 'Donate',
          intro: 'Support the next generation of storytellers and help us deliver an unforgettable festival.',
          sections: [
            ...(block ? [block] : []),
            { blockType: 'cta', heading: 'Donate today', text: 'Scan the code above, or use the button to give online.', label: 'Donate today', url: 'https://www.paypal.com/donate/?hosted_button_id=8JY5CZSWZBYPC' },
          ],
          _status: 'published',
        } as any,
        draft: false,
      })
    }

    // The "Make a donation" card on Get Involved now opens the Donate page.
    const gi: any = (await payload.find({ collection: 'pages', where: { slug: { equals: 'get-involved' } }, limit: 1, depth: 0 })).docs[0]
    if (gi) {
      let changed = false
      const sections = (gi.sections ?? []).map((b: any) =>
        b.blockType !== 'cardGrid' ? b : {
          ...b,
          cards: (b.cards ?? []).map((c: any) => {
            if (c.title === 'Make a donation' && String(c.url).includes('paypal.com')) { changed = true; return { ...c, url: '/donate' } }
            return c
          }),
        })
      if (changed) await payload.update({ collection: 'pages', id: gi.id, data: { sections, _status: 'published' } as any, draft: false })
    }

    await payload.updateGlobal({ slug: 'site-settings', data: { appliedPatches: `${applied} posters-2027`.trim() } as any })
    payload.logger.info('2027 posters added to Monologue Slam, Sponsors, About and Donate pages.')
  } catch (e) {
    payload.logger.warn('Posters were not added this time; will retry on the next start.')
  }
}

const SPONSOR_LOGOS = [
  { name: 'City of Columbia', file: 'city-of-columbia.png', light: false },
  { name: 'Experience Columbia SC', file: 'experience-columbia-sc.png', light: false },
  { name: 'Destined 2 WOW Foundation', file: 'destined-2-wow.png', light: true },
  { name: 'WOW Studio One', file: 'wow-studio-one.png', light: true },
  { name: 'SCAS', file: 'scas.png', light: true },
]

/** One time: adds the five partner logos as Sponsors (they show on the Sponsors page and the home page strip). Edit or delete them in the admin afterwards. */
export async function addSponsorLogos(payload: Payload) {
  try {
    const settings: any = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
    const applied: string = settings?.appliedPatches || ''
    if (applied.includes('sponsor-logos-2027')) return
    let order = 10
    for (const lg of SPONSOR_LOGOS) {
      order += 10
      const exists = await payload.find({ collection: 'sponsors', where: { name: { equals: lg.name } }, limit: 1, depth: 0 })
      if (exists.docs.length) continue
      const media = await payload.create({
        collection: 'media',
        data: { alt: `${lg.name} logo` } as any,
        filePath: path.resolve(process.cwd(), 'public', 'brand', 'sponsors', lg.file),
      })
      await payload.create({
        collection: 'sponsors',
        data: { name: lg.name, logo: media.id, logoIsLight: lg.light, tier: 'community', sortOrder: order, year: 2027, published: true } as any,
      })
    }
    await payload.updateGlobal({ slug: 'site-settings', data: { appliedPatches: `${applied} sponsor-logos-2027`.trim() } as any })
    payload.logger.info('Partner logos added to Sponsors.')
  } catch {
    payload.logger.warn('Partner logos were not added this time; will retry on the next start.')
  }
}

/** One time: puts the About page team in the new order with the new titles, keeping each person's uploaded photo. */
export async function reorderTeam(payload: Payload) {
  try {
    const settings: any = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
    const applied: string = settings?.appliedPatches || ''
    if (applied.includes('team-order-2027')) return
    const page: any = (await payload.find({ collection: 'pages', where: { slug: { equals: 'about' } }, limit: 1, depth: 0 })).docs[0]
    if (!page) return
    const sections = page.sections ?? []
    const grid = sections.find((b: any) => b.blockType === 'teamGrid')
    if (grid) {
      const old: any[] = [...(grid.members ?? [])]
      const take = (pred: (m: any) => boolean) => {
        const i = old.findIndex(pred)
        return i >= 0 ? old.splice(i, 1)[0] : null
      }
      const isOpen = (m: any) => /^open/i.test(m.name || '')
      const members = TEAM_MEMBERS.map((t) => {
        const found = t.name === 'Open position' ? take((m) => isOpen(m) && m.role === t.role) || take(isOpen) : take((m) => m.name === t.name)
        return { ...(found ?? {}), name: t.name, role: t.role }
      })
      // Anyone else staff added by hand stays at the end.
      members.push(...old)
      const next = sections.map((b: any) => (b === grid ? { ...b, members } : b))
      await payload.update({ collection: 'pages', id: page.id, data: { sections: next, _status: 'published' } as any, draft: false })
      payload.logger.info('About page team reordered.')
    }
    await payload.updateGlobal({ slug: 'site-settings', data: { appliedPatches: `${applied} team-order-2027`.trim() } as any })
  } catch {
    payload.logger.warn('Team order was not updated this time; will retry on the next start.')
  }
}
