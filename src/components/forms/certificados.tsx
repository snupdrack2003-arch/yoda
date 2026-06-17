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
import {
  ESTADOS_MEXICO,
  DIAS,
  MESES_NUM,
  ANIOS,
  PROMEDIOS,
  NIVELES_EDUCATIVOS,
} from "@/lib/constants";

export function CertificadoINEAForm() {
  const [loading, setLoading] = React.useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-emerald-700">Crear Certificado INEA</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2 md:col-span-2">
              <Label>Nombre completo *</Label>
              <Input
                name="nombre"
                placeholder="Nombre completo"
                required
                onChange={(e) => (e.target.value = e.target.value.toUpperCase())}
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label>CURP *</Label>
              <Input
                name="curp"
                placeholder="CURP"
                required
                onChange={(e) => (e.target.value = e.target.value.toUpperCase())}
              />
            </div>
            <div className="space-y-2">
              <Label>Dia</Label>
              <Select name="dia" defaultValue="01">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {DIAS.map((d) => (
                    <SelectItem key={d} value={d}>{d}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Mes</Label>
              <Select name="mes" defaultValue="01">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {MESES_NUM.map((m) => (
                    <SelectItem key={m} value={m}>{m}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Anio</Label>
              <Select name="anio" defaultValue="2025">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {ANIOS.map((a) => (
                    <SelectItem key={a} value={a}>{a}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Estado de expedicion</Label>
              <Select name="estado_expedicion">
                <SelectTrigger><SelectValue placeholder="Selecciona el estado" /></SelectTrigger>
                <SelectContent>
                  {ESTADOS_MEXICO.map((e) => (
                    <SelectItem key={e} value={e}>{e}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Promedio</Label>
              <Select name="promedio" defaultValue="8.0">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {PROMEDIOS.map((p) => (
                    <SelectItem key={p} value={p}>{p}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label>Nivel</Label>
              <Select name="nivel">
                <SelectTrigger><SelectValue placeholder="Selecciona el nivel" /></SelectTrigger>
                <SelectContent>
                  {NIVELES_EDUCATIVOS.map((group) => (
                    <React.Fragment key={group.group}>
                      {group.options.map((opt) => (
                        <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                      ))}
                    </React.Fragment>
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

export function CertificadoNormalForm() {
  const [loading, setLoading] = React.useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-emerald-700">Crear Certificado Normal</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2 md:col-span-2">
              <Label>Nombre completo *</Label>
              <Input
                name="nombre"
                placeholder="Nombre completo"
                required
                onChange={(e) => (e.target.value = e.target.value.toUpperCase())}
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label>CURP *</Label>
              <Input
                name="curp"
                placeholder="CURP"
                required
                onChange={(e) => (e.target.value = e.target.value.toUpperCase())}
              />
            </div>
            <div className="space-y-2">
              <Label>Dia</Label>
              <Select name="dia" defaultValue="01">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {DIAS.map((d) => (
                    <SelectItem key={d} value={d}>{d}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Mes</Label>
              <Select name="mes" defaultValue="01">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {MESES_NUM.map((m) => (
                    <SelectItem key={m} value={m}>{m}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Anio</Label>
              <Select name="anio" defaultValue="2025">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {ANIOS.map((a) => (
                    <SelectItem key={a} value={a}>{a}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Estado de expedicion</Label>
              <Select name="estado_expedicion">
                <SelectTrigger><SelectValue placeholder="Selecciona el estado" /></SelectTrigger>
                <SelectContent>
                  {ESTADOS_MEXICO.map((e) => (
                    <SelectItem key={e} value={e}>{e}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Promedio</Label>
              <Select name="promedio" defaultValue="8.0">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {PROMEDIOS.map((p) => (
                    <SelectItem key={p} value={p}>{p}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label>Nivel</Label>
              <Select name="nivel">
                <SelectTrigger><SelectValue placeholder="Selecciona el nivel" /></SelectTrigger>
                <SelectContent>
                  {NIVELES_EDUCATIVOS.map((group) => (
                    <React.Fragment key={group.group}>
                      {group.options.map((opt) => (
                        <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                      ))}
                    </React.Fragment>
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
