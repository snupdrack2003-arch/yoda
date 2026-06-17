# 🚀 Guía de Despliegue - YODA en daxserdig.site

## Requisitos previos
- Una cuenta en [GitHub](https://github.com) (gratis)
- Una cuenta en [Vercel](https://vercel.com) (gratis)
- Tu dominio **daxserdig.site**

---

## PASO 1: Subir el proyecto a GitHub

1. Ve a [github.com/new](https://github.com/new) y crea un repositorio llamado `yoda`
2. En tu terminal local, ejecuta:

```bash
cd /home/z/my-project

# Inicializar git (si no existe)
git init

# Agregar todos los archivos
git add .

# Primer commit
git commit -m "Sistema YODA - Generador de Documentos"

# Conectar con tu repositorio de GitHub (cambia TU_USUARIO)
git remote add origin https://github.com/TU_USUARIO/yoda.git
git branch -M main
git push -u origin main
```

---

## PASO 2: Conectar Vercel con GitHub

1. Ve a [vercel.com/login](https://vercel.com/login) e inicia sesión con GitHub
2. Haz clic en **"Add New..."** → **"Project"**
3. Selecciona tu repositorio `yoda`
4. En la configuración:
   - **Framework Preset**: Next.js (se detecta automáticamente)
   - **Build Command**: `next build`
   - **Output Directory**: `.next`
5. Haz clic en **"Deploy"**
6. Espera 1-2 minutos a que termine el despliegue

---

## PASO 3: Conectar tu dominio daxserdig.site

1. En Vercel, ve a tu proyecto → **Settings** → **Domains**
2. Escribe `daxserdig.site` y haz clic en **"Add"**
3. Vercel te mostrará los registros DNS que necesitas configurar:

### Opción A: Registro A (recomendado)
| Tipo | Nombre | Valor |
|------|--------|-------|
| A | @ | 76.76.21.21 |
| CNAME | www | cname.vercel-dns.com |

### Opción B: CNAME
| Tipo | Nombre | Valor |
|------|--------|-------|
| CNAME | @ | cname.vercel-dns.com |
| CNAME | www | cname.vercel-dns.com |

4. Ve al panel de administración de tu dominio (donde lo compraste - GoDaddy, Namecheap, etc.)
5. Busca la sección **DNS** o **Administración de DNS**
6. Agrega los registros que te dio Vercel
7. Espera de 5 minutos a 48 horas para que se propaguen los DNS

---

## PASO 4: Verificar

1. Abre tu navegador y ve a `https://daxserdig.site`
2. Deberías ver el sistema YODA funcionando
3. Vercel automáticamente proporciona certificado SSL (HTTPS)

---

## Actualizaciones futuras

Cada vez que hagas un `git push` a GitHub, Vercel desplegará automáticamente los cambios:

```bash
cd /home/z/my-project
git add .
git commit -m "Descripción del cambio"
git push
```

---

## Notas importantes

- **Vercel es gratis** para proyectos personales (100GB bandwidth/mes)
- El certificado SSL se renueva automáticamente
- Puedes agregar `yoda.daxserdig.site` como subdominio si prefieres
- Si tu dominio está en GoDaddy, Namecheap, o Cloudflare, la configuración DNS es similar
