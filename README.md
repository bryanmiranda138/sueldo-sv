# 🇸🇻 Sueldo-SV | Calculadora de Salario, Planilla y Liquidación (El Salvador)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![PWA](https://img.shields.io/badge/PWA-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)

**Sueldo-SV** (anteriormente *SV-PlanillaPro*) es una **Aplicación Web Progresiva (PWA)** de una sola página (**SPA**) diseñada para calcular con precisión matemática y legal el salario líquido, el salario bruto objetivo, las horas extras, las prestaciones anuales y la liquidación laboral en El Salvador.

🔗 **Demo en producción:** [https://sueldo-sv.netlify.app/](https://sueldo-sv.netlify.app/)

---

## 🚀 Características Principales

### 💼 Cálculo Salarial y Planilla
- **Cálculo Directo (Bruto → Líquido):** Aplica las tasas vigentes de ISSS (3%, techo $1,000.00), AFP (7.25%, techo $7,045.06) y los 4 tramos oficiales del Impuesto Sobre la Renta (ISR) del Ministerio de Hacienda, además de mostrar los aportes patronales (ISSS 7.5% y AFP 8.75%).
- **Calculadora Inversa (Líquido → Bruto):** Despeja analíticamente el salario bruto mensual exacto necesario para recibir un monto líquido mensual o quincenal específico.
- **Selectores Rápidos de Salario Mínimo:** Botones de un clic con las tarifas vigentes en El Salvador por sector económico (Comercio y Servicios, Maquila Textil, Caña/Beneficios de Café y Agropecuario).
- **Tarifario y Sumador de Horas Extras:** Calcula el valor unitario por hora (diurna x2.00, nocturna x2.25, día libre diurna x1.50 y nocturna x1.75) e incluye un sumador opcional de horas trabajadas que se integra al total devengado para recalcular retenciones de ley.
- **Prestaciones Anuales:** Determina automáticamente el Aguinaldo (completo o proporcional según fecha de ingreso), la Vacación Anual (15 días + 30% prima) y la "Quincena 25".
- **Distribución Visual del Salario:** Barra porcentual animada que muestra la proporción exacta entre salario líquido, AFP, ISSS y Renta.

### 📄 Simulador de Liquidación e Indemnización
- **Despido Injustificado (Art. 58 CT):** Calcula 30 días de salario por año de servicio y fracciones proporcionales, aplicando automáticamente el tope legal de 4 salarios mínimos del sector y el piso mínimo de 15 días.
- **Renuncia Voluntaria:** Calcula la prestación económica de 15 días por año (con tope de 2 salarios mínimos) para antigüedades de 2 o más años.
- **Prestaciones Proporcionales:** Incluye vacación proporcional (Art. 187), aguinaldo proporcional según ciclo del 12 de diciembre (Art. 198 y 202) y días trabajados pendientes de pago.
- **Decretos Ejecutivos N.° 11 y 12 (2025):** Tarifas vigentes de salario mínimo por sector económico.
- **Decreto Ejecutivo N.° 10 (Ministerio de Hacienda):** Tablas vigentes de retención del ISR con tramo exento hasta $550.00 mensuales.
- **Decreto Legislativo N.° 499 (2026):** Ley Especial de la Quincena Veinticinco (50% del salario para ingresos hasta $1,500.00, exenta de retenciones).

### 📱 Experiencia de Usuario, PWA y Seguridad
- **Arquitectura SPA con Enrutamiento por Hash:** Navegación instantánea sin recargas entre *Cálculo Salarial*, *Liquidación*, *Leyes (SV)*, *Quiénes Somos*, *Contacto* y *Privacidad*.
- **PWA Instalable y Modo Offline:** Incluye `manifest.json` y *Service Worker* (`sw.js`) con detección automática de nuevas versiones y aviso interactivo *"Nueva versión disponible — Actualizar"*.
- **Reportes Imprimibles y Compartibles:** Boletas optimizadas con `@media print` (forzando modo claro para ahorrar tinta e integrando el logo de Sueldo-SV) y botones rápidos para copiar el resumen o enviarlo por WhatsApp.
- **Privacidad *Client-Side* y Ciberseguridad:** Todos los cálculos ocurren localmente en el navegador sin almacenar ni enviar datos financieros a servidores externos. Incluye banner de preferencias de cookies y cabeceras HTTP de seguridad en Netlify (`_headers`: CSP, HSTS, `X-Frame-Options`, `Permissions-Policy`).
- **SEO Técnico:** Metadatos Open Graph / Twitter Cards, `robots.txt`, `sitemap.xml` y datos estructurados **JSON-LD** (`WebSite`, `WebApplication` y `FAQPage`).

---

## 📁 Estructura del Proyecto

```text
sv-planilla-pro/
├── index.html       # Estructura SPA, vistas, metadatos SEO y JSON-LD
├── script.js        # Enrutador SPA, motores de cálculo, PWA y formulario AJAX
├── style.css        # Animaciones personalizadas y reglas @media print
├── manifest.json    # Configuración PWA e íconos instalables
├── sw.js            # Service Worker (caché offline y control de versiones)
├── _headers         # Cabeceras de seguridad (CSP, HSTS) y caché para Netlify
├── robots.txt       # Directivas de rastreo para buscadores
├── sitemap.xml      # Mapa del sitio
├── ico.png          # Favicon y logotipo de reportes impresos
├── icon-192.png     # Ícono PWA 192x192 px
├── icon-512.png     # Ícono PWA 512x512 px
└── README.md        # Documentación del proyecto

```
   ---
## 👨‍💻 Autor
Ing. Bryan Andres Candelario Miranda
* **📧 Correo:**  bryan.miranda138@gmail.com

 
Si este proyecto te pareció útil o interesante, ¡no olvides dejarle una ⭐ estrella en el repositorio!
---