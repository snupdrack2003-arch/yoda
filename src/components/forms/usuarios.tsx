"use client";

import React, { useState, useEffect } from "react";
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
import {
  UserPlus,
  Trash2,
  Edit,
  Search,
  Shield,
  Eye,
  EyeOff,
  Save,
  X,
} from "lucide-react";
import {
  getStoredUsers,
  saveStoredUsers,
  type StoredUser,
  type UserRole,
} from "@/lib/auth";

const EMPTY_FORM = {
  username: "",
  nombre: "",
  email: "",
  password: "",
  role: "user" as UserRole,
};

export function UsuariosForm() {
  const [usuarios, setUsuarios] = useState<StoredUser[]>([]);
  const [busqueda, setBusqueda] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<StoredUser | null>(null);
  const [showPass, setShowPass] = useState(false);
  const [nuevoUsuario, setNuevoUsuario] = useState(EMPTY_FORM);
  const [editForm, setEditForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");

  useEffect(() => {
    setUsuarios(getStoredUsers());
  }, []);

  const refresh = () => setUsuarios(getStoredUsers());

  const usuariosFiltrados = usuarios.filter(
    (u) =>
      u.username.toLowerCase().includes(busqueda.toLowerCase()) ||
      u.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      u.email.toLowerCase().includes(busqueda.toLowerCase())
  );

  // ── CREATE ──
  const handleCrear = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const existing = getStoredUsers();
    if (existing.find((u) => u.username.toLowerCase() === nuevoUsuario.username.toLowerCase())) {
      setError("Ya existe un usuario con ese nombre de usuario.");
      return;
    }
    const nuevo: StoredUser = {
      username: nuevoUsuario.username,
      password: nuevoUsuario.password,
      nombre: nuevoUsuario.nombre,
      email: nuevoUsuario.email,
      role: nuevoUsuario.role,
      creditos: 0,
      estado: "Activo",
    };
    saveStoredUsers([...existing, nuevo]);
    refresh();
    setNuevoUsuario(EMPTY_FORM);
    setCreateOpen(false);
  };

  // ── EDIT ──
  const openEdit = (u: StoredUser) => {
    setEditTarget(u);
    setEditForm({
      username: u.username,
      nombre: u.nombre,
      email: u.email,
      password: u.password,
      role: u.role,
    });
    setError("");
  };

  const handleGuardar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTarget) return;
    const existing = getStoredUsers();
    const updated = existing.map((u) =>
      u.username === editTarget.username
        ? {
            ...u,
            nombre: editForm.nombre,
            email: editForm.email,
            password: editForm.password || u.password,
            role: editForm.role,
          }
        : u
    );
    saveStoredUsers(updated);
    refresh();
    setEditTarget(null);
  };

  // ── DELETE ──
  const handleEliminar = (username: string) => {
    if (username === "admin") {
      alert("No puedes eliminar al administrador principal.");
      return;
    }
    const existing = getStoredUsers();
    saveStoredUsers(existing.filter((u) => u.username !== username));
    refresh();
  };

  // ── TOGGLE ESTADO ──
  const toggleEstado = (username: string) => {
    const existing = getStoredUsers();
    const updated = existing.map((u) =>
      u.username === username
        ? { ...u, estado: u.estado === "Activo" ? ("Inactivo" as const) : ("Activo" as const) }
        : u
    );
    saveStoredUsers(updated);
    refresh();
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

            {/* Crear usuario */}
            <Dialog open={createOpen} onOpenChange={(o) => { setCreateOpen(o); setError(""); }}>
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
                <form onSubmit={handleCrear} className="space-y-4 mt-2">
                  {error && (
                    <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
                      {error}
                    </p>
                  )}
                  <div className="space-y-2">
                    <Label>Usuario *</Label>
                    <Input
                      placeholder="Nombre de usuario para login"
                      required
                      value={nuevoUsuario.username}
                      onChange={(e) =>
                        setNuevoUsuario({ ...nuevoUsuario, username: e.target.value.trim() })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Nombre completo *</Label>
                    <Input
                      placeholder="Nombre completo"
                      required
                      value={nuevoUsuario.nombre}
                      onChange={(e) =>
                        setNuevoUsuario({ ...nuevoUsuario, nombre: e.target.value.toUpperCase() })
                      }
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
                    <Label>Contraseña *</Label>
                    <div className="relative">
                      <Input
                        type={showPass ? "text" : "password"}
                        placeholder="Contraseña"
                        required
                        value={nuevoUsuario.password}
                        onChange={(e) =>
                          setNuevoUsuario({ ...nuevoUsuario, password: e.target.value })
                        }
                        className="pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass(!showPass)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                      >
                        {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Rol</Label>
                    <Select
                      value={nuevoUsuario.role}
                      onValueChange={(val) =>
                        setNuevoUsuario({ ...nuevoUsuario, role: val as UserRole })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="user">Usuario</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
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
          <CardTitle className="text-base">
            Lista de Usuarios ({usuariosFiltrados.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Usuario</TableHead>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead className="text-center">Rol</TableHead>
                  <TableHead className="text-center">Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {usuariosFiltrados.map((u) => (
                  <TableRow key={u.username}>
                    <TableCell className="font-mono font-medium">{u.username}</TableCell>
                    <TableCell>{u.nombre}</TableCell>
                    <TableCell>{u.email}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant={u.role === "admin" ? "default" : "secondary"}>
                        {u.role === "admin" ? "Admin" : "Usuario"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <button onClick={() => toggleEstado(u.username)}>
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
                              ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100 cursor-pointer"
                              : "cursor-pointer"
                          }
                        >
                          {u.estado}
                        </Badge>
                      </button>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => openEdit(u)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-red-500 hover:text-red-700"
                          onClick={() => handleEliminar(u.username)}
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

      {/* Modal Editar */}
      <Dialog open={!!editTarget} onOpenChange={(o) => { if (!o) setEditTarget(null); }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Editar Usuario: {editTarget?.username}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleGuardar} className="space-y-4 mt-2">
            <div className="space-y-2">
              <Label>Nombre completo *</Label>
              <Input
                required
                value={editForm.nombre}
                onChange={(e) =>
                  setEditForm({ ...editForm, nombre: e.target.value.toUpperCase() })
                }
              />
            </div>
            <div className="space-y-2">
              <Label>Email *</Label>
              <Input
                type="email"
                required
                value={editForm.email}
                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Nueva contraseña (dejar vacío para no cambiar)</Label>
              <div className="relative">
                <Input
                  type={showPass ? "text" : "password"}
                  placeholder="Nueva contraseña"
                  value={editForm.password}
                  onChange={(e) => setEditForm({ ...editForm, password: e.target.value })}
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Rol</Label>
              <Select
                value={editForm.role}
                onValueChange={(val) => setEditForm({ ...editForm, role: val as UserRole })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="user">Usuario</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
              <Button type="submit" className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white gap-2">
                <Save className="h-4 w-4" /> GUARDAR
              </Button>
              <Button type="button" variant="outline" onClick={() => setEditTarget(null)} className="gap-2">
                <X className="h-4 w-4" /> Cancelar
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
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
            <Button type="submit" className="bg-red-600 hover:bg-red-700 text-white gap-2">
              <Shield className="h-4 w-4" />
              BLOQUEAR CURP
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            CURPs Bloqueadas ({curpBloqueadas.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {curpBloqueadas.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No hay CURPs bloqueadas</p>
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
