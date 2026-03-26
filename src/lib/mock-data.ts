import { Doctor, Patient, Case, NutritionLog, Conversation, ChatMessage } from "@/types";

export const doctor: Doctor = {
  id: "d1",
  fullName: "BS. Nguyễn Minh Trí",
  email: "bs.tri@themeal.vn",
  specialization: "Dinh dưỡng lâm sàng",
  clinicName: "The Meal Health Center",
};

export const patients: Patient[] = [
  { 
    id: "p1", fullName: "Trần Văn An", age: 32, gender: "male", phone: "0912345678", height: 170, weight: 85, bmi: 29.4, healthGoal: "Giảm cân", medicalHistory: "Cao mỡ máu", allergies: ["Hải sản"],
    waist: 95, hip: 90, whr: 1.05, bodyFat: 28,
    glucose: 6.2, hba1c: 5.9, ast: 45, alt: 50, ure: 5.2, creatinin: 80, iron: 15, calcium: 2.2, vitaminD: 45,
    hairStatus: "Có dấu hiệu rụng tóc, khô", skinStatus: "Bình thường", nailStatus: "Xuất hiện sọc trắng nhỏ",
    dietaryHabit: "Hay ăn muộn, nhậu cuối tuần", plgRatio: "15:35:50"
  },
  { id: "p2", fullName: "Nguyễn Thị Bình", age: 45, gender: "female", phone: "0923456789", height: 158, weight: 62, bmi: 24.8, healthGoal: "Kiểm soát đường huyết", medicalHistory: "Tiểu đường type 2", allergies: [],
    glucose: 8.5, hba1c: 7.2, ast: 25, alt: 30, bodyFat: 32, dietaryHabit: "Thích ăn ngọt, ít rau", plgRatio: "10:30:60"
  },
  { id: "p3", fullName: "Phạm Đức Cường", age: 28, gender: "male", phone: "0934567890", height: 175, weight: 65, bmi: 21.2, healthGoal: "Tăng cơ", medicalHistory: "Không", allergies: ["Đậu phộng"],
    bodyFat: 15, dietaryHabit: "Ăn không đúng bữa do công việc", plgRatio: "25:25:50"
  },
  { id: "p4", fullName: "Lê Thị Dung", age: 55, gender: "female", phone: "0945678901", height: 160, weight: 70, bmi: 27.3, healthGoal: "Giảm mỡ máu", medicalHistory: "Cao huyết áp, mỡ máu", allergies: [],
    glucose: 5.8, ast: 35, alt: 40, calcium: 1.8, vitaminD: 30, skinStatus: "Khô ráp", dietaryHabit: "Ăn mặn, nhiều đồ chiên rán" 
  },
  { id: "p5", fullName: "Hoàng Văn Em", age: 38, gender: "male", phone: "0956789012", height: 172, weight: 78, bmi: 26.4, healthGoal: "Eat clean", medicalHistory: "Không", allergies: ["Lactose"] },
];

export const cases: Case[] = [
  { id: "c1", patient: patients[0], appointmentDate: "2026-03-26T09:00:00", appointmentType: "first_visit", status: "upcoming" },
  { id: "c2", patient: patients[1], appointmentDate: "2026-03-26T10:30:00", appointmentType: "revisit", status: "upcoming" },
  { id: "c3", patient: patients[2], appointmentDate: "2026-03-25T14:00:00", appointmentType: "first_visit", status: "consulted",
    note: { id: "n1", chiefComplaint: "Muốn tăng cơ, tăng cân", currentCondition: "Gầy, ăn ít protein", assessment: "Cần tăng protein + tập luyện", mainIssues: "Thiếu protein, ăn không đủ bữa", instructions: "Ăn đủ 4 bữa/ngày, tăng protein", isDraft: false, createdAt: "2026-03-25T15:00:00" },
    carePlan: { id: "cp1", medications: [{ name: "Whey Protein", dosage: "30g", frequency: "2 lần/ngày" }], mealPlan: { dailyCalorieTarget: 2500, dailyProteinTarget: 150, dailyFatTarget: 70, dailyCarbTarget: 300, meals: [{ mealType: "breakfast", name: "Yến mạch + trứng + sữa", calories: 600 }, { mealType: "lunch", name: "Cơm + ức gà + rau", calories: 700 }, { mealType: "dinner", name: "Cơm + cá hồi + salad", calories: 650 }, { mealType: "snack", name: "Chuối + bơ đậu phộng", calories: 350 }] }, exercisePlan: [{ name: "Gym (tạ)", frequency: "5 lần/tuần", duration: "60 phút" }], syncedToApp: true }
  },
  { id: "c4", patient: patients[3], appointmentDate: "2026-03-24T09:00:00", appointmentType: "first_visit", status: "follow_up_needed", followUpDueDate: "2026-03-26T09:00:00", followUpStatus: "pending" },
  { id: "c5", patient: patients[4], appointmentDate: "2026-03-23T10:00:00", appointmentType: "first_visit", status: "follow_up_needed", followUpDueDate: "2026-03-25T10:00:00", followUpStatus: "contacted" },
  { id: "c6", patient: patients[0], appointmentDate: "2026-02-20T09:00:00", appointmentType: "first_visit", status: "revisit_due", revisitDueDate: "2026-03-22T09:00:00" },
  { id: "c7", patient: patients[1], appointmentDate: "2026-02-15T10:00:00", appointmentType: "first_visit", status: "closed" },
  { id: "c8", patient: patients[3], appointmentDate: "2026-03-20T14:00:00", appointmentType: "revisit", status: "follow_up_done" },
];

export const nutritionLogs: Record<string, NutritionLog[]> = {
  p1: Array.from({ length: 30 }, (_, i) => {
    const isRecent = i >= 20; // Only detailed for last 10 days
    return {
      date: `2026-03-${String(i + 1).padStart(2, "0")}`,
      totalCalories: 1600 + Math.floor(Math.random() * 800),
      protein: 60 + Math.floor(Math.random() * 50),
      fat: 40 + Math.floor(Math.random() * 40),
      carb: 180 + Math.floor(Math.random() * 80),
      meals: isRecent ? [
        { type: "breakfast", time: "07:30", foodName: "Phở bò + Quẩy", calories: 650, protein: 30, fat: 25, carb: 75, imageUrl: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=200&h=200" },
        { type: "lunch", time: "12:15", foodName: "Cơm sườn bì chả", calories: 800, protein: 45, fat: 35, carb: 90, imageUrl: "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&q=80&w=200&h=200" },
        { type: "dinner", time: "19:00", foodName: "Salad gà nướng", calories: 450, protein: 40, fat: 15, carb: 20, imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=200&h=200" }
      ] : undefined,
      medications: isRecent ? [
        { name: "Omega 3", quantity: "1 viên", time: "08:00", isTaken: true, imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=200&h=200" },
        { name: "Metformin 500mg", quantity: "1 viên", time: "19:30", isTaken: Math.random() > 0.3 }
      ] : undefined,
      exercises: isRecent ? [
        { type: "Chạy bộ", durationMinutes: 30, caloriesBurned: 300 }
      ] : undefined
    } as NutritionLog;
  }),
  p2: Array.from({ length: 30 }, (_, i) => ({
    date: `2026-03-${String(i + 1).padStart(2, "0")}`,
    totalCalories: 1400 + Math.floor(Math.random() * 400),
    protein: 70 + Math.floor(Math.random() * 20),
    fat: 50 + Math.floor(Math.random() * 20),
    carb: 150 + Math.floor(Math.random() * 50),
  })),
};

export const conversations: Conversation[] = [
  { id: "conv1", patient: patients[0], lastMessage: "Dạ BS, em ăn theo plan rồi ạ", lastMessageAt: "2026-03-26T14:32:00", unreadCount: 2 },
  { id: "conv2", patient: patients[2], lastMessage: "Em gửi ảnh bữa trưa nè BS", lastMessageAt: "2026-03-26T10:15:00", unreadCount: 1 },
  { id: "conv3", patient: patients[3], lastMessage: "Cảm ơn BS ạ", lastMessageAt: "2026-03-25T16:00:00", unreadCount: 0 },
  { id: "conv4", patient: patients[1], lastMessage: "Chỉ số đường huyết hôm nay 120 BS ơi", lastMessageAt: "2026-03-25T08:30:00", unreadCount: 0 },
];

export const chatMessages: Record<string, ChatMessage[]> = {
  conv1: [
    { id: "m1", senderId: "d1", senderRole: "doctor", content: "Anh An, tuần này ăn uống thế nào rồi?", createdAt: "2026-03-26T14:30:00" },
    { id: "m2", senderId: "p1", senderRole: "patient", content: "Dạ BS, em ăn theo plan rồi ạ", createdAt: "2026-03-26T14:32:00" },
    { id: "m3", senderId: "p1", senderRole: "patient", content: "Nhưng cuối tuần có ăn ngoài 1 bữa 😅", createdAt: "2026-03-26T14:33:00" },
  ],
};

export const dashboardSummary = {
  todayCases: 2,
  consultedToday: 0,
  pendingFollowUps: 2,
  dueRevisits: 1,
};
