# 🇸🇻 Sueldo-SV | Calculadora de Salario y Planilla (El Salvador)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)

**Sueldo-SV** (anteriormente SV-PlanillaPro) es una aplicación web de una sola página (SPA) diseñada para calcular con precisión matemática y legal el salario líquido, el salario bruto objetivo (cálculo inverso), los descuentos de ley y las prestaciones anuales correspondientes a los trabajadores en El Salvador.

---

## 🚀 Características Principales

- **Cálculo Directo (Bruto → Líquido):** Aplica las tasas de retención vigentes para ISSS (3%, techo $1,000), AFP (7.25%, techo $7,045.06) y los 4 tramos del Impuesto Sobre la Renta (ISR) del Ministerio de Hacienda.
- **Calculadora Inversa (Líquido → Bruto):** Permite ingresar el salario líquido mensual o quincenal deseado para despejar con exactitud el salario bruto que se debe negociar.
- **Desglose Quincenal y Mensual:** Muestra claramente cuánto recibe el empleado por quincena y por mes, junto con los aportes patronales.
- **Cálculo de Horas Extra:** Determina el valor exacto de la hora laboral y aplica los multiplicadores de ley (x2.00, x2.25, x1.50, x1.75) para horas extra diurnas, nocturnas y días de descanso.
- **Prestaciones Anuales:** Calcula automáticamente el Aguinaldo (según años de antigüedad), la Vacación Anual (15 días + 30% prima) y la "Quincena 25".
- **Generación de Boleta (Impresión):** Reglas `@media print` que convierten el reporte en una boleta de pago limpia, forzando modo claro para ahorrar tinta.
- **Modo Oscuro y Gestión de Privacidad:** Soporte para tema claro/oscuro, arquitectura 100% *Client-Side* y banner interactivo de preferencias de cookies.

---

## 🛠️ Tecnologías Utilizadas

Este proyecto fue construido priorizando el rendimiento, la ligereza y la ausencia de dependencias complejas (*Zero-build-step*):

* **Estructura:** HTML5 Semántico en arquitectura SPA con enrutamiento por *hash*.
* **Estilos:** Tailwind CSS (vía CDN) con soporte para `Dark Mode`.
* **Lógica:** Vanilla JavaScript (ES6+), manipulación directa del DOM y formateo de moneda mediante `Intl.NumberFormat` (USD).
* **Animaciones e Impresión:** CSS puro (`style.css`).

---

## 📚 Base Legal (El Salvador)

La lógica de JavaScript sigue el Código de Trabajo y normativa vigente en El Salvador:

* **Art. 177:** Cálculo de prima por vacaciones (30%).
* **Art. 198:** Días correspondientes de aguinaldo según antigüedad.
* **Reformas SAP 28 de septiembre 2017:** Tasas de retención de Administradoras de Fondos de Pensiones (AFP).
* **Ministerio de Hacienda:** Tablas de retención mensual y quincenal del ISR.

---

## ⚙️ Instalación y Uso Local

Al ser un proyecto estático sin servidor backend, no necesitas instalar dependencias ni usar NPM.

1. Clona este repositorio:
   ```bash
   git clone [https://github.com/bryanmiranda138/sv-planilla-pro.git](https://github.com/bryanmiranda138/sv-planilla-pro.git)

   ---
## 👨‍💻 Autor
Ing. Bryan Andres Candelario Miranda
* **📧 Correo:**  bryan.miranda138@gmail.com

 
Si este proyecto te pareció útil o interesante, ¡no olvides dejarle una ⭐ estrella en el repositorio!
---