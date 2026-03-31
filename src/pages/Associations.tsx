import React from "react";
import { Link as LinkIcon, Plus, ArrowRight, Search, Filter, MoreVertical, Trash2, Edit, CheckCircle2, AlertCircle, Users, Gift } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const associations = [
  { id: "ASC-001", group: "Alunos Ensino Médio", benefit: "Plano de Saúde Platinum", status: "Ativo", date: "12/01/2024", users: 412 },
  { id: "ASC-002", group: "Professores Regentes", benefit: "Auxílio Pós-Graduação", status: "Ativo", date: "05/02/2024", users: 85 },
  { id: "ASC-003", group: "Alunos Ensino Médio", benefit: "Clube de Vantagens Lazer", status: "Pendente", date: "18/03/2024", users: 412 },
  { id: "ASC-004", group: "Administrativo Unidade I", benefit: "Seguro de Vida Individual", status: "Inativo", date: "22/04/2024", users: 12 },
];

export default function Associations() {
  return (
    <div className="space-y-10">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-extrabold text-foreground tracking-tight leading-none mb-2">
            Associação de Benefícios
          </h2>
          <p className="text-muted-foreground text-lg">
            Vincule benefícios específicos a grupos de usuários e gerencie as permissões de acesso.
          </p>
        </div>
        <Button className="bg-primary text-primary-foreground px-6 py-6 rounded-lg font-semibold flex items-center gap-2 hover:bg-primary/90 transition-all shadow-md active:scale-95 duration-150">
          <Plus className="w-5 h-5" />
          Nova Associação
        </Button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm bg-card rounded-3xl p-8">
          <CardHeader className="p-0 mb-8">
            <CardTitle className="text-xl font-bold flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-container text-primary flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              Selecionar Grupo
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 space-y-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input placeholder="Buscar grupo..." className="pl-10 bg-muted/50 border-none rounded-xl" />
            </div>
            <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              {["Alunos Ensino Médio", "Professores Regentes", "Administrativo Unidade I", "Suporte Técnico TI", "Coordenação Pedagógica"].map((group, i) => (
                <div key={i} className={cn(
                  "p-4 rounded-xl border-2 transition-all cursor-pointer flex justify-between items-center group",
                  i === 0 ? "border-primary bg-primary/5" : "border-transparent bg-muted/30 hover:bg-muted/50"
                )}>
                  <span className={cn("font-bold", i === 0 ? "text-primary" : "text-slate-600")}>{group}</span>
                  {i === 0 && <CheckCircle2 className="w-5 h-5 text-primary" />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-card rounded-3xl p-8">
          <CardHeader className="p-0 mb-8">
            <CardTitle className="text-xl font-bold flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-tertiary-container text-tertiary flex items-center justify-center">
                <Gift className="w-5 h-5" />
              </div>
              Selecionar Benefícios
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 space-y-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input placeholder="Buscar benefício..." className="pl-10 bg-muted/50 border-none rounded-xl" />
            </div>
            <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              {["Plano de Saúde Platinum", "Auxílio Pós-Graduação", "Clube de Vantagens Lazer", "Seguro de Vida Individual", "Vale Refeição Premium"].map((benefit, i) => (
                <div key={i} className="p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-all cursor-pointer flex justify-between items-center group">
                  <span className="font-bold text-slate-600">{benefit}</span>
                  <Plus className="w-5 h-5 text-slate-300 group-hover:text-primary transition-colors" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm bg-card rounded-3xl overflow-hidden">
        <CardHeader className="px-8 py-6 border-b border-slate-100 flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-bold">Associações Ativas</CardTitle>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="rounded-lg text-xs font-bold">EXPORTAR CSV</Button>
          </div>
        </CardHeader>
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent border-slate-100">
              <TableHead className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">ID</TableHead>
              <TableHead className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Grupo</TableHead>
              <TableHead className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Benefício</TableHead>
              <TableHead className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-center">Usuários Impactados</TableHead>
              <TableHead className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-center">Status</TableHead>
              <TableHead className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {associations.map((assoc) => (
              <TableRow key={assoc.id} className="group hover:bg-muted/20 border-slate-50">
                <TableCell className="px-8 py-5 font-mono text-xs text-slate-400">{assoc.id}</TableCell>
                <TableCell className="px-8 py-5">
                  <p className="font-bold text-foreground">{assoc.group}</p>
                  <p className="text-[10px] text-slate-400">Criado em {assoc.date}</p>
                </TableCell>
                <TableCell className="px-8 py-5">
                  <Badge variant="secondary" className="bg-primary-container/30 text-primary font-bold text-[10px] px-2 py-1">
                    {assoc.benefit}
                  </Badge>
                </TableCell>
                <TableCell className="px-8 py-5 text-center">
                  <span className="text-sm font-bold text-slate-600">{assoc.users}</span>
                </TableCell>
                <TableCell className="px-8 py-5 text-center">
                  <Badge className={cn(
                    "text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter",
                    assoc.status === "Ativo" ? "bg-emerald-100 text-emerald-700" :
                    assoc.status === "Pendente" ? "bg-orange-100 text-orange-700" :
                    "bg-slate-100 text-slate-700"
                  )}>
                    {assoc.status}
                  </Badge>
                </TableCell>
                <TableCell className="px-8 py-5 text-right">
                  <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="icon" className="text-slate-400 hover:text-primary">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-slate-400 hover:text-destructive">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
