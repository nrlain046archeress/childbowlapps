/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MealDetail, NutritionTip, LoggedIntake, GrowthEntry } from './types';

export const AGE_GROUPS = [
  { value: '0-1', label: '0-1', subtitle: 'YEARS', desc: 'Infants & Purees' },
  { value: '2-3', label: '2-3', subtitle: 'YEARS', desc: 'Toddler Balanced' },
  { value: '4-5', label: '4-5', subtitle: 'YEARS', desc: 'Pre-schooler Active' },
] as const;

export const PREFERENCE_OPTIONS = [
  { id: 'porridge', label: 'Porridge/Bubur', desc: 'Soft and comforting texture', icon: 'Soup' },
  { id: 'rice_dishes', label: 'Rice Dishes', desc: 'Energy for active exploration', icon: 'CookingPot' },
  { id: 'tropical_fruits', label: 'Tropical Fruits', desc: 'Papaya, melon, local banana', icon: 'Apple' },
  { id: 'noodles', label: 'Noodles/Mee', desc: 'Soft, chewable strands', icon: 'UtensilsCrossed' },
];

export const ALLERGY_OPTIONS = [
  { id: 'dairy', label: 'Dairy / Lactose', desc: 'Milk, cheese, butter products' },
  { id: 'nuts', label: 'Peanuts / Tree Nuts', desc: 'Strictly peanut or nut-free recipes' },
  { id: 'seafood', label: 'Seafood / Shellfish', desc: 'Crab, prawns, local seafood' },
  { id: 'egg', label: 'Eggs', desc: 'Avoid scrambled or egg-infused dishes' },
];

export const NUTRITION_TIPS: NutritionTip[] = [
  {
    id: 'tip-1',
    title: 'Vitamin C Synergy',
    text: 'Include a source of Vitamin C (like papaya) with iron-rich foods to help your toddler absorb iron more efficiently.',
    ageGroup: '2-3',
  },
  {
    id: 'tip-2',
    title: 'Texture Exploration',
    text: 'Between 2 and 3 years, chewable Malaysian staples like Apam Balik help develop jaw muscles and tongue placement.',
    ageGroup: '2-3',
  },
  {
    id: 'tip-3',
    title: 'Puree Mastery',
    text: 'Avoid adding salt or sugar to your baby\'s purees. Let them taste the natural goodness of local sweet potatoes.',
    ageGroup: '0-1',
  },
  {
    id: 'tip-4',
    title: 'Healthy Hydration',
    text: 'Coconut water or warm clear soups during hot weather are excellent custom sources of light electrolytes for active 4-5-year-olds.',
    ageGroup: '4-5',
  },
  {
    id: 'tip-5',
    title: 'Natural Iron Boost',
    text: 'Enrich local Porridge (Bubur) with pureed chicken liver or spinach to naturalize iron reserve intake!',
    ageGroup: '0-1',
  },
];

export const DEFAULT_MEALS: Record<'0-1' | '2-3' | '4-5', MealDetail[]> = {
  '0-1': [
    {
      id: 'breakfast',
      type: 'Breakfast',
      name: 'Purée Pisang Emas (Banana Puree)',
      time: '08:30 AM',
      tags: ['Potassium Boost', 'Smooth Starter'],
      imgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCPqqSsFkbJtelQpI_zCXRZaFSvkyE_7rTH3NWF3rvHLU9MtnlhaXthFmhhsr27NRXJ8aI2oie27ZAcuc3vT_23ySHd4wOWM62rxGP4ARm3wE_KpJrHRq8xsiqHjOKIeCaLDWbifKpIeTmjzOIW9FmaP4emmEd25nO0C0yVNYswY8unaHs7FnYhxwBdVML-fGzk4nuBjJP8G2loggCbopIZNKhvalR0vXQ66M7m0K5gGSaIZ40rwKmR4rtGTtxLCxl22bft4N10Rf-k',
      portion: '2-3 tablespoons',
      isCustomSwap: false,
      altMeal: {
        name: 'Avocado & Express Breastmilk Mash',
        detail: 'Rich essential lipids for brain growth.',
        icon: 'Apple',
      },
    },
    {
      id: 'lunch',
      type: 'Lunch',
      name: 'Smooth Anklet Bubur Ayam dengan Lobak',
      time: '12:30 PM',
      tags: ['Iron Enriched', 'Beta Carotene'],
      imgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGLwAEN9Jera08EH04B27ND0G7af-t67nAlGEKbUVfkTzTRTA6dCh-0rupRsZqX40TqlgJQYxGi14NmCXNnVkAqtOUEkFNWKf7cRV-09QSA6yvKHahRSSIHnH_CAPIi4bH_9R2oapzZGXKZjVbJsFYR7mUCh6HMBeRGfHgLZbiG5B9aAEhCCBY_ACkHcnu6l3hlV677Gaeqz_0xRySA3al_E-il6qDwyIS5ozURYxEm5Sn8NaWmMXbM_uAEKR9m5bb17MMd0s3SJ6H',
      portion: '1/3 Cup Porridge',
      isCustomSwap: false,
      altMeal: {
        name: 'Pureed Broccoli & Anchovy Powder Mash',
        detail: 'Soft paste overflowing with calcium.',
        icon: 'Check',
      },
    },
    {
      id: 'dinner',
      type: 'Dinner',
      name: 'Creamy Steamed Sweet Potato & Pumpkin Paste',
      time: '06:30 PM',
      tags: ['Easy Digest', 'Zinc Support'],
      imgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzu2u8WzlmWHQuc5Zun52d2zdr_T_dquWEBVcaA7TfFLGXZVaKrrfZGS7lfYI3mYA7jYNqRCfdZwvdTN8chv-U0Fq0U1pAVJiiKa8ZYmIDYHTisjOxphFYrDhd8XrX1v_U2AXdRayd2KKdMxIHuDsfCoE1WeFBN9Fluw8GR1vhUUYjXW0hugENemFcFb6UYvVxYiFldrRIlet63ojgq_0mgYBKg2XKUAqwkf_qMGjg6XngW7jC8iQV8SP3JTaVwMpSB0E9U4CBdvNK',
      portion: '1 small puree cup',
      isCustomSwap: false,
      altMeal: {
        name: 'Infant Oat & Papaya Puree Mash',
        detail: 'Tender baby meal for pleasant sleeps.',
        icon: 'Coffee',
      },
    },
  ],
  '2-3': [
    {
      id: 'breakfast',
      type: 'Breakfast',
      name: 'Soft Mini Apam Balik',
      time: '08:30 AM',
      tags: ['Iron Rich', 'Texture Focus'],
      imgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkpIp6Z_k14uf9D_2ROyLgkV15VQ3Nbuy7afrz9-YtmDv-GFexZz6xqTDgnIwFA6GC5SA0stBDmv4LX0B2t4FwyRFsyvAgF_Ngyj3IPTwstJFhiOVX3Z_D_pCfA7B55h4c1F6x9Z-wDn8w5ZfN4HvELz8S2uV_HUaT39kP9wVqF3uAqSGHN5we8IykJdAIaZxe_kJixr220JA45oymc0kF39TyfxwkyfezT-FI_4TmVdkvJ2VTKEL7itAbeXgDIqnF1x53_VjEEGO9',
      portion: '1 piece (sliced)',
      isCustomSwap: false,
      altMeal: {
        name: 'Steam Egg with Minced Chicken',
        detail: 'Super soft protein source, gentle on the tongue.',
        icon: 'Egg',
      },
    },
    {
      id: 'lunch',
      type: 'Lunch',
      name: 'Mini Nasi Lemak (Mild)',
      time: '12:30 PM',
      tags: ['Fiber', 'Calcium'],
      imgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMLXKIOeRJnVzvjA5VkDjLcV9R_NWPBpNCbrnT0JoJLB6BIcd-GUk9Gx4PD3Pd7uJiX8TzR-pd9RvluIqKHa7PiC7lSOrapZakutEgcHip4LoppeuBpsYautFAeSMgTEIK02VYO5PJDu999JCmrgf3iwu_q2LCgCcNEHe7o5PPGc2YE-T4IysnEh15yR8tm4EEm5stdSqzmt9z957gOQrx_xj3HfVOBWNymPwnVbdlFvlyXT4O54WfGePfME5xyQbiMT80gJz0OqA0',
      portion: '1/2 Cup Rice + 1 Egg',
      isCustomSwap: false,
      altMeal: {
        name: 'Soft Chicken Congee with Carrots',
        detail: 'Hydrating, pre-boiled local rice porridge.',
        icon: 'Soup',
      },
    },
    {
      id: 'dinner',
      type: 'Dinner',
      name: 'Star-Veggie Chicken Soup',
      time: '06:30 PM',
      tags: ['Hydration', 'Easy Digest'],
      imgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiBww-hAO5ESbLz0XCt6CEoB3Q_5aYlfZ0W_C9glD-zBPOuS06PHeJDrxiGJzNVf4PJnJ9Rd4PGcq5HbP1EuQSiygnC4t-QSXQGycw6-oGudKXXuAu_QCL8g0rfbAJvXxYxdCjw2-5YFO9vW2cpKAFNjNYkzVcOphe7W9A41dCS_X5bP9roXB0c7AlvrXm63Yk-jJajDKEeCbnk10NJztX0-SjeF2IBZNf0nlt5xGfoWbMR7fbBh6ks_HSEPhprwXBWTOjvFCa2dJt',
      portion: '1 small bowl',
      isCustomSwap: false,
      altMeal: {
        name: 'Cheesy Sweet Potato Mash',
        detail: 'Energy-packed mash with mild cheese flavor.',
        icon: 'Utensils',
      },
    },
  ],
  '4-5': [
    {
      id: 'breakfast',
      type: 'Breakfast',
      name: 'Fluffy Pandan Pancakes & Bananas',
      time: '08:30 AM',
      tags: ['Energy Boost', 'B Vitamins'],
      imgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkpIp6Z_k14uf9D_2ROyLgkV15VQ3Nbuy7afrz9-YtmDv-GFexZz6xqTDgnIwFA6GC5SA0stBDmv4LX0B2t4FwyRFsyvAgF_Ngyj3IPTwstJFhiOVX3Z_D_pCfA7B55h4c1F6x9Z-wDn8w5ZfN4HvELz8S2uV_HUaT39kP9wVqF3uAqSGHN5we8IykJdAIaZxe_kJixr220JA45oymc0kF39TyfxwkyfezT-FI_4TmVdkvJ2VTKEL7itAbeXgDIqnF1x53_VjEEGO9',
      portion: '2 small pancakes',
      isCustomSwap: false,
      altMeal: {
        name: 'Pandan French Toast soldiers',
        detail: 'Bite-sized slices infused with egg and premium vanilla.',
        icon: 'Flame',
      },
    },
    {
      id: 'lunch',
      type: 'Lunch',
      name: 'Active Kid Hainanese Chicken Rice',
      time: '12:30 PM',
      tags: ['High Protein', 'B12 Vitality'],
      imgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGLwAEN9Jera08EH04B27ND0G7af-t67nAlGEKbUVfkTzTRTA6dCh-0rupRsZqX40TqlgJQYxGi14NmCXNnVkAqtOUEkFNWKf7cRV-09QSA6yvKHahRSSIHnH_CAPIi4bH_9R2oapzZGXKZjVbJsFYR7mUCh6HMBeRGfHgLZbiG5B9aAEhCCBY_ACkHcnu6l3hlV677Gaeqz_0xRySA3al_E-il6qDwyIS5ozURYxEm5Sn8NaWmMXbM_uAEKR9m5bb17MMd0s3SJ6H',
      portion: '1 plate Chicken Rice',
      isCustomSwap: false,
      altMeal: {
        name: 'Soft Fried Carrot Cake cubes (Chai Tow Kway)',
        detail: 'Soft blanched bean sprouts and egg cubes.',
        icon: 'Heart',
      },
    },
    {
      id: 'dinner',
      type: 'Dinner',
      name: 'Creamy Macaroni Soup with Minced Chicken',
      time: '06:30 PM',
      tags: ['Satiety', 'Carb Replenish'],
      imgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiBww-hAO5ESbLz0XCt6CEoB3Q_5aYlfZ0W_C9glD-zBPOuS06PHeJDrxiGJzNVf4PJnJ9Rd4PGcq5HbP1EuQSiygnC4t-QSXQGycw6-oGudKXXuAu_QCL8g0rfbAJvXxYxdCjw2-5YFO9vW2cpKAFNjNYkzVcOphe7W9A41dCS_X5bP9roXB0c7AlvrXm63Yk-jJajDKEeCbnk10NJztX0-SjeF2IBZNf0nlt5xGfoWbMR7fbBh6ks_HSEPhprwXBWTOjvFCa2dJt',
      portion: '1 bowl comfort soup',
      isCustomSwap: false,
      altMeal: {
        name: 'Cheesy Tomato Rice Bake',
        detail: 'Mild cheese crust surrounding rich tomato-steamed rice.',
        icon: 'ChefHat',
      },
    },
  ],
};

export const INITIAL_INTAKE_LOG: LoggedIntake[] = [
  {
    id: 'log-1',
    name: 'Mini Nasi Lemak (Mild)',
    time: '08:15 AM',
    tags: ['Protein High', 'Iron Source'],
    imgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGLwAEN9Jera08EH04B27ND0G7af-t67nAlGEKbUVfkTzTRTA6dCh-0rupRsZqX40TqlgJQYxGi14NmCXNnVkAqtOUEkFNWKf7cRV-09QSA6yvKHahRSSIHnH_CAPIi4bH_9R2oapzZGXKZjVbJsFYR7mUCh6HMBeRGfHgLZbiG5B9aAEhCCBY_ACkHcnu6l3hlV677Gaeqz_0xRySA3al_E-il6qDwyIS5ozURYxEm5Sn8NaWmMXbM_uAEKR9m5bb17MMd0s3SJ6H',
    timestamp: Date.now() - 3 * 3600 * 1000,
  },
  {
    id: 'log-2',
    name: 'Papaya & Pear Slices',
    time: '10:30 AM',
    tags: ['Vitamin C'],
    imgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCPqqSsFkbJtelQpI_zCXRZaFSvkyE_7rTH3NWF3rvHLU9MtnlhaXthFmhhsr27NRXJ8aI2oie27ZAcuc3vT_23ySHd4wOWM62rxGP4ARm3wE_KpJrHRq8xsiqHjOKIeCaLDWbifKpIeTmjzOIW9FmaP4emmEd25nO0C0yVNYswY8unaHs7FnYhxwBdVML-fGzk4nuBjJP8G2loggCbopIZNKhvalR0vXQ66M7m0K5gGSaIZ40rwKmR4rtGTtxLCxl22bft4N10Rf-k',
    timestamp: Date.now() - 1 * 3600 * 1000,
  }
];

export const INITIAL_GROWTH_LOG: Record<'0-1' | '2-3' | '4-5', GrowthEntry[]> = {
  '0-1': [
    { id: 'g-1', date: 'Apr 25', weight: 6.2, height: 60.5, bmi: 16.9 },
    { id: 'g-2', date: 'May 10', weight: 7.1, height: 63.2, bmi: 17.8 },
    { id: 'g-3', date: 'May 25', weight: 8.5, height: 66.8, bmi: 19.1 },
    { id: 'g-4', date: 'Today, 8:30 AM', weight: 9.4, height: 70.1, bmi: 19.1 },
  ],
  '2-3': [
    { id: 'g-1', date: 'Mar 15', weight: 11.2, height: 83.5, bmi: 16.1 },
    { id: 'g-2', date: 'Apr 10', weight: 11.8, height: 85.0, bmi: 16.3 },
    { id: 'g-3', date: 'May 15', weight: 12.2, height: 87.1, bmi: 16.1 },
    { id: 'g-4', date: 'Today, 8:30 AM', weight: 12.5, height: 88.2, bmi: 16.1 },
  ],
  '4-5': [
    { id: 'g-1', date: 'Feb 12', weight: 15.1, height: 102.3, bmi: 14.4 },
    { id: 'g-2', date: 'Mar 24', weight: 15.9, height: 104.5, bmi: 14.6 },
    { id: 'g-3', date: 'May 02', weight: 16.4, height: 107.2, bmi: 14.3 },
    { id: 'g-4', date: 'Today, 8:30 AM', weight: 17.2, height: 109.4, bmi: 14.4 },
  ],
};
