// Credits for car photos taken from Wikimedia Commons. Their licences require
// the author, the licence and the changes to be shown with the photo; the car
// page does that for any image_url listed here. The edited files are shared
// under the same licence.
export const PHOTO_CREDITS = {
  '/cars/nissan-vanette.jpg': {
    author: 'Two hundred percent',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    source:
      'https://commons.wikimedia.org/wiki/File:Nissan_Vanette_(second_generation,_third_facelift)_(front),_Kuala_Lumpur.jpg',
    changes: 'resized',
  },
};

// Order of the cars on the home page: the best main photo first. Cars not
// listed here come after these, newest first. Hidden cars are listed too so
// they land in the right place when they are turned back on.
export const FLEET_ORDER = [
  'VJC 5290', // Vellfire
  'VQB 5567', // Veloz
  'PRE 4166', // Alza
  'VDM 6927', // Ranger
  'RBC 9682', // Bezza
  'VEY 3830', // Gran Max
  'VNH 3681', // Gran Max
  'WXM 2302', // Gran Max
  'W 9490 C', // NV200
  'WA 5202 F', // NV200
  'VEY 3516', // NV200
  'WXN 5736', // NV200
  'BPA 3919', // NV200
  'WB 4690 R', // Gran Max
  'WYX 6643', // NV200
  'WA 3301 U', // NV200
];

/** Cars in FLEET_ORDER order; the sort is stable, so the rest keep theirs. */
export function sortByBestPhoto(cars) {
  const rank = (car) => {
    const i = FLEET_ORDER.indexOf(car.plate_number);
    return i === -1 ? FLEET_ORDER.length : i;
  };
  return [...cars].sort((a, b) => rank(a) - rank(b));
}

// The owner's own photos of a vehicle, by plate number, shown as a gallery on
// the car page. The first one is also the car's main picture (image_url).
// Location data (GPS) is removed from phone photos before they are added.
export const CAR_GALLERIES = {
  'PRE 4166': [
    '/cars/pre4166/1.jpg',
    '/cars/pre4166/2.jpg',
    '/cars/pre4166/3.jpg',
    '/cars/pre4166/4.jpg',
    '/cars/pre4166/7.jpg',
    '/cars/pre4166/5.jpg',
    '/cars/pre4166/8.jpg',
    '/cars/pre4166/9.jpg',
    '/cars/pre4166/10.jpg',
    '/cars/pre4166/11.jpg',
  ],
  'VEY 3830': [
    '/cars/vey3830/1.jpg',
    '/cars/vey3830/4.jpg',
    '/cars/vey3830/5.jpg',
    '/cars/vey3830/6.jpg',
    '/cars/vey3830/7.jpg',
    '/cars/vey3830/2.jpg',
    '/cars/vey3830/8.jpg',
    '/cars/vey3830/14.jpg',
    '/cars/vey3830/15.jpg',
    '/cars/vey3830/9.jpg',
    '/cars/vey3830/10.jpg',
    '/cars/vey3830/3.jpg',
    '/cars/vey3830/11.jpg',
    '/cars/vey3830/12.jpg',
    '/cars/vey3830/13.jpg',
    '/cars/vey3830/16.jpg',
  ],
  'VEY 3516': ['/cars/vey3516/2.jpg', '/cars/vey3516/1.jpg', '/cars/vey3516/3.jpg'],
  'W 9490 C': [
    '/cars/w9490c/1.jpg',
    '/cars/w9490c/2.jpg',
    '/cars/w9490c/3.jpg',
    '/cars/w9490c/4.jpg',
    '/cars/w9490c/5.jpg',
    '/cars/w9490c/6.jpg',
    '/cars/w9490c/7.jpg',
    '/cars/w9490c/8.jpg',
  ],
  'VDM 6927': [
    '/cars/vdm6927/1.jpg',
    '/cars/vdm6927/2.jpg',
    '/cars/vdm6927/3.jpg',
    '/cars/vdm6927/4.jpg',
    '/cars/vdm6927/5.jpg',
    '/cars/vdm6927/6.jpg',
    '/cars/vdm6927/7.jpg',
  ],
  'VJC 5290': [
    '/cars/vjc5290/1.jpg',
    '/cars/vjc5290/2.jpg',
    '/cars/vjc5290/3.jpg',
    '/cars/vjc5290/4.jpg',
    '/cars/vjc5290/5.jpg',
    '/cars/vjc5290/28.jpg',
    '/cars/vjc5290/29.jpg',
    '/cars/vjc5290/30.jpg',
    '/cars/vjc5290/16.jpg',
    '/cars/vjc5290/17.jpg',
    '/cars/vjc5290/18.jpg',
    '/cars/vjc5290/19.jpg',
    '/cars/vjc5290/6.jpg',
    '/cars/vjc5290/7.jpg',
    '/cars/vjc5290/31.jpg',
    '/cars/vjc5290/8.jpg',
    '/cars/vjc5290/9.jpg',
    '/cars/vjc5290/32.jpg',
    '/cars/vjc5290/33.jpg',
    '/cars/vjc5290/34.jpg',
    '/cars/vjc5290/15.jpg',
    '/cars/vjc5290/10.jpg',
    '/cars/vjc5290/11.jpg',
    '/cars/vjc5290/12.jpg',
    '/cars/vjc5290/13.jpg',
    '/cars/vjc5290/14.jpg',
    '/cars/vjc5290/20.jpg',
    '/cars/vjc5290/21.jpg',
    '/cars/vjc5290/22.jpg',
    '/cars/vjc5290/23.jpg',
    '/cars/vjc5290/24.jpg',
    '/cars/vjc5290/25.jpg',
    '/cars/vjc5290/26.jpg',
    '/cars/vjc5290/27.jpg',
  ],
  'VQB 5567': [
    '/cars/vqb5567/1.jpg',
    '/cars/vqb5567/2.jpg',
    '/cars/vqb5567/3.jpg',
    '/cars/vqb5567/4.jpg',
    '/cars/vqb5567/5.jpg',
    '/cars/vqb5567/6.jpg',
    '/cars/vqb5567/7.jpg',
  ],
  'WA 5202 F': [
    '/cars/wa5202f/1.jpg',
    '/cars/wa5202f/2.jpg',
    '/cars/wa5202f/3.jpg',
    '/cars/wa5202f/4.jpg',
    '/cars/wa5202f/5.jpg',
    '/cars/wa5202f/6.jpg',
    '/cars/wa5202f/7.jpg',
    '/cars/wa5202f/8.jpg',
  ],
  'WB 4690 R': [
    '/cars/wb4690r/3.jpg',
    '/cars/wb4690r/1.jpg',
    '/cars/wb4690r/2.jpg',
    '/cars/wb4690r/4.jpg',
    '/cars/wb4690r/5.jpg',
    '/cars/wb4690r/6.jpg',
    '/cars/wb4690r/7.jpg',
    '/cars/wb4690r/8.jpg',
    '/cars/wb4690r/9.jpg',
  ],
  // Bocah Trading (from its Drive "02. Van Details", 19 Nov 2026)
  'RBC 9682': [
    '/cars/rbc9682/1.jpg',
    '/cars/rbc9682/2.jpg',
    '/cars/rbc9682/7.jpg',
    '/cars/rbc9682/3.jpg',
    '/cars/rbc9682/4.jpg',
    '/cars/rbc9682/6.jpg',
    '/cars/rbc9682/5.jpg',
    '/cars/rbc9682/8.jpg',
    '/cars/rbc9682/9.jpg',
    '/cars/rbc9682/10.jpg',
    '/cars/rbc9682/11.jpg',
    '/cars/rbc9682/12.jpg',
    '/cars/rbc9682/13.jpg',
  ],
  'WA 3301 U': [
    '/cars/wa3301u/1.jpg',
    '/cars/wa3301u/2.jpg',
    '/cars/wa3301u/3.jpg',
    '/cars/wa3301u/4.jpg',
    '/cars/wa3301u/5.jpg',
    '/cars/wa3301u/6.jpg',
    '/cars/wa3301u/7.jpg',
    '/cars/wa3301u/8.jpg',
  ],
  'VNH 3681': [
    '/cars/vnh3681/1.jpg',
    '/cars/vnh3681/2.jpg',
    '/cars/vnh3681/3.jpg',
    '/cars/vnh3681/4.jpg',
    '/cars/vnh3681/5.jpg',
    '/cars/vnh3681/6.jpg',
  ],
  'WXM 2302': ['/cars/wxm2302/1.jpg'],
  'BPA 3919': [
    '/cars/bpa3919/2.jpg',
    '/cars/bpa3919/1.jpg',
    '/cars/bpa3919/3.jpg',
    '/cars/bpa3919/4.jpg',
    '/cars/bpa3919/5.jpg',
    '/cars/bpa3919/6.jpg',
    '/cars/bpa3919/7.jpg',
  ],
  'WXN 5736': [
    '/cars/wxn5736/1.jpg',
    '/cars/wxn5736/2.jpg',
    '/cars/wxn5736/3.jpg',
    '/cars/wxn5736/6.jpg',
    '/cars/wxn5736/4.jpg',
    '/cars/wxn5736/5.jpg',
  ],
  'WYX 6643': [
    '/cars/wyx6643/1.jpg',
    '/cars/wyx6643/2.jpg',
    '/cars/wyx6643/5.jpg',
    '/cars/wyx6643/3.jpg',
    '/cars/wyx6643/4.jpg',
  ],
};
