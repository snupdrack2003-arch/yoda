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
import { EMISION_OPTIONS } from "@/lib/constants";

export function ConstanciaFiscalForm() {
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
        <CardTitle className="text-emerald-700">Descargar Constancia Fiscal con fecha de hoy</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>idCIF *</Label>
              <Input name="idcif" placeholder="idCIF" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>RFC *</Label>
              <Input name="rfc" placeholder="RFC" required onChange={toUpper} />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Emision *</Label>
            <Select name="emision" defaultValue={EMISION_OPTIONS[0]}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent className="max-h-64">
                {EMISION_OPTIONS.map((e) => (
                  <SelectItem key={e} value={e}>{e}</SelectItem>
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

export function ConstanciaFiscalCURPForm() {
  const [loading, setLoading] = React.useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  const toUpper = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.target.value = e.target.value.toUpperCase();
  };

  const ESTADOS_FISCAL = [
    "AGUASCALIENTES", "BAJA CALIFORNIA", "BAJA CALIFORNIA SUR",
    "CAMPECHE", "COAHUILA", "COLIMA", "CHIAPAS", "CHIHUAHUA",
    "CIUDAD DE MEXICO", "DURANGO", "GUANAJUATO", "GUERRERO",
    "HIDALGO", "JALISCO", "ESTADO DE MEXICO", "MICHOACAN",
    "MORELOS", "NAYARIT", "NUEVO LEON", "OAXACA", "PUEBLA",
    "QUERETARO", "QUINTANA ROO", "SAN LUIS POTOSI", "SINALOA",
    "SONORA", "TABASCO", "TAMAULIPAS", "TLAXCALA", "VERACRUZ",
    "YUCATAN", "ZACATECAS",
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-emerald-700">Descargar Constancia Fiscal con fecha de hoy</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>CURP *</Label>
              <Input name="curp" placeholder="CURP" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>RFC *</Label>
              <Input name="rfc" placeholder="RFC" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>NOMBRE *</Label>
              <Input name="nombre" placeholder="Nombre" required onChange={toUpper} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>PRIMER APELLIDO *</Label>
              <Input name="primerapellido" placeholder="Primer Apellido" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>SEGUNDO APELLIDO *</Label>
              <Input name="segundoapellido" placeholder="Segundo Apellido" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>FECHA DE NACIMIENTO *</Label>
              <Input name="anio_nacimiento" placeholder="AAAA" required onChange={toUpper} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>ESTADO *</Label>
              <Select name="estado">
                <SelectTrigger><SelectValue placeholder="Selecciona el estado" /></SelectTrigger>
                <SelectContent>
                  {ESTADOS_FISCAL.map((e) => (
                    <SelectItem key={e} value={e}>{e}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>SEXO *</Label>
              <Select name="sexo" defaultValue="MASCULINO">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="MASCULINO">MASCULINO</SelectItem>
                  <SelectItem value="FEMENINO">FEMENINO</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-semibold text-slate-600">Fecha</Label>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Dia</Label>
                <Input name="dia" defaultValue="3" onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Mes</Label>
                <Input name="mes" defaultValue="6" onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Anio</Label>
                <Input name="anio" placeholder="Anio" onChange={toUpper} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>C.P. *</Label>
              <Input name="cp" placeholder="Codigo Postal" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Calle *</Label>
              <Input name="calle" placeholder="Calle" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Num. Exterior</Label>
              <Input name="numeroex" placeholder="S/N" defaultValue="S/N" onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Num. Interior</Label>
              <Input name="numeroint" placeholder="S/N" defaultValue="S/N" onChange={toUpper} />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Colonia *</Label>
              <Input name="colonia" placeholder="Colonia" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Localidad *</Label>
              <Input name="localidad" placeholder="Localidad" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Municipio *</Label>
              <Input name="municipio" placeholder="Municipio" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Entidad *</Label>
              <Input name="entidad" placeholder="Entidad" required onChange={toUpper} />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Emision *</Label>
            <Select name="emision" defaultValue={EMISION_OPTIONS[0]}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent className="max-h-64">
                {EMISION_OPTIONS.map((e) => (
                  <SelectItem key={e} value={e}>{e}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button
              type="button"
              variant="outline"
              className="w-full text-lg py-6 border-emerald-600 text-emerald-600 hover:bg-emerald-50"
            >
              GENERAR DATOS
            </Button>
            <Button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-lg py-6"
              disabled={loading}
            >
              {loading ? "DESCARGANDO..." : "DESCARGAR"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
