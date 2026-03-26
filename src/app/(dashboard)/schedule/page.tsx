"use client";

import { useState } from "react";
import { format, addDays, startOfWeek } from "date-fns";
import { vi } from "date-fns/locale";
import { Calendar as CalendarIcon, Clock, Plus, Save } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const TIME_SLOTS = [
  "08:00", "09:00", "10:00", "11:00", 
  "13:30", "14:30", "15:30", "16:30"
];

const DAYS = ["Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7", "Chủ nhật"];

export default function SchedulePage() {
  const today = new Date("2026-03-26T00:00:00");
  // Generate mock available slots
  const [schedule, setSchedule] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    DAYS.forEach((day, dIdx) => {
      TIME_SLOTS.forEach((slot) => {
        // Randomly make some slots unavailable for realistic mock
        initial[`${dIdx}-${slot}`] = Math.random() > 0.3;
      });
    });
    return initial;
  });

  const toggleSlot = (dIdx: number, slot: string) => {
    setSchedule(prev => ({
      ...prev,
      [`${dIdx}-${slot}`]: !prev[`${dIdx}-${slot}`]
    }));
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Cài đặt lịch làm việc</h2>
          <p className="text-muted-foreground">Thiết lập các khung giờ nhận bệnh nhân trên ứng dụng The Meal.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline"><Plus className="w-4 h-4 mr-2" /> Thêm khung giờ ngoài</Button>
          <Button><Save className="w-4 h-4 mr-2" /> Lưu thay đổi</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {/* Summary Config */}
         <Card className="md:col-span-1 h-min">
            <CardHeader>
               <CardTitle className="text-lg">Cấu hình chung</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div>
                  <label className="text-sm font-medium mb-1 block">Thời lượng 1 ca tư vấn</label>
                  <select className="w-full border rounded-md p-2 bg-background">
                     <option>30 phút</option>
                     <option>45 phút</option>
                     <option>60 phút</option>
                  </select>
               </div>
               <div>
                  <label className="text-sm font-medium mb-1 block">Khoảng nghỉ giữa các ca</label>
                  <select className="w-full border rounded-md p-2 bg-background">
                     <option>0 phút</option>
                     <option>10 phút</option>
                     <option>15 phút</option>
                  </select>
               </div>
               <hr />
               <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                     <div className="w-4 h-4 rounded bg-primary/20 border border-primary"></div>
                     <span>Khung giờ trống (Nhận hẹn)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                     <div className="w-4 h-4 rounded bg-muted border border-muted-foreground/20"></div>
                     <span>Đóng / Nghỉ ngơi</span>
                  </div>
               </div>
            </CardContent>
         </Card>

         {/* Calendar Grid */}
         <Card className="md:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between pb-2 border-b">
               <CardTitle className="text-lg flex items-center gap-2"><CalendarIcon className="w-5 h-5" /> Lịch cố định tuần</CardTitle>
            </CardHeader>
            <CardContent className="p-0 overflow-x-auto">
               <div className="min-w-[700px]">
                  <div className="grid grid-cols-8 border-b bg-muted/30">
                     <div className="py-3 px-2 text-center text-sm font-semibold border-r text-muted-foreground"><Clock className="w-4 h-4 mx-auto" /></div>
                     {DAYS.map((day, i) => (
                        <div key={day} className="py-3 px-2 text-center border-r last:border-0 font-medium">{day}</div>
                     ))}
                  </div>
                  <div className="divide-y">
                     {TIME_SLOTS.map((slot) => (
                        <div key={slot} className="grid grid-cols-8 hover:bg-muted/10">
                           <div className="py-4 px-2 text-center text-sm font-medium border-r text-muted-foreground flex items-center justify-center">
                              {slot}
                           </div>
                           {DAYS.map((day, dIdx) => {
                              const isAvailable = schedule[`${dIdx}-${slot}`];
                              return (
                                 <div 
                                    key={`${dIdx}-${slot}`} 
                                    onClick={() => toggleSlot(dIdx, slot)}
                                    className={`py-2 px-1 border-r last:border-0 cursor-pointer p-2 transition-colors flex flex-col items-center justify-center ${isAvailable ? 'bg-primary/5 hover:bg-primary/20' : 'bg-transparent hover:bg-muted'}`}
                                 >
                                    <div className={`w-full max-w-[60px] h-8 rounded-md border flex items-center justify-center text-xs font-semibold ${isAvailable ? 'bg-primary/20 border-primary text-primary' : 'bg-muted border-transparent text-muted-foreground'}`}>
                                       {isAvailable ? "Mở" : "Đóng"}
                                    </div>
                                 </div>
                              );
                           })}
                        </div>
                     ))}
                  </div>
               </div>
            </CardContent>
         </Card>
      </div>
    </div>
  );
}
