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

export function ActaNacimientoForm() {
  const [loading, setLoading] = React.useState(false);
  const [form, setForm] = React.useState({
    primerapellido: "",
    segundoapellido: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  const toUpper = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.target.value = e.target.value.toUpperCase();
  };

  // Auto-copy primer apellido to papa's primer apellido
  const handlePrimerApellido = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.target.value = e.target.value.toUpperCase();
    setForm((prev) => ({ ...prev, primerapellido: e.target.value }));
  };

  // Auto-copy segundo apellido to mama's primer apellido
  const handleSegundoApellido = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.target.value = e.target.value.toUpperCase();
    setForm((prev) => ({ ...prev, segundoapellido: e.target.value }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-emerald-700">ACTA DE NACIMIENTO</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* CURP */}
          <div className="space-y-2">
            <Label>CURP *</Label>
            <Input name="curp" placeholder="CURP" required onChange={toUpper} />
          </div>

          {/* Nombre y apellidos */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Nombre *</Label>
              <Input name="nombre" placeholder="Nombre" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Primer apellido *</Label>
              <Input
                name="primerapellido"
                placeholder="Primer apellido"
                required
                onChange={handlePrimerApellido}
              />
            </div>
            <div className="space-y-2">
              <Label>Segundo apellido *</Label>
              <Input
                name="segundoapellido"
                placeholder="Segundo apellido"
                required
                onChange={handleSegundoApellido}
              />
            </div>
          </div>

          {/* Sexo, fecha nacimiento, fecha registro */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>SEXO</Label>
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
              <Input name="fechanacimiento" placeholder="Fecha de nacimiento" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Fecha de registro *</Label>
              <Input name="fecharegistro" placeholder="Fecha de registro" required onChange={toUpper} />
            </div>
          </div>

          {/* Numero acta, entidad, municipio */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Numero de acta *</Label>
              <Input name="numeroacta" placeholder="Numero de acta" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Entidad de registro *</Label>
              <Input name="entidadregistro" placeholder="Entidad de registro" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Municipio de registro *</Label>
              <Input name="municipioregistro" placeholder="Municipio de registro" required onChange={toUpper} />
            </div>
          </div>

          {/* Datos del padre */}
          <div className="border-t pt-4 mt-4">
            <p className="text-sm font-semibold text-slate-600 mb-3">Datos del Padre</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Nombre del padre</Label>
                <Input name="nombrepapa" placeholder="Nombre del padre" onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label>Primer apellido del padre</Label>
                <Input
                  name="papa1apellido"
                  placeholder="Primer apellido del padre"
                  value={form.primerapellido}
                  onChange={toUpper}
                />
              </div>
              <div className="space-y-2">
                <Label>Segundo apellido del padre</Label>
                <Input name="papa2apellido" placeholder="Segundo apellido del padre" onChange={toUpper} />
              </div>
            </div>
          </div>

          {/* Datos de la madre */}
          <div className="border-t pt-4 mt-4">
            <p className="text-sm font-semibold text-slate-600 mb-3">Datos de la Madre</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Nombre de la mama</Label>
                <Input name="nombremama" placeholder="Nombre de la mama" onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label>Primer apellido de la mama</Label>
                <Input
                  name="mama1apellido"
                  placeholder="Primer apellido de la mama"
                  value={form.segundoapellido}
                  onChange={toUpper}
                />
              </div>
              <div className="space-y-2">
                <Label>Segundo apellido de la mama</Label>
                <Input name="mama2apellido" placeholder="Segundo apellido de la mama" onChange={toUpper} />
              </div>
            </div>
          </div>

          {/* Libro y lugar */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Libro</Label>
              <Input name="libro" placeholder="Libro" onChange={toUpper} />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label>Lugar de Nacimiento</Label>
              <Input name="lugarnacimiento" placeholder="Lugar de Nacimiento" onChange={toUpper} />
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

export function NumeroSeguroForm() {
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
        <CardTitle className="text-emerald-700">Numero de Seguro Social</CardTitle>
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
              <Label>Fecha de nacimiento *</Label>
              <Input name="fecha_nacimiento" placeholder="DD/MM/AAAA" required onChange={toUpper} />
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

export function ActaNacimientoCURPForm() {
  const [loading, setLoading] = React.useState(false);
  const [curp, setCurp] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-emerald-700">ACTA DE NACIMIENTO</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="curp-acta">
              CURP <span className="text-red-500">*</span>
            </Label>
            <Input
              id="curp-acta"
              placeholder="Introduce la CURP"
              required
              maxLength={18}
              value={curp}
              onChange={(e) => setCurp(e.target.value.toUpperCase())}
            />
          </div>
          <div className="flex gap-3">
            <Button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8"
              disabled={loading}
            >
              {loading ? "GENERANDO..." : "Generar documento"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setCurp("")}
            >
              Limpiar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

export function LocalizacionIDCIFForm() {
  const [loading, setLoading] = React.useState(false);
  const [idcif, setIdcif] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-emerald-700">LOCALIZACIÓN DE IDCIF</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="idcif">
              IDCIF <span className="text-red-500">*</span>
            </Label>
            <Input
              id="idcif"
              placeholder="Introduce el IDCIF"
              required
              value={idcif}
              onChange={(e) => setIdcif(e.target.value.toUpperCase())}
            />
          </div>
          <div className="flex gap-3">
            <Button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8"
              disabled={loading}
            >
              {loading ? "LOCALIZANDO..." : "Localizar IDCIF"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIdcif("")}
            >
              Limpiar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
