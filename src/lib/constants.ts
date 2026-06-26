// Estados de Mexico
export const ESTADOS_MEXICO = [
  "Aguascalientes",
  "Baja California",
  "Baja California Sur",
  "Campeche",
  "Coahuila",
  "Colima",
  "Chiapas",
  "Chihuahua",
  "Ciudad de Mexico",
  "Durango",
  "Guanajuato",
  "Guerrero",
  "Hidalgo",
  "Jalisco",
  "Estado de Mexico",
  "Michoacan",
  "Morelos",
  "Nayarit",
  "Nuevo Leon",
  "Oaxaca",
  "Puebla",
  "Queretaro",
  "Quintana Roo",
  "San Luis Potosi",
  "Sinaloa",
  "Sonora",
  "Tabasco",
  "Tamaulipas",
  "Tlaxcala",
  "Veracruz",
  "Yucatan",
  "Zacatecas",
];

// Opciones de emision para constancia fiscal
export const EMISION_OPTIONS = [
  "CUAUHTEMOC, CIUDAD DE MEXICO",
  "AGUASCALIENTES, AGUASCALIENTES",
  "LOS CABOS, BAJA CALIFORNIA SUR",
  "LA PAZ, BAJA CALIFORNIA SUR",
  "ENSENADA, BAJA CALIFORNIA",
  "MEXICALI, BAJA CALIFORNIA",
  "TECATE, BAJA CALIFORNIA",
  "TIJUANA, BAJA CALIFORNIA",
  "CAMPECHE, CAMPECHE",
  "CIUDAD DEL CARMEN, CAMPECHE",
  "TAPACHULA, CHIAPAS",
  "TUXTLA GUTIERREZ, CHIAPAS",
  "SAN CRISTOBAL DE LAS CASAS, CHIAPAS",
  "COMITAN DE DOMINGUEZ, CHIAPAS",
  "CHIHUAHUA, CHIHUAHUA",
  "JUAREZ, CHIHUAHUA",
  "MANZANILLO, COLIMA",
  "XOCHIMILCO, CIUDAD DE MEXICO",
  "MIGUEL HIDALGO, CIUDAD DE MEXICO",
  "ECATEPEC DE MORELOS, ESTADO DE MEXICO",
  "NAUCALPAN DE JUAREZ, ESTADO DE MEXICO",
  "TEXCOCO, ESTADO DE MEXICO",
  "VALLE DE BRAVO, ESTADO DE MEXICO",
  "CELAYA, GUANAJUATO",
  "GUANAJUATO, GUANAJUATO",
  "IRAPUATO, GUANAJUATO",
  "LEON, GUANAJUATO",
  "SALAMANCA, GUANAJUATO",
  "SAN MIGUEL DE ALLENDE, GUANAJUATO",
  "ACAPULCO DE JUAREZ, GUERRERO",
  "CHILPANCINGO DE LOS BRAVOS, GUERRERO",
  "IGUALA DE LA INDEPENDENCIA, GUERRERO",
  "ZIHUATANEJO DE AZUETA, GUERRERO",
  "GUADALAJARA, JALISCO",
  "LAGOS DE MORENO, JALISCO",
  "ZAPOPAN, JALISCO",
  "MONTERREY, NUEVO LEON",
  "GALEANA, NUEVO LEON",
  "OAXACA DE JUAREZ, OAXACA",
  "PUERTO ESCONDIDO, OAXACA",
  "SALINA CRUZ, OAXACA",
  "JUCHITAN DE ZARAGOZA, OAXACA",
  "SAN JUAN BAUTISTA TUXTEPEC, OAXACA",
  "PUEBLA, PUEBLA",
  "JUAN DEL RIO, QUERETARO",
  "QUERETARO, QUERETARO",
  "CANCUN, QUINTANA ROO",
  "COZUMEL, QUINTANA ROO",
  "PLAYA DEL CARMEN, QUINTANA ROO",
  "CULIACAN, SINALOA",
  "GUASAVE, SINALOA",
  "NOVOLATO, SINALOA",
  "SALVADOR ALVARADO, SINALOA",
  "LOS MOCHIS, SINALOA",
  "HERMOSILLO, SONORA",
  "GUAYMAS, SONORA",
  "NOGALES, SONORA",
  "NAVOJOA, SONORA",
  "CARDENAS, TABASCO",
  "CENTRO, TABASCO",
  "VILLAHERMOSA, TABASCO",
  "APIZACO, TLAXCALA",
  "TLAXCALA, TLAXCALA",
  "MATAMOROS, TAMAULIPAS",
  "MIGUEL ALEMAN, TAMAULIPAS",
  "CIUDAD VICTORIA, TAMAULIPAS",
  "CIUDAD MANTE, TAMAULIPAS",
  "NUEVO LAREDO, TAMAULIPAS",
  "REYNOSA, TAMAULIPAS",
  "SAN FERNANDO, TAMAULIPAS",
  "TAMPICO, TAMAULIPAS",
  "SAN LUIS POTOSI, SAN LUIS POTOSI",
  "CIUDAD VALLES, SAN LUIS POTOSI",
  "MATEHUALA, SAN LUIS POTOSI",
  "BOCA DEL RIO, VERACRUZ",
  "COATZACOALCOS, VERACRUZ",
  "CORDOBA, VERACRUZ",
  "ORIZABA, VERACRUZ",
  "POZA RICA, VERACRUZ",
  "TUXPAN, VERACRUZ",
  "XALAPA, VERACRUZ",
  "MERIDA, YUCATAN",
  "VALLADOLID, YUCATAN",
  "FRESNILLO, ZACATECAS",
];

export const DIAS = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, "0"));
export const MESES_NUM = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0"));
export const MESES_NOMBRE = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];
export const ANIOS = Array.from({ length: 36 }, (_, i) => String(1990 + i));
export const PROMEDIOS = Array.from({ length: 31 }, (_, i) => (7 + i * 0.1).toFixed(1));

export const NIVELES_EDUCATIVOS = [
  { group: "Primaria", options: ["PRIMARIA"] },
  { group: "Secundaria", options: ["SECUNDARIA", "SECUNDARIA FORMATO VERDE"] },
  { group: "Preparatoria", options: ["PREPARATORIA ABIERTA BLANCO", "PREPARATORIA ABIERTA VERDE"] },
  { group: "Bachillerato", options: ["DGTI TECNOLOGICO"] },
];

export const TIPOS_RECETA = [
  "Infeccion Estomacal",
  "Resfriado Comun",
  "Diarrea",
  "Esguince",
  "Gastroenteritis",
];

// Menu items
export type PageId =
  | "inicio"
  | "usuarios"
  | "bloquear-curp"
  | "certificado-inea"
  | "certificado-normal"
  | "crear-titulo"
  | "carta-pasante"
  | "antecedentes-penales"
  | "certificado-covid"
  | "receta-imss"
  | "incapacidad-imss"
  | "rfc"
  | "rfc-curp"
  | "acta-nacimiento"
  | "acta-nacimiento-curp"
  | "localizacion-idcif"
  | "numero-seguro"
  | "acta-matrimonio"
  | "acta-divorcio"
  | "acta-defuncion";

export interface MenuItem {
  id: PageId;
  label: string;
  icon: string;
  disabled?: boolean;
}

export const ADMIN_MENU: MenuItem[] = [
  { id: "inicio", label: "Inicio", icon: "Home" },
  { id: "usuarios", label: "Usuarios", icon: "Users" },
  { id: "bloquear-curp", label: "Bloquear (CURP)", icon: "Shield" },
];

export const DOCUMENTOS_MENU: MenuItem[] = [
  { id: "certificado-inea", label: "+ Certificado INEA", icon: "FilePlus" },
  { id: "certificado-normal", label: "+ Certificado NORMAL", icon: "FilePlus" },
  { id: "crear-titulo", label: "Crear Titulo", icon: "FilePlus" },
  { id: "carta-pasante", label: "Carta Pasante", icon: "FilePlus" },
  { id: "antecedentes-penales", label: "Antecedentes Penales", icon: "FilePlus" },
  { id: "certificado-covid", label: "Certificados Covid", icon: "FilePlus" },
  { id: "receta-imss", label: "Receta IMMS", icon: "FilePlus" },
  { id: "incapacidad-imss", label: "Incapacidad IMMS", icon: "FilePlus" },
  { id: "rfc", label: "RFC", icon: "FilePlus" },
  { id: "rfc-curp", label: "RFC CON CURP", icon: "FilePlus" },
  { id: "acta-nacimiento", label: "ACTA NACIMIENTO", icon: "FilePlus" },
  { id: "acta-nacimiento-curp", label: "ACTA NACIMIENTO (CURP)", icon: "FilePlus" },
  { id: "acta-matrimonio", label: "ACTA MATRIMONIO", icon: "FilePlus" },
  { id: "acta-divorcio", label: "ACTA DIVORCIO", icon: "FilePlus" },
  { id: "acta-defuncion", label: "ACTA DEFUNCION", icon: "FilePlus" },
  { id: "localizacion-idcif", label: "LOCALIZACION IDCIF", icon: "FilePlus" },
  { id: "numero-seguro", label: "NUMERO DE SEGURO", icon: "FilePlus" },
];
