"use client";

import { useState } from "react";

import Link from "next/link";
import { ArrowLeft, Activity, FileText, Utensils, Pill, Dumbbell } from "lucide-react";
import { format } from "date-fns";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from "recharts";

import { patients, nutritionLogs, cases } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function PatientProfilePage({ params }: { params: { id: string } }) {
  const p = patients.find(patient => patient.id === params.id);
  
  if (!p) {
    return <div className="p-8 text-center text-muted-foreground">Không tìm thấy hồ sơ bệnh nhân</div>;
  }

  const [logFilter, setLogFilter] = useState<"7" | "14" | "30">("7");
  const [isCreatingPlan, setIsCreatingPlan] = useState(false);

  const pLogs = nutritionLogs[p.id] || [];
  const recentLogs = pLogs.slice(-parseInt(logFilter));
  
  const pCases = cases.filter(c => c.patient.id === p.id).sort((a,b) => new Date(b.appointmentDate).getTime() - new Date(a.appointmentDate).getTime());

  // Averages for app data 30 days
  const avgCal = Math.round(pLogs.reduce((acc, curr) => acc + curr.totalCalories, 0) / (pLogs.length || 1));
  const avgPro = Math.round(pLogs.reduce((acc, curr) => acc + curr.protein, 0) / (pLogs.length || 1));
  const avgFat = Math.round(pLogs.reduce((acc, curr) => acc + curr.fat, 0) / (pLogs.length || 1));
  const avgCarb = Math.round(pLogs.reduce((acc, curr) => acc + curr.carb, 0) / (pLogs.length || 1));

  // Get current target from newest case plan if any
  const latestPlan = pCases.find(c => c.carePlan)?.carePlan?.mealPlan;
  const targetCal = latestPlan?.dailyCalorieTarget || 2000;

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Top Bar */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild className="shrink-0">
          <Link href="/patients"><ArrowLeft className="w-5 h-5" /></Link>
        </Button>
        <h2 className="text-2xl font-bold tracking-tight">Hồ sơ bệnh nhân</h2>
      </div>

      {/* Patient Header Card */}
      <Card className="border-t-4 border-t-primary">
        <CardContent className="p-6 md:p-8">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-4xl shrink-0">
              {p.fullName.charAt(0)}
            </div>
            
            <div className="flex-1 w-full">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-3xl font-bold">{p.fullName}</h3>
                <div className="hidden sm:flex gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/patients/${p.id}?tab=consultations`}>Lịch sử khám</Link>
                  </Button>
                  <Button size="sm">Đặt lịch hẹn</Button>
                </div>
              </div>
              
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-6">
                <span>{p.age} tuổi</span>
                <span className="w-1 h-1 bg-muted-foreground/30 rounded-full"></span>
                <span>{p.gender === "male" ? "Nam" : "Nữ"}</span>
                <span className="w-1 h-1 bg-muted-foreground/30 rounded-full"></span>
                <span className="text-foreground">{p.phone}</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-6 gap-x-12 mt-4 text-sm">
                <div>
                  <p className="text-muted-foreground mb-1">Mục tiêu chính</p>
                  <p className="font-semibold text-base">{p.healthGoal}</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Chỉ số cơ thể</p>
                  <p className="font-medium text-foreground">{p.height}cm / {p.weight}kg</p>
                  <div className="mt-1 flex items-center gap-2">
                    BMI: <Badge variant="outline" className={p.bmi >= 25 ? "bg-orange-50 text-orange-700 border-orange-200" : "bg-green-50 text-green-700 border-green-200"}>{p.bmi}</Badge>
                  </div>
                </div>
                <div className="col-span-2">
                  <p className="text-muted-foreground mb-1">Dị ứng</p>
                  <div className="flex gap-2">
                    {p.allergies.length > 0 ? p.allergies.map(a => (
                      <Badge key={a} variant="outline" className="bg-destructive/10 text-destructive border-transparent">{a}</Badge>
                    )) : <p className="font-medium">Không có</p>}
                  </div>
                </div>
                <div className="col-span-2 sm:col-span-4">
                  <p className="text-muted-foreground mb-1">Tiền sử bệnh lý</p>
                  <p className="font-medium">{p.medicalHistory}</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="emr" className="w-full">
        <TabsList className="grid w-full grid-cols-3 md:w-[600px] mb-4">
          <TabsTrigger value="emr">Hồ sơ bệnh án</TabsTrigger>
          <TabsTrigger value="consultations">Ca khám</TabsTrigger>
          <TabsTrigger value="daily_logs">Nhật ký hằng ngày</TabsTrigger>
        </TabsList>

        {/* EMR Tab */}
        <TabsContent value="emr" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Sinh hiệu & Nhân trắc học</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Vòng eo</div>
                    <div className="font-semibold">{p.waist ? `${p.waist} cm` : "--"}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Vòng mông</div>
                    <div className="font-semibold">{p.hip ? `${p.hip} cm` : "--"}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Tỷ lệ Eo/Mông (WHR)</div>
                    <div className="font-semibold">{p.whr || "--"}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">% Mỡ cơ thể</div>
                    <div className="font-semibold text-orange-600">{p.bodyFat ? `${p.bodyFat}%` : "--"}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Khẩu phần & Sinh hoạt</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Tỷ lệ P:L:G (Protein:Lipid:Glucid)</div>
                  <Badge variant="outline" className="text-base py-1 px-3 bg-muted/50 font-semibold">{p.plgRatio || "--"}</Badge>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Thói quen / Vấn đề</div>
                  <p className="font-medium text-sm">{p.dietaryHabit || "--"}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="md:col-span-2 border-t-4 border-t-purple-500">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Xét nghiệm Sinh hóa</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-6">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Đường huyết / HbA1c</div>
                    <div className={`font-semibold text-xl ${p.glucose && p.glucose > 6.5 ? 'text-destructive' : 'text-green-600'}`}>{p.glucose || "--"} <span className="text-xs font-normal">m/L</span></div>
                    <div className="text-sm font-medium">{p.hba1c || "--"}%</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Men gan (AST/ALT)</div>
                    <div className="font-semibold text-xl">{p.ast || "--"} / {p.alt || "--"}</div>
                    <div className="text-xs">U/L</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Thận (Ure/Cre)</div>
                    <div className="font-semibold text-xl">{p.ure || "--"} / {p.creatinin || "--"}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Sắt (Iron)</div>
                    <div className="font-semibold text-xl">{p.iron || "--"}</div>
                    <div className="text-xs">µmol/L</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Canxi / VitD</div>
                    <div className="font-semibold text-xl">{p.calcium || "--"} / {p.vitaminD || "--"}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="md:col-span-2 border-t-4 border-t-orange-500">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">Dấu hiệu Lâm sàng</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="bg-orange-50/50 p-4 rounded-md">
                    <div className="text-sm text-muted-foreground mb-1 font-semibold uppercase pl-3 border-l-2 border-orange-500">Tóc & Da đầu</div>
                    <p className="text-sm font-medium">{p.hairStatus || "Chưa ghi nhận"}</p>
                  </div>
                  <div className="bg-orange-50/50 p-4 rounded-md">
                    <div className="text-sm text-muted-foreground mb-1 font-semibold uppercase pl-3 border-l-2 border-orange-500">Da / Niêm mạc</div>
                    <p className="text-sm font-medium">{p.skinStatus || "Chưa ghi nhận"}</p>
                  </div>
                  <div className="bg-orange-50/50 p-4 rounded-md">
                    <div className="text-sm text-muted-foreground mb-1 font-semibold uppercase pl-3 border-l-2 border-orange-500">Móng tay/chân</div>
                    <p className="text-sm font-medium">{p.nailStatus || "Chưa ghi nhận"}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Consultations Tab */}
        <TabsContent value="consultations" className="space-y-6">
          <div className="flex justify-between items-center bg-card p-4 rounded-lg border">
            <h3 className="text-xl font-bold">Danh sách Ca tư vấn</h3>
            <Button onClick={() => setIsCreatingPlan(!isCreatingPlan)}>
              {isCreatingPlan ? "Hủy" : "+ Bắt đầu ca khám"}
            </Button>
          </div>

          {isCreatingPlan && (
            <Card className="border-primary border-2 shadow-sm animate-in fade-in slide-in-from-top-4">
              <CardHeader className="bg-primary/5 pb-4 border-b">
                <CardTitle className="text-xl text-primary flex items-center gap-2">
                  <FileText className="w-5 h-5" /> Khám & Lên phác đồ mới
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-8">
                {/* 1. Nhận định lâm sàng */}
                <div className="space-y-4">
                   <h4 className="font-semibold text-lg flex items-center gap-2 border-b pb-2"><Activity className="w-4 h-4 text-orange-500" /> Nhận định Lâm sàng</h4>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                         <label className="text-sm font-medium">Lý do khám / Vấn đề hiện tại</label>
                         <textarea className="w-full border rounded-md p-2 bg-background min-h-[80px]" placeholder="VD: Muốn giảm mỡ bụng, hay bị đầy hơi..." />
                      </div>
                      <div className="space-y-2">
                         <label className="text-sm font-medium">Chẩn đoán dinh dưỡng</label>
                         <textarea className="w-full border rounded-md p-2 bg-background min-h-[80px]" placeholder="VD: Thừa cân, nghi ngờ kháng insulin..." />
                      </div>
                   </div>
                </div>

                {/* 2. Lên thực đơn */}
                <div className="space-y-4">
                   <h4 className="font-semibold text-lg flex items-center gap-2 border-b pb-2"><Utensils className="w-4 h-4 text-green-500" /> Kê Thực đơn & Dinh dưỡng</h4>
                   <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="space-y-2">
                         <label className="text-sm font-medium">Calo mục tiêu (kcal)</label>
                         <input type="number" className="w-full border rounded-md p-2 bg-background" placeholder="VD: 1500" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-sm font-medium">Protein (g)</label>
                         <input type="number" className="w-full border rounded-md p-2 bg-background" placeholder="VD: 100" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-sm font-medium">Lipid/Fat (g)</label>
                         <input type="number" className="w-full border rounded-md p-2 bg-background" placeholder="VD: 45" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-sm font-medium">Glucid/Carb (g)</label>
                         <input type="number" className="w-full border rounded-md p-2 bg-background" placeholder="VD: 180" />
                      </div>
                   </div>
                   <div className="space-y-2 pt-2">
                      <label className="text-sm font-medium">Ghi chú thực đơn</label>
                      <textarea className="w-full border rounded-md p-2 bg-background min-h-[60px]" placeholder="VD: Cắt giảm đồ ngọt, ưu tiên đạm trắng..." />
                   </div>
                </div>

                {/* 3. Kê thuốc & TPBS */}
                <div className="space-y-4">
                   <h4 className="font-semibold text-lg flex items-center gap-2 border-b pb-2"><Pill className="w-4 h-4 text-purple-500" /> Kê Thuốc & Thực phẩm bổ sung</h4>
                   <div className="space-y-3">
                      <div className="flex gap-3 items-end">
                         <div className="flex-1 space-y-2">
                            <label className="text-sm font-medium">Tên thuốc/TPBS</label>
                            <input type="text" className="w-full border rounded-md p-2 bg-background" placeholder="VD: D3K2, Omega 3..." />
                         </div>
                         <div className="w-32 space-y-2">
                            <label className="text-sm font-medium">Liều dùng</label>
                            <input type="text" className="w-full border rounded-md p-2 bg-background" placeholder="VD: 1 viên" />
                         </div>
                         <div className="w-40 space-y-2">
                            <label className="text-sm font-medium">Thời điểm</label>
                            <input type="text" className="w-full border rounded-md p-2 bg-background" placeholder="VD: Sau ăn sáng" />
                         </div>
                         <Button variant="outline" className="shrink-0 mb-[2px]">Thêm</Button>
                      </div>
                   </div>
                </div>

                {/* 4. Hoạt động & Vận động */}
                <div className="space-y-4">
                   <h4 className="font-semibold text-lg flex items-center gap-2 border-b pb-2"><Dumbbell className="w-4 h-4 text-blue-500" /> Hoạt động hàng ngày</h4>
                   <div className="flex gap-3 items-end">
                      <div className="flex-1 space-y-2">
                         <label className="text-sm font-medium">Môn thể thao / Vận động</label>
                         <input type="text" className="w-full border rounded-md p-2 bg-background" placeholder="VD: Đi bộ nhanh, Gym..." />
                      </div>
                      <div className="w-40 space-y-2">
                         <label className="text-sm font-medium">Thời lượng</label>
                         <input type="text" className="w-full border rounded-md p-2 bg-background" placeholder="VD: 30 phút/ngày" />
                      </div>
                      <Button variant="outline" className="shrink-0 mb-[2px]">Thêm</Button>
                   </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-dashed">
                  <Button variant="ghost" onClick={() => setIsCreatingPlan(false)}>Hủy bỏ</Button>
                  <Button onClick={() => { alert("Phác đồ đã được tạo thành công!"); setIsCreatingPlan(false); }}>Lưu Phác đồ & Gửi BN</Button>
                </div>
              </CardContent>
            </Card>
          )}

          {pCases.length === 0 ? (
            <div className="text-center p-12 border-2 border-dashed rounded-xl bg-muted/10">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-muted-foreground/50" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-1">Chưa có ca khám</h3>
              <p className="text-sm text-muted-foreground">Bệnh nhân này chưa được lên phác đồ điều trị.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pCases.map(c => (
                <Card key={c.id} className="overflow-hidden">
                  <div className="bg-muted/50 p-4 border-b flex justify-between items-center">
                    <div>
                      <div className="font-bold text-lg text-primary">Ca khám {format(new Date(c.appointmentDate), "dd/MM/yyyy")}</div>
                      <div className="text-sm text-muted-foreground mt-1">
                        {c.appointmentType === "first_visit" ? "Tư vấn lần đầu" : "Tái khám"} • {c.status === "closed" ? <span className="text-green-600 font-medium">Hoàn tất</span> : <span className="text-orange-600 font-medium">Đang theo dõi</span>}
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Cập nhật Phác đồ</Button>
                  </div>
                  <CardContent className="p-0">
                    <div className="grid grid-cols-1 md:grid-cols-2">
                       <div className="p-4 border-b md:border-b-0 md:border-r space-y-3">
                          <h5 className="font-semibold text-sm uppercase text-muted-foreground">Chẩn đoán lâm sàng</h5>
                          {c.note ? (
                            <div className="text-sm space-y-2 bg-muted/10 p-3 rounded">
                              <div><span className="font-medium">Vấn đề:</span> {c.note.chiefComplaint}</div>
                              <div><span className="font-medium">Chẩn đoán:</span> {c.note.assessment}</div>
                              <div className="text-primary font-medium mt-1">{c.note.instructions}</div>
                            </div>
                          ) : <p className="text-sm italic text-muted-foreground">Chưa có ghi chú</p>}
                       </div>
                       <div className="p-4 space-y-3">
                          <h5 className="font-semibold text-sm uppercase text-muted-foreground">Phác đồ (Care Plan)</h5>
                          {c.carePlan ? (
                            <div className="text-sm space-y-2 bg-muted/10 p-3 rounded">
                              <div><span className="font-medium">Calo mục tiêu:</span> {c.carePlan.mealPlan.dailyCalorieTarget} kcal/ngày</div>
                              <div><span className="font-medium">Macro Target:</span> {c.carePlan.mealPlan.dailyProteinTarget}g P • {c.carePlan.mealPlan.dailyFatTarget}g F • {c.carePlan.mealPlan.dailyCarbTarget}g C</div>
                              {c.carePlan.medications.length > 0 && <div className="text-xs mt-2 text-blue-600 font-medium">+ {c.carePlan.medications.length} loại Thuốc/TPBS</div>}
                            </div>
                          ) : <p className="text-sm italic text-muted-foreground">Chưa kê phác đồ</p>}
                       </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
        
        {/* TAB NHẬT KÝ */}
        <TabsContent value="daily_logs" className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-muted/20 p-4 rounded-lg border">
            <div>
              <h3 className="font-bold text-lg">Tổng quan Dinh dưỡng</h3>
              <p className="text-sm text-muted-foreground">Thống kê trung bình dựa trên khoảng thời gian lọc</p>
            </div>
            <div className="flex items-center gap-2">
               <span className="text-sm font-medium mr-2">Lọc theo:</span>
               <div className="flex bg-muted p-1 rounded-md">
                 <button onClick={() => setLogFilter("7")} className={`px-3 py-1.5 text-sm rounded-sm font-medium transition-colors ${logFilter === "7" ? 'bg-background shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}>7 Ngày</button>
                 <button onClick={() => setLogFilter("14")} className={`px-3 py-1.5 text-sm rounded-sm font-medium transition-colors ${logFilter === "14" ? 'bg-background shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}>2 Tuần</button>
                 <button onClick={() => setLogFilter("30")} className={`px-3 py-1.5 text-sm rounded-sm font-medium transition-colors ${logFilter === "30" ? 'bg-background shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}>30 Ngày</button>
               </div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            <Card className="col-span-2 lg:col-span-1">
              <CardContent className="p-4 flex flex-col justify-center text-center h-full">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Calo TB / ngày</p>
                <p className="text-2xl font-bold">{avgCal} <span className="text-sm font-normal text-muted-foreground">kcal</span></p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex flex-col justify-center text-center">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Protein (P)</p>
                <div className="text-2xl font-bold text-blue-600">{avgPro} <span className="text-sm font-normal text-muted-foreground">g</span></div>
                <div className="text-[10px] text-muted-foreground mt-1">~{Math.round((avgPro * 4 / avgCal) * 100)}% tổng Calo</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex flex-col justify-center text-center">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Lipid (L)</p>
                <div className="text-2xl font-bold text-yellow-600">{avgFat} <span className="text-sm font-normal text-muted-foreground">g</span></div>
                <div className="text-[10px] text-muted-foreground mt-1">~{Math.round((avgFat * 9 / avgCal) * 100)}% tổng Calo</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex flex-col justify-center text-center">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Glucid (G)</p>
                <div className="text-2xl font-bold text-green-600">{avgCarb} <span className="text-sm font-normal text-muted-foreground">g</span></div>
                <div className="text-[10px] text-muted-foreground mt-1">~{Math.round((avgCarb * 4 / avgCal) * 100)}% tổng Calo</div>
              </CardContent>
            </Card>
            <Card className="col-span-2 lg:col-span-1 border-primary/50 bg-primary/5">
              <CardContent className="p-4 flex flex-col justify-center text-center h-full">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Tỷ lệ P:L:G (Thực tế)</p>
                <p className="text-lg font-bold text-primary">{Math.round((avgPro * 4 / avgCal) * 100)} : {Math.round((avgFat * 9 / avgCal) * 100)} : {Math.round((avgCarb * 4 / avgCal) * 100)}</p>
              </CardContent>
            </Card>
          </div>

          <Card>
          <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-500" />
                Tỉ lệ Macro theo thời gian ({logFilter} ngày)
              </CardTitle>
            </CardHeader>
            <CardContent>
               <div className="h-[250px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={recentLogs} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis dataKey="date" tickFormatter={(t) => t.substring(8)} tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} cursor={{fill: 'transparent'}}/>
                      <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                      <Bar dataKey="protein" name="Protein" stackId="a" fill="#3B82F6" radius={[0, 0, 4, 4]} />
                      <Bar dataKey="fat" name="Fat" stackId="a" fill="#EAB308" />
                      <Bar dataKey="carb" name="Carb" stackId="a" fill="#16A34A" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
               </div>
            </CardContent>
          </Card>

          {/* Detailed Daily Feed Segment */}
          <Card className="mt-8 border-t-2 border-t-blue-500">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl">Nhật ký Chi tiết</CardTitle>
            </CardHeader>
            <CardContent className="space-y-8 pt-4">
              {recentLogs.slice().reverse().filter(log => log.meals || log.medications || log.exercises).map((log, index) => {
                const dayTotalCal = log.meals ? log.meals.reduce((sum, m) => sum + m.calories, 0) : log.totalCalories;
                const dayP = log.meals ? log.meals.reduce((sum, m) => sum + m.protein, 0) : log.protein;
                const dayF = log.meals ? log.meals.reduce((sum, m) => sum + m.fat, 0) : log.fat;
                const dayC = log.meals ? log.meals.reduce((sum, m) => sum + m.carb, 0) : log.carb;
                const dayPRatio = dayTotalCal > 0 ? Math.round((dayP * 4 / dayTotalCal) * 100) : 0;
                const dayFRatio = dayTotalCal > 0 ? Math.round((dayF * 9 / dayTotalCal) * 100) : 0;
                const dayCRatio = dayTotalCal > 0 ? Math.round((dayC * 4 / dayTotalCal) * 100) : 0;

                return (
                <div key={index} className="border-l-2 border-primary/20 pl-6 pb-6 relative">
                  <div className="absolute w-4 h-4 rounded-full bg-primary -left-[9px] top-0 border-4 border-background" />
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                    <h4 className="font-bold text-lg text-primary">Ngày {log.date.substring(8)}/{log.date.substring(5,7)}</h4>
                    <div className="flex bg-muted/30 rounded-full px-3 py-1 items-center divide-x text-xs font-medium">
                       <div className="pr-2"><span className="text-muted-foreground mr-1">Calo:</span>{dayTotalCal}</div>
                       <div className="px-2"><span className="text-muted-foreground mr-1">P:</span>{dayPRatio}%</div>
                       <div className="px-2"><span className="text-muted-foreground mr-1">L:</span>{dayFRatio}%</div>
                       <div className="pl-2"><span className="text-muted-foreground mr-1">G:</span>{dayCRatio}%</div>
                    </div>
                  </div>
                  
                  <div className="space-y-8">
                    {/* Meals Feed */}
                    {log.meals && log.meals.length > 0 && (
                      <div>
                        <h5 className="font-medium text-muted-foreground flex items-center gap-2 mb-3"><Utensils className="w-5 h-5 text-orange-500" /> Bữa ăn trong ngày</h5>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                          {log.meals.map((meal, mIdx) => (
                            <div key={mIdx} className="border rounded-xl overflow-hidden bg-card shadow-sm hover:shadow-md transition-shadow">
                              {meal.imageUrl && <img src={meal.imageUrl} alt={meal.foodName} className="w-full h-36 object-cover" />}
                              <div className="p-4">
                                <div className="flex justify-between items-start mb-2">
                                  <span className="font-semibold text-base line-clamp-1" title={meal.foodName}>{meal.foodName}</span>
                                  <Badge variant="secondary" className="text-[10px] shrink-0">{meal.time}</Badge>
                                </div>
                                <div className="text-xs text-muted-foreground grid grid-cols-4 gap-1 mt-3 text-center">
                                  <div className="bg-muted/30 rounded py-1.5"><div className="font-bold text-foreground text-sm">{meal.calories}</div><div className="text-[10px]">kcal</div></div>
                                  <div className="bg-blue-50 rounded py-1.5"><div className="font-bold text-blue-600 text-sm">{meal.protein}g</div><div className="text-[10px]">P</div></div>
                                  <div className="bg-yellow-50 rounded py-1.5"><div className="font-bold text-yellow-600 text-sm">{meal.fat}g</div><div className="text-[10px]">F</div></div>
                                  <div className="bg-green-50 rounded py-1.5"><div className="font-bold text-green-600 text-sm">{meal.carb}g</div><div className="text-[10px]">C</div></div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Medications Feed */}
                    {log.medications && log.medications.length > 0 && (
                      <div>
                        <h5 className="font-medium text-muted-foreground flex items-center gap-2 mb-3"><Pill className="w-5 h-5 text-purple-500" /> Uống thuốc & TPBS</h5>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                          {log.medications.map((med, mIdx) => (
                            <div key={mIdx} className="border rounded-xl p-3 flex items-center gap-4 bg-card shadow-sm">
                              <div className="w-14 h-14 rounded-lg bg-muted shrink-0 flex items-center justify-center overflow-hidden">
                                {med.imageUrl ? <img src={med.imageUrl} className="w-full h-full object-cover" /> : <Pill className="w-6 h-6 text-muted-foreground/50" />}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="font-semibold text-sm truncate" title={med.name}>{med.name}</div>
                                <div className="text-xs text-muted-foreground">{med.quantity} • {med.time}</div>
                                <div className="mt-1">
                                  {med.isTaken ? <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-none font-medium px-2 py-0">Đã uống</Badge> : <Badge variant="outline" className="text-orange-600 border-orange-200 bg-orange-50 font-medium px-2 py-0">Chưa xác nhận</Badge>}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Exercises Feed */}
                    {log.exercises && log.exercises.length > 0 && (
                      <div>
                        <h5 className="font-medium text-muted-foreground flex items-center gap-2 mb-3"><Dumbbell className="w-5 h-5 text-blue-500" /> Vận động</h5>
                        <div className="flex flex-wrap gap-3">
                          {log.exercises.map((ex, mIdx) => (
                            <div key={mIdx} className="border rounded-xl p-3 flex items-center gap-4 bg-card shadow-sm flex-1 min-w-[200px] max-w-sm">
                              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                                <span className="text-2xl mt-1">🏃‍♂️</span>
                              </div>
                              <div>
                                <div className="font-semibold text-sm">{ex.type}</div>
                                <div className="text-xs text-muted-foreground mt-0.5">
                                  <span>{ex.durationMinutes} phút</span> • <span className="font-bold text-blue-600">{ex.caloriesBurned} kcal</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                );
              })}
              
              {/* Empty state specifically for logs array if missing */}
              {recentLogs.filter(log => log.meals || log.medications || log.exercises).length === 0 && (
                 <div className="text-center p-12 border-2 border-dashed rounded-xl bg-muted/10">
                    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                      <FileText className="w-8 h-8 text-muted-foreground/50" />
                    </div>
                    <h3 className="text-lg font-medium text-foreground mb-1">Chưa có nhật ký sinh hoạt</h3>
                    <p className="text-sm text-muted-foreground">Bệnh nhân chưa đồng bộ dữ liệu nhật ký chi tiết nào trong 10 ngày qua.</p>
                 </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

      </Tabs>
    </div>
  );
}
