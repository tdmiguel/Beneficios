import React from "react";
import { Verified, Users, ClipboardList, BarChart3, Plus, Filter, Download, MoreVertical, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { cn } from "@/lib/utils";

const stats = [
  {
    label: "Benefícios Ativos",
    value: "1,284",
    change: "+12%",
    icon: Verified,
    color: "bg-primary-container text-primary",
    trend: "up",
  },
  {
    label: "Usuários Cadastrados",
    value: "8,522",
    change: "+5.4%",
    icon: Users,
    color: "bg-secondary-container text-secondary",
    trend: "up",
  },
  {
    label: "Solicitações Pendentes",
    value: "142",
    change: "24 urgentes",
    icon: ClipboardList,
    color: "bg-tertiary-container text-tertiary",
    trend: "alert",
  },
  {
    label: "Atividade Administrativa",
    value: "98.2%",
    change: "Tempo Real",
    icon: BarChart3,
    color: "bg-muted text-muted-foreground",
    trend: "neutral",
  },
];

const chartData = [
  { name: "Saúde e Bem-estar", value: 45, color: "#3a5f94" },
  { name: "Educação", value: 30, color: "#5d5d78" },
  { name: "Alimentação", value: 15, color: "#d5e3fc" },
  { name: "Outros", value: 10, color: "#e8eff3" },
];

const recentActivity = [
  {
    user: "Ricardo Mendes",
    role: "Gestor Financeiro",
    action: "Aprovação de Reembolso",
    status: "Concluído",
    date: "Hoje, 14:20",
    initials: "RM",
    color: "bg-secondary-container text-secondary",
  },
  {
    user: "Ana Silva",
    role: "Analista de RH",
    action: "Atualização de Cadastro",
    status: "Em Revisão",
    date: "Hoje, 10:45",
    initials: "AS",
    color: "bg-primary-container text-primary",
  },
  {
    user: "Bruno Costa",
    role: "Suporte TI",
    action: "Nova Associação Gerada",
    status: "Concluído",
    date: "Ontem, 18:30",
    initials: "BC",
    color: "bg-tertiary-container text-tertiary",
  },
  {
    user: "Lúcia Ferreira",
    role: "Administradora",
    action: "Erro de Sincronização",
    status: "Falha",
    date: "Ontem, 16:15",
    initials: "LF",
    color: "bg-destructive/20 text-destructive",
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-10">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-extrabold text-foreground tracking-tight leading-none mb-2">
            Visão Geral
          </h2>
          <p className="text-slate-500 font-medium">
            Bem-vindo ao centro de comando da sua arquitetura de dados.
          </p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-6 rounded-lg font-semibold flex items-center gap-2 transition-all shadow-md active:scale-95">
          <Plus className="w-5 h-5" />
          Novo Benefício
        </Button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-none shadow-sm hover:scale-[1.02] transition-transform cursor-default">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className={cn("p-3 rounded-xl", stat.color)}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <Badge variant="secondary" className={cn(
                  "text-xs font-bold px-2 py-1 rounded",
                  stat.trend === "up" ? "text-emerald-600 bg-emerald-50" : 
                  stat.trend === "alert" ? "text-destructive bg-destructive/10" : 
                  "text-slate-500 bg-slate-100"
                )}>
                  {stat.change}
                </Badge>
              </div>
              <h3 className="text-slate-500 text-sm font-medium mb-1 uppercase tracking-wider">
                {stat.label}
              </h3>
              <p className="text-3xl font-extrabold text-foreground">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-8">
            <CardTitle className="text-lg font-bold text-foreground tracking-tight">
              Categorias de Benefícios
            </CardTitle>
            <Button variant="link" className="text-primary text-sm font-semibold p-0 h-auto">
              Ver Detalhes
            </Button>
          </CardHeader>
          <CardContent>
            <div className="h-48 relative mb-8">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-foreground">5</span>
                <span className="text-[10px] uppercase text-slate-400 font-bold">Grupos</span>
              </div>
            </div>
            <div className="space-y-4">
              {chartData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm font-medium text-slate-600">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold text-foreground">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-8">
            <CardTitle className="text-lg font-bold text-foreground tracking-tight">
              Atividades Administrativas Recentes
            </CardTitle>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="text-slate-500">
                <Filter className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-slate-500">
                <Download className="w-5 h-5" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-slate-100">
                  <TableHead className="font-bold text-xs uppercase tracking-widest text-slate-400">Usuário</TableHead>
                  <TableHead className="font-bold text-xs uppercase tracking-widest text-slate-400">Ação</TableHead>
                  <TableHead className="font-bold text-xs uppercase tracking-widest text-slate-400">Status</TableHead>
                  <TableHead className="font-bold text-xs uppercase tracking-widest text-slate-400">Data</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentActivity.map((activity, i) => (
                  <TableRow key={i} className="group hover:bg-muted/50 border-slate-50">
                    <TableCell className="py-4">
                      <div className="flex items-center gap-3">
                        <div className={cn("w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs", activity.color)}>
                          {activity.initials}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-foreground">{activity.user}</p>
                          <p className="text-[10px] text-slate-500">{activity.role}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      <p className="text-sm font-medium text-slate-600">{activity.action}</p>
                    </TableCell>
                    <TableCell className="py-4">
                      <Badge variant="secondary" className={cn(
                        "text-[10px] font-extrabold uppercase px-2 py-1",
                        activity.status === "Concluído" ? "bg-emerald-50 text-emerald-700" :
                        activity.status === "Em Revisão" ? "bg-blue-50 text-blue-700" :
                        "bg-destructive/10 text-destructive"
                      )}>
                        {activity.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="py-4">
                      <p className="text-sm text-slate-500">{activity.date}</p>
                    </TableCell>
                    <TableCell className="py-4 text-right">
                      <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 text-slate-400">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="mt-8 pt-6 border-t border-slate-50 flex justify-center">
              <Button variant="link" className="text-sm font-bold text-primary hover:text-primary/80 flex items-center gap-1 transition-colors">
                Ver histórico completo
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-muted rounded-xl p-6 flex items-center gap-6">
          <div className="flex-1">
            <h4 className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-1">Status do Servidor</h4>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-xs font-semibold text-emerald-600">Operando com 99.9% de Uptime</p>
            </div>
          </div>
          <div className="h-8 w-[100px] flex items-end gap-[2px]">
            {[30, 45, 35, 60, 80, 100].map((h, i) => (
              <div key={i} className={cn("w-full transition-all", i === 5 ? "bg-primary" : "bg-primary/20")} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
        <div className="bg-muted rounded-xl p-6 flex items-center gap-6">
          <div className="flex-1">
            <h4 className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-1">Último Backup</h4>
            <p className="text-xs font-semibold text-slate-500">Realizado há 42 minutos por Sistema Automático</p>
          </div>
          <Button variant="secondary" size="sm" className="bg-white hover:bg-slate-50 text-primary font-bold text-xs">
            Gerar Agora
          </Button>
        </div>
      </section>
    </div>
  );
}
