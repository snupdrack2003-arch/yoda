"use client";

import React, { useState } from "react";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { UserPlus, Trash2, Edit, Search, Shield } from "lucide-react";

interface Usuario {
  id: number;
  usuario: string;
  nombre: string;
  email: string;
  creditos: number;
  rol: string;
  estado: string;
}

const USUARIOS_INICIALES: Usuario[] = [
  { id: 1, usuario: "Jr9", nombre: "Administrador", email: "admin@yoda.mx", creditos: 2500, rol: "Admin", estado: "Activo" },
  { id: 2, usuario: "MariaG", nombre: "Maria Gonzalez", email: "maria@yoda.mx", creditos: 500, rol: "Usuario", estado: "Activo" },
  { id: 3, usuario: "CarlosL", nombre: "Carlos Lopez", email: "carlos@yoda.mx", creditos: 1000, rol: "Usuario", estado: "Activo" },
  { id: 4, usuario: "AnaR", nombre: "Ana Ramirez", email: "ana@yoda.mx", creditos: 200, rol: "Usuario", estado: "Inactivo" },
  { id: 5, usuario: "PedroM", nombre: "Pedro Martinez", email: "pedro@yoda.mx", creditos: 100, rol: "Usuario", estado: "Activo" },
  { id: 6, usuario: "LauraH", nombre: "Laura Hernandez", email: "laura@yoda.mx", creditos: 750, rol: "Usuario", estado: "Activo" },
  { id: 7, usuario: "RobertoS", nombre: "Roberto Sanchez", email: "roberto@yoda.mx", creditos: 300, rol: "Usuario", estado: "Suspendido" },
  { id: 8, usuario: "SofiaD", nombre: "Sofia Diaz", email: "sofia@yoda.mx", creditos: 1500, rol: "Admin", estado: "Activo" },
];

export function UsuariosForm() {
  const [usuarios, setUsuarios] = useState<Usuario[]>(USUARIOS_INICIALES);
  const [busqueda, setBusqueda] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [nuevoUsuario, setNuevoUsuario] = useState({
    usuario: "",
    nombre: "",
    email: "",
    password: "",
    rol: "Usuario",
  });

  const usuariosFiltrados = usuarios.filter(
    (u) =>
      u.usuario.toLowerCase().includes(busqueda.toLowerCase()) ||
      u.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      u.email.toLowerCase().includes(busqueda.toLowerCase())
  );

  const handleCrearUsuario = (e: React.FormEvent) => {
    e.preventDefault();
    const nuevo: Usuario = {
      id: usuarios.length + 1,
      usuario: nuevoUsuario.usuario,
      nombre: nuevoUsuario.nombre,
      email: nuevoUsuario.email,
      creditos: 0,
      rol: nuevoUsuario.rol,
      estado: "Activo",
    };
    setUsuarios([...usuarios, nuevo]);
    setNuevoUsuario({ usuario: "", nombre: "", email: "", password: "", rol: "Usuario" });
    setDialogOpen(false);
  };

  const handleEliminar = (id: number) => {
    setUsuarios(usuarios.filter((u) => u.id !== id));
  };

  const toUpper = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.target.value = e.target.value.toUpperCase();
  };

  return (
    <div className="space-y-6">
      {/* Barra de acciones */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar usuario..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="pl-10"
              />
            </div>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2">
                  <UserPlus className="h-4 w-4" />
                  Crear Usuario
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Crear Nuevo Usuario</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleCrearUsuario} className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label>Usuario *</Label>
                    <Input
                      placeholder="Nombre de usuario"
                      required
                      value={nuevoUsuario.usuario}
                      onChange={(e) => {
                        const val = e.target.value.toUpperCase();
                        setNuevoUsuario({ ...nuevoUsuario, usuario: val });
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Nombre completo *</Label>
                    <Input
                      placeholder="Nombre completo"
                      required
                      value={nuevoUsuario.nombre}
                      onChange={(e) => {
                        const val = e.target.value.toUpperCase();
                        setNuevoUsuario({ ...nuevoUsuario, nombre: val });
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Email *</Label>
                    <Input
                      type="email"
                      placeholder="correo@ejemplo.com"
                      required
                      value={nuevoUsuario.email}
                      onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, email: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Contrasena *</Label>
                    <Input
                      type="password"
                      placeholder="Contrasena"
                      required
                      value={nuevoUsuario.password}
                      onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, password: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Rol</Label>
                    <Select
                      value={nuevoUsuario.rol}
                      onValueChange={(val) => setNuevoUsuario({ ...nuevoUsuario, rol: val })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Usuario">Usuario</SelectItem>
                        <SelectItem value="Admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                  >
                    CREAR USUARIO
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>

      {/* Tabla de usuarios */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Lista de Usuarios ({usuariosFiltrados.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Usuario</TableHead>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead className="text-center">Creditos</TableHead>
                  <TableHead className="text-center">Rol</TableHead>
                  <TableHead className="text-center">Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {usuariosFiltrados.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell className="font-medium">{u.usuario}</TableCell>
                    <TableCell>{u.nombre}</TableCell>
                    <TableCell>{u.email}</TableCell>
                    <TableCell className="text-center">
                      <span className="font-semibold text-emerald-600">{u.creditos.toLocaleString()}</span>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant={u.rol === "Admin" ? "default" : "secondary"}>
                        {u.rol}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge
                        variant={
                          u.estado === "Activo"
                            ? "default"
                            : u.estado === "Suspendido"
                            ? "destructive"
                            : "secondary"
                        }
                        className={
                          u.estado === "Activo"
                            ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100"
                            : ""
                        }
                      >
                        {u.estado}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-red-500 hover:text-red-700"
                          onClick={() => handleEliminar(u.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function BloquearCURPForm() {
  const [curpBloqueadas, setCurpBloqueadas] = useState([
    { id: 1, curp: "XEXX010101HNEXXXA4", motivo: "Documento fraudulento", fecha: "2025-05-20" },
    { id: 2, curp: "GOML850615HDFRFA09", motivo: "Uso indebido", fecha: "2025-05-18" },
    { id: 3, curp: "ROCA901231HDFLNA05", motivo: "Solicitud del titular", fecha: "2025-05-15" },
  ]);
  const [nuevaCurp, setNuevaCurp] = useState("");
  const [motivo, setMotivo] = useState("");

  const handleBloquear = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nuevaCurp.trim()) return;
    const nueva = {
      id: curpBloqueadas.length + 1,
      curp: nuevaCurp.toUpperCase(),
      motivo: motivo || "Sin motivo especificado",
      fecha: new Date().toISOString().split("T")[0],
    };
    setCurpBloqueadas([nueva, ...curpBloqueadas]);
    setNuevaCurp("");
    setMotivo("");
  };

  const handleDesbloquear = (id: number) => {
    setCurpBloqueadas(curpBloqueadas.filter((c) => c.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Formulario para bloquear */}
      <Card>
        <CardHeader>
          <CardTitle className="text-emerald-700">Bloquear CURP</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleBloquear} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>CURP *</Label>
                <Input
                  placeholder="Ingresa la CURP a bloquear"
                  value={nuevaCurp}
                  required
                  onChange={(e) => setNuevaCurp(e.target.value.toUpperCase())}
                  maxLength={18}
                />
              </div>
              <div className="space-y-2">
                <Label>Motivo</Label>
                <Input
                  placeholder="Motivo del bloqueo"
                  value={motivo}
                  onChange={(e) => setMotivo(e.target.value.toUpperCase())}
                />
              </div>
            </div>
            <Button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white gap-2"
            >
              <Shield className="h-4 w-4" />
              BLOQUEAR CURP
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Lista de CURPs bloqueadas */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            CURPs Bloqueadas ({curpBloqueadas.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {curpBloqueadas.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              No hay CURPs bloqueadas
            </p>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>CURP</TableHead>
                    <TableHead>Motivo</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead className="text-right">Accion</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {curpBloqueadas.map((c) => (
                    <TableRow key={c.id}>
                      <TableCell className="font-mono font-medium">{c.curp}</TableCell>
                      <TableCell>{c.motivo}</TableCell>
                      <TableCell>{c.fecha}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-emerald-600 border-emerald-300 hover:bg-emerald-50"
                          onClick={() => handleDesbloquear(c.id)}
                        >
                          Desbloquear
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
