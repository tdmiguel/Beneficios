import React from "react";
import { Plus, Search, Bell, HelpCircle, Package, CreditCard, LayoutGrid, Hourglass, Filter, Calendar as CalendarIcon, Eye, Edit, Trash2, ChevronLeft, ChevronRight, TrendingUp, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const stats = [
  { label: "Benefícios Ativos", value: "42", sub: "TOTAL", icon: Package, color: "bg-primary-container text-primary" },
  { label: "Base por Associado", value: "R$ 184,50", sub: "VALOR MÉDIO", icon: CreditCard, color: "bg-tertiary-container text-tertiary" },
  { label: "Setores Mapeados", value: "08", sub: "CATEGORIAS", icon: LayoutGrid, color: "bg-secondary-container text-secondary" },
  { label: "Aguardando Revisão", value: "03", sub: "PENDENTES", icon: Hourglass, color: "bg-destructive/10 text-destructive" },
];

const benefits = [
  { id: "#BF-1024", name: "Plano de Saúde Platinum", desc: "Cobertura nacional completa", category: "Saúde", period: "Mensal", value: "R$ 450,00", status: "Ativo" },
  { id: "#BF-1055", name: "Auxílio Pós-Graduação", desc: "Bolsas de até 50%", category: "Educação", period: "Semestral", value: "R$ 1.200,00", status: "Ativo" },
  { id: "#BF-1090", name: "Clube de Vantagens Lazer", desc: "Descontos em cinemas e parques", category: "Lazer", period: "Mensal", value: "R$ 29,90", status: "Pendente" },
  { id: "#BF-2100", name: "Seguro de Vida Individual", desc: "Apólice simplificada", category: "Seguros", period: "Anual", value: "R$ 210,00", status: "Suspenso" },
];

export default function Benefits() {
  return (
    <div className="space-y-10">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-extrabold text-foreground tracking-tight mb-2">
            Gestão de Benefícios
          </h2>
          <p className="text-muted-foreground max-w-lg">
            Gerencie o catálogo de benefícios oferecidos aos associados, defina periodicidades e acompanhe o status de cada item.
          </p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-6 rounded-lg font-semibold flex items-center gap-2 transition-all shadow-lg shadow-primary/20 active:scale-95">
          <Plus className="w-5 h-5" />
          Novo Benefício
        </Button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-none shadow-sm hover:border-muted-foreground/20 transition-all group">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform", stat.color)}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-slate-400">{stat.sub}</span>
              </div>
              <p className="text-3xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-slate-500">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="bg-muted/30 p-6 rounded-t-xl flex flex-wrap gap-4 items-center justify-between border-b border-muted">
        <div className="flex gap-4 items-center">
          <div className="bg-card px-4 py-1 rounded-lg border border-border flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="all">
              <SelectTrigger className="border-none focus:ring-0 text-sm font-medium text-muted-foreground w-[180px]">
                <SelectValue placeholder="Todas Categorias" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas Categorias</SelectItem>
                <SelectItem value="health">Saúde</SelectItem>
                <SelectItem value="education">Educação</SelectItem>
                <SelectItem value="leisure">Lazer</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="bg-card px-4 py-1 rounded-lg border border-border flex items-center gap-2">
            <CalendarIcon className="w-4 h-4 text-muted-foreground" />
            <Select defaultValue="period">
              <SelectTrigger className="border-none focus:ring-0 text-sm font-medium text-muted-foreground w-[180px]">
                <SelectValue placeholder="Periodicidade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="period">Periodicidade</SelectItem>
                <SelectItem value="monthly">Mensal</SelectItem>
                <SelectItem value="yearly">Anual</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Mostrando</span>
          <span className="font-bold text-foreground">10</span>
          <span>de</span>
          <span className="font-bold text-foreground">42</span>
          <span>resultados</span>
        </div>
      </div>

      <Card className="border-none shadow-sm rounded-t-none rounded-b-xl overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow className="hover:bg-transparent border-muted">
              <TableHead className="px-6 py-4 text-[10px] uppercase tracking-wider font-extrabold text-muted-foreground">ID</TableHead>
              <TableHead className="px-6 py-4 text-[10px] uppercase tracking-wider font-extrabold text-muted-foreground">Nome do Benefício</TableHead>
              <TableHead className="px-6 py-4 text-[10px] uppercase tracking-wider font-extrabold text-muted-foreground">Categoria</TableHead>
              <TableHead className="px-6 py-4 text-[10px] uppercase tracking-wider font-extrabold text-muted-foreground">Periodicidade</TableHead>
              <TableHead className="px-6 py-4 text-[10px] uppercase tracking-wider font-extrabold text-muted-foreground">Valor Base</TableHead>
              <TableHead className="px-6 py-4 text-[10px] uppercase tracking-wider font-extrabold text-muted-foreground text-center">Status</TableHead>
              <TableHead className="px-6 py-4 text-[10px] uppercase tracking-wider font-extrabold text-muted-foreground text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {benefits.map((benefit) => (
              <TableRow key={benefit.id} className="hover:bg-muted/50 transition-colors group border-muted">
                <TableCell className="px-6 py-5 font-mono text-xs text-muted-foreground">{benefit.id}</TableCell>
                <TableCell className="px-6 py-5">
                  <div className="font-semibold text-foreground">{benefit.name}</div>
                  <div className="text-[10px] text-muted-foreground italic">{benefit.desc}</div>
                </TableCell>
                <TableCell className="px-6 py-5">
                  <Badge variant="secondary" className="bg-secondary-container/30 text-secondary text-[11px] font-bold px-2 py-1 rounded">
                    {benefit.category}
                  </Badge>
                </TableCell>
                <TableCell className="px-6 py-5 text-sm">{benefit.period}</TableCell>
                <TableCell className="px-6 py-5 font-medium">{benefit.value}</TableCell>
                <TableCell className="px-6 py-5 text-center">
                  <Badge className={cn(
                    "text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter",
                    benefit.status === "Ativo" ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100" :
                    benefit.status === "Pendente" ? "bg-orange-100 text-orange-700 hover:bg-orange-100" :
                    "bg-slate-100 text-slate-700 hover:bg-slate-100"
                  )}>
                    {benefit.status}
                  </Badge>
                </TableCell>
                <TableCell className="px-6 py-5 text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" className="w-8 h-8 text-muted-foreground hover:bg-primary-container hover:text-primary">
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="w-8 h-8 text-muted-foreground hover:bg-tertiary-container hover:text-tertiary">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="w-8 h-8 text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="px-8 py-5 border-t border-muted flex justify-between items-center">
          <Button variant="link" className="text-sm font-semibold text-primary hover:text-primary/80 flex items-center gap-1 disabled:opacity-30" disabled>
            <ChevronLeft className="w-4 h-4" />
            Anterior
          </Button>
          <div className="flex gap-2">
            <Button className="w-8 h-8 rounded bg-primary text-primary-foreground text-xs font-bold">1</Button>
            <Button variant="ghost" className="w-8 h-8 rounded hover:bg-muted text-foreground text-xs font-bold">2</Button>
            <Button variant="ghost" className="w-8 h-8 rounded hover:bg-muted text-foreground text-xs font-bold">3</Button>
            <span className="text-muted-foreground flex items-end px-1">...</span>
            <Button variant="ghost" className="w-8 h-8 rounded hover:bg-muted text-foreground text-xs font-bold">5</Button>
          </div>
          <Button variant="link" className="text-sm font-semibold text-primary hover:text-primary/80 flex items-center gap-1">
            Próxima
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </Card>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="bg-muted/30 border-none p-6 flex gap-6 items-center rounded-2xl">
          <div className="w-20 h-20 rounded-full overflow-hidden bg-card shadow-inner flex-shrink-0 border-4 border-card">
            <img 
              src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=200" 
              alt="Suporte" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h4 className="font-bold text-lg mb-1">Dúvidas sobre regras de negócio?</h4>
            <p className="text-sm text-muted-foreground mb-3">Consulte nosso guia de parametrização de benefícios ou fale com um arquiteto.</p>
            <Button variant="link" className="text-sm font-bold text-primary p-0 h-auto flex items-center gap-1 hover:underline">
              Acessar Documentação
              <ExternalLink className="w-3 h-3" />
            </Button>
          </div>
        </Card>
        <Card className="bg-primary/5 border border-primary/10 p-6 flex gap-6 items-center rounded-2xl">
          <div className="w-16 h-16 bg-card rounded-xl shadow-sm flex items-center justify-center text-primary flex-shrink-0">
            <TrendingUp className="w-8 h-8" />
          </div>
          <div>
            <h4 className="font-bold text-lg mb-1 text-on-primary-container">Insight do Mês</h4>
            <p className="text-sm text-muted-foreground">Benefícios da categoria <strong className="text-primary">Saúde</strong> tiveram um aumento de 12% na adesão este semestre.</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
