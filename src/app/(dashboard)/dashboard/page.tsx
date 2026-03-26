"use client";

import Link from "next/link";
import { 
  ClipboardList, CheckCircle2, PhoneCall, RefreshCcw, 
  ChevronRight, CalendarClock
} from "lucide-react";
import { 
  Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter 
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { dashboardSummary, cases } from "@/lib/mock-data";
import { format, differenceInDays } from "date-fns";
import { vi } from "date-fns/locale";

function StatusBadge({ status }: { status: string }) {
  switch (status) {
    case "upcoming":
      return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100/80">Sắp khám</Badge>;
    case "consulted":
      return <Badge variant="secondary" className="bg-blue-100 text-blue-800 hover:bg-blue-100/80">Đã khám</Badge>;
    case "follow_up_needed":
      return <Badge variant="secondary" className="bg-orange-100 text-orange-800 hover:bg-orange-100/80">Cần F/U</Badge>;
    case "follow_up_done":
      return <Badge variant="secondary" className="bg-green-100 text-green-800 hover:bg-green-100/80">Đã F/U</Badge>;
    case "revisit_due":
      return <Badge variant="secondary" className="bg-purple-100 text-purple-800 hover:bg-purple-100/80">Tái khám</Badge>;
    case "closed":
      return <Badge variant="secondary" className="bg-gray-100 text-gray-800 hover:bg-gray-100/80">Hoàn tất</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}

export default function DashboardPage() {
  const today = new Date("2026-03-26T00:00:00"); // Mock target date

  // Filter cases for today
  const todayCasesList = cases
    .filter(c => c.appointmentDate.startsWith("2026-03-26"))
    .sort((a, b) => new Date(a.appointmentDate).getTime() - new Date(b.appointmentDate).getTime());

  const followUpQueue = cases.filter(c => c.status === "follow_up_needed" && c.followUpDueDate);
  const revisitQueue = cases.filter(c => c.status === "revisit_due" && c.revisitDueDate);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Xin chào, BS. Trí 👋</h2>
        <p className="text-muted-foreground">Tổng quan công việc hôm nay của bạn.</p>
      </div>

      {/* Stats Row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6 flex flex-row items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Ca hôm nay</p>
              <div className="text-3xl font-bold">{dashboardSummary.todayCases}</div>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <ClipboardList className="w-6 h-6 text-primary" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6 flex flex-row items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Đã khám</p>
              <div className="text-3xl font-bold">{dashboardSummary.consultedToday}</div>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex flex-row items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Cần follow-up</p>
              <div className={dashboardSummary.pendingFollowUps > 0 ? "text-3xl font-bold text-orange-600" : "text-3xl font-bold"}>
                {dashboardSummary.pendingFollowUps}
              </div>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <PhoneCall className="w-6 h-6 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex flex-row items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Tái khám đến hạn</p>
              <div className={dashboardSummary.dueRevisits > 0 ? "text-3xl font-bold text-purple-600" : "text-3xl font-bold"}>
                {dashboardSummary.dueRevisits}
              </div>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <RefreshCcw className="w-6 h-6 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Today's Appointments */}
        <Card className="md:col-span-2 flex flex-col h-[400px]">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <CalendarClock className="w-5 h-5 text-primary" />
                  Lịch khám hôm nay
                </CardTitle>
                <CardDescription>Danh sách ca hẹn ngày {format(today, "dd/MM/yyyy")}</CardDescription>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href="/patients">Xem danh sách</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <ScrollArea className="h-full">
              {todayCasesList.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">Không có ca khám nào hôm nay</div>
              ) : (
                <div className="divide-y divide-border border-t">
                  {todayCasesList.map((c) => (
                    <Link 
                      href={`/patients/${c.patient.id}?tab=consultations`} 
                      key={c.id}
                      className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="text-sm font-semibold w-12 text-center text-muted-foreground">
                          {format(new Date(c.appointmentDate), "HH:mm")}
                        </div>
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-semibold text-primary">
                          {c.patient.fullName.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{c.patient.fullName}</p>
                          <p className="text-xs text-muted-foreground truncate max-w-[200px]">
                            {c.appointmentType === "first_visit" ? "Khám lần đầu" : "Tái khám"} • {c.patient.phone}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <StatusBadge status={c.status} />
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Follow Up Queue */}
        <Card className="flex flex-col h-[400px]">
          <CardHeader className="pb-2 border-b">
            <CardTitle className="flex items-center gap-2 text-lg">
              <PhoneCall className="w-4 h-4 text-orange-500" />
              Cần theo dõi (F/U)
            </CardTitle>
            <CardDescription>Bệnh nhân chờ phản hồi</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <ScrollArea className="h-[300px]">
              {followUpQueue.length === 0 ? (
                <div className="p-6 text-center text-sm text-muted-foreground">Đã xử lý xong F/U</div>
              ) : (
                <div className="divide-y divide-border">
                  {followUpQueue.map(c => {
                    const daysOverdue = c.followUpDueDate ? differenceInDays(today, new Date(c.followUpDueDate)) : 0;
                    return (
                      <Link 
                        key={c.id} 
                        href={`/patients/${c.patient.id}?tab=consultations&fu=true`}
                        className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                      >
                        <div>
                          <p className="font-medium text-sm">{c.patient.fullName}</p>
                          <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                            <span>Deadline: {c.followUpDueDate ? format(new Date(c.followUpDueDate), "dd/MM") : ""}</span>
                          </div>
                        </div>
                        {daysOverdue > 0 ? (
                          <Badge variant="outline" className="text-destructive border-destructive bg-destructive/10">Quá hạn</Badge>
                        ) : daysOverdue === 0 ? (
                          <Badge variant="outline" className="text-orange-600 border-orange-200 bg-orange-50">Hôm nay</Badge>
                        ) : (
                          <Badge variant="outline">{Math.abs(daysOverdue)} ngày nữa</Badge>
                        )}
                      </Link>
                    )
                  })}
                </div>
              )}
            </ScrollArea>
          </CardContent>
          <CardFooter className="p-4 pt-0 border-t mt-auto text-center">
            <Button variant="ghost" className="w-full text-xs" asChild>
              <Link href="/follow-up">Xem tất cả F/U</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>

      {/* Due Revisits */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg flex items-center gap-2">
                <RefreshCcw className="w-5 h-5 text-purple-500" />
                Tái khám đến hạn
              </CardTitle>
              <CardDescription>Bệnh nhân cần hẹn lịch tái khám</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/revisit">Xem tất cả</Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {revisitQueue.length === 0 ? (
            <div className="text-center py-6 text-muted-foreground">Không có lịch tái khám nào đến hạn.</div>
          ) : (
            <div className="border rounded-md overflow-hidden">
              <table className="w-full text-sm text-left">
                <thead className="bg-muted text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 font-medium">Bệnh nhân</th>
                    <th className="px-4 py-3 font-medium">Lịch khám cuối</th>
                    <th className="px-4 py-3 font-medium">Ngày đến hạn</th>
                    <th className="px-4 py-3 font-medium text-right">Hành động</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {revisitQueue.map(c => (
                    <tr key={c.id} className="hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-3 font-medium">{c.patient.fullName}</td>
                      <td className="px-4 py-3">{format(new Date(c.appointmentDate), "dd/MM/yyyy", { locale: vi })}</td>
                      <td className="px-4 py-3 text-purple-700 font-medium">
                        {c.revisitDueDate ? format(new Date(c.revisitDueDate), "dd/MM/yyyy") : ""}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Button size="sm">Đặt lịch hẹn</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
