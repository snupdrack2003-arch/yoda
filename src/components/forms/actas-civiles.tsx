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

const toUpper = (e: React.ChangeEvent<HTMLInputElement>) => {
  e.target.value = e.target.value.toUpperCase();
};

/* ─────────────────────────────────────────────
   ACTA DE MATRIMONIO
───────────────────────────────────────────── */
export function ActaMatrimonioForm() {
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-emerald-700">ACTA DE MATRIMONIO</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Datos del acta */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Número de acta *</Label>
              <Input name="numeroacta" placeholder="Número de acta" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Fecha de matrimonio *</Label>
              <Input name="fechamatrimonio" placeholder="DD/MM/AAAA" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Fecha de registro *</Label>
              <Input name="fecharegistro" placeholder="DD/MM/AAAA" required onChange={toUpper} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Libro</Label>
              <Input name="libro" placeholder="Libro" onChange={toUpper} />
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

          {/* Cónyuge 1 */}
          <div className="border-t pt-4 mt-4">
            <p className="text-sm font-semibold text-slate-600 mb-3">Datos del Cónyuge 1</p>
            <div className="space-y-2 mb-3">
              <Label>CURP *</Label>
              <Input name="curp1" placeholder="CURP del cónyuge 1" required maxLength={18} onChange={toUpper} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Nombre(s) *</Label>
                <Input name="nombre1" placeholder="Nombre(s)" required onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label>Primer apellido *</Label>
                <Input name="apellido1_1" placeholder="Primer apellido" required onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label>Segundo apellido</Label>
                <Input name="apellido2_1" placeholder="Segundo apellido" onChange={toUpper} />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
              <div className="space-y-2">
                <Label>Fecha de nacimiento *</Label>
                <Input name="fnac1" placeholder="DD/MM/AAAA" required onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label>Sexo</Label>
                <Select name="sexo1" defaultValue="HOMBRE">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="HOMBRE">HOMBRE</SelectItem>
                    <SelectItem value="MUJER">MUJER</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Cónyuge 2 */}
          <div className="border-t pt-4 mt-4">
            <p className="text-sm font-semibold text-slate-600 mb-3">Datos del Cónyuge 2</p>
            <div className="space-y-2 mb-3">
              <Label>CURP *</Label>
              <Input name="curp2" placeholder="CURP del cónyuge 2" required maxLength={18} onChange={toUpper} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Nombre(s) *</Label>
                <Input name="nombre2" placeholder="Nombre(s)" required onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label>Primer apellido *</Label>
                <Input name="apellido1_2" placeholder="Primer apellido" required onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label>Segundo apellido</Label>
                <Input name="apellido2_2" placeholder="Segundo apellido" onChange={toUpper} />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
              <div className="space-y-2">
                <Label>Fecha de nacimiento *</Label>
                <Input name="fnac2" placeholder="DD/MM/AAAA" required onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label>Sexo</Label>
                <Select name="sexo2" defaultValue="MUJER">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="HOMBRE">HOMBRE</SelectItem>
                    <SelectItem value="MUJER">MUJER</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Régimen */}
          <div className="border-t pt-4 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Régimen matrimonial</Label>
                <Select name="regimen" defaultValue="SOCIEDAD CONYUGAL">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="SOCIEDAD CONYUGAL">SOCIEDAD CONYUGAL</SelectItem>
                    <SelectItem value="SEPARACIÓN DE BIENES">SEPARACIÓN DE BIENES</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Lugar de celebración</Label>
                <Input name="lugarcelebracion" placeholder="Lugar de celebración" onChange={toUpper} />
              </div>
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

/* ─────────────────────────────────────────────
   ACTA DE DIVORCIO
───────────────────────────────────────────── */
export function ActaDivorcioForm() {
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-emerald-700">ACTA DE DIVORCIO</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Datos del acta */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Número de acta *</Label>
              <Input name="numeroacta" placeholder="Número de acta" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Fecha de divorcio *</Label>
              <Input name="fechadivorcio" placeholder="DD/MM/AAAA" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Fecha de registro *</Label>
              <Input name="fecharegistro" placeholder="DD/MM/AAAA" required onChange={toUpper} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Libro</Label>
              <Input name="libro" placeholder="Libro" onChange={toUpper} />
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

          {/* Tipo de divorcio */}
          <div className="space-y-2">
            <Label>Tipo de divorcio</Label>
            <Select name="tipodivorcio" defaultValue="VOLUNTARIO">
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="VOLUNTARIO">VOLUNTARIO</SelectItem>
                <SelectItem value="NECESARIO">NECESARIO</SelectItem>
                <SelectItem value="ADMINISTRATIVO">ADMINISTRATIVO</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Ex cónyuge 1 */}
          <div className="border-t pt-4 mt-4">
            <p className="text-sm font-semibold text-slate-600 mb-3">Datos del Ex Cónyuge 1</p>
            <div className="space-y-2 mb-3">
              <Label>CURP *</Label>
              <Input name="curp1" placeholder="CURP del ex cónyuge 1" required maxLength={18} onChange={toUpper} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Nombre(s) *</Label>
                <Input name="nombre1" placeholder="Nombre(s)" required onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label>Primer apellido *</Label>
                <Input name="apellido1_1" placeholder="Primer apellido" required onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label>Segundo apellido</Label>
                <Input name="apellido2_1" placeholder="Segundo apellido" onChange={toUpper} />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
              <div className="space-y-2">
                <Label>Fecha de nacimiento *</Label>
                <Input name="fnac1" placeholder="DD/MM/AAAA" required onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label>Sexo</Label>
                <Select name="sexo1" defaultValue="HOMBRE">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="HOMBRE">HOMBRE</SelectItem>
                    <SelectItem value="MUJER">MUJER</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Ex cónyuge 2 */}
          <div className="border-t pt-4 mt-4">
            <p className="text-sm font-semibold text-slate-600 mb-3">Datos del Ex Cónyuge 2</p>
            <div className="space-y-2 mb-3">
              <Label>CURP *</Label>
              <Input name="curp2" placeholder="CURP del ex cónyuge 2" required maxLength={18} onChange={toUpper} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Nombre(s) *</Label>
                <Input name="nombre2" placeholder="Nombre(s)" required onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label>Primer apellido *</Label>
                <Input name="apellido1_2" placeholder="Primer apellido" required onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label>Segundo apellido</Label>
                <Input name="apellido2_2" placeholder="Segundo apellido" onChange={toUpper} />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
              <div className="space-y-2">
                <Label>Fecha de nacimiento *</Label>
                <Input name="fnac2" placeholder="DD/MM/AAAA" required onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label>Sexo</Label>
                <Select name="sexo2" defaultValue="MUJER">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="HOMBRE">HOMBRE</SelectItem>
                    <SelectItem value="MUJER">MUJER</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Acta de matrimonio origen */}
          <div className="border-t pt-4 mt-4">
            <p className="text-sm font-semibold text-slate-600 mb-3">Referencia del Acta de Matrimonio</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Número de acta de matrimonio</Label>
                <Input name="actamatrimonio" placeholder="Número de acta" onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label>Fecha de matrimonio</Label>
                <Input name="fechamatrimonio" placeholder="DD/MM/AAAA" onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label>Lugar de matrimonio</Label>
                <Input name="lugarmatrimonio" placeholder="Lugar de matrimonio" onChange={toUpper} />
              </div>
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

/* ─────────────────────────────────────────────
   ACTA DE DEFUNCIÓN
───────────────────────────────────────────── */
export function ActaDefuncionForm() {
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-emerald-700">ACTA DE DEFUNCIÓN</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Datos del acta */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Número de acta *</Label>
              <Input name="numeroacta" placeholder="Número de acta" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Fecha de defunción *</Label>
              <Input name="fechadefuncion" placeholder="DD/MM/AAAA" required onChange={toUpper} />
            </div>
            <div className="space-y-2">
              <Label>Fecha de registro *</Label>
              <Input name="fecharegistro" placeholder="DD/MM/AAAA" required onChange={toUpper} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Libro</Label>
              <Input name="libro" placeholder="Libro" onChange={toUpper} />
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

          {/* Datos del fallecido */}
          <div className="border-t pt-4 mt-4">
            <p className="text-sm font-semibold text-slate-600 mb-3">Datos del Fallecido</p>
            <div className="space-y-2 mb-3">
              <Label>CURP</Label>
              <Input name="curp" placeholder="CURP del fallecido" maxLength={18} onChange={toUpper} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Nombre(s) *</Label>
                <Input name="nombre" placeholder="Nombre(s)" required onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label>Primer apellido *</Label>
                <Input name="primerapellido" placeholder="Primer apellido" required onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label>Segundo apellido</Label>
                <Input name="segundoapellido" placeholder="Segundo apellido" onChange={toUpper} />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
              <div className="space-y-2">
                <Label>Sexo</Label>
                <Select name="sexo" defaultValue="HOMBRE">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="HOMBRE">HOMBRE</SelectItem>
                    <SelectItem value="MUJER">MUJER</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Fecha de nacimiento</Label>
                <Input name="fechanacimiento" placeholder="DD/MM/AAAA" onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label>Edad al fallecer</Label>
                <Input name="edad" placeholder="Edad" onChange={toUpper} />
              </div>
            </div>
          </div>

          {/* Datos del fallecimiento */}
          <div className="border-t pt-4 mt-4">
            <p className="text-sm font-semibold text-slate-600 mb-3">Datos del Fallecimiento</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Lugar de fallecimiento *</Label>
                <Input name="lugarfallecimiento" placeholder="Lugar de fallecimiento" required onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label>Causa de muerte</Label>
                <Input name="causamuerte" placeholder="Causa de muerte" onChange={toUpper} />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
              <div className="space-y-2">
                <Label>Estado civil al fallecer</Label>
                <Select name="estadocivil" defaultValue="SOLTERO">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="SOLTERO">SOLTERO(A)</SelectItem>
                    <SelectItem value="CASADO">CASADO(A)</SelectItem>
                    <SelectItem value="DIVORCIADO">DIVORCIADO(A)</SelectItem>
                    <SelectItem value="VIUDO">VIUDO(A)</SelectItem>
                    <SelectItem value="UNION LIBRE">UNION LIBRE</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Hora de fallecimiento</Label>
                <Input name="horafallecimiento" placeholder="HH:MM" onChange={toUpper} />
              </div>
            </div>
          </div>

          {/* Declarante */}
          <div className="border-t pt-4 mt-4">
            <p className="text-sm font-semibold text-slate-600 mb-3">Datos del Declarante</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Nombre del declarante</Label>
                <Input name="nombredeclarante" placeholder="Nombre del declarante" onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label>Primer apellido</Label>
                <Input name="apellido1declarante" placeholder="Primer apellido" onChange={toUpper} />
              </div>
              <div className="space-y-2">
                <Label>Segundo apellido</Label>
                <Input name="apellido2declarante" placeholder="Segundo apellido" onChange={toUpper} />
              </div>
            </div>
            <div className="space-y-2 mt-3">
              <Label>Parentesco con el fallecido</Label>
              <Select name="parentesco" defaultValue="HIJO">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="HIJO">HIJO(A)</SelectItem>
                  <SelectItem value="CONYUGUE">CÓNYUGE</SelectItem>
                  <SelectItem value="PADRE">PADRE/MADRE</SelectItem>
                  <SelectItem value="HERMANO">HERMANO(A)</SelectItem>
                  <SelectItem value="OTRO">OTRO</SelectItem>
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
