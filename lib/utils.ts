import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { CandidateExperience, CandidateShift } from './types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function mapToCandidateExperiences(data: any): CandidateExperience[] {
  const experiences: CandidateExperience[] = []

  for (let i = 1; i <= 3; i++) {
    const role = data[`experience_${i}_role`]
    const restaurant = data[`experience_${i}_restaurant`]
    if (!role || !restaurant) continue // skip empty experiences

    experiences.push({
      id: `experience_${i}`,
      start_month: data[`experience_${i}_start_month`] || "",
      start_year: data[`experience_${i}_start_year`] || null,
      end_month: data[`experience_${i}_end_month`] || "",
      end_year: data[`experience_${i}_end_year`] || null,
      role: role.trim(),
      restaurant: restaurant.trim(),
      url: data[`experience_${i}_url`] || "",
      address: data[`restaurant_${i}_address`] || "",
      business_name: data[`restaurant_${i}_business_name`] || "",
      place_id: data[`restaurant_${i}_place_id`] || "",
      rating: data[`restaurant_${i}_rating`] || 0,
      types: data[`restaurant_${i}_types`] || [],
      price_level: data[`restaurant_${i}_price_level`] || 0,
      user_ratings_total: data[`restaurant_${i}_user_ratings_total`] || 0,
    })
  }

  return experiences
}

export function mapToCandidateShifts(data: any): CandidateShift {
  const shifts: CandidateShift = {
    monday: { lunch: data.monday_lunch, dinner: data.monday_dinner },
    tuesday: { lunch: data.tuesday_lunch, dinner: data.tuesday_dinner },
    wednesday: { lunch: data.wednesday_lunch, dinner: data.wednesday_dinner },
    thursday: { lunch: data.thursday_lunch, dinner: data.thursday_dinner },
    friday: { lunch: data.friday_lunch, dinner: data.friday_dinner },
    saturday: { lunch: data.saturday_lunch, dinner: data.saturday_dinner },
    sunday: { lunch: data.sunday_lunch, dinner: data.sunday_dinner },
  }
  return shifts
}

export function mapToCandidateSkills(data: any): string[] {
  const skills: string[] = []
  for (let i = 1; i <= 8;  i++) {
    const skill = data[`skill_${i}`]
    if (!skill) continue
    skills.push(skill)
  }
  return skills
}

export function getCityName(address: string) {
  const parts = address.split(",").map(p => p.trim())

  return parts.length > 1 ? parts[1] : ""
}