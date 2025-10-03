export interface Position {
    id: number
    name: string
    image_url: string
    description: string
    display_order: number
    created_at: string
}

export interface CandidateShift {
    monday: { lunch: boolean; dinner: boolean }
    tuesday: { lunch: boolean; dinner: boolean }
    wednesday: { lunch: boolean; dinner: boolean }
    thursday: { lunch: boolean; dinner: boolean }
    friday: { lunch: boolean; dinner: boolean }
    saturday: { lunch: boolean; dinner: boolean }
    sunday: { lunch: boolean; dinner: boolean }
}

export interface CandidateExperience {
    id: string
    start_month: string
    start_year: number
    end_month: string
    end_year: number
    role: string
    restaurant: string
    url: string
    address: string
    business_name: string
    place_id: string
    rating: number
    types: string[]
    price_level: number
    user_ratings_total: number
}

export interface Candidate {
    id: string
    first_name: string
    last_name: string
    position_name: string
    headshot_url: string
    distance: string
    shifts: {
      monday: { lunch: boolean; dinner: boolean }
      tuesday: { lunch: boolean; dinner: boolean }
      wednesday: { lunch: boolean; dinner: boolean }
      thursday: { lunch: boolean; dinner: boolean }
      friday: { lunch: boolean; dinner: boolean }
      saturday: { lunch: boolean; dinner: boolean }
      sunday: { lunch: boolean; dinner: boolean }
    },
    experience: Array<CandidateExperience>
    video_url: string
    phone: string
    bio: string
    skills: string[]
    skills_video_url?: string
}