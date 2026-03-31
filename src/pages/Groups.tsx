import React from "react";
import { PlusCircle, Search, Bell, HelpCircle, Filter, Edit, Trash2, ChevronLeft, ChevronRight, TrendingUp, Shield, ArrowRight, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const groups = [
  { id: "AM", name: "Alunos Ensino Médio", desc: "Acesso completo à plataforma de estudos", users: 412, date: "12 de Jan, 2024", color: "bg-primary-container text-on-primary-container" },
  { id: "PR", name: "Professores Regentes", desc: "Gestão de turmas e lançamento de notas", users: 85, date: "05 de Fev, 2024", color: "bg-tertiary-container text-on-tertiary-container" },
  { id: "AD", name: "Administrativo Unidade I", desc: "Coordenação de infraestrutura e pessoal", users: 12, date: "18 de Mar, 2024", color: "bg-secondary-container text-on-secondary-container" },
  { id: "TI", name: "Suporte Técnico TI", desc: "Manutenção de sistemas e infra de rede", users: 8, date: "22 de Abr, 2024", color: "bg-slate-700 text-slate-100" },
];

export default function Groups() {
  return (
    <div className="space-y-10">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-extrabold text-foreground tracking-tight leading-none mb-2">
            Gestão de Grupos
          </h2>
          <p className="text-muted-foreground text-lg">
            Organize e controle o acesso de usuários por categorias hierárquicas.
          </p>
        </div>
        <Button className="bg-primary text-primary-foreground px-6 py-6 rounded-lg font-semibold flex items-center gap-2 hover:bg-primary/90 transition-all shadow-md active:scale-95 duration-150">
          <PlusCircle className="w-5 h-5" />
          Novo Grupo
        </Button>
      </header>

      <div className="grid grid-cols-12 gap-6 mb-8">
        <div className="col-span-12 lg:col-span-8 flex items-center gap-4">
          <div className="bg-card p-1 rounded-xl shadow-sm inline-flex border border-border">
            <Button size="sm" className="bg-primary text-primary-foreground font-bold rounded-lg">TODOS</Button>
            <Button size="sm" variant="ghost" className="text-slate-500 hover:text-primary font-semibold">ATIVOS</Button>
            <Button size="sm" variant="ghost" className="text-slate-500 hover:text-primary font-semibold">ARQUIVADOS</Button>
          </div>
          <Button variant="outline" className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-muted/50 border-transparent hover:border-muted-foreground/20 rounded-lg transition-all">
            <Filter className="w-4 h-4" />
            Filtros Avançados
          </Button>
        </div>
        <div className="col-span-12 lg:col-span-4 flex justify-end">
          <div className="flex items-center gap-6">
            <div className="text-right">
              <span className="block text-2xl font-bold text-foreground">24</span>
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Total de Grupos</span>
            </div>
            <div className="h-10 w-px bg-slate-200" />
            <div className="text-right">
              <span className="block text-2xl font-bold text-foreground">1,482</span>
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Total Usuários</span>
            </div>
          </div>
        </div>
      </div>

      <Card className="bg-muted/30 rounded-3xl overflow-hidden border-none shadow-sm">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow className="hover:bg-transparent border-slate-200/60">
              <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Nome do Grupo</th>
              <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-center">Usuários</th>
              <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Data de Criação</th>
              <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-right">Ações</th>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-slate-100">
            {groups.map((group) => (
              <TableRow key={group.id} className="group hover:bg-card transition-colors duration-200 border-none">
                <TableCell className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center font-bold", group.color)}>
                      {group.id}
                    </div>
                    <div>
                      <p className="font-bold text-foreground text-base">{group.name}</p>
                      <p className="text-xs text-slate-500">{group.desc}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="px-8 py-6 text-center">
                  <Badge variant="secondary" className="bg-muted px-3 py-1 rounded-full text-xs font-bold text-muted-foreground">
                    {group.users}
                  </Badge>
                </TableCell>
                <TableCell className="px-8 py-6">
                  <span className="text-sm font-medium text-slate-600">{group.date}</span>
                </TableCell>
                <TableCell className="px-8 py-6 text-right">
                  <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="icon" className="text-primary hover:bg-primary-container">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="px-8 py-5 bg-muted/20 flex justify-between items-center">
          <p className="text-xs text-slate-500 font-medium">Mostrando 4 de 24 grupos</p>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="text-slate-400">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button className="w-8 h-8 rounded-lg bg-primary text-primary-foreground text-xs font-bold">1</Button>
            <Button variant="ghost" className="w-8 h-8 rounded-lg hover:bg-muted text-foreground text-xs font-bold transition-colors">2</Button>
            <Button variant="ghost" className="w-8 h-8 rounded-lg hover:bg-muted text-foreground text-xs font-bold transition-colors">3</Button>
            <span className="px-2 text-slate-400">...</span>
            <Button variant="ghost" className="w-8 h-8 rounded-lg hover:bg-muted text-foreground text-xs font-bold transition-colors">6</Button>
            <Button variant="ghost" size="icon" className="text-slate-600">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-card p-8 rounded-3xl flex flex-col justify-between min-h-[220px] shadow-sm border-none">
          <div>
            <TrendingUp className="text-primary w-8 h-8 mb-4" />
            <h3 className="text-xl font-bold text-foreground mb-2">Crescimento de Grupos</h3>
            <p className="text-sm text-muted-foreground">Houve um aumento de 15% na criação de novos grupos de usuários neste trimestre.</p>
          </div>
          <Button variant="link" className="mt-4 p-0 h-auto self-start text-primary font-bold text-sm flex items-center gap-1">
            Ver relatório <ArrowRight className="w-4 h-4" />
          </Button>
        </Card>
        <Card className="bg-primary-container p-8 rounded-3xl flex flex-col justify-between min-h-[220px] shadow-sm border-none">
          <div>
            <Shield className="text-primary w-8 h-8 mb-4" />
            <h3 className="text-xl font-bold text-on-primary-container mb-2">Segurança Hierárquica</h3>
            <p className="text-sm text-on-primary-container/80">Sua estrutura está operando sob os novos protocolos de criptografia e auditoria.</p>
          </div>
          <div className="mt-4 p-3 bg-white/40 rounded-xl text-xs font-bold text-primary flex items-center justify-center">
            SISTEMA PROTEGIDO
          </div>
        </Card>
        <Card className="bg-muted p-8 rounded-3xl flex flex-col justify-between min-h-[220px] shadow-sm border-none">
          <div className="flex gap-2 mb-4">
            {[1, 2, 3].map((i) => (
              <img 
                key={i}
                src={`https://i.pravatar.cc/150?u=${i}`} 
                alt="Team member" 
                className={cn("w-8 h-8 rounded-full border border-white", i > 1 && "-ml-4")}
                referrerPolicy="no-referrer"
              />
            ))}
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground mb-2">Administradores Online</h3>
            <p className="text-sm text-muted-foreground">3 administradores estão revisando as permissões de grupos agora.</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
