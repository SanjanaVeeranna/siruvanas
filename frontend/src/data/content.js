// All editable site copy lives here so it's easy to change (and later, to serve from the API).

export const SITE = {
  name: 'Siruvanas',
  handle: '@made.by.siruvanas',
  tagline: 'Beautiful moments, beautifully told.',
  subTagline: "Every moment has a story. Let's make yours beautiful.",
  instagram: 'https://instagram.com/made.by.siruvanas',
  // TODO: replace with your real details
  whatsapp: '7483802292', // country code + number, no "+" or spaces
  email: 'sanjanaveeranna14@gmail.com',
}

export const waLink = (text = "Hi Siruvanas! I'd like to know more about your website and invitation services.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`

// "We're here" strip on the home page — edit these to match what you can really promise.
export const SUPPORT = {
  line: 'The Siruvanas team is always a message away.',
  items: [
    { icon: 'bolt', label: 'Reply time', value: 'Usually within a few hours' },
    { icon: 'checkcircle', label: 'Help with edits', value: 'Until it feels right' },
  ],
}

export const BUSINESS_TYPES = ['Boutiques', 'Home bakers', 'Salons & studios', 'Photographers', 'Tutors & coaches', 'Clinics', 'Cafés', 'Event planners', 'Freelancers']

export const BUSINESS_SERVICES = [
  { title: 'Business website', text: 'A clean, mobile-friendly site that tells customers who you are and what you offer.' },
  { title: 'Catalogue & menu', text: 'Show products, services and prices, with a one-tap WhatsApp order button.' },
  { title: 'Portfolio websites', text: 'For individuals, businesses and more. Let your best work do the talking.' },
  { title: 'Enquiries & bookings', text: 'Contact forms and booking requests that land straight with you.' },
]

export const OCCASIONS = [
  { key: 'wedding', title: 'Weddings', blurb: 'Multi-event websites with story, gallery, maps & RSVP.' },
  { key: 'engagement', title: 'Engagements', blurb: 'A romantic reveal for the day you said yes.' },
  { key: 'birthday', title: 'Birthdays', blurb: 'Playful, personal pages for every age.' },
  { key: 'baby', title: 'Baby Showers', blurb: 'Soft, sweet invites for naming ceremonies too.' },
  { key: 'anniversary', title: 'Anniversaries', blurb: 'Celebrate your years together, beautifully.' },
  { key: 'housewarming', title: 'Housewarmings', blurb: 'Welcome everyone to your new beginning.' },
]

export const FEATURES = [
  { icon: 'heart', title: 'Personalised', text: 'Your names, your story, your colours — nothing generic.' },
  { icon: 'map', title: 'Maps & venue details', text: 'Google Maps links so guests never lose their way.' },
  { icon: 'mail', title: 'RSVP built in', text: 'Guests reply in a tap. You see who is coming.' },
  { icon: 'clock', title: 'Live countdown', text: 'Build the excitement, day by day.' },
  { icon: 'image', title: 'Photo gallery', text: 'Pre-wedding shoots and memories, beautifully framed.' },
  { icon: 'share', title: 'Share anywhere', text: 'One link for WhatsApp, Instagram and everyone you love.' },
]

export const STEPS = [
  { n: '01', title: 'Say hello', text: 'Message us on Instagram or WhatsApp and tell us about your business or celebration.' },
  { n: '02', title: 'Choose a package', text: 'Pick what suits you and share your details, photos and content.' },
  { n: '03', title: 'We design', text: 'We craft your website or invitation with your story, brand and colours.' },
  { n: '04', title: 'Review & refine', text: 'You see a preview and request revisions until it feels just right.' },
  { n: '05', title: 'Go live & share', text: 'Receive your link and share it with your customers or guests.' },
]

export const PACKAGES = [
  {
    key: 'bizstart',
    group: 'business',
    name: 'Business Starter',
    tag: 'Get online fast',
    desc: 'A polished one-page website for your small business.',
    items: ['One-page responsive website', 'About, services & contact', 'WhatsApp & call buttons', 'Google Maps location', 'Social media links', 'Hosted link to share'],
  },
  {
    key: 'bizsite',
    group: 'business',
    name: 'Business Website',
    tag: 'Most popular',
    featured: true,
    desc: 'A multi-page site with a catalogue and enquiry form.',
    items: ['Up to 5 pages', 'Product / service catalogue', 'Photo gallery', 'Enquiry form to your inbox', 'Basic SEO setup', 'Custom brand colours & fonts'],
  },
  {
    key: 'bizplus',
    group: 'business',
    name: 'Business Plus',
    tag: 'Grow with it',
    desc: 'For businesses ready for bookings and more features.',
    items: ['Everything in Business Website', 'Booking / appointment requests', 'Custom features on request', 'Testimonials section', 'Analytics set-up', 'Priority support'],
  },
  {
    key: 'ecard',
    group: 'celebration',
    name: 'Digital E-card',
    tag: 'Simple & sweet',
    desc: 'A beautifully personalised invitation image, ready to share.',
    items: ['Personalised invitation design', 'Your names, date & venue', 'Delivered as image / PDF', 'Share on WhatsApp & Instagram', 'Quick turnaround'],
  },
  {
    key: 'website',
    group: 'celebration',
    name: 'Invitation Website',
    tag: 'Most loved',
    featured: true,
    desc: 'A custom event website with everything your guests need.',
    items: ['Custom-designed event page', 'Event details & schedule', 'Google Maps venue links', 'Photo section', 'RSVP form', 'Hosted link to share'],
  },
  {
    key: 'premium',
    group: 'celebration',
    name: 'Premium Celebration Website',
    tag: 'The full experience',
    desc: 'For weddings and big milestones with many moving parts.',
    items: ['Multiple event sections', 'Full photo gallery', 'Live countdown', 'RSVP with guest tracking', 'Our story timeline', 'Fully personalised design'],
  },
]

export const PACKAGE_NOTES = [
  'Number of revisions, delivery time and hosting duration are confirmed before we begin.',
  'Add custom features anytime — priced separately.',
  'Introductory pricing available for our first clients. Message us for a quote.',
]

export const REVIEWS = [
  // Placeholder testimonials — replace with real client feedback as you collect it.
  { name: 'Your first client', role: 'Wedding', text: 'Your kind words will live here. We can’t wait to celebrate with you.' },
]

export const FAQS = [
  { q: 'Do you build websites for small businesses?', a: 'Yes. We create simple, beautiful websites for boutiques, home businesses, salons, photographers, tutors and more — with a catalogue, gallery, WhatsApp button and enquiry form.' },
  { q: 'Do you build portfolio websites?', a: 'Yes. We create portfolio websites for individuals such as students, professionals, freelancers and artists, as well as for businesses and teams.' },
  { q: 'I don’t have a website or any content. Can you help?', a: 'Absolutely. Share your logo, photos and a few lines about your business, and we’ll shape the rest with you.' },
  { q: 'What is a digital invitation website?', a: 'A personal webpage for your event — with details, schedule, venue map, photos and RSVP — that you share as a single link instead of printed cards.' },
  { q: 'How long does it take?', a: 'E-cards are quick, and websites usually take a few days once we have your details. We confirm the timeline before we start.' },
  { q: 'Can I request changes?', a: 'Yes. Every package includes revisions so the final result feels exactly like you. The number is agreed upfront.' },
  { q: 'How do guests RSVP?', a: 'Right on the page. They tap, fill in a few details, and you see responses without chasing messages.' },
  { q: 'How long does the link stay live?', a: 'Hosting duration is part of your package. We tell you exactly what it covers upfront — for invitations, what happens after the event too.' },
  { q: 'Do you do other occasions?', a: 'Absolutely — birthdays, baby showers, naming ceremonies, anniversaries, housewarmings and more.' },
]

// Real websites we have built, shown as screenshot cards that open the live site.
export const LIVE_SITES = [
  { name: 'Srajan-Sanduk', label: 'Business website', url: 'https://srajan-sanduk.vercel.app/', image: '/srajan-sanduk.png' },
  { name: 'Sanjana.V', label: 'Portfolio website', url: 'https://sanjana-portfolio-wine.vercel.app/portfolio/sanjana.v', image: '/sanjana-portfolio.png' },
  { name: 'Siruvanas', label: 'Studio website', url: 'https://siruvanas.vercel.app/', image: '/siruvanas.png' },
]

// Demo invitation sites shown at /demo/:type
export const DEMOS = {
  wedding: {
    label: 'Wedding',
    theme: 'rose',
    kicker: 'We are getting married',
    names: 'Ananya & Karthik',
    date: '2027-02-14T10:00:00',
    dateText: 'Sunday, 14 February 2027',
    place: 'Chennai, Tamil Nadu',
    intro: 'Together with our families, we joyfully invite you to celebrate the beginning of our forever.',
    storyTitle: 'Our Story',
    story: [
      { when: '2019', title: 'We met', text: 'A rainy evening, a shared umbrella, and a conversation that never really ended.' },
      { when: '2023', title: 'The proposal', text: 'Under a sky full of lanterns, one question and one very happy yes.' },
      { when: '2027', title: 'Forever begins', text: 'And now, we would love to begin it with you beside us.' },
    ],
    events: [
      { name: 'Mehendi', time: '12 Feb · 4:00 PM', venue: 'The Garden Courtyard' },
      { name: 'Sangeet', time: '13 Feb · 7:00 PM', venue: 'Rosewood Banquet Hall' },
      { name: 'Wedding Ceremony', time: '14 Feb · 10:00 AM', venue: 'Rosewood Banquet Hall' },
      { name: 'Reception', time: '14 Feb · 7:30 PM', venue: 'Rosewood Banquet Hall' },
    ],
    rsvpCta: 'Will you celebrate with us?',
  },
  birthday: {
    label: 'Birthday',
    theme: 'peach',
    kicker: "You're invited to",
    names: 'Aarav turns 5!',
    date: '2027-03-06T16:00:00',
    dateText: 'Saturday, 6 March 2027',
    place: 'Bengaluru, Karnataka',
    intro: 'Cake, balloons, games and giggles — come and make this birthday magical.',
    storyTitle: 'The Plan',
    story: [
      { when: '4:00 PM', title: 'Welcome & games', text: 'Treasure hunt, balloon pop and lots of running around.' },
      { when: '5:00 PM', title: 'Cake cutting', text: 'Make a wish with the birthday boy!' },
      { when: '6:00 PM', title: 'Snacks & dinner', text: 'Yummy treats for the little ones and the big ones too.' },
    ],
    events: [{ name: 'Birthday Party', time: '6 Mar · 4:00 PM', venue: 'Sunny Play Studio' }],
    rsvpCta: 'Can you make it?',
  },
  baby: {
    label: 'Baby Shower',
    theme: 'sage',
    kicker: 'A little one is on the way',
    names: 'Baby Shower for Meera',
    date: '2027-04-18T11:00:00',
    dateText: 'Sunday, 18 April 2027',
    place: 'Coimbatore, Tamil Nadu',
    intro: 'Join us for blessings, laughter and sweet moments as we welcome our little bundle of joy.',
    storyTitle: 'The Celebration',
    story: [
      { when: '11:00 AM', title: 'Blessings', text: 'Traditional ceremony with family and elders.' },
      { when: '12:30 PM', title: 'Games & fun', text: 'Light-hearted games and guessing the little one.' },
      { when: '1:30 PM', title: 'Lunch', text: 'A warm family meal together.' },
    ],
    events: [{ name: 'Baby Shower', time: '18 Apr · 11:00 AM', venue: 'Lotus Garden Hall' }],
    rsvpCta: 'Will you join us?',
  },
}
