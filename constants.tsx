import type { Tour, Event, GalleryImage } from './types';

export const TOURS: Tour[] = [
  {
    id: 1,
    title: 'Hunza Valley Tour',
    description: 'Step into a real-life fairy tale in Hunza, the inspiration for Shangri-La. Journey along the ancient Silk Road, marvel at the impossible turquoise of Attabad Lake, stand beneath the jagged Passu Cones, and uncover centuries of history at the Baltit and Altit forts. This is more than a tour; it\'s an immersion into a world of unparalleled beauty and timeless culture.',
    duration: '10 Days',
    rating: 4.8,
    difficulty: 'Moderate',
    imageUrls: [
      '/image/Hunza Valley Tour.jpg',
      '/image/Turquoise waters of Attabad Lake, Hunza.jfif',
      '/image/The historic Baltit Fort illuminated at night in KarimabadThe historic Baltit Fort illuminated at night in Karimabad.webp',
      '/image/Crossing the Hussaini Suspension Bridge in HunzaCrossing the Hussaini Suspension Bridge in Hunza',
    ],
    itinerary: [
      { day: 1, description: 'Arrive in Islamabad, transfer to your hotel and rest.' },
      { day: 2, description: 'Take a scenic flight to Gilgit and drive to Karimabad, the heart of Hunza.' },
      { day: 3, description: 'Explore Karimabad, visiting the historic Baltit and Altit Forts.' },
      { day: 4, description: 'Drive to the stunning Attabad Lake for a memorable boat ride on its turquoise waters.' },
      { day: 5, description: 'Visit the iconic Passu Cones and walk across the thrilling Hussaini Suspension Bridge.' },
      { day: 6, description: 'Full day excursion to Khunjerab Pass, the highest paved international border crossing in the world.' },
      { day: 7, description: 'Hike up to the Eagle\'s Nest viewpoint for a breathtaking panoramic sunset over the valley.' },
      { day: 8, description: 'Immerse yourself in local culture by exploring the vibrant markets of Karimabad.' },
      { day: 9, description: 'Drive back to Gilgit, enjoying the final views of the Karakoram Highway.' },
      { day: 10, description: 'Fly from Gilgit to Islamabad for your departure.' },
    ],
  },
  {
    id: 2,
    title: 'K2 Base Camp Trek',
    description: 'Answer the call of the "Savage Mountain." This is the ultimate pilgrimage for serious trekkers, a journey to the foot of the legendary K2. Traverse the monumental Baltoro Glacier, walk among granite giants like the Trango Towers, and stand in the "Throne Room of the Mountain Gods" at Concordia. This trek is a true test of spirit, rewarding you with views and a sense of accomplishment that few will ever experience.',
    duration: '21 Days',
    rating: 5.0,
    difficulty: 'Difficult',
    imageUrls: [
        '/image/K2 Base Camp Trek.jpg',
        '/image/Tents pitched at Concordia with K2 in the backgroundTents pitched at Concordia with K2 in the background.jpg',
        '/image/A lone trekker ascends a snowy slope at nightA lone trekker ascends.jfif'
    ],
    itinerary: [
        { day: 1, description: 'Arrival in Islamabad.' },
        { day: 2, description: 'Spectacular flight to Skardu (2,228m).' },
        { day: 3, description: 'Acclimatization day in Skardu. Optional visit to Skardu Fort.' },
        { day: 4, description: 'Jeep safari to Askole (3,048m), the last village.' },
        { day: 5, description: 'Trek to Jhula (3,100m), crossing the Biafo Glacier.' },
        { day: 6, description: 'Trek to Paiju (3,420m), with first views of the Trango Towers.' },
        { day: 7, description: 'Rest day at Paiju for acclimatization.' },
        { day: 8, description: 'Trek to Khoburtse (3,795m) on the Baltoro Glacier.' },
        { day: 9, description: 'Trek to Urdukas (3,900m), a stunning campsite.' },
        { day: 10, description: 'Trek to Goro II (4,295m), surrounded by granite giants.' },
        { day: 11, description: 'Trek to Concordia (4,595m), the "Throne Room of the Mountain Gods".' },
        { day: 12, description: 'Excursion to K2 Base Camp (5,150m) and back to Concordia.' },
        { day: 13, description: 'Begin return trek, reaching Goro II.' },
        { day: 14, description: 'Trek back to Khoburtse.' },
        { day: 15, description: 'Trek back to Paiju.' },
        { day: 16, description: 'Trek to Jhula.' },
        { day: 17, description: 'Trek to Askole.' },
        { day: 18, description: 'Drive back to Skardu by jeep.' },
        { day: 19, description: 'Rest and celebration day in Skardu.' },
        { day: 20, description: 'Fly back to Islamabad.' },
        { day: 21, description: 'Depart from Islamabad.' },
    ],
  },
  {
    id: 3,
    title: 'G1 & G2 Expedition',
    description: 'For the elite alpinist, this is the ultimate Karakoram challenge: a double-header expedition to summit both Gasherbrum I (Hidden Peak) and Gasherbrum II. Push your limits in the heart of the world\'s most spectacular mountain range, navigating pristine glaciers and technical ridges to stand atop two of the planet\'s fourteen 8000-meter giants. This is a rare opportunity to etch your name into mountaineering history.',
    duration: '45 Days',
    rating: 4.9,
    difficulty: 'Strenuous',
    imageUrls: [
        '/image/G1 & G2 Expedition.jpg',
        '/image/gallary 2.jfif',
        '/image/gallay 4.jpg'
    ],
    itinerary: [
      { day: 1, description: 'Arrive in Islamabad.' },
      { day: 2, description: 'Fly to Skardu, expedition briefing.' },
      { day: 3, description: 'Final preparations and gear check in Skardu.' },
      { day: 4, description: 'Jeep to Askole.' },
      { day: 5, description: 'Trek to Jhula.' },
      { day: 6, description: 'Trek to Paiju.' },
      { day: 7, description: 'Rest day in Paiju.' },
      { day: 8, description: 'Trek to Urdukas.' },
      { day: 9, description: 'Trek to Goro II.' },
      { day: 10, description: 'Trek to Concordia.' },
      { day: 11, description: 'Trek to Gasherbrum Base Camp (5,100m).' },
      { day: 12, description: 'Establish Base Camp.' },
      { day: 13, description: 'Acclimatization and Puja ceremony.' },
      { day: 14, description: 'Climbing Period: Rotations to establish Camp I, II, and III.' },
      { day: 38, description: 'Final summit pushes on Gasherbrum I and II.' },
      { day: 39, description: 'Trek back to Concordia.' },
      { day: 40, description: 'Trek back to Paiju.' },
      { day: 41, description: 'Trek to Askole.' },
      { day: 42, description: 'Drive to Skardu.' },
      { day: 43, description: 'Debriefing in Skardu.' },
      { day: 44, description: 'Fly to Islamabad.' },
      { day: 45, description: 'International departure.' },
    ],
  },
  {
    id: 4,
    title: 'Trango Tower Trek',
    description: 'Witness a true marvel of nature\'s architecture. This trek leads you to the base of the Great Trango Tower, home to the world\'s most staggering vertical rock face. Feel infinitesimally small as you stand beneath sheer granite cliffs that soar thousands of feet into the sky. It\'s a paradise for photographers and a humbling, awe-inspiring journey for any mountain lover.',
    duration: '18 Days',
    rating: 4.7,
    difficulty: 'Difficult',
    imageUrls: [
        '/image/Trango Tower Trek.jfif',
        '/image/gallary 5.jpg',
        '/image/Tents pitched at Concordia with K2 in the backgroundTents pitched at Concordia with K2 in the background.jpg'
    ],
    itinerary: [
      { day: 1, description: 'Arrive in Islamabad.' },
      { day: 2, description: 'Fly to Skardu.' },
      { day: 3, description: 'Acclimatize in Skardu.' },
      { day: 4, description: 'Drive to Askole.' },
      { day: 5, description: 'Trek to Korophon.' },
      { day: 6, description: 'Trek to Bardumal.' },
      { day: 7, description: 'Trek to Paiju.' },
      { day: 8, description: 'Trek towards Trango Towers.' },
      { day: 9, description: 'Arrive at Trango Towers Base Camp (4,150m).' },
      { day: 10, description: 'Explore the area and marvel at the sheer granite walls.' },
      { day: 11, description: 'Day hike towards the Muztagh Tower viewpoint.' },
      { day: 12, description: 'Begin return trek.' },
      { day: 13, description: 'Trek back to Paiju.' },
      { day: 14, description: 'Trek to Korophon.' },
      { day: 15, description: 'Trek to Askole.' },
      { day: 16, description: 'Drive back to Skardu.' },
      { day: 17, description: 'Fly to Islamabad.' },
      { day: 18, description: 'Depart from Islamabad.' },
    ],
  },
  {
    id: 5,
    title: 'Gondogoro La Pass Trek',
    description: 'Experience the most breathtaking mountain panorama on Earth. This challenging trek is the grand slam of the Karakorams, culminating in the ascent of the Gondogoro La pass. From the summit, your reward is a jaw-dropping, 360-degree view of four 8000-meter peaks: K2, Broad Peak, Gasherbrum I, and Gasherbrum II. It\'s a demanding but profoundly rewarding adventure that offers a perspective few will ever see.',
    duration: '22 Days',
    rating: 4.8,
    difficulty: 'Strenuous',
    imageUrls: [
        '/image/Gondogoro La Pass Trek.jpg',
        '/image/A lone trekker ascends a snowy slope at nightA lone trekker ascends.jfif',
        '/image/K2 Base Camp Trek.jpg'
    ],
    itinerary: [
      { day: 1, description: 'Arrive in Islamabad.' },
      { day: 2, description: 'Fly to Skardu.' },
      { day: 3, description: 'Acclimatize in Skardu.' },
      { day: 4, description: 'Drive to Askole.' },
      { day: 5, description: 'Trek to Jhula.' },
      { day: 6, description: 'Trek to Paiju.' },
      { day: 7, description: 'Rest day at Paiju.' },
      { day: 8, description: 'Trek to Urdukas.' },
      { day: 9, description: 'Trek to Goro II.' },
      { day: 10, description: 'Trek to Concordia.' },
      { day: 11, description: 'Optional day trip to K2 Base Camp.' },
      { day: 12, description: 'Trek to Ali Camp (5,010m).' },
      { day: 13, description: 'Cross the Gondogoro La Pass (5,585m) and descend to Khuspang (4,600m).' },
      { day: 14, description: 'Trek to Saicho (3,350m).' },
      { day: 15, description: 'Trek to Hushe village.' },
      { day: 16, description: 'Drive from Hushe to Skardu.' },
      { day: 17, description: 'Rest day in Skardu.' },
      { day: 18, description: 'Buffer day for potential delays.' },
      { day: 19, description: 'Fly to Islamabad.' },
      { day: 20, description: 'Contingency day for flight.' },
      { day: 21, description: 'Explore Islamabad.' },
      { day: 22, description: 'Depart from Islamabad.' },
    ],
  },
];

export const EVENTS: Event[] = [
  {
    id: 1,
    title: 'Kalash Festival (Chilam Joshi)',
    description: 'Immerse yourself in the unique culture of the Kalash people. A vibrant festival of music, dance, and colorful traditions to welcome spring.',
    imageUrl: '/image/A young girl from the Kalash Valley in traditional dressA young girl from the Kalash Valley in traditional dress.jpg',
  },
  {
    id: 2,
    title: 'Shandur Polo Festival',
    description: 'Experience the "Game of Kings" at the world\'s highest polo ground. A thrilling tournament played between teams from Gilgit and Chitral.',
    imageUrl: '/image/Shandur Polo Festival.jpg',
  },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: 1, src: '/image/Road to Passu Cones in Hunza Valley.jfif', alt: 'Road to Passu Cones in Hunza Valley' },
  { id: 2, src: '/image/K2, the Savage Mountain at sunsetK2, the Savage Mountain at sunset.jfif', alt: 'K2, the Savage Mountain at sunset' },
  { id: 3, src: '/image/Turquoise waters of Attabad Lake, Hunza.jfif', alt: 'Turquoise waters of Attabad Lake, Hunza' },
  { id: 4, src: '/image/A young girl from the Kalash Valley in traditional dressA young girl from the Kalash Valley in traditional dress.jpg', alt: 'A young girl from the Kalash Valley in traditional dress' },
  { id: 5, src: '/image/The Gasherbrum range at Concordia.png', alt: 'The Gasherbrum range at Concordia' },
  { id: 6, src: '/image/The sheer granite face of Trango TowersThe sheer granite face of Trango Towers.jfif', alt: 'The sheer granite face of Trango Towers' },
  { id: 7, src: '/image/Crossing the Hussaini Suspension Bridge in HunzaCrossing the Hussaini Suspension Bridge in Hunza', alt: 'Crossing the Hussaini Suspension Bridge in Hunza' },
  { id: 8, src: '/image/A winding road through the mountains of SkarduA winding road through the mountains of Skardu.jpg', alt: 'A winding road through the mountains of Skardu' },
  { id: 9, src: '/image/The historic Baltit Fort illuminated at night in KarimabadThe historic Baltit Fort illuminated at night in Karimabad.webp', alt: 'The historic Baltit Fort illuminated at night in Karimabad' },
  { id: 10, src: '/image/Tents pitched at Concordia with K2 in the backgroundTents pitched at Concordia with K2 in the background.jpg', alt: 'Tents pitched at Concordia with K2 in the background' },
  { id: 11, src: '/image/A lone trekker ascends a snowy slope at nightA lone trekker ascends.jfif', alt: 'A lone trekker ascends a snowy slope at night' },
  { id: 12, src: '/image/Lady Finger Peak (Bublimotin) in Hunza ValleyLady Finger P.jpg', alt: 'Lady Finger Peak (Bublimotin) in Hunza Valley' },
];

export const ICONS = {
  menu: {
    svg: {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-6 w-6",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      path: {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        strokeWidth: 2,
        d: "M4 6h16M4 12h16M4 18h16"
      }
    }
  },
  close: {
    svg: {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-6 w-6",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      path: {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        strokeWidth: 2,
        d: "M6 18L18 6M6 6l12 12"
      }
    }
  },
  chat: {
    svg: {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-8 w-8 text-white",
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      path: {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        strokeWidth: 2,
        d: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
      }
    }
  },
  send: {
    svg: {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-6 w-6",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      path: {
        fillRule: "evenodd",
        d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z",
        clipRule: "evenodd"
      }
    }
  },
  whatsapp: {
    svg: {
      xmlns: "http://www.w3.org/2000/svg",
      className: "h-8 w-8 text-white",
      viewBox: "0 0 24 24",
      fill: "currentColor",
      path: {
        d: "M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.269.654 4.505 1.905 6.331l-.213.362-1.245 4.525 4.64-1.221.353-.225z"
      }
    }
  }
};
