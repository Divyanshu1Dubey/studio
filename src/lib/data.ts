import type { Product, Service } from './types';
import { Tractor, Users, BrainCircuit, GraduationCap } from 'lucide-react';

export const products: Product[] = [
  {
    id: 'compost',
    name: 'Compost',
    description: 'Nutrient-rich compost to improve soil health and fertility for all types of plants.',
    imageId: 'compost',
  },
  {
    id: 'spawn',
    name: 'Mushroom Spawn',
    description: 'High-quality mushroom spawn for cultivating a variety of edible and medicinal mushrooms.',
    imageId: 'spawn',
  },
  {
    id: 'canned-mushroom',
    name: 'Canned Mushroom',
    description: 'Freshly preserved, delicious mushrooms, ready to be used in your favorite recipes.',
    imageId: 'canned-mushroom',
  },
  {
    id: 'beej-seeds',
    name: 'Beej (Seeds)',
    description: 'A wide selection of premium, non-GMO seeds for vegetables, herbs, and flowers.',
    imageId: 'beej-seeds',
  },
  {
    id: 'organic-compost',
    name: 'Organic Compost',
    description: '100% organic compost, perfect for enriching your garden soil naturally.',
    imageId: 'organic-compost',
  },
];

export const services: Service[] = [
  {
    id: 'machinery',
    name: 'Machinery',
    description: 'Access to modern agricultural machinery to improve efficiency and reduce labor.',
    imageId: 'machinery',
    icon: Tractor,
  },
  {
    id: 'consultancy',
    name: 'Consultancy',
    description: 'Expert advice from agricultural specialists to optimize your farming practices.',
    imageId: 'consultancy',
    icon: Users,
  },
  {
    id: 'agri-tech',
    name: 'Agri-Tech',
    description: 'Implementing the latest technology, like drones and sensors, for precision farming.',
    imageId: 'agri-tech',
    icon: BrainCircuit,
  },
  {
    id: 'training',
    name: 'Training',
    description: 'Comprehensive training programs on modern farming techniques and technologies.',
    imageId: 'training',
    icon: GraduationCap,
  },
];
