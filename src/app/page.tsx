"use client";

import React, { useState } from "react";
import { AppSidebar, AppHeader } from "@/components/layout";
import { Dashboard } from "@/components/dashboard";
import { CertificadoINEAForm, CertificadoNormalForm } from "@/components/forms/certificados";
import { CrearTituloForm, CartaPasanteForm } from "@/components/forms/titulo";
import { AntecedentesPenalesForm, CertificadoCovidForm } from "@/components/forms/penales-covid";
import { RecetaIMSSForm, IncapacidadIMSSForm } from "@/components/forms/imss";
import { ConstanciaFiscalForm, ConstanciaFiscalCURPForm } from "@/components/forms/rfc";
import { ActaNacimientoForm, NumeroSeguroForm, ActaNacimientoCURPForm, LocalizacionIDCIFForm } from "@/components/forms/actas-nss";
import { ActaMatrimonioForm, ActaDivorcioForm, ActaDefuncionForm } from "@/components/forms/actas-civiles";
import { UsuariosForm, BloquearCURPForm } from "@/components/forms/usuarios";
import { LoginPage } from "@/components/login";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import type { PageId } from "@/lib/constants";
import { DOCUMENTOS_MENU } from "@/lib/constants";

const PAGE_TITLES: Record<PageId, string> = {
  inicio: "Inicio",
  usuarios: "Usuarios",
  "bloquear-curp": "Bloquear (CURP)",
  "certificado-inea": "Certificado INEA",
  "certificado-normal": "Certificado Normal",
  "crear-titulo": "Crear Titulo",
  "carta-pasante": "Carta Pasante",
  "antecedentes-penales": "Antecedentes Penales",
  "certificado-covid": "Certificados Covid",
  "receta-imss": "Receta IMMS",
  "incapacidad-imss": "Incapacidad IMMS",
  rfc: "RFC",
  "rfc-curp": "RFC CON CURP",
  "acta-nacimiento": "Acta de Nacimiento",
  "acta-nacimiento-curp": "Acta de Nacimiento",
  "acta-matrimonio": "Acta de Matrimonio",
  "acta-divorcio": "Acta de Divorcio",
  "acta-defuncion": "Acta de Defunción",
  "localizacion-idcif": "Localización de IDCIF",
  "numero-seguro": "Numero de Seguro Social",
};

// Set of document creation page IDs (restricted for "user" role)
const DOCUMENT_PAGES = new Set<PageId>(DOCUMENTOS_MENU.map((m) => m.id));

// Admin-only pages
const ADMIN_PAGES = new Set<PageId>(["usuarios", "bloquear-curp"]);

function RestrictedPage() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center mb-6">
        <svg
          className="h-10 w-10 text-red-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-slate-800 mb-2">Acceso Restringido</h2>
      <p className="text-muted-foreground max-w-md">
        No tienes permisos para crear documentos. Contacta al administrador para obtener acceso.
      </p>
    </div>
  );
}

function PageContent({
  page,
  onNavigate,
  userRole,
}: {
  page: PageId;
  onNavigate: (p: PageId) => void;
  userRole: "admin" | "user";
}) {
  // If user role is "user" and they try to access document pages, show restricted
  if (userRole === "user" && DOCUMENT_PAGES.has(page)) {
    return <RestrictedPage />;
  }

  // If user role is "user" and they try to access admin pages, show restricted
  if (userRole === "user" && ADMIN_PAGES.has(page)) {
    return <RestrictedPage />;
  }

  switch (page) {
    case "inicio":
      return <Dashboard onNavigate={onNavigate} userRole={userRole} />;
    case "usuarios":
      return <UsuariosForm />;
    case "bloquear-curp":
      return <BloquearCURPForm />;
    case "certificado-inea":
      return <CertificadoINEAForm />;
    case "certificado-normal":
      return <CertificadoNormalForm />;
    case "crear-titulo":
      return <CrearTituloForm />;
    case "carta-pasante":
      return <CartaPasanteForm />;
    case "antecedentes-penales":
      return <AntecedentesPenalesForm />;
    case "certificado-covid":
      return <CertificadoCovidForm />;
    case "receta-imss":
      return <RecetaIMSSForm />;
    case "incapacidad-imss":
      return <IncapacidadIMSSForm />;
    case "rfc":
      return <ConstanciaFiscalForm />;
    case "rfc-curp":
      return <ConstanciaFiscalCURPForm />;
    case "acta-nacimiento":
      return <ActaNacimientoForm />;
    case "acta-nacimiento-curp":
      return <ActaNacimientoCURPForm />;
    case "acta-matrimonio":
      return <ActaMatrimonioForm />;
    case "acta-divorcio":
      return <ActaDivorcioForm />;
    case "acta-defuncion":
      return <ActaDefuncionForm />;
    case "localizacion-idcif":
      return <LocalizacionIDCIFForm />;
    case "numero-seguro":
      return <NumeroSeguroForm />;
    default:
      return <Dashboard onNavigate={onNavigate} userRole={userRole} />;
  }
}

export default function Home() {
  const { user, isAuthenticated, logout } = useAuth();
  const { toast } = useToast();
  const [activePage, setActivePage] = useState<PageId>("inicio");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Show login page if not authenticated
  if (!isAuthenticated || !user) {
    return <LoginPage />;
  }

  const handleNavigate = (page: PageId) => {
    // Check if user role is "user" and they're trying to create a document
    if (user.role === "user" && DOCUMENT_PAGES.has(page)) {
      toast({
        title: "Acceso Denegado",
        description: "No tienes permisos para crear documentos. Contacta al administrador.",
        variant: "destructive",
      });
      // Still navigate so they see the restricted page
      setActivePage(page);
      setSidebarOpen(false);
      return;
    }

    // Check if user role is "user" and they're trying to access admin pages
    if (user.role === "user" && ADMIN_PAGES.has(page)) {
      toast({
        title: "Acceso Denegado",
        description: "No tienes permisos para acceder a esta seccion. Solo el administrador puede gestionar usuarios y CURPs.",
        variant: "destructive",
      });
      setActivePage(page);
      setSidebarOpen(false);
      return;
    }

    setActivePage(page);
    setSidebarOpen(false);
  };

  const handleLogout = () => {
    logout();
    setActivePage("inicio");
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <AppSidebar
        activePage={activePage}
        onNavigate={handleNavigate}
        collapsed={!sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        userRole={user.role}
      />

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <AppHeader
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          userName={user.nombre}
          userRole={user.role}
          onLogout={handleLogout}
        />

        {/* Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto p-4 md:p-6 lg:p-8">
            {/* Page title */}
            {activePage !== "inicio" && (
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-800">
                  {PAGE_TITLES[activePage]}
                </h1>
                <p className="text-sm text-muted-foreground mt-1">
                  Yoda - Generador de Documentos
                </p>
              </div>
            )}
            <PageContent page={activePage} onNavigate={handleNavigate} userRole={user.role} />
          </div>

          {/* Footer */}
          <footer className="border-t bg-white mt-auto">
            <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between text-sm text-muted-foreground">
              <span>2024 &copy; Yoda.</span>
              <span>Diseno y desarrollo por Deckso Gamez</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
