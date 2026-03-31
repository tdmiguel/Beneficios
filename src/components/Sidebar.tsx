import React from "react";
import { LayoutDashboard, Gift, Users, Link as LinkIcon, User, Settings, LogOut, Layout } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: Gift, label: "Gestão de Benefícios", path: "/benefits" },
  { icon: Users, label: "Gestão de Grupos", path: "/groups" },
  { icon: LinkIcon, label: "Associação", path: "/associations" },
  { icon: User, label: "Usuários", path: "/users" },
];

const bottomItems = [
  { icon: Settings, label: "Configurações", path: "/settings" },
  { icon: LogOut, label: "Sair", path: "/logout", className: "text-destructive hover:bg-destructive/10" },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 bg-slate-200 dark:bg-slate-900 flex flex-col py-6 z-50 border-r-0">
      <div className="px-6 mb-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
            <Layout className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#003366] dark:text-white tracking-tight leading-tight">
              Arquiteto de Dados
            </h1>
            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">
              Painel Administrativo
            </p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all scale-95 active:duration-150 text-sm font-medium",
                isActive
                  ? "bg-primary-container text-primary border-l-2 border-primary"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-300 dark:hover:bg-slate-800"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="px-4 space-y-1 mt-auto pt-6 border-t border-slate-300/30">
        {bottomItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg transition-all scale-95 active:duration-150 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-300 dark:hover:bg-slate-800",
              item.className
            )}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
    </aside>
  );
}
