"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { doctor } from "@/lib/mock-data";

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Cài đặt</h2>
        <p className="text-muted-foreground">Quản lý hồ sơ bác sĩ và tài khoản đăng nhập.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Hồ sơ phòng khám</CardTitle>
          <CardDescription>
             Thông tin chung của bác sĩ được hiển thị cho bệnh nhân.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
           <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                 <Label>Họ và tên</Label>
                 <Input defaultValue={doctor.fullName} readOnly className="bg-muted/50" />
              </div>
              <div className="space-y-2">
                 <Label>Chuyên khoa</Label>
                 <Input defaultValue={doctor.specialization} readOnly className="bg-muted/50" />
              </div>
              <div className="space-y-2 md:col-span-2">
                 <Label>Đơn vị công tác / Tên phòng khám</Label>
                 <Input defaultValue={doctor.clinicName} readOnly className="bg-muted/50" />
              </div>
           </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tài khoản & Bảo mật</CardTitle>
          <CardDescription>
             Quản lý email, mật khẩu đăng nhập ứng dụng.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
           <div className="space-y-2 max-w-sm">
               <Label>Email đăng nhập</Label>
               <Input defaultValue={doctor.email} readOnly className="bg-muted/50" />
           </div>
           
           <Separator className="my-4" />
           
           <div className="space-y-4 max-w-sm">
               <h4 className="font-medium text-sm">Đổi mật khẩu</h4>
               <div className="space-y-2">
                 <Label>Mật khẩu hiện tại</Label>
                 <Input type="password" placeholder="••••••••" />
               </div>
               <div className="space-y-2">
                 <Label>Mật khẩu mới</Label>
                 <Input type="password" />
               </div>
               <div className="space-y-2">
                 <Label>Nhập lại mật khẩu mới</Label>
                 <Input type="password" />
               </div>
               <Button disabled>Cập nhật mật khẩu</Button>
               <p className="text-xs text-muted-foreground mt-2">Trong chế độ Prototype, chức năng này chưa hoạt động.</p>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
