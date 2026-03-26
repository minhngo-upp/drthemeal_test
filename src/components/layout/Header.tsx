import { Bell, Menu, UserCircle } from "lucide-react";
import { doctor } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onToggleSidebar: () => void;
}

export function Header({ onToggleSidebar }: HeaderProps) {
  return (
    <header className="h-16 border-b bg-background flex items-center justify-between px-6 shrink-0 z-10 sticky top-0">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onToggleSidebar} className="md:hidden">
          <Menu className="w-5 h-5" />
        </Button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">M</span>
          </div>
          <span className="font-semibold text-lg hidden md:block tracking-tight text-foreground">
            TheMeal Doctor
          </span>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full"></span>
        </Button>
        
        <div className="flex items-center gap-2 text-sm font-medium cursor-pointer hover:bg-accent hover:text-accent-foreground p-1.5 rounded-md transition-colors">
          <UserCircle className="w-6 h-6 text-muted-foreground" />
          <span className="hidden sm:inline">{doctor.fullName}</span>
        </div>
      </div>
    </header>
  );
}
