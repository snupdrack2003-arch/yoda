"use client";

import React from "react";
import {
  Home,
  FilePlus,
  LayoutDashboard,
  Users,
  Shield,
  ChevronDown,
  LogOut,
  Menu,
  X,
  Lock,
  UserCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import {
  ADMIN_MENU,
  DOCUMENTOS_MENU,
  type PageId,
  type MenuItem,
} from "@/lib/constants";
import type { UserRole } from "@/lib/auth";

const iconMap: Record<string, React.ElementType> = {
  Home,
  FilePlus,
  Users,
  Shield,
};

interface AppSidebarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  collapsed: boolean;
  onToggle: () => void;
  userRole: UserRole;
}

export function AppSidebar({
  activePage,
  onNavigate,
  collapsed,
  onToggle,
  userRole,
}: AppSidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {!collapsed && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      <aside
        className={`fixed top-0 left-0 z-50 h-full bg-slate-900 text-white transition-all duration-300 flex flex-col ${
          collapsed ? "-translate-x-full lg:translate-x-0 lg:w-16" : "w-64"
        } lg:relative lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 h-16 border-b border-slate-700">
          <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center font-bold text-sm flex-shrink-0">
            Y
          </div>
          {!collapsed && (
            <span className="text-lg font-bold tracking-wider">YODA</span>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="ml-auto text-slate-400 hover:text-white lg:hidden"
            onClick={onToggle}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          {/* Admin section - only show for admin role */}
          {userRole === "admin" && (
            <div className="px-3 mb-2">
              {!collapsed && (
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-3">
                  Administracion
                </p>
              )}
              {ADMIN_MENU.map((item) => (
                <SidebarItem
                  key={item.id}
                  item={item}
                  active={activePage === item.id}
                  onClick={() => onNavigate(item.id)}
                  collapsed={collapsed}
                />
              ))}
            </div>
          )}

          {/* Documents section */}
          <div className="px-3 mt-4">
            {!collapsed && (
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-3">
                Crear documentos
              </p>
            )}
            {DOCUMENTOS_MENU.map((item) => (
              <SidebarItem
                key={item.id}
                item={item}
                active={activePage === item.id}
                onClick={() => onNavigate(item.id)}
                collapsed={collapsed}
                restricted={userRole === "user"}
              />
            ))}
          </div>
        </nav>

        {/* Footer */}
        {!collapsed && (
          <div className="px-4 py-3 border-t border-slate-700 text-xs text-slate-500">
            2024 &copy; Yoda
          </div>
        )}
      </aside>
    </>
  );
}

function SidebarItem({
  item,
  active,
  onClick,
  collapsed,
  restricted = false,
}: {
  item: MenuItem;
  active: boolean;
  onClick: () => void;
  collapsed: boolean;
  restricted?: boolean;
}) {
  const Icon = iconMap[item.icon] || FilePlus;
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors mb-1 ${
        active
          ? "bg-emerald-600 text-white"
          : restricted
          ? "text-slate-500 hover:bg-slate-800 hover:text-slate-400"
          : "text-slate-300 hover:bg-slate-800 hover:text-white"
      } ${collapsed ? "justify-center" : ""}`}
      title={collapsed ? item.label : undefined}
    >
      {restricted ? (
        <Lock className="h-4 w-4 flex-shrink-0 text-slate-500" />
      ) : (
        <Icon className="h-4 w-4 flex-shrink-0" />
      )}
      {!collapsed && (
        <span className="truncate flex-1 text-left">{item.label}</span>
      )}
      {!collapsed && restricted && (
        <Lock className="h-3 w-3 flex-shrink-0 text-slate-600" />
      )}
    </button>
  );
}

interface AppHeaderProps {
  onToggleSidebar: () => void;
  userName?: string;
  userRole?: UserRole;
  onLogout?: () => void;
}

export function AppHeader({
  onToggleSidebar,
  userName = "Admin",
  userRole = "admin",
  onLogout,
}: AppHeaderProps) {
  return (
    <header className="h-16 border-b bg-white flex items-center justify-between px-4 flex-shrink-0">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={onToggleSidebar}
        >
          <Menu className="h-5 w-5" />
        </Button>

        {/* Complementos dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="hidden sm:flex gap-1">
              <FilePlus className="h-4 w-4" />
              Complementos
              <ChevronDown className="h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Tutorial para conversion masiva PC</DropdownMenuItem>
            <DropdownMenuItem>Conversion Telefonos</DropdownMenuItem>
            <DropdownMenuItem>Obtencion de datos para actas</DropdownMenuItem>
            <DropdownMenuItem>Obtencion de datos para RFC con curp</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Documentos Originales dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="hidden sm:flex gap-1">
              <FilePlus className="h-4 w-4" />
              Documentos Originales Creditos
              <ChevronDown className="h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Actas Nacimiento Matrimonio o Defuncion</DropdownMenuItem>
            <DropdownMenuItem>RFC original solo CURP</DropdownMenuItem>
            <DropdownMenuItem>NSS</DropdownMenuItem>
            <DropdownMenuItem>Vigencia de derechos</DropdownMenuItem>
            <DropdownMenuItem>Semanas cotizadas</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Comprar creditos dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="hidden sm:flex gap-1">
              <FilePlus className="h-4 w-4" />
              Comprar creditos
              <ChevronDown className="h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>100 creditos</DropdownMenuItem>
            <DropdownMenuItem>500 creditos</DropdownMenuItem>
            <DropdownMenuItem>1000 creditos</DropdownMenuItem>
            <DropdownMenuItem>2000 creditos</DropdownMenuItem>
            <DropdownMenuItem>5000 creditos</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* User menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="gap-2">
            <div className={`w-8 h-8 rounded-full ${userRole === "admin" ? "bg-emerald-600" : "bg-blue-600"} text-white flex items-center justify-center text-xs font-bold`}>
              {userName.charAt(0).toUpperCase()}
            </div>
            <span className="hidden sm:inline">{userName}</span>
            <Badge
              variant={userRole === "admin" ? "default" : "secondary"}
              className={`text-[10px] px-1.5 py-0 ${
                userRole === "admin"
                  ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100"
                  : "bg-blue-100 text-blue-700 hover:bg-blue-100"
              }`}
            >
              {userRole === "admin" ? "ADMIN" : "USER"}
            </Badge>
            <ChevronDown className="h-3 w-3" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium">{userName}</p>
              <p className="text-xs text-muted-foreground">
                Rol: {userRole === "admin" ? "Administrador" : "Usuario"}
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="gap-2 text-red-600 focus:text-red-600" onClick={onLogout}>
            <LogOut className="h-4 w-4" />
            Cerrar Sesion
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
