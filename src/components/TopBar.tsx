import React from "react";
import { Search, Bell, HelpCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function TopBar() {
  return (
    <header className="fixed top-0 right-0 w-[calc(100%-16rem)] h-16 z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md flex justify-between items-center px-8 border-b border-slate-100 dark:border-slate-800 shadow-sm dark:shadow-none">
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div className="relative w-full group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
          <Input
            className="w-full bg-muted border-none rounded-lg pl-10 pr-4 py-2 text-sm focus-visible:ring-2 focus-visible:ring-primary/20 transition-all placeholder:text-slate-500"
            placeholder="Buscar por benefícios ou usuários..."
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 flex items-center justify-center rounded-full text-slate-500 hover:bg-muted transition-all">
            <Bell className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-full text-slate-500 hover:bg-muted transition-all">
            <HelpCircle className="w-5 h-5" />
          </button>
        </div>
        <div className="h-8 w-[1px] bg-slate-200" />
        <div className="flex items-center gap-3 pl-2">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-foreground">Admin Principal</p>
            <p className="text-[10px] text-slate-500 uppercase tracking-tighter">
              Gestor de Sistemas
            </p>
          </div>
          <Avatar className="w-10 h-10 ring-2 ring-primary/10">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>AP</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
