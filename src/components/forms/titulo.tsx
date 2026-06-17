"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ESTADOS_MEXICO, DIAS, MESES_NUM, ANIOS } from "@/lib/constants";

export function CrearTituloForm() {
  const [loading, setLoading] = React.useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  const toUpper = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.target.value = e.target.value.toUpperCase();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-emerald-700">Crear Titulo</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Nombre(s) *</Label>
              <Input name="t_nombre" placeholder="Nombre(s)" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Primer Apellido *</Label>
              <Input name="t_papellido" placeholder="Primer Apellido" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Segundo Apellido *</Label>
              <Input name="t_sapellido" placeholder="Segundo Apellido" required onChange={toUpper} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2 md:col-span-2">
              <Label>CURP *</Label>
              <Input name="t_curp" placeholder="CURP" required onChange={toUpper} />
            </div>
          </div>

          {/* Fecha de inicio */}
          <div className="space-y-2">
            <Label className="text-sm font-semibold text-slate-600">Fecha de inicio</Label>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Dia</Label>
                <Select name="t_diainicio" defaultValue="01">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {DIAS.map((d) => (
                      <SelectItem key={d} value={d}>{d}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Mes</Label>
                <Select name="t_mesinicio" defaultValue="01">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {MESES_NUM.map((m) => (
                      <SelectItem key={m} value={m}>{m}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Anio</Label>
                <Select name="t_anioinicio" defaultValue="2020">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {ANIOS.map((a) => (
                      <SelectItem key={a} value={a}>{a}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Fecha de conclusion */}
          <div className="space-y-2">
            <Label className="text-sm font-semibold text-slate-600">Fecha de conclusion</Label>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Dia</Label>
                <Select name="t_diafin" defaultValue="01">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {DIAS.map((d) => (
                      <SelectItem key={d} value={d}>{d}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Mes</Label>
                <Select name="t_mesfin" defaultValue="01">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {MESES_NUM.map((m) => (
                      <SelectItem key={m} value={m}>{m}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Anio</Label>
                <Select name="t_aniofin" defaultValue="2025">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {ANIOS.map((a) => (
                      <SelectItem key={a} value={a}>{a}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Estado de expedicion *</Label>
              <Select name="t_estado">
                <SelectTrigger><SelectValue placeholder="Selecciona el estado" /></SelectTrigger>
                <SelectContent>
                  {ESTADOS_MEXICO.map((e) => (
                    <SelectItem key={e} value={e}>{e}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Carrera *</Label>
              <Input name="t_carrera" placeholder="Carrera" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Nombre de la Universidad *</Label>
              <Input name="t_universidad" placeholder="Universidad" required onChange={toUpper} />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-lg py-6"
            disabled={loading}
          >
            {loading ? "GENERANDO DATOS..." : "GENERAR"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

export function CartaPasanteForm() {
  const [loading, setLoading] = React.useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  const toUpper = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.target.value = e.target.value.toUpperCase();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-emerald-700">Carta Pasante</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Nombre(s) *</Label>
              <Input name="nombre" placeholder="Nombre(s)" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Primer Apellido *</Label>
              <Input name="primer_apellido" placeholder="Primer Apellido" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Segundo Apellido *</Label>
              <Input name="segundo_apellido" placeholder="Segundo Apellido" required onChange={toUpper} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>CURP *</Label>
              <Input name="curp" placeholder="CURP" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Carrera *</Label>
              <Input name="carrera" placeholder="Carrera" required onChange={toUpper} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Universidad *</Label>
              <Input name="universidad" placeholder="Universidad" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Estado de expedicion *</Label>
              <Select name="estado">
                <SelectTrigger><SelectValue placeholder="Selecciona el estado" /></SelectTrigger>
                <SelectContent>
                  {ESTADOS_MEXICO.map((e) => (
                    <SelectItem key={e} value={e}>{e}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-lg py-6"
            disabled={loading}
          >
            {loading ? "GENERANDO DATOS..." : "GENERAR"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
