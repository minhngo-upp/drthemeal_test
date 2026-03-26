"use client";

import { useState } from "react";

import { format } from "date-fns";
import { cases } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function RevisitPage() {
  const [filter, setFilter] = useState("due");


  const filtered = cases.filter(c => {
    if (!c.revisitDueDate) return false;
    
    // Fake logic for Scheduled status based on if "revisit" appointment type already exists for future date in cases.
    // Given the simple structure, let's just use status "revisit_due" vs any other.
    if (filter === "due") return c.status === "revisit_due";
    if (filter === "scheduled") return false; // Mock empty
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
         <div>
            <h2 className="text-2xl font-bold tracking-tight">Tái khám</h2>
            <p className="text-muted-foreground">Quản lý các bệnh nhân đã đến hạn đặt lịch tái khám.</p>
         </div>
      </div>

      <Tabs defaultValue="due" value={filter} onValueChange={setFilter}>
        <TabsList>
          <TabsTrigger value="due">Đến hạn ({cases.filter(c => c.status === "revisit_due").length})</TabsTrigger>
          <TabsTrigger value="scheduled">Đã đặt lịch</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="border rounded-md bg-card overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Bệnh nhân</TableHead>
              <TableHead>Khám cuối</TableHead>
              <TableHead>Ngày đến hạn tái khám</TableHead>
              <TableHead className="text-right">Hành động</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-8 text-muted-foreground text-sm">
                  {filter === "due" ? "Chưa có bệnh nhân nào cần hẹn tái khám" : "Không có lịch đã hẹn"}
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((c) => (
                <TableRow key={c.id} className="hover:bg-muted/50 transition-colors">
                  <TableCell>
                    <span className="font-medium">{c.patient.fullName}</span>
                  </TableCell>
                  <TableCell>
                    {format(new Date(c.appointmentDate), "dd/MM/yyyy")}
                  </TableCell>
                  <TableCell>
                    <span className="text-purple-700 font-medium font-bold">
                       {c.revisitDueDate ? format(new Date(c.revisitDueDate), "dd/MM/yyyy") : ""}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="sm">Đặt lịch ngay</Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

    </div>
  );
}
