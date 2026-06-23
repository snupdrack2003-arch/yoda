"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { UserPlus, Trash2, Edit, Search, Shield, Eye, EyeOff, Save, X, Loader2 } from "lucide-react";
import {
  dbGetAllUsers, dbCreateUser, dbUpdateUser, dbDeleteUser,
  type SupabaseUser, type UserRole,
} from "@/lib/auth";

const EMPTY_FORM = { username: "", nombre: "", email: "", password: "", role: "user" as UserRole };

export function UsuariosForm() {
  const [usuarios, setUsuarios] = useState<SupabaseUser[]>([]);
  const [busqueda, setBusqueda] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<SupabaseUser | null>(null);
  const [showPass, setShowPass] = useState(false);
  const [nuevoUsuario, setNuevoUsuario] = useState(EMPTY_FORM);
  const [editForm, setEditForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [loadingList, setLoadingList] = useState(true);

  const refresh = useCallback(async () => {
    setLoadingList(true);
    try {
      const data = await dbGetAllUsers();
      setUsuarios(data);
    } catch {
      setError("Error al cargar usuarios");
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const filtrados = usuarios.filter(
    (u) =>
      u.username.toLowerCase().includes(busqueda.toLowerCase()) ||
      u.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      u.email.toLowerCase().includes(busqueda.toLowerCase())
  );

  // ── CREATE ──
  const handleCrear = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      await dbCreateUser({
        username: nuevoUsuario.username.trim(),
        password: nuevoUsuario.password,
        nombre: nuevoUsuario.nombre,
        email: nuevoUsuario.email,
        role: nuevoUsuario.role,
        creditos: 0,
        estado: "Activo",
      });
      await refresh();
      setNuevoUsuario(EMPTY_FORM);
      setCreateOpen(false);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg.includes("duplicate") ? "Ya existe un usuario con ese nombre." : "Error al crear usuario.");
    } finally {
      setSaving(false);
    }
  };

  // ── EDIT ──
  const openEdit = (u: SupabaseUser) => {
    setEditTarget(u);
    setEditForm({ username: u.username, nombre: u.nombre, email: u.email, password: "", role: u.role });
    setError("");
  };

  const handleGuardar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTarget) return;
    setSaving(true);
    try {
      const changes: Partial<SupabaseUser> = {
        nombre: editForm.nombre,
        email: editForm.email,
        role: editForm.role,
      };
      if (editForm.password) changes.password = editForm.password;
      await dbUpdateUser(editTarget.username, changes);
      await refresh();
      setEditTarget(null);
    } catch {
      setError("Error al guardar cambios.");
    } finally {
      setSaving(false);
    }
  };

  // ── DELETE ──
  const handleEliminar = async (username: string) => {
    if (username === "admin") { alert("No puedes eliminar al administrador principal."); return; }
    if (!confirm(`¿Eliminar usuario "${username}"?`)) return;
    try {
      await dbDeleteUser(username);
      await refresh();
    } catch {
      alert("Error al eliminar usuario.");
    }
  };

  // ── TOGGLE ESTADO ──
  const toggleEstado = async (u: SupabaseUser) => {
    const nuevoEstado = u.estado === "Activo" ? "Inactivo" : "Activo";
    try {
      await dbUpdateUser(u.username, { estado: nuevoEstado });
      await refresh();
    } catch {
      alert("Error al cambiar estado.");
    }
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

            <Dialog open={createOpen} onOpenChange={(o) => { setCreateOpen(o); setError(""); }}>
              <DialogTrigger asChild>
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2">
                  <UserPlus className="h-4 w-4" /> Crear Usuario
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader><DialogTitle>Crear Nuevo Usuario</DialogTitle></DialogHeader>
                <form onSubmit={handleCrear} className="space-y-4 mt-2">
                  {error && <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">{error}</p>}
                  <div className="space-y-2">
                    <Label>Usuario *</Label>
                    <Input required placeholder="Nombre de usuario para login" value={nuevoUsuario.username}
                      onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, username: e.target.value.trim() })} />
                  </div>
                  <div className="space-y-2">
                    <Label>Nombre completo *</Label>
                    <Input required placeholder="Nombre completo" value={nuevoUsuario.nombre}
                      onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, nombre: e.target.value.toUpperCase() })} />
                  </div>
                  <div className="space-y-2">
                    <Label>Email *</Label>
                    <Input type="email" required placeholder="correo@ejemplo.com" value={nuevoUsuario.email}
                      onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, email: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <Label>Contraseña *</Label>
                    <div className="relative">
                      <Input type={showPass ? "text" : "password"} required placeholder="Contraseña"
                        value={nuevoUsuario.password} className="pr-10"
                        onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, password: e.target.value })} />
                      <button type="button" onClick={() => setShowPass(!showPass)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                        {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Rol</Label>
                    <Select value={nuevoUsuario.role} onValueChange={(v) => setNuevoUsuario({ ...nuevoUsuario, role: v as UserRole })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="user">Usuario</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button type="submit" disabled={saving} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white gap-2">
                    {saving ? <><Loader2 className="h-4 w-4 animate-spin" /> Guardando...</> : "CREAR USUARIO"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>

      {/* Tabla */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Lista de Usuarios ({filtrados.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {loadingList ? (
            <div className="flex items-center justify-center py-12 gap-2 text-muted-foreground">
              <Loader2 className="h-5 w-5 animate-spin" /> Cargando usuarios...
            </div>
          ) : (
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
                  {filtrados.map((u) => (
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
                        <button onClick={() => toggleEstado(u)}>
                          <Badge
                            variant={u.estado === "Activo" ? "default" : u.estado === "Suspendido" ? "destructive" : "secondary"}
                            className={u.estado === "Activo" ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100 cursor-pointer" : "cursor-pointer"}
                          >
                            {u.estado}
                          </Badge>
                        </button>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(u)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-700" onClick={() => handleEliminar(u.username)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Modal Editar */}
      <Dialog open={!!editTarget} onOpenChange={(o) => { if (!o) setEditTarget(null); }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader><DialogTitle>Editar: {editTarget?.username}</DialogTitle></DialogHeader>
          <form onSubmit={handleGuardar} className="space-y-4 mt-2">
            {error && <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">{error}</p>}
            <div className="space-y-2">
              <Label>Nombre completo *</Label>
              <Input required value={editForm.nombre}
                onChange={(e) => setEditForm({ ...editForm, nombre: e.target.value.toUpperCase() })} />
            </div>
            <div className="space-y-2">
              <Label>Email *</Label>
              <Input type="email" required value={editForm.email}
                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Nueva contraseña (dejar vacío para no cambiar)</Label>
              <div className="relative">
                <Input type={showPass ? "text" : "password"} placeholder="Nueva contraseña"
                  value={editForm.password} className="pr-10"
                  onChange={(e) => setEditForm({ ...editForm, password: e.target.value })} />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Rol</Label>
              <Select value={editForm.role} onValueChange={(v) => setEditForm({ ...editForm, role: v as UserRole })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="user">Usuario</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
              <Button type="submit" disabled={saving} className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white gap-2">
                {saving ? <><Loader2 className="h-4 w-4 animate-spin" /> Guardando...</> : <><Save className="h-4 w-4" /> GUARDAR</>}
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
    setCurpBloqueadas([{
      id: curpBloqueadas.length + 1,
      curp: nuevaCurp.toUpperCase(),
      motivo: motivo || "Sin motivo especificado",
      fecha: new Date().toISOString().split("T")[0],
    }, ...curpBloqueadas]);
    setNuevaCurp(""); setMotivo("");
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader><CardTitle className="text-emerald-700">Bloquear CURP</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleBloquear} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>CURP *</Label>
                <Input placeholder="Ingresa la CURP a bloquear" value={nuevaCurp} required
                  onChange={(e) => setNuevaCurp(e.target.value.toUpperCase())} maxLength={18} />
              </div>
              <div className="space-y-2">
                <Label>Motivo</Label>
                <Input placeholder="Motivo del bloqueo" value={motivo}
                  onChange={(e) => setMotivo(e.target.value.toUpperCase())} />
              </div>
            </div>
            <Button type="submit" className="bg-red-600 hover:bg-red-700 text-white gap-2">
              <Shield className="h-4 w-4" /> BLOQUEAR CURP
            </Button>
          </form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle className="text-base">CURPs Bloqueadas ({curpBloqueadas.length})</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>CURP</TableHead><TableHead>Motivo</TableHead>
                  <TableHead>Fecha</TableHead><TableHead className="text-right">Accion</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {curpBloqueadas.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-mono font-medium">{c.curp}</TableCell>
                    <TableCell>{c.motivo}</TableCell>
                    <TableCell>{c.fecha}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm" className="text-emerald-600 border-emerald-300 hover:bg-emerald-50"
                        onClick={() => setCurpBloqueadas(curpBloqueadas.filter((x) => x.id !== c.id))}>
                        Desbloquear
                      </Button>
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
