export type CaseStatus = "upcoming" | "consulted" | "follow_up_needed" | "follow_up_done" | "revisit_due" | "closed";
export type FollowUpStatus = "pending" | "contacted" | "needs_attention" | "completed";

export interface Doctor {
  id: string;
  fullName: string;
  email: string;
  specialization: string;
  clinicName: string;
  avatarUrl?: string;
}

export interface Patient {
  id: string;
  fullName: string;
  age: number;
  gender: "male" | "female";
  phone: string;
  height: number;
  weight: number;
  bmi: number;
  healthGoal: string;
  medicalHistory: string;
  allergies: string[];
  avatarUrl?: string;
  
  // Anthropometric
  waist?: number;
  hip?: number;
  whr?: number;
  bodyFat?: number;
  // Biochemical
  glucose?: number; // mmol/L
  hba1c?: number; // %
  ast?: number; // U/L
  alt?: number; // U/L
  ure?: number; // mmol/L
  creatinin?: number; // µmol/L
  iron?: number; // µmol/L
  calcium?: number; // mmol/L
  vitaminD?: number; // nmol/L
  // Clinical
  hairStatus?: string;
  skinStatus?: string;
  nailStatus?: string;
  // Dietary
  dietaryHabit?: string;
  plgRatio?: string;
}

export interface ConsultationNote {
  id: string;
  chiefComplaint: string;
  currentCondition: string;
  assessment: string;
  mainIssues: string;
  instructions: string;
  isDraft: boolean;
  createdAt: string;
}

export interface CarePlan {
  id: string;
  medications: { name: string; dosage: string; frequency: string }[];
  mealPlan: {
    dailyCalorieTarget: number;
    dailyProteinTarget: number;
    dailyFatTarget: number;
    dailyCarbTarget: number;
    meals: { mealType: string; name: string; calories: number }[];
  };
  exercisePlan: { name: string; frequency: string; duration: string }[];
  syncedToApp: boolean;
}

export interface Case {
  id: string;
  patient: Patient;
  appointmentDate: string;       // ISO string
  appointmentType: "first_visit" | "revisit";
  status: CaseStatus;
  followUpDueDate?: string;
  followUpStatus?: FollowUpStatus;
  revisitDueDate?: string;
  note?: ConsultationNote;
  carePlan?: CarePlan;
}

export interface NutritionLog {
  date: string;
  totalCalories: number;
  protein: number;
  fat: number;
  carb: number;
  meals?: {
    type: "breakfast" | "lunch" | "dinner" | "snack";
    time: string;
    foodName: string;
    calories: number;
    protein: number;
    fat: number;
    carb: number;
    imageUrl?: string;
  }[];
  medications?: {
    name: string;
    quantity: string;
    time: string;
    isTaken: boolean;
    imageUrl?: string;
  }[];
  exercises?: {
    type: string;
    durationMinutes: number;
    caloriesBurned: number;
  }[];
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderRole: "doctor" | "patient";
  content: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  patient: Patient;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
}
