import React from "react";
import { User, Search, Filter, MoreVertical, Mail, Phone, Calendar, Shield, CheckCircle2, XCircle, ArrowUpRight, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const users = [
  { id: "USR-001", name: "Thiago Miguel", email: "thiago.miguel@billingpay.com.br", group: "Administrador", status: "Ativo", lastLogin: "Há 10 min", avatar: "TM" },
  { id: "USR-002", name: "Mariana Souza", email: "mariana.souza@empresa.com", group: "Gestor Financeiro", status: "Ativo", lastLogin: "Há 2 horas", avatar: "MS" },
  { id: "USR-003", name: "Carlos Alberto", email: "carlos.alberto@escola.br", group: "Professor", status: "Inativo", lastLogin: "Há 3 dias", avatar: "CA" },
  { id: "USR-004", name: "Juliana Lima", email: "juliana.lima@aluno.com", group: "Aluno", status: "Pendente", lastLogin: "Nunca", avatar: "JL" },
  { id: "USR-005", name: "Roberto Dias", email: "roberto.dias@suporte.net", group: "TI", status: "Ativo", lastLogin: "Ontem", avatar: "RD" },
];

export default function UsersPage() {
  return (
    <div className="space-y-10">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-extrabold text-foreground tracking-tight leading-none mb-2">
            Gestão de Usuários
          </h2>
          <p className="text-muted-foreground text-lg">
            Controle o acesso, perfis e atividades de todos os usuários do sistema.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="px-6 py-6 rounded-lg font-semibold flex items-center gap-2 border-slate-200 hover:bg-slate-50 transition-all">
            <Download className="w-5 h-5" />
            Exportar
          </Button>
          <Button className="bg-primary text-primary-foreground px-6 py-6 rounded-lg font-semibold flex items-center gap-2 hover:bg-primary/90 transition-all shadow-md active:scale-95 duration-150">
            <User className="w-5 h-5" />
            Novo Usuário
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm bg-primary text-primary-foreground p-6 rounded-3xl relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-primary-foreground/70 text-xs font-bold uppercase tracking-widest mb-1">Total de Usuários</p>
            <h3 className="text-4xl font-black mb-4">8,522</h3>
            <div className="flex items-center gap-2 text-xs font-bold bg-white/20 w-fit px-3 py-1 rounded-full">
              <ArrowUpRight className="w-3 h-3" />
              +5.4% ESTE MÊS
            </div>
          </div>
          <User className="absolute -right-4 -bottom-4 w-32 h-32 text-white/10" />
        </Card>
        <Card className="border-none shadow-sm bg-card p-6 rounded-3xl flex flex-col justify-between">
          <div>
            <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest mb-1">Usuários Ativos</p>
            <h3 className="text-4xl font-black text-foreground">7,104</h3>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden mt-4">
            <div className="h-full bg-emerald-500 w-[83%]" />
          </div>
          <p className="text-[10px] text-muted-foreground mt-2 font-bold uppercase tracking-tighter">83% da base total</p>
        </Card>
        <Card className="border-none shadow-sm bg-card p-6 rounded-3xl flex flex-col justify-between">
          <div>
            <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest mb-1">Novos Cadastros</p>
            <h3 className="text-4xl font-black text-foreground">128</h3>
          </div>
          <div className="flex -space-x-3 mt-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <Avatar key={i} className="w-8 h-8 border-2 border-card">
                <AvatarImage src={`https://i.pravatar.cc/150?u=${i}`} />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            ))}
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold text-muted-foreground border-2 border-card">
              +123
            </div>
          </div>
          <p className="text-[10px] text-muted-foreground mt-2 font-bold uppercase tracking-tighter">Últimas 24 horas</p>
        </Card>
      </div>

      <div className="bg-card rounded-3xl shadow-sm border-none overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex flex-wrap gap-4 items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input placeholder="Buscar por nome, email ou ID..." className="pl-10 bg-muted/50 border-none rounded-xl" />
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="rounded-xl border-slate-100 flex items-center gap-2 text-sm font-semibold text-slate-600">
              <Filter className="w-4 h-4" />
              Filtros
            </Button>
            <Button variant="outline" className="rounded-xl border-slate-100 flex items-center gap-2 text-sm font-semibold text-slate-600">
              <Shield className="w-4 h-4" />
              Permissões
            </Button>
          </div>
        </div>
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent border-slate-100">
              <TableHead className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Usuário</TableHead>
              <TableHead className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Grupo / Perfil</TableHead>
              <TableHead className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Último Acesso</TableHead>
              <TableHead className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-center">Status</TableHead>
              <TableHead className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id} className="group hover:bg-muted/20 border-slate-50">
                <TableCell className="px-8 py-5">
                  <div className="flex items-center gap-4">
                    <Avatar className="w-10 h-10 ring-2 ring-primary/5">
                      <AvatarFallback className="bg-primary-container text-primary font-bold text-xs">{user.avatar}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-bold text-foreground">{user.name}</p>
                      <p className="text-xs text-slate-400">{user.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="px-8 py-5">
                  <Badge variant="secondary" className="bg-slate-100 text-slate-600 font-bold text-[10px] px-2 py-1">
                    {user.group}
                  </Badge>
                </TableCell>
                <TableCell className="px-8 py-5">
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Calendar className="w-3 h-3" />
                    {user.lastLogin}
                  </div>
                </TableCell>
                <TableCell className="px-8 py-5 text-center">
                  <div className="flex justify-center">
                    {user.status === "Ativo" ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    ) : user.status === "Pendente" ? (
                      <div className="w-5 h-5 rounded-full border-2 border-orange-400 border-t-transparent animate-spin" />
                    ) : (
                      <XCircle className="w-5 h-5 text-slate-300" />
                    )}
                  </div>
                </TableCell>
                <TableCell className="px-8 py-5 text-right">
                  <Button variant="ghost" size="icon" className="text-slate-400 hover:text-primary opacity-0 group-hover:opacity-100 transition-all">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="px-8 py-6 border-t border-slate-50 flex justify-between items-center bg-muted/10">
          <p className="text-xs text-slate-400 font-medium">Página 1 de 172</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="rounded-lg text-xs font-bold border-slate-200">ANTERIOR</Button>
            <Button variant="outline" size="sm" className="rounded-lg text-xs font-bold border-slate-200">PRÓXIMA</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
