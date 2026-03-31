import React from "react";
import { ArrowLeft, Save, Info, Gavel, School, Package, Plus, Trash2, ChevronRight, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Link, useNavigate } from "react-router-dom";

export default function BenefitForm() {
  const navigate = useNavigate();

  return (
    <div className="space-y-10 max-w-5xl mx-auto">
      <header className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="rounded-full hover:bg-muted" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <div>
            <h2 className="text-3xl font-black text-foreground tracking-tight leading-none mb-1">
              Configurar Novo Benefício
            </h2>
            <p className="text-muted-foreground font-medium">Preencha os parâmetros técnicos e regras de negócio.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="px-6 rounded-xl font-bold border-slate-200">DESCARTAR</Button>
          <Button className="bg-primary text-primary-foreground px-8 rounded-xl font-bold shadow-lg shadow-primary/20">SALVAR BENEFÍCIO</Button>
        </div>
      </header>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="bg-muted/50 p-1 rounded-2xl mb-8 w-full justify-start h-auto gap-2">
          <TabsTrigger value="general" className="rounded-xl px-6 py-3 data-[state=active]:bg-card data-[state=active]:shadow-sm font-bold text-sm flex items-center gap-2">
            <Info className="w-4 h-4" />
            Informações Gerais
          </TabsTrigger>
          <TabsTrigger value="rules" className="rounded-xl px-6 py-3 data-[state=active]:bg-card data-[state=active]:shadow-sm font-bold text-sm flex items-center gap-2">
            <Gavel className="w-4 h-4" />
            Regras de Negócio
          </TabsTrigger>
          <TabsTrigger value="materials" className="rounded-xl px-6 py-3 data-[state=active]:bg-card data-[state=active]:shadow-sm font-bold text-sm flex items-center gap-2">
            <Package className="w-4 h-4" />
            Lista de Materiais
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Card className="border-none shadow-sm rounded-3xl p-8">
            <CardHeader className="p-0 mb-8">
              <CardTitle className="text-xl font-bold">Dados do Benefício</CardTitle>
              <CardDescription>Identificação básica e categorização no sistema.</CardDescription>
            </CardHeader>
            <CardContent className="p-0 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-slate-400">Nome do Benefício</Label>
                <Input id="name" placeholder="Ex: Plano de Saúde Platinum" className="bg-muted/30 border-none rounded-xl py-6 focus-visible:ring-primary/20" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category" className="text-xs font-bold uppercase tracking-widest text-slate-400">Categoria</Label>
                <Select>
                  <SelectTrigger className="bg-muted/30 border-none rounded-xl py-6 focus:ring-primary/20">
                    <SelectValue placeholder="Selecione uma categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="health">Saúde e Bem-estar</SelectItem>
                    <SelectItem value="edu">Educação</SelectItem>
                    <SelectItem value="food">Alimentação</SelectItem>
                    <SelectItem value="leisure">Lazer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-full space-y-2">
                <Label htmlFor="desc" className="text-xs font-bold uppercase tracking-widest text-slate-400">Descrição Detalhada</Label>
                <Textarea id="desc" placeholder="Descreva as principais coberturas e vantagens deste benefício..." className="bg-muted/30 border-none rounded-xl min-h-[120px] focus-visible:ring-primary/20" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm rounded-3xl p-8">
            <CardHeader className="p-0 mb-8">
              <CardTitle className="text-xl font-bold">Configuração Financeira</CardTitle>
              <CardDescription>Valores base e periodicidade de cobrança.</CardDescription>
            </CardHeader>
            <CardContent className="p-0 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <Label htmlFor="value" className="text-xs font-bold uppercase tracking-widest text-slate-400">Valor Base (R$)</Label>
                <Input id="value" type="number" placeholder="0,00" className="bg-muted/30 border-none rounded-xl py-6 font-mono" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="period" className="text-xs font-bold uppercase tracking-widest text-slate-400">Periodicidade</Label>
                <Select defaultValue="monthly">
                  <SelectTrigger className="bg-muted/30 border-none rounded-xl py-6">
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Mensal</SelectItem>
                    <SelectItem value="trim">Trimestral</SelectItem>
                    <SelectItem value="sem">Semestral</SelectItem>
                    <SelectItem value="year">Anual</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center justify-between bg-muted/20 p-4 rounded-2xl border border-dashed border-slate-200">
                <div>
                  <p className="text-sm font-bold text-foreground">Permitir Coparticipação</p>
                  <p className="text-[10px] text-slate-500">Usuário paga parte do valor</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rules" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Card className="border-none shadow-sm rounded-3xl p-8">
            <CardHeader className="p-0 mb-8">
              <CardTitle className="text-xl font-bold">Critérios de Elegibilidade</CardTitle>
              <CardDescription>Defina quem pode solicitar este benefício.</CardDescription>
            </CardHeader>
            <CardContent className="p-0 space-y-6">
              <div className="flex items-start gap-4 p-4 bg-primary/5 rounded-2xl border border-primary/10">
                <AlertCircle className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-primary">Regra Padrão Ativa</p>
                  <p className="text-xs text-on-primary-container/70">Apenas usuários com mais de 3 meses de casa podem solicitar benefícios da categoria Saúde.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Idade Mínima</Label>
                  <Input type="number" placeholder="18" className="bg-muted/30 border-none rounded-xl py-6" />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-widest text-slate-400">Tempo Mínimo de Grupo (Dias)</Label>
                  <Input type="number" placeholder="90" className="bg-muted/30 border-none rounded-xl py-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="materials" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Card className="border-none shadow-sm rounded-3xl p-8">
            <CardHeader className="p-0 mb-8 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl font-bold">Itens do Benefício</CardTitle>
                <CardDescription>Materiais ou serviços inclusos neste pacote.</CardDescription>
              </div>
              <Button size="sm" className="bg-secondary text-secondary-foreground font-bold rounded-lg flex items-center gap-2">
                <Plus className="w-4 h-4" />
                ADICIONAR ITEM
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-muted/30">
                  <TableRow className="hover:bg-transparent border-slate-100">
                    <TableHead className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Código</TableHead>
                    <TableHead className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Item / Serviço</TableHead>
                    <TableHead className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-center">Qtd</TableHead>
                    <TableHead className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { id: "MT-01", name: "Consulta Clínica Geral", qty: "Ilimitado" },
                    { id: "MT-05", name: "Exames Laboratoriais Básicos", qty: "12/ano" },
                    { id: "MT-12", name: "Atendimento Odontológico", qty: "Emergência" },
                  ].map((item) => (
                    <TableRow key={item.id} className="border-slate-50">
                      <TableCell className="px-6 py-4 font-mono text-xs text-slate-400">{item.id}</TableCell>
                      <TableCell className="px-6 py-4 font-bold text-slate-700">{item.name}</TableCell>
                      <TableCell className="px-6 py-4 text-center font-medium text-slate-500">{item.qty}</TableCell>
                      <TableCell className="px-6 py-4 text-right">
                        <Button variant="ghost" size="icon" className="text-slate-300 hover:text-destructive">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
