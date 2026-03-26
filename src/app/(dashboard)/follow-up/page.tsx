"use client";

import { useState } from "react";
import Link from "next/link";
import { format, differenceInDays } from "date-fns";
import { cases } from "@/lib/mock-data";

import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function FollowUpPage() {
  const [filter, setFilter] = useState("pending");
  const today = new Date("2026-03-26T00:00:00");

  const filtered = cases.filter(c => {
    if (!c.followUpDueDate) return false;
    if (filter === "all") return c.status !== "closed";
    return c.followUpStatus === filter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Cần theo dõi (Follow-up)</h2>
          <p className="text-muted-foreground">Chăm sóc khách hàng sau khi nhận phác đồ.</p>
        </div>
      </div>

      <Tabs defaultValue="pending" value={filter} onValueChange={setFilter}>
        <TabsList>
          <TabsTrigger value="pending">Chưa liên hệ</TabsTrigger>
          <TabsTrigger value="contacted">Đã liên hệ</TabsTrigger>
          <TabsTrigger value="needs_attention">Cần xử lý</TabsTrigger>
          <TabsTrigger value="completed">Hoàn tất</TabsTrigger>
          <TabsTrigger value="all">Tất cả</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="border rounded-md bg-card overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Bệnh nhân</TableHead>
              <TableHead>Ngày khám trước</TableHead>
              <TableHead>Hạn Follow-up</TableHead>
              <TableHead>Tình trạng</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                 <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">Không có ca follow-up phù hợp.</TableCell>
              </TableRow>
            ) : (
              filtered.map((c) => {
                const isOverdue = c.followUpDueDate && differenceInDays(today, new Date(c.followUpDueDate)) > 0;
                
                return (
                  <TableRow key={c.id} className="cursor-pointer hover:bg-muted/50 transition-colors">
                    <TableCell>
                      <Link href={`/patients/${c.patient.id}?tab=consultations&fu=true`} className="flex flex-col h-full justify-center">
                        <span className="font-medium text-foreground">{c.patient.fullName}</span>
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Link href={`/patients/${c.patient.id}?tab=consultations&fu=true`} className="flex flex-col h-full justify-center">
                        {format(new Date(c.appointmentDate), "dd/MM/yyyy")}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Link href={`/patients/${c.patient.id}?tab=consultations&fu=true`} className="flex flex-col h-full justify-center">
                         <span className={isOverdue && c.followUpStatus !== "completed" ? "text-destructive font-medium font-bold" : ""}>
                           {c.followUpDueDate ? format(new Date(c.followUpDueDate), "dd/MM/yyyy") : ""}
                         </span>
                         {isOverdue && c.followUpStatus !== "completed" && <span className="text-xs text-destructive"> (Quá hạn)</span>}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Link href={`/patients/${c.patient.id}?tab=consultations&fu=true`} className="flex flex-col h-full justify-center max-w-min">
                        {c.followUpStatus === "pending" && <Badge variant="outline" className="bg-yellow-50 text-yellow-700">Chưa liên hệ</Badge>}
                        {c.followUpStatus === "contacted" && <Badge variant="outline" className="bg-blue-50 text-blue-700">Đã liên hệ</Badge>}
                        {c.followUpStatus === "needs_attention" && <Badge variant="outline" className="bg-orange-50 text-orange-700">Cần F/U thêm</Badge>}
                        {c.followUpStatus === "completed" && <Badge variant="outline" className="bg-green-50 text-green-700">Hoàn tất</Badge>}
                      </Link>
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
