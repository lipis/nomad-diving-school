// Public business info, as already published on the current website, Google Maps and SSI.

const wix = (id: string, w: number, h: number) =>
  `https://static.wixstatic.com/media/${id}/v1/fill/w_${w},h_${h},al_c,q_80/image.jpg`

export const site = {
  name: 'Nomad Diving School',
  phone: '+30 697 690 4453',
  phoneHref: 'tel:+306976904453',
  email: 'divewithnomad@gmail.com',
  address: 'Neos Marmaras 630 81, Sithonia, Halkidiki, Greece',
  hours: 'Every day, 9:00 to 21:00 in season',
  maps: 'https://maps.app.goo.gl/dZ7D54s1y1KPkSQQ6',
  instagram: 'https://www.instagram.com/nomaddivingschool/',
  facebook: 'https://www.facebook.com/Nomaddivingschool/',
  rating: { score: '5.0', count: 243 },
}

// TODO: move these into public/images once they are exported from Wix.
export const images = {
  logo: wix('fe7778_832352d5fc944c13bc94e42fcda56349~mv2.png', 160, 160),
  hero: wix('fe7778_f46012204a604d29bfaaa58f90d100af~mv2.png', 1000, 1300),
  tryScuba: wix('fe7778_1b4e50cf944e4dcb916689509b6ff415~mv2.png', 800, 600),
  openWater: wix('fe7778_d31a25e81a3c4d188f7dd05d75226014~mv2.jpg', 800, 600),
  boat: wix('fe7778_a968c4025b4d489cb895ae18d6c6a201.jpg', 800, 600),
  giankos: wix('fe7778_3813fbb6ce934073af2de819b6591c74~mv2.jpg', 240, 240),
  vivi: wix('fe7778_c644b0c679d24ed2a1384c50d2cef901~mv2.jpg', 240, 240),
}

export const offers = [
  {
    title: 'Try Scuba',
    text: '2 hours, no experience needed. Certificate included.',
    price: 100,
    image: images.tryScuba,
  },
  {
    title: 'Open Water Diver',
    text: '3 days to a lifetime certification, valid worldwide.',
    price: 500,
    image: images.openWater,
  },
  {
    title: '2 guided boat dives',
    text: 'For certified divers. One day, full equipment.',
    price: 130,
    image: images.boat,
  },
]

export const team = [
  {
    name: 'George “Giankos” Giankidis',
    role: 'Owner and instructor',
    facts: '22 years in diving · 10,000+ dives',
    motto: 'Always be calm.',
    image: images.giankos,
  },
  {
    name: 'Vivi Michel',
    role: 'Instructor and marine ecologist',
    facts: '6,000+ dives · underwater photographer',
    motto: 'Always bring your camera.',
    image: images.vivi,
  },
]

export const reviews = [
  { quote: 'The best scuba diving place!', author: 'Kamelia B.' },
  { quote: 'What an absolutely wonderful experience!', author: 'Angela L.' },
  {
    quote: 'We are so happy and grateful for the wonderful experience our 13-year-old son had.',
    author: 'Fatih A.',
  },
]
