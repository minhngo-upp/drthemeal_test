"use client";

import { useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { Search } from "lucide-react";
import { patients, cases } from "@/lib/mock-data";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function PatientsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPatients = patients.filter(p => {
    if (searchQuery && !p.fullName.toLowerCase().includes(searchQuery.toLowerCase()) && !p.phone.includes(searchQuery)) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Hồ sơ bệnh nhân</h2>
          <p className="text-muted-foreground">Quản lý danh sách bệnh nhân và lịch sử điều trị.</p>
        </div>
        
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            type="search" 
            placeholder="Tìm theo tên hoặc số điện thoại..." 
            className="pl-8" 
            value={searchQuery}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="border rounded-md bg-card overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Bệnh nhân</TableHead>
              <TableHead>Tuổi / Giới</TableHead>
              <TableHead>Mục tiêu</TableHead>
              <TableHead>BMI</TableHead>
              <TableHead>Ca khám gần nhất</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPatients.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                  Không tìm thấy bệnh nhân nào.
                </TableCell>
              </TableRow>
            ) : (
              filteredPatients.map((p) => {
                const patientCases = cases.filter(c => c.patient.id === p.id).sort((a,b) => new Date(b.appointmentDate).getTime() - new Date(a.appointmentDate).getTime());
                const lastCase = patientCases[0];

                return (
                  <TableRow 
                    key={p.id} 
                    className="cursor-pointer hover:bg-muted/50 transition-colors"
                  >
                    <TableCell>
                      <Link href={`/patients/${p.id}`} className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                          {p.fullName.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-foreground">{p.fullName}</div>
                          <div className="text-xs text-muted-foreground">{p.phone}</div>
                        </div>
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Link href={`/patients/${p.id}`} className="flex flex-col h-full justify-center">
                        <div className="text-foreground">{p.age}</div>
                        <div className="text-xs text-muted-foreground">{p.gender === "male" ? "Nam" : "Nữ"}</div>
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Link href={`/patients/${p.id}`} className="flex flex-col h-full justify-center text-sm font-medium">
                        {p.healthGoal}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Link href={`/patients/${p.id}`} className="flex flex-col h-full justify-center">
                        <div>
                          <Badge variant="outline" className={p.bmi >= 25 ? "text-orange-600 border-orange-200 bg-orange-50" : "text-green-600 border-green-200 bg-green-50"}>
                            {p.bmi}
                          </Badge>
                        </div>
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Link href={`/patients/${p.id}`} className="flex flex-col h-full justify-center">
                        {lastCase ? (
                          <>
                            <div className="text-sm font-medium">{format(new Date(lastCase.appointmentDate), "dd/MM/yyyy")}</div>
                            <div className="text-xs text-muted-foreground">
                              {lastCase.appointmentType === "first_visit" ? "Khám lần đầu" : "Tái khám"}
                            </div>
                          </>
                        ) : (
                          <span className="text-sm text-muted-foreground">Chưa có</span>
                        )}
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
