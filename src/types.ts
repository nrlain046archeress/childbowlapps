/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ChildProfile {
  id: string;
  name: string;
  ageGroup: '0-1' | '2-3' | '4-5';
  preferences: string[]; // e.g. ["porridge", "rice_dishes", "tropical_fruits", "noodles"]
  allergies: string[]; // e.g. ["dairy", "nuts", "seafood", "egg"]
  otherAllergies?: string;
  createdAt: number;
}

export interface MealDetail {
  id: string; // 'breakfast' | 'lunch' | 'dinner'
  type: 'Breakfast' | 'Lunch' | 'Dinner';
  name: string;
  time: string;
  tags: string[];
  imgUrl: string;
  portion: string;
  isCustomSwap: boolean;
  altMeal: {
    name: string;
    detail: string;
    icon: string; // lucide icon name
  };
}

export interface LoggedIntake {
  id: string;
  name: string;
  time: string;
  tags: string[];
  imgUrl: string;
  timestamp: number;
}

export interface GrowthEntry {
  id: string;
  date: string;
  weight: number; // kg
  height: number; // cm
  bmi: number;
}

export interface NutritionTip {
  id: string;
  title: string;
  text: string;
  ageGroup: '0-1' | '2-3' | '4-5';
}
