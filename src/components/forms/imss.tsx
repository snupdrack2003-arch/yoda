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
import { DIAS, MESES_NOMBRE, TIPOS_RECETA } from "@/lib/constants";

export function RecetaIMSSForm() {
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
        <CardTitle className="text-emerald-700">Crear Receta del IMMS</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Nombre completo *</Label>
              <Input name="nombre" placeholder="Nombre completo" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>CURP *</Label>
              <Input name="curp" placeholder="CURP" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>NSS *</Label>
              <Input name="nss" placeholder="NSS" required onChange={toUpper} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Sexo</Label>
              <Select name="sexo" defaultValue="MASCULINO">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="MASCULINO">MASCULINO</SelectItem>
                  <SelectItem value="FEMENINO">FEMENINO</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Turno</Label>
              <Select name="turno" defaultValue="MATUTINO">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="MATUTINO">MATUTINO</SelectItem>
                  <SelectItem value="VESPERTINO">VESPERTINO</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Delegacion *</Label>
              <Input name="delegacion" placeholder="Delegacion" required onChange={toUpper} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Clinica *</Label>
              <Input name="clinica" placeholder="Clinica" defaultValue="Clinica 27" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Consultorio *</Label>
              <Input name="consultorio" placeholder="Consultorio" defaultValue="5" required onChange={toUpper} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
              <Select name="mes" defaultValue="Enero">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {MESES_NOMBRE.map((m) => (
                    <SelectItem key={m} value={m}>{m}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Anio *</Label>
              <Input name="anio" placeholder="Anio" defaultValue="2026" required onChange={toUpper} />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Tipo de receta</Label>
            <Select name="tipo" defaultValue={TIPOS_RECETA[0]}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {TIPOS_RECETA.map((t) => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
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

export function IncapacidadIMSSForm() {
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
        <CardTitle className="text-emerald-700">Crear Incapacidad del IMMS</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Nombre completo *</Label>
              <Input name="nombre" placeholder="Nombre completo" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>CURP *</Label>
              <Input name="curp" placeholder="CURP" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>NSS *</Label>
              <Input name="nss" placeholder="NSS" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Sexo</Label>
              <Select name="sexo" defaultValue="MASCULINO">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="MASCULINO">MASCULINO</SelectItem>
                  <SelectItem value="FEMENINO">FEMENINO</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>A Medico *</Label>
              <Input name="amedico" placeholder="A Medico" defaultValue="1M1992OR" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Turno</Label>
              <Select name="turno" defaultValue="MATUTINO">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="MATUTINO">MATUTINO</SelectItem>
                  <SelectItem value="VESPERTINO">VESPERTINO</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Delegacion *</Label>
              <Input name="delegacion" placeholder="Delegacion" required onChange={toUpper} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                  {MESES_NOMBRE.map((m) => (
                    <SelectItem key={m} value={m}>{m}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Anio *</Label>
              <Input name="anio" placeholder="Anio" defaultValue="2026" required onChange={toUpper} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>CVE PTAL *</Label>
              <Input name="cve" placeholder="CVE PTAL" defaultValue="E7559718100" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Unidad *</Label>
              <Input name="unidad" placeholder="Unidad" defaultValue="HGZMF 001" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Consultorio *</Label>
              <Input name="consultorio" placeholder="Consultorio" defaultValue="HGZMF 001" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Patron *</Label>
              <Input name="patron" placeholder="Patron" required onChange={toUpper} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Puesto *</Label>
              <Input name="puesto" placeholder="Puesto" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Dias de incapacidad en letra *</Label>
              <Input name="dias" placeholder="Dias en letra" required onChange={toUpper} />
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
