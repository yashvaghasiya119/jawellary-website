
import { JewelleryItem } from './types';

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Jewellery', path: '/jewellery' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export const INITIAL_JEWELLERY_DATA: JewelleryItem[] = [
  {
    id: '1',
    name: 'Seraphina Diamond Ring',
    description: 'An exquisite ring featuring a brilliant-cut diamond, set in a platinum band.',
    price: 4500,
    imageUrl: 'https://picsum.photos/seed/ring1/600/600',
    category: 'Rings',
  },
  {
    id: '2',
    name: 'Azure Sapphire Necklace',
    description: 'A stunning necklace with a deep blue sapphire pendant, surrounded by smaller diamonds.',
    price: 7200,
    imageUrl: 'https://picsum.photos/seed/necklace1/600/600',
    category: 'Necklaces',
  },
  {
    id: '3',
    name: 'Celeste Pearl Earrings',
    description: 'Elegant drop earrings made with luminous freshwater pearls and gold accents.',
    price: 1800,
    imageUrl: 'https://picsum.photos/seed/earrings1/600/600',
    category: 'Earrings',
  },
  {
    id: '4',
    name: 'Elysian Gold Bracelet',
    description: 'A timeless chain bracelet crafted from 18k solid gold, perfect for any occasion.',
    price: 3100,
    imageUrl: 'https://picsum.photos/seed/bracelet1/600/600',
    category: 'Bracelets',
  },
  {
    id: '5',
    name: 'Orion Emerald Ring',
    description: 'A bold statement ring with a vibrant, ethically sourced emerald at its center.',
    price: 6800,
    imageUrl: 'https://picsum.photos/seed/ring2/600/600',
    category: 'Rings',
  },
  {
    id: '6',
    name: 'Luna Pendant Necklace',
    description: 'A delicate silver necklace featuring a crescent moon pendant with inlaid crystals.',
    price: 1500,
    imageUrl: 'https://picsum.photos/seed/necklace2/600/600',
    category: 'Necklaces',
  },
];
