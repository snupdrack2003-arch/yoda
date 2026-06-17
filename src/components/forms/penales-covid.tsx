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
import { ESTADOS_MEXICO, DIAS, MESES_NUM } from "@/lib/constants";

export function AntecedentesPenalesForm() {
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
        <CardTitle className="text-emerald-700">Antecedentes Penales</CardTitle>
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
              <Label>Estado *</Label>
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

export function CertificadoCovidForm() {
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
        <CardTitle className="text-emerald-700">Certificado Covid-19</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2 md:col-span-2">
              <Label>Nombre completo *</Label>
              <Input name="nombre" placeholder="Nombre completo" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>CURP *</Label>
              <Input name="curp" placeholder="CURP" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Sexo *</Label>
              <Select name="sexo" defaultValue="HOMBRE">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="HOMBRE">HOMBRE</SelectItem>
                  <SelectItem value="MUJER">MUJER</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Fecha de nacimiento *</Label>
              <Input name="fecha_nacimiento" placeholder="DD/MM/AAAA" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Numero de dosis *</Label>
              <Select name="dosis" defaultValue="2">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1ra Dosis</SelectItem>
                  <SelectItem value="2">2da Dosis</SelectItem>
                  <SelectItem value="3">Refuerzo</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Vacuna *</Label>
              <Select name="vacuna" defaultValue="ASTRAZENECA">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="ASTRAZENECA">AstraZeneca</SelectItem>
                  <SelectItem value="PFIZER">Pfizer-BioNTech</SelectItem>
                  <SelectItem value="MODERNA">Moderna</SelectItem>
                  <SelectItem value="JOHNSON">Johnson &amp; Johnson</SelectItem>
                  <SelectItem value="SINOVAC">Sinovac</SelectItem>
                  <SelectItem value="CANSINO">CanSino</SelectItem>
                  <SelectItem value="SPUTNIK">Sputnik V</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Fecha de aplicacion *</Label>
              <Input name="fecha_aplicacion" placeholder="DD/MM/AAAA" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Estado *</Label>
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
