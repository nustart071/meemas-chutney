// Everything you are likely to change lives in this file.

export const site = {
  name: "Meema's Chutney",
  description:
    "Chutney by the bottle. Tell us which flavors you'd like and we'll contact you when your order is ready.",
};

// Leave a link empty ('') to hide it. Use full addresses, e.g. 'https://instagram.com/yourname'
export const social = {
  instagram: '',
  facebook: '',
  tiktok: '',
};

// Add farmers market dates here, e.g.
// { day: 'Saturday, May 1', time: '8am to noon', place: 'Main Street Farmers Market' }
export const markets: { day: string; time: string; place: string }[] = [];

// Shown under the menu heading. Leave empty ('') to hide it.
export const menuNote = 'Sizes and prices are still to come. We’ll confirm both before you pay.';

export type Art = 'tomato' | 'coconut' | 'tamarind';
export const flavors: {
  id: string;
  name: string;
  about: string;
  goodWith: string;
  art: Art;
  label: string; // label color
  ink: string; // label lettering color
  chutney: string; // color of the chutney in the glass
  field: string; // section background color
  text: string; // section text color
}[] = [
  {
    id: 'tomato',
    name: 'Tomato',
    about: 'Bright, savory and warmly spiced.',
    goodWith: 'Good with eggs, burgers or plain rice.',
    chutney: '#c22a18',
    art: 'tomato',
    label: '#ffd23f',
    ink: '#6b0f1a',
    field: '#c4241a',
    text: '#fff6ea',
  },
  {
    id: 'coconut',
    name: 'Coconut',
    about: 'Cool, creamy and mild.',
    goodWith: 'Good with dosa, idli or grilled fish.',
    chutney: '#f6f1df',
    art: 'coconut',
    label: '#0b7468',
    ink: '#fff3d6',
    field: '#2c7a43',
    text: '#fffbe9',
  },
  {
    id: 'tamarind',
    name: 'Tamarind',
    about: 'Dark, tangy and a little sweet.',
    goodWith: 'Good with samosas, fries or roast vegetables.',
    chutney: '#4a1a10',
    art: 'tamarind',
    label: '#b3124f',
    ink: '#fff3d6',
    field: '#5a1f16',
    text: '#fff3e0',
  },
];

// The Google Form behind the order form.
// These IDs are public by design. If you delete or re-create a question
// in Google Forms, its ID changes and must be updated here.
export const orderForm = {
  action:
    'https://docs.google.com/forms/d/e/1FAIpQLSegJ7qB89PpaoGwMWH8W0cBsOAGM57EMxKH24vq_HITL3cs7w/formResponse',
  fields: {
    name: 'entry.1030890877',
    phone: 'entry.1391241209',
    email: 'entry.1275644534',
    order: 'entry.2115813478',
    area: 'entry.111759282',
    foundUs: 'entry.106326775',
    notes: 'entry.1400615267',
  },
};
