// Public business info, as already published on the current website, the 2026 price list,
// Google Maps and the SSI dive center listing. Nothing private goes here.
import type { T } from '../i18n'

const wix = (id: string, w: number, h: number) =>
  `https://static.wixstatic.com/media/${id}/v1/fill/w_${w},h_${h},al_c,q_80/image.jpg`

export const site = {
  name: 'Nomad Diving School',
  phone: '+30 697 690 4453',
  phoneHref: 'tel:+306976904453',
  email: 'divewithnomad@gmail.com',
  maps: 'https://maps.app.goo.gl/dZ7D54s1y1KPkSQQ6',
  mapEmbed: 'https://www.google.com/maps?q=Nomad+Diving+School,+Neos+Marmaras&output=embed',
  instagram: 'https://www.instagram.com/nomaddivingschool/',
  facebook: 'https://www.facebook.com/Nomaddivingschool/',
  ssi: 'https://www.divessi.com/en/divecenter/nomad-diving-school-chalkidiki-greece-718131',
  rating: { score: '5.0', count: 243 },
  address: {
    en: 'Neos Marmaras 630 81, Sithonia, Halkidiki, Greece',
    el: 'Νέος Μαρμαράς 630 81, Σιθωνία, Χαλκιδική',
  } as T,
  hours: { en: 'Every day, 9:00 to 21:00 in season', el: 'Καθημερινά, 9:00 έως 21:00 τη σεζόν' } as T,
}

// TODO: move these into public/images once they are exported from Wix.
export const img = {
  logo: wix('fe7778_832352d5fc944c13bc94e42fcda56349~mv2.png', 160, 160),
  hero: wix('fe7778_f46012204a604d29bfaaa58f90d100af~mv2.png', 1000, 1300),
  tryScuba: wix('fe7778_1b4e50cf944e4dcb916689509b6ff415~mv2.png', 900, 675),
  openWater: wix('fe7778_d31a25e81a3c4d188f7dd05d75226014~mv2.jpg', 900, 675),
  advanced: wix('fe7778_d405ca3523e4485fb322d60c71419f3b~mv2.jpg', 900, 675),
  boat: wix('fe7778_a968c4025b4d489cb895ae18d6c6a201.jpg', 900, 675),
  wide: wix('fe7778_a968c4025b4d489cb895ae18d6c6a201.jpg', 1800, 900),
  fins: wix('fe7778_a62f95c4670b4c83a2a2a7c35040a90b~mv2_d_4352_3264_s_4_2.jpg', 900, 675),
  shop: wix('fe7778_4583f01a279742b9b8b32f04b8af3a9b~mv2.jpg', 1200, 800),
  giankos: wix('fe7778_3813fbb6ce934073af2de819b6591c74~mv2.jpg', 400, 400),
  vivi: wix('fe7778_c644b0c679d24ed2a1384c50d2cef901~mv2.jpg', 400, 400),
  ssi: `https://static.wixstatic.com/media/fe7778_993eaa4b92a2470386a3210e7d538428~mv2.jpg/v1/fit/w_370,h_170,al_c/ssi.png`,
  mares: `https://static.wixstatic.com/media/fe7778_a8ef4b9b03fc456fb5e40ad6d8f0c113~mv2.png/v1/fit/w_320,h_210,al_c/mares.png`,
  blueOceans: `https://static.wixstatic.com/media/fe7778_cc65b436c31940a9a8ceffc881264e66~mv2.png/v1/fit/w_240,h_240,al_c/blue-oceans.png`,
}

export type Item = { name: string | T; detail?: T; price?: number; own?: number }
export type Group = { title: T; intro?: T; items: Item[] }

const day = (n: string, el: string): T => ({ en: n, el })

export const courseGroups: Group[] = [
  {
    title: { en: 'Try Scuba', el: 'Δοκιμαστική κατάδυση' },
    intro: {
      en: 'No experience needed. A short briefing, then your first breath underwater with an instructor beside you.',
      el: 'Δεν χρειάζεται εμπειρία. Μια σύντομη ενημέρωση και μετά η πρώτη σας ανάσα κάτω από το νερό, με τον εκπαιδευτή δίπλα σας.',
    },
    items: [
      { name: { en: '1 beach dive', el: '1 κατάδυση από την ακτή' }, detail: day('2 hours', '2 ώρες'), price: 100 },
      { name: { en: '2 beach dives', el: '2 καταδύσεις από την ακτή' }, detail: day('3 hours', '3 ώρες'), price: 160 },
      { name: { en: '1 boat dive', el: '1 κατάδυση με σκάφος' }, detail: day('Half day', 'Μισή μέρα'), price: 120 },
      { name: { en: '2 boat dives', el: '2 καταδύσεις με σκάφος' }, detail: day('Half day', 'Μισή μέρα'), price: 180 },
    ],
  },
  {
    title: { en: 'Beginner certifications', el: 'Πρώτα διπλώματα' },
    intro: {
      en: 'Internationally recognised SSI certifications that let you dive anywhere in the world.',
      el: 'Διπλώματα SSI με διεθνή αναγνώριση, για να καταδύεστε οπουδήποτε στον κόσμο.',
    },
    items: [
      { name: 'Scuba Diver', detail: day('2 days', '2 ημέρες'), price: 350 },
      { name: 'Open Water Diver', detail: day('3 days', '3 ημέρες'), price: 500 },
    ],
  },
  {
    title: { en: 'Continue your training', el: 'Συνεχίστε την εκπαίδευση' },
    items: [
      { name: 'Advanced Adventurer', detail: day('5 intro specialties, 2 to 3 days', '5 εισαγωγικές εξειδικεύσεις, 2 έως 3 ημέρες'), price: 500 },
      { name: 'Advanced Open Water Diver', detail: day('4 specialties, 4 days', '4 εξειδικεύσεις, 4 ημέρες'), price: 600 },
      { name: 'React Right', detail: day('First aid, 1 day', 'Πρώτες βοήθειες, 1 ημέρα'), price: 180 },
      { name: 'Stress & Rescue', detail: day('3 to 4 days', '3 έως 4 ημέρες'), price: 500 },
      { name: 'Deep Diving', detail: day('2 days', '2 ημέρες'), price: 320 },
    ],
  },
  {
    title: { en: 'Specialties', el: 'Εξειδικεύσεις' },
    intro: { en: 'One day each.', el: 'Μία ημέρα η καθεμία.' },
    items: [
      { name: 'Enriched Air Nitrox', price: 220 },
      { name: 'Night & Limited Visibility', price: 220 },
      { name: 'Search & Recovery', price: 220 },
      { name: 'Photo & Video', price: 220 },
      { name: 'Boat Diving', price: 220 },
      { name: 'Dry Suit Diving', price: 220 },
      { name: 'Altitude Diving', price: 220 },
      { name: 'Perfect Buoyancy', price: 200 },
      { name: 'Navigation', price: 200 },
      { name: 'Fish Identification', price: 220 },
      { name: 'Marine Ecology', price: 220 },
    ],
  },
  {
    title: { en: 'For kids', el: 'Για παιδιά' },
    items: [
      { name: 'Snorkel Explorer', detail: day('1 day', '1 ημέρα'), price: 80 },
      { name: 'Mermaid Explorer', detail: day('1 day', '1 ημέρα'), price: 100 },
      { name: 'Freediving Explorer', detail: day('1 day', '1 ημέρα'), price: 100 },
      { name: 'Junior Scuba Diver', detail: day('1 day', '1 ημέρα'), price: 350 },
      { name: 'Junior Open Water Diver', detail: day('3 days', '3 ημέρες'), price: 500 },
    ],
  },
  {
    title: { en: 'Go pro', el: 'Γίνετε επαγγελματίας' },
    intro: {
      en: 'Nomad is an SSI Instructor Training Center. Ask us about dates and prices.',
      el: 'Το Nomad είναι κέντρο εκπαίδευσης εκπαιδευτών SSI. Ρωτήστε μας για ημερομηνίες και τιμές.',
    },
    items: [{ name: 'Dive Guide' }, { name: 'Divemaster' }, { name: 'Instructor' }],
  },
]

export const included: T[] = [
  { en: 'Course manuals', el: 'Εγχειρίδια σεμιναρίων' },
  { en: 'Full diving equipment', el: 'Πλήρης καταδυτικός εξοπλισμός' },
  { en: 'SSI certification fees', el: 'Τέλη πιστοποίησης SSI' },
  { en: 'VAT', el: 'ΦΠΑ' },
]

export const packages: Item[] = [
  { name: { en: '2 boat dives', el: '2 καταδύσεις' }, detail: day('1 day', '1 ημέρα'), price: 130, own: 110 },
  { name: { en: '4 boat dives', el: '4 καταδύσεις' }, detail: day('2 days', '2 ημέρες'), price: 250, own: 220 },
  { name: { en: '6 boat dives', el: '6 καταδύσεις' }, detail: day('3 days', '3 ημέρες'), price: 350, own: 320 },
  { name: { en: '8 boat dives', el: '8 καταδύσεις' }, detail: day('4 days', '4 ημέρες'), price: 450, own: 400 },
  { name: { en: '10 boat dives', el: '10 καταδύσεις' }, detail: day('5 days', '5 ημέρες'), price: 530, own: 480 },
]

export const experiences: { title: T; text: T }[] = [
  {
    title: { en: 'Night dives', el: 'Νυχτερινές καταδύσεις' },
    text: {
      en: 'With torches and a guide, see octopus and the reef come alive after dark.',
      el: 'Με φακούς και οδηγό, δείτε τα χταπόδια και τον ύφαλο να ζωντανεύουν μετά τη δύση.',
    },
  },
  {
    title: { en: 'Snorkeling tours', el: 'Εκδρομές snorkeling' },
    text: {
      en: 'Mask, fins and a guide. The easiest way to see the underwater world, for all ages.',
      el: 'Μάσκα, βατραχοπέδιλα και οδηγός. Ο πιο εύκολος τρόπος να δείτε τον βυθό, για όλες τις ηλικίες.',
    },
  },
  {
    title: { en: 'Freediving', el: 'Ελεύθερη κατάδυση' },
    text: {
      en: 'Learn calm, safe breath-hold diving with SSI freediving courses.',
      el: 'Μάθετε ασφαλή κατάδυση με κράτηση αναπνοής, με τα σεμινάρια ελεύθερης κατάδυσης της SSI.',
    },
  },
  {
    title: { en: 'Clean-up dives', el: 'Καταδύσεις καθαρισμού' },
    text: {
      en: 'As an SSI Blue Oceans partner, we join clean-ups to keep the Sithonia coast clean.',
      el: 'Ως συνεργάτης του SSI Blue Oceans, συμμετέχουμε σε καθαρισμούς για να μένουν καθαρές οι ακτές της Σιθωνίας.',
    },
  },
]

// Names and ratings from divers' logbooks in the MySSI app, as shown on the SSI dive center listing.
export const diveSites: { name: string; rating: string }[] = [
  { name: 'Nomad Paradise', rating: '4.9' },
  { name: 'Irinis Reef', rating: '4.9' },
  { name: 'Azapiko nets', rating: '4.7' },
]

export const team = [
  {
    name: { en: 'George “Giankos” Giankidis', el: 'Γιώργος «Γιάγκος» Γιανκίδης' } as T,
    role: { en: 'Owner and instructor', el: 'Ιδιοκτήτης και εκπαιδευτής' } as T,
    facts: [
      { en: '22 years in the dive industry', el: '22 χρόνια στον χώρο της κατάδυσης' },
      { en: 'More than 10,000 logged dives', el: 'Πάνω από 10.000 καταδύσεις' },
      { en: 'Certified Mares technician', el: 'Πιστοποιημένος τεχνικός Mares' },
    ] as T[],
    motto: { en: 'Always be calm.', el: 'Πάντα ήρεμοι.' } as T,
    image: img.giankos,
  },
  {
    name: { en: 'Vivi Michel', el: 'Vivi Michel' } as T,
    role: { en: 'Instructor and marine ecologist', el: 'Εκπαιδεύτρια και θαλάσσια οικολόγος' } as T,
    facts: [
      { en: 'SSI and CMAS instructor, PADI Divemaster', el: 'Εκπαιδεύτρια SSI και CMAS, PADI Divemaster' },
      { en: 'More than 6,000 logged dives', el: 'Πάνω από 6.000 καταδύσεις' },
      { en: 'Underwater photographer and videographer', el: 'Υποβρύχια φωτογράφος και βιντεογράφος' },
    ] as T[],
    motto: { en: 'Always bring your camera.', el: 'Πάντα μαζί την κάμερα.' } as T,
    image: img.vivi,
  },
]

export const reviews = [
  { quote: 'The best scuba diving place!', author: 'Kamelia B.' },
  { quote: 'What an absolutely wonderful experience!', author: 'Angela L.' },
  { quote: 'We are so happy and grateful for the wonderful experience our 13-year-old son had.', author: 'Fatih A.' },
]

export const pageMeta: Record<string, { title: T; description: T }> = {
  home: {
    title: { en: 'Scuba diving in Neos Marmaras, Halkidiki', el: 'Καταδύσεις στον Νέο Μαρμαρά Χαλκιδικής' },
    description: {
      en: 'SSI dive school in Neos Marmaras, Sithonia. Try Scuba, Open Water and guided boat dives in small groups. Rated 5.0 on Google.',
      el: 'Σχολή κατάδυσης SSI στον Νέο Μαρμαρά της Σιθωνίας. Δοκιμαστική κατάδυση, Open Water και καταδύσεις με σκάφος σε μικρές ομάδες. 5.0 στο Google.',
    },
  },
  courses: {
    title: { en: 'SSI diving courses and prices', el: 'Σεμινάρια κατάδυσης SSI και τιμές' },
    description: {
      en: 'Try Scuba from €100, Open Water Diver €500, Advanced, Rescue, specialties and kids courses in Neos Marmaras, Halkidiki.',
      el: 'Δοκιμαστική κατάδυση από 100 €, Open Water Diver 500 €, Advanced, Rescue, εξειδικεύσεις και σεμινάρια για παιδιά στον Νέο Μαρμαρά.',
    },
  },
  diving: {
    title: { en: 'Guided boat dives for certified divers', el: 'Καταδύσεις με σκάφος για πιστοποιημένους δύτες' },
    description: {
      en: 'Guided boat dive packages in Sithonia from €130, plus night dives, snorkeling tours and freediving.',
      el: 'Πακέτα καταδύσεων με σκάφος στη Σιθωνία από 130 €, νυχτερινές καταδύσεις, snorkeling και ελεύθερη κατάδυση.',
    },
  },
  'dive-sites': {
    title: { en: 'Dive sites around Neos Marmaras', el: 'Σημεία κατάδυσης γύρω από τον Νέο Μαρμαρά' },
    description: {
      en: 'Reefs, walls and clear water on the west coast of Sithonia, Halkidiki. The sites divers rate highest.',
      el: 'Ύφαλοι, βράχια και καθαρά νερά στη δυτική ακτή της Σιθωνίας. Τα σημεία που οι δύτες βαθμολογούν ψηλότερα.',
    },
  },
  about: {
    title: { en: 'About Nomad Diving School and our team', el: 'Σχετικά με το Nomad Diving School και την ομάδα μας' },
    description: {
      en: 'Meet Giankos and Vivi, the instructors behind Nomad Diving School, an SSI Instructor Training Center in Halkidiki.',
      el: 'Γνωρίστε τον Γιάγκο και τη Vivi, τους εκπαιδευτές του Nomad Diving School, κέντρου εκπαίδευσης εκπαιδευτών SSI στη Χαλκιδική.',
    },
  },
  contact: {
    title: { en: 'Contact and booking', el: 'Επικοινωνία και κρατήσεις' },
    description: {
      en: 'Book a dive or a course with Nomad Diving School in Neos Marmaras. Call +30 697 690 4453 or email divewithnomad@gmail.com.',
      el: 'Κλείστε κατάδυση ή σεμινάριο στο Nomad Diving School στον Νέο Μαρμαρά. Τηλέφωνο +30 697 690 4453 ή email divewithnomad@gmail.com.',
    },
  },
}
