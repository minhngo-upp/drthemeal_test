# PRD — The Meal Doctor WebApp (UI/UX Prototype)

## Mục đích

WebApp dành cho bác sĩ / chuyên gia dinh dưỡng để quản lý ca khám dinh dưỡng online. Tài liệu này đủ để build UI prototype với mock data.

---

## Tech Stack

```
Next.js 14 (App Router) + TypeScript + Tailwind CSS + shadcn/ui
Charts: Recharts
Icons: Lucide React
Date: date-fns
```

---

## Design Direction

- Tone: Clean medical SaaS — chuyên nghiệp, ấm, dễ dùng
- Primary: `#16A34A` (green — sức khỏe/dinh dưỡng)
- Accent: `#F97316` (orange)
- Background: `#F8FAFC`, Surface: `#FFFFFF`
- Text: `#1E293B`, Secondary: `#64748B`
- Border: `#E2E8F0`
- Font: hệ thống hoặc font hiện đại, dễ đọc
- Border-radius: 12px cards, 8px buttons/inputs
- Desktop-first, sidebar layout

---

## Project Structure

```
src/
├── app/
│   ├── (auth)/login/page.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx              # Sidebar + Header wrapper
│   │   ├── dashboard/page.tsx
│   │   ├── cases/
│   │   │   ├── page.tsx            # Danh sách ca khám
│   │   │   └── [id]/page.tsx       # Chi tiết ca khám (tabs)
│   │   ├── patients/
│   │   │   ├── page.tsx            # Danh sách bệnh nhân
│   │   │   └── [id]/page.tsx       # Hồ sơ bệnh nhân (tabs)
│   │   ├── follow-up/page.tsx
│   │   ├── revisit/page.tsx
│   │   ├── messages/page.tsx
│   │   └── settings/page.tsx
├── components/
│   ├── layout/                     # Sidebar, Header, MainLayout
│   ├── dashboard/                  # StatsCards, TodayAppointments, FollowUpQueue, RevisitQueue
│   ├── cases/                      # CaseList, CaseDetail, CaseStatusBadge, CaseFilters
│   ├── patients/                   # PatientList, PatientProfile, NutritionChart, HealthMetrics
│   ├── consultation/               # NoteForm, NoteHistory
│   ├── care-plan/                  # CarePlanForm, MealPlanBuilder, MedicationList, ExercisePlan
│   ├── follow-up/                  # FollowUpList, FollowUpActions
│   ├── revisit/                    # RevisitList
│   └── messages/                   # ChatWindow, ConversationList, MessageBubble
├── lib/
│   ├── mock-data.ts                # TẤT CẢ mock data tập trung ở đây
│   └── utils.ts
└── types/
    └── index.ts
```

---

## Mock Data

```typescript
// lib/mock-data.ts

// ===== TYPES =====

type CaseStatus = "upcoming" | "consulted" | "follow_up_needed" | "follow_up_done" | "revisit_due" | "closed";
type FollowUpStatus = "pending" | "contacted" | "needs_attention" | "completed";

interface Doctor {
  id: string;
  fullName: string;
  email: string;
  specialization: string;
  clinicName: string;
  avatarUrl?: string;
}

interface Patient {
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
}

interface Case {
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

interface ConsultationNote {
  id: string;
  chiefComplaint: string;
  currentCondition: string;
  assessment: string;
  mainIssues: string;
  instructions: string;
  isDraft: boolean;
  createdAt: string;
}

interface CarePlan {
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

interface NutritionLog {
  date: string;
  totalCalories: number;
  protein: number;
  fat: number;
  carb: number;
}

interface ChatMessage {
  id: string;
  senderId: string;
  senderRole: "doctor" | "patient";
  content: string;
  createdAt: string;
}

interface Conversation {
  id: string;
  patient: Patient;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
}

// ===== DATA =====

const doctor: Doctor = {
  id: "d1",
  fullName: "BS. Nguyễn Minh Trí",
  email: "bs.tri@themeal.vn",
  specialization: "Dinh dưỡng lâm sàng",
  clinicName: "The Meal Health Center",
};

const patients: Patient[] = [
  { id: "p1", fullName: "Trần Văn An", age: 32, gender: "male", phone: "0912345678", height: 170, weight: 85, bmi: 29.4, healthGoal: "Giảm cân", medicalHistory: "Cao mỡ máu", allergies: ["Hải sản"] },
  { id: "p2", fullName: "Nguyễn Thị Bình", age: 45, gender: "female", phone: "0923456789", height: 158, weight: 62, bmi: 24.8, healthGoal: "Kiểm soát đường huyết", medicalHistory: "Tiểu đường type 2", allergies: [] },
  { id: "p3", fullName: "Phạm Đức Cường", age: 28, gender: "male", phone: "0934567890", height: 175, weight: 65, bmi: 21.2, healthGoal: "Tăng cơ", medicalHistory: "Không", allergies: ["Đậu phộng"] },
  { id: "p4", fullName: "Lê Thị Dung", age: 55, gender: "female", phone: "0945678901", height: 160, weight: 70, bmi: 27.3, healthGoal: "Giảm mỡ máu", medicalHistory: "Cao huyết áp, mỡ máu", allergies: [] },
  { id: "p5", fullName: "Hoàng Văn Em", age: 38, gender: "male", phone: "0956789012", height: 172, weight: 78, bmi: 26.4, healthGoal: "Eat clean", medicalHistory: "Không", allergies: ["Lactose"] },
];

const cases: Case[] = [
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

// 30 ngày nutrition data cho biểu đồ
const nutritionLogs: Record<string, NutritionLog[]> = {
  p1: Array.from({ length: 30 }, (_, i) => ({
    date: `2026-03-${String(i + 1).padStart(2, "0")}`,
    totalCalories: 1600 + Math.floor(Math.random() * 800),
    protein: 60 + Math.floor(Math.random() * 50),
    fat: 40 + Math.floor(Math.random() * 40),
    carb: 180 + Math.floor(Math.random() * 80),
  })),
  // tương tự cho p2-p5...
};

const conversations: Conversation[] = [
  { id: "conv1", patient: patients[0], lastMessage: "Dạ BS, em ăn theo plan rồi ạ", lastMessageAt: "2026-03-26T14:32:00", unreadCount: 2 },
  { id: "conv2", patient: patients[2], lastMessage: "Em gửi ảnh bữa trưa nè BS", lastMessageAt: "2026-03-26T10:15:00", unreadCount: 1 },
  { id: "conv3", patient: patients[3], lastMessage: "Cảm ơn BS ạ", lastMessageAt: "2026-03-25T16:00:00", unreadCount: 0 },
  { id: "conv4", patient: patients[1], lastMessage: "Chỉ số đường huyết hôm nay 120 BS ơi", lastMessageAt: "2026-03-25T08:30:00", unreadCount: 0 },
];

const chatMessages: Record<string, ChatMessage[]> = {
  conv1: [
    { id: "m1", senderId: "d1", senderRole: "doctor", content: "Anh An, tuần này ăn uống thế nào rồi?", createdAt: "2026-03-26T14:30:00" },
    { id: "m2", senderId: "p1", senderRole: "patient", content: "Dạ BS, em ăn theo plan rồi ạ", createdAt: "2026-03-26T14:32:00" },
    { id: "m3", senderId: "p1", senderRole: "patient", content: "Nhưng cuối tuần có ăn ngoài 1 bữa 😅", createdAt: "2026-03-26T14:33:00" },
  ],
};

// Dashboard summary
const dashboardSummary = {
  todayCases: 2,
  consultedToday: 0,
  pendingFollowUps: 2,
  dueRevisits: 1,
};
```

---

## Màn hình & Component Specs

### Layout

```
┌──────────────────────────────────────────────────────────┐
│  HEADER  [Logo: TheMeal Doctor]      [🔔 3] [BS.Trí ▾]  │
├──────────┬───────────────────────────────────────────────┤
│ SIDEBAR  │              MAIN CONTENT                     │
│ 240px    │              (scrollable, p-6)                │
│          │                                               │
│ Dashboard│                                               │
│ Ca khám  │                                               │
│ Bệnh nhân│                                              │
│ Follow-up│                                               │
│ Tái khám │                                               │
│ Tin nhắn │                                               │
│ ───────  │                                               │
│ Cài đặt  │                                               │
└──────────┴───────────────────────────────────────────────┘
```

Sidebar: fixed left, collapsible → 64px icon-only. Active item highlighted với primary color. Unread badge trên "Tin nhắn". Icons từ Lucide: LayoutDashboard, ClipboardList, Users, PhoneCall, RefreshCcw, MessageSquare, Settings.

### 1. Login (`/login`)

Card center màn hình. Logo + tên app. Email input + Password input + nút "Đăng nhập". Prototype: bất kỳ email/pass nào cũng login được, redirect → `/dashboard`.

### 2. Dashboard (`/dashboard`)

```
Row 1: 4 StatsCards (grid-cols-4, gap-4)
  📋 {todayCases} Ca hôm nay
  ✅ {consultedToday} Đã khám
  📞 {pendingFollowUps} Cần follow-up       (orange nếu > 0)
  🔄 {dueRevisits} Tái khám đến hạn        (purple nếu > 0)

Row 2: grid-cols-3, gap-6
  Left (col-span-2): Card "Lịch khám hôm nay"
    List: giờ + tên bệnh nhân + loại (Khám lần đầu / Tái khám) + status badge
    Click → /cases/:id
    Empty state nếu không có

  Right (col-span-1): Card "Cần follow-up"
    List: tên + "(X ngày)" overdue indicator
    Overdue → text đỏ
    Click → /cases/:id

Row 3: Card "Tái khám đến hạn" (full width)
  Table: tên | khám cuối | ngày đến hạn | [Đặt lịch]
```

### 3. Cases List (`/cases`)

```
Header: "Quản lý ca khám" + [+ Tạo ca mới] button
Tab filters: Tất cả | Sắp khám | Đã khám | Follow-up | Tái khám | Hoàn tất
Search input: "Tìm kiếm bệnh nhân..."

Table columns:
  Bệnh nhân (name + avatar initial)
  Ngày giờ hẹn (format: HH:mm dd/MM/yyyy)
  Loại (Khám lần đầu / Tái khám)
  Trạng thái (colored badge)
  Action: click row → /cases/:id

Status badges:
  upcoming         → yellow   "Sắp khám"
  consulted        → blue     "Đã khám"
  follow_up_needed → orange   "Cần F/U"
  follow_up_done   → green    "Đã F/U"
  revisit_due      → purple   "Tái khám"
  closed           → gray     "Hoàn tất"

Modal "Tạo ca mới":
  Select bệnh nhân (dropdown search)
  Date+time picker
  Type: Khám lần đầu / Tái khám
  [Hủy] [Tạo]
```

### 4. Case Detail (`/cases/[id]`)

```
Top bar: ← Quay lại | "Ca khám #{id}" | Status badge

Patient Summary Card (compact, không click):
  Avatar initial + Tên + Tuổi + Giới + SĐT
  BMI: X | Mục tiêu: Y | Tiền sử: Z | Dị ứng: [tags]

App Data Preview Card (nền nhạt khác biệt, label "Dữ liệu từ App"):
  Calo TB 7 ngày: X kcal | Protein: Xg | Fat: Xg | Carb: Xg
  Mini line chart (7 ngày calo) — dùng Recharts, height ~120px

4 Tabs:
  [Ghi chú khám] [Phác đồ] [Follow-up] [Lịch sử]
```

**Tab 1 — Ghi chú khám:**
```
Form fields (tất cả textarea):
  Lý do khám *
  Tình trạng hiện tại *
  Nhận định của bác sĩ
  Vấn đề chính cần xử lý
  Dặn dò

Actions:
  [Lưu nháp] (secondary)
  [Hoàn tất khám ✓] (primary, green)
    → show toast "Đã hoàn tất buổi khám"
    → update case status badge → "Đã khám"

Nếu đã có note (isDraft=false): hiển thị read-only với nút [Chỉnh sửa]
```

**Tab 2 — Phác đồ:**
```
Section 1: THUỐC / SUPPLEMENTS
  Dynamic list, mỗi row: [Tên] [Liều] [Tần suất] [🗑]
  [+ Thêm thuốc]

Section 2: THỰC ĐƠN
  Row inputs: Mục tiêu calo [____] | Protein [____]g | Fat [____]g | Carb [____]g
  Meal list:
    🌅 Sáng: [tên món] [calo] [Sửa] [X]
    🌞 Trưa: [tên món] [calo] [Sửa] [X]
    🌛 Tối:  [tên món] [calo] [Sửa] [X]
    🍎 Snack: [tên món] [calo] [Sửa] [X]
  [+ Thêm bữa]

Section 3: VẬN ĐỘNG
  Dynamic list: [Hoạt động] [Tần suất] [Thời gian] [🗑]
  [+ Thêm hoạt động]

Section 4: GHI CHÚ THÊM (textarea)

Actions:
  [Lưu phác đồ]
  [💫 Gửi xuống App bệnh nhân] (primary, green)
    → confirmation dialog "Xác nhận gửi phác đồ?"
    → toast "Đã gửi phác đồ xuống app"
```

**Tab 3 — Follow-up:**
```
Info: "Follow-up trước ngày: {followUpDueDate}"
Nếu overdue: banner đỏ "Đã quá hạn X ngày"

Status buttons (radio-like):
  ○ Chưa liên hệ
  ○ Đã liên hệ
  ○ Cần xử lý thêm
  ○ Hoàn tất

Textarea: Ghi chú follow-up

[Cập nhật] button
```

**Tab 4 — Lịch sử:**
```
Timeline vertical:
  Mỗi entry: date + loại (Khám / Follow-up / Tái khám) + tóm tắt note
  Click expand → xem chi tiết note + phác đồ
```

### 5. Patient List (`/patients`)

```
Header: "Bệnh nhân" + search input
Table:
  Avatar initial + Tên
  Tuổi
  Mục tiêu
  BMI
  Ca khám gần nhất
  Action: click → /patients/:id
```

### 6. Patient Profile (`/patients/[id]`)

```
Header card (full width):
  Avatar (lớn) + Tên + Tuổi + Giới + SĐT
  BMI: X (badge: Bình thường/Thừa cân/Béo phì)
  Mục tiêu: X | Chiều cao: X cm | Cân nặng: X kg
  Tiền sử: X
  Dị ứng: [tag] [tag]

4 Tabs:
  [Tổng quan] [Dinh dưỡng] [Xét nghiệm] [Lịch sử khám]
```

**Tab Dinh dưỡng (data "từ App"):**
```
Row 1 — 4 summary cards:
  Calo TB/ngày: X kcal
  Protein TB: Xg
  Fat TB: Xg
  Carb TB: Xg

Row 2 — Line chart "Calo 30 ngày" (Recharts):
  X: ngày, Y: calories
  Reference line (dashed): target từ meal plan
  Height: 250px

Row 3 — Bar chart "Macro 7 ngày" (Recharts, stacked):
  X: ngày, Y stacked: protein (blue) + fat (yellow) + carb (green)
  Height: 200px
```

**Tab Lịch sử khám:**
```
List các ca khám trước, mỗi entry:
  Ngày | Loại | Status | Tóm tắt note
  Click expand → full note + phác đồ
```

### 7. Follow-up List (`/follow-up`)

```
Header: "Follow-up"
Tabs: Chưa liên hệ | Đã liên hệ | Cần xử lý | Hoàn tất

List:
  Tên bệnh nhân | Ngày khám | Hạn F/U | Quá hạn? (đỏ nếu quá) | Status
  Click → /cases/:id?tab=follow-up
```

### 8. Revisit List (`/revisit`)

```
Header: "Tái khám"
Tabs: Đến hạn | Đã đặt lịch

List:
  Tên bệnh nhân | Khám cuối | Ngày đến hạn | [Đặt lịch tái khám]
  Click "Đặt lịch" → confirmation → toast
```

### 9. Messages (`/messages`)

```
2 columns layout:

Left column (w-80, border-right):
  Search input
  Conversation list:
    Avatar + Tên + last message preview (truncate)
    Timestamp (relative: "2 phút trước")
    Unread badge (nếu > 0)
    Active = highlighted background

Right column (flex-1):
  Header: Tên bệnh nhân + info
  Messages area (scroll, flex-grow):
    Doctor messages: right-aligned, primary color bg, white text
    Patient messages: left-aligned, gray bg
    Each: content + timestamp below
  Input bar (bottom):
    Text input + [Gửi] button
    Prototype: gõ + enter → append message từ doctor
```

### 10. Settings (`/settings`)

```
Đơn giản:
  Card "Hồ sơ bác sĩ": hiển thị thông tin doctor (read-only cho prototype)
  Card "Tài khoản": email, nút đổi mật khẩu (disabled)
```

---

## Case Status Logic (UI-only)

```
Status badges dùng màu:
  upcoming         → bg-yellow-100 text-yellow-800
  consulted        → bg-blue-100 text-blue-800
  follow_up_needed → bg-orange-100 text-orange-800
  follow_up_done   → bg-green-100 text-green-800
  revisit_due      → bg-purple-100 text-purple-800
  closed           → bg-gray-100 text-gray-800

Khi click "Hoàn tất khám" trên Case Detail:
  → update mock case status → "consulted"
  → show toast

Khi update follow-up status → "completed":
  → update mock case status → "follow_up_done"
  → show toast
```

---

## Routing

```
/login              → Login (public)
/dashboard          → Dashboard (default redirect after login)
/cases              → Cases list
/cases/:id          → Case detail (tabs via query ?tab=note|care-plan|follow-up|history)
/patients           → Patient list
/patients/:id       → Patient profile (tabs via query ?tab=overview|nutrition|reports|history)
/follow-up          → Follow-up list
/revisit            → Revisit list
/messages           → Messages
/settings           → Settings

Tất cả route trừ /login → redirect về /login nếu chưa "login"
(prototype: dùng state đơn giản, không cần JWT)
```

---

## Ghi chú cho Claude Code

1. **Tất cả data là mock** — import từ `lib/mock-data.ts`, không cần API/database
2. **State đơn giản** — dùng React state hoặc context, không cần Zustand cho prototype
3. **UI trước, logic sau** — focus vào layout đẹp, responsive cards, charts hoạt động
4. **shadcn/ui components** — dùng tối đa: Button, Card, Input, Textarea, Select, Badge, Dialog, Table, Tabs, Avatar, DropdownMenu, Toast, Separator, ScrollArea
5. **Charts** — dùng Recharts cho LineChart (calo) và BarChart (macro)
6. **Navigation** — click giữa các trang phải hoạt động, tabs trên case detail và patient profile phải switch được
7. **Responsive** — desktop-first nhưng sidebar nên collapsible
8. **Empty states** — hiển thị thông báo khi list rỗng
9. **Loading states** — có thể bỏ qua cho prototype
