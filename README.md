# pmnails.com - Sitio Web Oficial

Repositorio privado del sitio web oficial de **Paula Muñoz Nails**.
Este proyecto es una aplicación web moderna, diseñada para ofrecer alto rendimiento, estética premium y una experiencia de usuario fluida.

---

## 🏗️ Arquitectura y Stack Tecnológico

El proyecto está construido sobre un stack moderno optimizado para velocidad y SEO:

*   **Core**: [Astro 5](https://astro.build) (Rendering Híbrido: Estático + SSR).
*   **Estilos**: [Tailwind CSS v4](https://tailwindcss.com).
*   **Lenguaje**: TypeScript (Tipado estricto).
*   **Runtime & Paquetes**: [Bun](https://bun.sh) (Gestor de paquetes y runtime de alto rendimiento).
*   **Iconos**: Tabler Icons (SVG optimizados manualmente).

---

## 🌍 Infraestructura y Despliegue

La infraestructura actual está configurada para garantizar disponibilidad y seguridad:

### 1. Entornos de Ejecución
*   **Proveedor**: [Vercel](https://vercel.com).
*   **Producción**: `pmnails.com` (Rama `main`).
*   *Nota: Configurado para usar Bun Runtime en Vercel.*

### 2. Red y Dominios
*   **Registrador de Dominio**: DonDominio.
*   **DNS & CDN**: [Cloudflare](https://cloudflare.com).
    *   Gestión de registros DNS.
    *   Certificados SSL/TLS (Modo Full/Strict).
    *   Caché de borde y protección DDoS.

### 3. Repositorio
*   **Host**: GitHub.
*   **Visibilidad**: **Privado** (pmnails/pmnails.com).
*   **CI/CD**: Despliegue automático vía Vercel al pushear a `main`.

---

## 🛠️ Desarrollo Local

### Requisitos
*   **Bun** instalado (`curl -fsSL https://bun.sh/install | bash`).
*   VS Code recomendado (Extensiones: Astro, Tailwind CSS).

### Comandos
1.  **Instalar dependencias**:
    ```bash
    bun install
    ```
2.  **Iniciar servidor (Dev)**:
    ```bash
    bun run dev
    ```
3.  **Build de Producción**:
    ```bash
    bun run build
    ```

---

## 📁 Estructura Clave
```
├── public/              # Assets estáticos (imágenes, robots.txt)
├── src/
│   ├── components/      # Componentes UI (Astro)
│   ├── layouts/         # Plantillas base
│   ├── pages/           # Rutas del sitio (File-based routing)
│   ├── icons/           # SVGs manuales (Stroke 1.2px)
│   └── data/            # Contenido estático (JSON/TS)
├── astro.config.mjs     # Configuración del framework
└── package.json         # Dependencias (Bun w/ `trustedDependencies`)
```

---

## © Copyright
Propiedad intelectual de **Paula Muñoz Nails**.
Prohibida la distribución o uso no autorizado de este código.
