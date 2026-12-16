// ==========================================
// 1. TEMA OSCURO (DARK MODE) E IMPRESIÓN
// ==========================================
const themeToggleBtn = document.getElementById('theme-toggle');
const themeToggleDarkIcon = document.getElementById('theme-toggle-dark-icon');
const themeToggleLightIcon = document.getElementById('theme-toggle-light-icon');

if (themeToggleDarkIcon && themeToggleLightIcon) {
    if (document.documentElement.classList.contains('dark')) {
        themeToggleLightIcon.classList.remove('hidden');
    } else {
        themeToggleDarkIcon.classList.remove('hidden');
    }
}

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function () {
        if (themeToggleDarkIcon) themeToggleDarkIcon.classList.toggle('hidden');
        if (themeToggleLightIcon) themeToggleLightIcon.classList.toggle('hidden');

        if (document.documentElement.classList.contains('dark')) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        }
    });
}

// Forzar Modo Claro al imprimir (Ahorro de tinta)
window.addEventListener('beforeprint', () => {
    if (document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.remove('dark');
        document.documentElement.setAttribute('data-tema-temporal', 'true');
    }
});

window.addEventListener('afterprint', () => {
    if (document.documentElement.getAttribute('data-tema-temporal') === 'true') {
        document.documentElement.classList.add('dark');
        document.documentElement.removeAttribute('data-tema-temporal');
    }
});

// ==========================================
// 2. ENRUTADOR SPA (ESCRITORIO, MÓVIL Y HASH)
// ==========================================
const btnMenuMovil = document.getElementById('btn-menu-movil');
const menuMovil = document.getElementById('menu-movil');

if (btnMenuMovil && menuMovil) {
    btnMenuMovil.addEventListener('click', () => {
        menuMovil.classList.toggle('hidden');
    });
}

const rutasSPA = {
    calculadora: {
        vista: document.getElementById('vista-calculadora'),
        btnDesktop: document.getElementById('btn-calculadora'),
        btnMovil: document.getElementById('btn-calculadora-movil'),
        titulo: 'Sueldo-SV | Calculadora de Salario y Planilla de El Salvador'
    },
    liquidacion: {
        vista: document.getElementById('vista-liquidacion'),
        btnDesktop: document.getElementById('btn-liquidacion'),
        btnMovil: document.getElementById('btn-liquidacion-movil'),
        titulo: 'Liquidación e Indemnización (Art. 58) | Sueldo-SV'
    },
    leyes: {
        vista: document.getElementById('vista-leyes'),
        btnDesktop: document.getElementById('btn-leyes'),
        btnMovil: document.getElementById('btn-leyes-movil'),
        titulo: 'Leyes Laborales | Sueldo-SV'
    },
    quienes: {
        vista: document.getElementById('vista-quienes'),
        btnDesktop: document.getElementById('btn-quienes'),
        btnMovil: document.getElementById('btn-quienes-movil'),
        titulo: 'Quiénes Somos | Sueldo-SV'
    },
    contacto: {
        vista: document.getElementById('vista-contacto'),
        btnDesktop: document.getElementById('btn-contacto'),
        btnMovil: document.getElementById('btn-contacto-movil'),
        titulo: 'Contacto | Sueldo-SV'
    },
    privacidad: {
        vista: document.getElementById('vista-privacidad'),
        btnDesktop: document.getElementById('btn-privacidad'),
        btnMovil: document.getElementById('btn-privacidad-movil'),
        titulo: 'Política de Privacidad | Sueldo-SV'
    }
};

const CLASSES_DESKTOP = {
    inactive: 'tab-btn px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-all duration-200 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-700/50 border border-transparent whitespace-nowrap',
    active: 'tab-btn active-tab px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-all duration-200 bg-white dark:bg-slate-700 shadow-sm text-blue-600 dark:text-blue-400 border border-slate-200/50 dark:border-slate-600 whitespace-nowrap'
};

const CLASSES_MOVIL = {
    inactive: 'block w-full text-left px-4 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg',
    active: 'block w-full text-left px-4 py-2.5 text-sm font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-slate-700/50 rounded-lg'
};

function mostrarVista(nombreVista, actualizarHash = true) {
    const clave = rutasSPA[nombreVista] ? nombreVista : 'calculadora';

    // Cerrar menú móvil si está desplegado
    if (menuMovil && !menuMovil.classList.contains('hidden')) {
        menuMovil.classList.add('hidden');
    }

    // Ocultar vistas y resetear botones
    Object.values(rutasSPA).forEach(({ vista, btnDesktop, btnMovil }) => {
        if (vista) vista.classList.add('hidden');
        if (btnDesktop) btnDesktop.className = CLASSES_DESKTOP.inactive;
        if (btnMovil) btnMovil.className = CLASSES_MOVIL.inactive;
    });

    // Activar vista seleccionada
    const rutaActiva = rutasSPA[clave];
    if (rutaActiva.vista) rutaActiva.vista.classList.remove('hidden');
    if (rutaActiva.btnDesktop) rutaActiva.btnDesktop.className = CLASSES_DESKTOP.active;
    if (rutaActiva.btnMovil) rutaActiva.btnMovil.className = CLASSES_MOVIL.active;

    // Actualizar título y hash en la URL
    document.title = rutaActiva.titulo;
    if (actualizarHash && window.location.hash !== `#${clave}`) {
        history.pushState(null, '', `#${clave}`);
    }

    // Subir al inicio de la vista suavemente
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Asignar eventos a botones de escritorio y móvil
Object.entries(rutasSPA).forEach(([clave, { btnDesktop, btnMovil }]) => {
    if (btnDesktop) btnDesktop.addEventListener('click', () => mostrarVista(clave));
    if (btnMovil) btnMovil.addEventListener('click', () => mostrarVista(clave));
});

// Sincronizar con historial del navegador (Atrás / Adelante / URL directa)
function cargarVistaDesdeHash() {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    mostrarVista(rutasSPA[hash] ? hash : 'calculadora', false);
}

window.addEventListener('hashchange', cargarVistaDesdeHash);
window.addEventListener('DOMContentLoaded', cargarVistaDesdeHash);

// ==========================================
// 3. LÓGICA DE CÁLCULO SALARIAL (DIRECTO, INVERSO Y HORAS EXTRAS)
// ==========================================
const formatoDinero = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
});

let modoCalculo = 'directo'; // 'directo' | 'inverso'

let ultimoResumenDatos = null;

function actualizarBarraDistribucion(datos) {
    const base = datos.totalDevengado;
    if (!base || base <= 0) return;

    const pctLiquido = (datos.liquidoMensual / base) * 100;
    const pctAfp = (datos.afp / base) * 100;
    const pctIsss = (datos.isss / base) * 100;
    const pctRenta = (datos.renta / base) * 100;
    const pctDescuentos = (datos.descuentosMensuales / base) * 100;

    const barLiquido = document.getElementById('bar-liquido');
    const barAfp = document.getElementById('bar-afp');
    const barIsss = document.getElementById('bar-isss');
    const barRenta = document.getElementById('bar-renta');

    if (barLiquido) barLiquido.style.width = `${pctLiquido.toFixed(2)}%`;
    if (barAfp) barAfp.style.width = `${pctAfp.toFixed(2)}%`;
    if (barIsss) barIsss.style.width = `${pctIsss.toFixed(2)}%`;
    if (barRenta) barRenta.style.width = `${pctRenta.toFixed(2)}%`;

    const elPctLiquido = document.getElementById('pct_liquido');
    const elPctAfp = document.getElementById('pct_afp');
    const elPctIsss = document.getElementById('pct_isss');
    const elPctRenta = document.getElementById('pct_renta');
    const elResumen = document.getElementById('r_pct_resumen');

    if (elPctLiquido) elPctLiquido.textContent = `${pctLiquido.toFixed(1)}%`;
    if (elPctAfp) elPctAfp.textContent = `${pctAfp.toFixed(1)}%`;
    if (elPctIsss) elPctIsss.textContent = `${pctIsss.toFixed(1)}%`;
    if (elPctRenta) elPctRenta.textContent = datos.renta > 0 ? `${pctRenta.toFixed(1)}%` : 'Exento (0%)';
    if (elResumen) {
        elResumen.textContent = `Recibes ${pctLiquido.toFixed(1)}% • Descuentos ${pctDescuentos.toFixed(1)}%`;
    }
}

function generarTextoResumen(d) {
    const lineas = [
        '🇸🇻 *Resumen Salarial — Sueldo-SV*',
        d.modo === 'inverso'
            ? '_Modo: Cálculo Inverso (Líquido → Bruto)_'
            : '_Modo: Cálculo Directo (Bruto → Líquido)_',
        '',
        `• *Salario Base Mensual:* ${formatoDinero.format(d.salarioBase)}`
    ];

    if (d.totalHorasExtras > 0) {
        lineas.push(`• *Horas Extras:* +${formatoDinero.format(d.totalHorasExtras)}`);
        lineas.push(`• *Total Devengado:* ${formatoDinero.format(d.totalDevengado)}`);
    }

    lineas.push(
        '',
        '📉 *Descuentos de Ley (Mensual)*',
        `• ISSS (3%): -${formatoDinero.format(d.isss)}`,
        `• AFP (7.25%): -${formatoDinero.format(d.afp)}`,
        `• Renta (ISR): -${formatoDinero.format(d.renta)}`,
        `• Total Descuentos: -${formatoDinero.format(d.descuentosMensuales)}`,
        '',
        '💵 *Salario Líquido*',
        `• *Mensual:* ${formatoDinero.format(d.liquidoMensual)}`,
        `• *Quincenal:* ${formatoDinero.format(d.liquidoQ)}`,
        '',
        '🎁 *Prestaciones de Ley*',
        `• Aguinaldo (${d.notaAguinaldo}): ${formatoDinero.format(d.aguinaldoBruto)}`,
        `• Vacación Anual: ${formatoDinero.format(d.vacacionTotalBruta)}`,
        '',
        'Calculado en: https://sueldo-sv.netlify.app/'
    );

    return lineas.join('\n');
}

const btnCopiarResumen = document.getElementById('btn-copiar-resumen');
const btnCompartirWhatsapp = document.getElementById('btn-compartir-whatsapp');

if (btnCopiarResumen) {
    btnCopiarResumen.addEventListener('click', async () => {
        if (!ultimoResumenDatos) return;
        const texto = generarTextoResumen(ultimoResumenDatos);

        try {
            await navigator.clipboard.writeText(texto);
        } catch (_) {
            // Fallback para navegadores sin Clipboard API o pruebas locales sin HTTPS
            const temp = document.createElement('textarea');
            temp.value = texto;
            temp.setAttribute('readonly', '');
            temp.style.position = 'fixed';
            temp.style.opacity = '0';
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            document.body.removeChild(temp);
        }

        const originalHTML = btnCopiarResumen.innerHTML;
        btnCopiarResumen.innerHTML = '<i class="bi bi-check2-circle text-sm text-emerald-600 dark:text-emerald-400"></i><span>¡Copiado!</span>';
        btnCopiarResumen.disabled = true;

        setTimeout(() => {
            btnCopiarResumen.innerHTML = originalHTML;
            btnCopiarResumen.disabled = false;
        }, 2200);
    });
}

if (btnCompartirWhatsapp) {
    btnCompartirWhatsapp.addEventListener('click', () => {
        if (!ultimoResumenDatos) return;
        const texto = generarTextoResumen(ultimoResumenDatos);
        const url = `https://wa.me/?text=${encodeURIComponent(texto)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    });
}

const calcForm = document.getElementById('calcForm');
const btnModoDirecto = document.getElementById('modo-directo');
const btnModoInverso = document.getElementById('modo-inverso');
const grupoPeriodoInverso = document.getElementById('grupo-periodo-inverso');
const selectPeriodoInverso = document.getElementById('periodoInverso');
const labelSalario = document.getElementById('label-salario');
const inputSalario = document.getElementById('salario');
const ayudaSalario = document.getElementById('ayuda-salario');
const resumenInverso = document.getElementById('resumen-inverso');
const resumenInversoDetalle = document.getElementById('resumen-inverso-detalle');
const rBrutoObjetivo = document.getElementById('r_bruto_objetivo');

// Elementos del sumador de horas extras
const grupoHorasExtras = document.getElementById('grupo-horas-extras');
const btnToggleHe = document.getElementById('btn-toggle-he');
const iconoToggleHe = document.getElementById('icono-toggle-he');
const panelHorasExtras = document.getElementById('panel-horas-extras');
const badgeHeActivas = document.getElementById('badge-he-activas');
const btnLimpiarHe = document.getElementById('btn-limpiar-he');
const inputsHe = document.querySelectorAll('.input-he');

// Elementos de selectores rápidos de salario mínimo
const grupoSalariosMinimos = document.getElementById('grupo-salarios-minimos');
const botonesSalarioMinimo = document.querySelectorAll('.btn-salario-minimo');

const CHIP_MINIMO_INACTIVO = 'btn-salario-minimo px-2.5 py-1.5 text-left rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/70 hover:border-blue-400 dark:hover:border-blue-500 transition-all';
const CHIP_MINIMO_ACTIVO = 'btn-salario-minimo px-2.5 py-1.5 text-left rounded-lg border-2 border-blue-600 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/30 shadow-sm transition-all';

function sincronizarChipsSalarioMinimo(valorActual) {
    const montoNumerico = parseFloat(valorActual);

    botonesSalarioMinimo.forEach((btn) => {
        const valorBtn = parseFloat(btn.dataset.salario);
        const coincide = !isNaN(montoNumerico) && Math.abs(montoNumerico - valorBtn) < 0.001;
        btn.className = coincide ? CHIP_MINIMO_ACTIVO : CHIP_MINIMO_INACTIVO;
    });
}

botonesSalarioMinimo.forEach((btn) => {
    btn.addEventListener('click', () => {
        if (!inputSalario) return;
        inputSalario.value = btn.dataset.salario;
        sincronizarChipsSalarioMinimo(btn.dataset.salario);
        inputSalario.focus();
    });
});

if (inputSalario) {
    inputSalario.addEventListener('input', () => {
        sincronizarChipsSalarioMinimo(inputSalario.value);
    });
}

const MODO_ACTIVO_CLASS = 'py-2 px-2 text-xs font-semibold rounded-md transition-all bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm';
const MODO_INACTIVO_CLASS = 'py-2 px-2 text-xs font-medium rounded-md transition-all text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200';

function actualizarBadgeHorasExtras() {
    if (!badgeHeActivas) return;
    let totalHoras = 0;
    inputsHe.forEach(inp => {
        totalHoras += Math.max(0, parseFloat(inp.value) || 0);
    });

    if (totalHoras > 0) {
        badgeHeActivas.textContent = `${totalHoras} h`;
        badgeHeActivas.classList.remove('hidden');
    } else {
        badgeHeActivas.classList.add('hidden');
    }
}

if (btnToggleHe && panelHorasExtras) {
    btnToggleHe.addEventListener('click', () => {
        const estaOculto = panelHorasExtras.classList.toggle('hidden');
        if (iconoToggleHe) {
            iconoToggleHe.classList.toggle('rotate-180', !estaOculto);
        }
    });
}

inputsHe.forEach(inp => inp.addEventListener('input', actualizarBadgeHorasExtras));

if (btnLimpiarHe) {
    btnLimpiarHe.addEventListener('click', () => {
        inputsHe.forEach(inp => { inp.value = ''; });
        actualizarBadgeHorasExtras();
    });
}

function actualizarModoCalculo(nuevoModo) {
    modoCalculo = nuevoModo;
    const esInverso = modoCalculo === 'inverso';

    if (btnModoDirecto) btnModoDirecto.className = esInverso ? MODO_INACTIVO_CLASS : MODO_ACTIVO_CLASS;
    if (btnModoInverso) btnModoInverso.className = esInverso ? MODO_ACTIVO_CLASS : MODO_INACTIVO_CLASS;
    if (grupoPeriodoInverso) grupoPeriodoInverso.classList.toggle('hidden', !esInverso);
    if (ayudaSalario) ayudaSalario.classList.toggle('hidden', !esInverso);
    if (grupoHorasExtras) grupoHorasExtras.classList.toggle('hidden', esInverso);
    if (grupoSalariosMinimos) grupoSalariosMinimos.classList.toggle('hidden', esInverso);

    if (labelSalario && inputSalario) {
        if (esInverso) {
            const periodo = selectPeriodoInverso ? selectPeriodoInverso.value : 'mensual';
            labelSalario.textContent = periodo === 'quincenal'
                ? 'Salario Líquido Quincenal Deseado ($)'
                : 'Salario Líquido Mensual Deseado ($)';
            inputSalario.placeholder = periodo === 'quincenal' ? 'Ej. 350.00' : 'Ej. 700.00';
        } else {
            labelSalario.textContent = 'Salario Mensual Bruto ($)';
            inputSalario.placeholder = 'Ej. 408.80';
            sincronizarChipsSalarioMinimo(inputSalario.value);
        }
    }
}
if (btnModoDirecto) btnModoDirecto.addEventListener('click', () => actualizarModoCalculo('directo'));
if (btnModoInverso) btnModoInverso.addEventListener('click', () => actualizarModoCalculo('inverso'));
if (selectPeriodoInverso) {
    selectPeriodoInverso.addEventListener('change', () => {
        if (modoCalculo === 'inverso') actualizarModoCalculo('inverso');
    });
}

// Convierte un Salario Líquido Mensual deseado a su Salario Bruto Mensual exacto (El Salvador)
function calcularBrutoDesdeLiquido(liquidoMensualDeseado) {
    // 1. Invertir tramos de ISR (Decreto Ejecutivo N.° 10)
    // Tramo I:   SG <= 550.00             -> liquido <= 550.00
    // Tramo II:  550.00 < SG <= 895.24    -> liquido = 0.90*SG + 37.33   (hasta 843.046)
    // Tramo III: 895.24 < SG <= 2038.10   -> liquido = 0.80*SG + 119.048 (hasta 1749.528)
    // Tramo IV:  SG > 2038.10             -> liquido = 0.70*SG + 322.86
    let salarioGravado;

    if (liquidoMensualDeseado <= 550.00) {
        salarioGravado = liquidoMensualDeseado;
    } else if (liquidoMensualDeseado <= 843.046) {
        salarioGravado = (liquidoMensualDeseado - 37.33) / 0.90;
    } else if (liquidoMensualDeseado <= 1749.528) {
        salarioGravado = (liquidoMensualDeseado - 119.048) / 0.80;
    } else {
        salarioGravado = (liquidoMensualDeseado - 322.86) / 0.70;
    }

    // 2. Invertir ISSS (3%, techo $1,000) y AFP (7.25%, techo $7,045.06)
    let brutoExacto;
    const TECHO_ISSS_DESCUENTO = 30.00;
    const TECHO_AFP_DESCUENTO = 7045.06 * 0.0725; // 510.76685

    if (salarioGravado <= 897.50) {
        brutoExacto = salarioGravado / 0.8975;
    } else if (salarioGravado <= 6504.29315) {
        brutoExacto = (salarioGravado + TECHO_ISSS_DESCUENTO) / 0.9275;
    } else {
        brutoExacto = salarioGravado + TECHO_ISSS_DESCUENTO + TECHO_AFP_DESCUENTO;
    }

    return Math.round(brutoExacto * 100) / 100;
}

if (calcForm) {
    calcForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const montoIngresado = parseFloat(document.getElementById('salario').value);
        const tiempo = document.getElementById('tiempo').value;
        const fechaInput = document.getElementById('fechaInicio').value;

        if (isNaN(montoIngresado) || montoIngresado <= 0) {
            alert('Por favor ingresa un monto válido mayor a cero.');
            return;
        }

        const [anio, mes, dia] = fechaInput.split('-').map(Number);
        const fechaInicio = new Date(anio, mes - 1, dia);
        const hoy = new Date();

        if (fechaInicio > hoy) {
            alert('La fecha de inicio no puede ser mayor a la fecha actual.');
            return;
        }

        // Determinar salario base según modo seleccionado
        let salarioBase = montoIngresado;

        if (modoCalculo === 'inverso') {
            const periodo = selectPeriodoInverso ? selectPeriodoInverso.value : 'mensual';
            const liquidoMensualMeta = periodo === 'quincenal' ? montoIngresado * 2 : montoIngresado;
            salarioBase = calcularBrutoDesdeLiquido(liquidoMensualMeta);

            if (resumenInverso && resumenInversoDetalle && rBrutoObjetivo) {
                resumenInverso.classList.remove('hidden');
                const textoPeriodo = periodo === 'quincenal' ? 'quincenales' : 'mensuales';
                resumenInversoDetalle.textContent = `Para recibir ${formatoDinero.format(montoIngresado)} líquidos ${textoPeriodo}, debes solicitar un salario bruto mensual de:`;
                rBrutoObjetivo.textContent = formatoDinero.format(salarioBase);
            }
        } else if (resumenInverso) {
            resumenInverso.classList.add('hidden');
        }

        // --- CÁLCULOS POR HORA Y TARIFAS EXTRAS (Sobre Salario Base) ---
        const salarioDiario = salarioBase / 30;
        const salarioHora = salarioDiario / 8;

        const heDiurna = salarioHora * 2.00;
        const heNocturna = salarioHora * 2.25;
        const heLibreDiurna = salarioHora * 1.50;
        const heLibreNocturna = salarioHora * 1.75;

        // --- SUMADOR DE HORAS EXTRAS TRABAJADAS (Solo en modo directo) ---
        const cantDiurna = modoCalculo === 'directo' ? Math.max(0, parseFloat(document.getElementById('cant_he_diurna')?.value) || 0) : 0;
        const cantNocturna = modoCalculo === 'directo' ? Math.max(0, parseFloat(document.getElementById('cant_he_nocturna')?.value) || 0) : 0;
        const cantLibreDiurna = modoCalculo === 'directo' ? Math.max(0, parseFloat(document.getElementById('cant_he_libre_diurna')?.value) || 0) : 0;
        const cantLibreNocturna = modoCalculo === 'directo' ? Math.max(0, parseFloat(document.getElementById('cant_he_libre_nocturna')?.value) || 0) : 0;

        const subDiurna = cantDiurna * heDiurna;
        const subNocturna = cantNocturna * heNocturna;
        const subLibreDiurna = cantLibreDiurna * heLibreDiurna;
        const subLibreNocturna = cantLibreNocturna * heLibreNocturna;

        const totalHorasExtras = subDiurna + subNocturna + subLibreDiurna + subLibreNocturna;
        const totalDevengado = salarioBase + totalHorasExtras;

        // --- CÁLCULOS MENSUALES DE LEY (Sobre Total Devengado) ---
        const salarioISSS = Math.min(totalDevengado, 1000);
        const isss = salarioISSS * 0.03;
        const isssPatronal = salarioISSS * 0.075;

        const salarioAFP = Math.min(totalDevengado, 7045.06);
        const afp = salarioAFP * 0.0725;
        const afpPatronal = salarioAFP * 0.0875;

        const salarioGravado = totalDevengado - isss - afp;
        let renta = 0;

        if (salarioGravado <= 550.00) {
            renta = 0;
        } else if (salarioGravado <= 895.24) {
            renta = ((salarioGravado - 550.00) * 0.10) + 17.67;
        } else if (salarioGravado <= 2038.10) {
            renta = ((salarioGravado - 895.24) * 0.20) + 60.00;
        } else {
            renta = ((salarioGravado - 2038.10) * 0.30) + 288.57;
        }

        const descuentosMensuales = isss + afp + renta;
        const liquidoMensual = totalDevengado - descuentosMensuales;

        // --- CÁLCULOS QUINCENALES ---
        const heQ = totalHorasExtras / 2;
        const devengadoQ = totalDevengado / 2;
        const isssQ = isss / 2;
        const afpQ = afp / 2;
        const rentaQ = renta / 2;
        const descQ = descuentosMensuales / 2;
        const liquidoQ = liquidoMensual / 2;

        // --- AGUINALDO Y PRESTACIONES (Sobre Salario Base) ---
        const cuotaDiaria = salarioBase / 30;
        let aguinaldoBruto = 0;
        let diasAguinaldo = 0;
        let notaAguinaldo = '';

        if (tiempo === 'menos_1') {
            const diffTime = Math.abs(hoy - fechaInicio);
            const diasTrabajados = Math.floor(diffTime / (1000 * 60 * 60 * 24));
            const diasCalculo = Math.min(diasTrabajados, 365);
            aguinaldoBruto = (cuotaDiaria * 15 / 365) * diasCalculo;
            notaAguinaldo = `Proporcional (${diasCalculo} días)`;
        } else {
            if (tiempo === '1_a_3') diasAguinaldo = 15;
            else if (tiempo === '3_a_10') diasAguinaldo = 19;
            else if (tiempo === '10_mas') diasAguinaldo = 21;

            aguinaldoBruto = cuotaDiaria * diasAguinaldo;
            notaAguinaldo = `Correspondiente a ${diasAguinaldo} días`;
        }

        const pagoVacacion15Dias = cuotaDiaria * 15;
        const primaVacacion = pagoVacacion15Dias * 0.30;
        const vacacionTotalBruta = pagoVacacion15Dias + primaVacacion;
        const aplicaQ25 = salarioBase <= 1500.00;
        const quincena25 = aplicaQ25 ? salarioBase / 2 : 0;

        // --- RENDERIZAR RESULTADOS ---
        const resultados = document.getElementById('resultados');
        resultados.classList.remove('hidden');

        resultados.classList.remove('animate-fade-in-up');
        void resultados.offsetWidth;
        resultados.classList.add('animate-fade-in-up');

        // Tarifas por hora
        document.getElementById('r_diario').textContent = formatoDinero.format(salarioDiario);
        document.getElementById('r_hora').textContent = formatoDinero.format(salarioHora);
        document.getElementById('r_he_diurna').textContent = formatoDinero.format(heDiurna);
        document.getElementById('r_he_nocturna').textContent = formatoDinero.format(heNocturna);
        document.getElementById('r_he_libre_diurna').textContent = formatoDinero.format(heLibreDiurna);
        document.getElementById('r_he_libre_nocturna').textContent = formatoDinero.format(heLibreNocturna);

        // Desglose de horas extras acumuladas
        const bloqueResumenHe = document.getElementById('resumen-he-trabajadas');
        const listaHe = document.getElementById('lista-he-trabajadas');
        const tieneHe = totalHorasExtras > 0;

        if (bloqueResumenHe && listaHe) {
            if (tieneHe) {
                bloqueResumenHe.classList.remove('hidden');
                document.getElementById('r_total_he_desglose').textContent = '+' + formatoDinero.format(totalHorasExtras);

                const etiquetas = [];
                if (cantDiurna > 0) etiquetas.push(`Diurna (${cantDiurna}h): <strong>${formatoDinero.format(subDiurna)}</strong>`);
                if (cantNocturna > 0) etiquetas.push(`Nocturna (${cantNocturna}h): <strong>${formatoDinero.format(subNocturna)}</strong>`);
                if (cantLibreDiurna > 0) etiquetas.push(`Libre Diurna (${cantLibreDiurna}h): <strong>${formatoDinero.format(subLibreDiurna)}</strong>`);
                if (cantLibreNocturna > 0) etiquetas.push(`Libre Noct. (${cantLibreNocturna}h): <strong>${formatoDinero.format(subLibreNocturna)}</strong>`);

                listaHe.innerHTML = etiquetas
                    .map(item => `<span class="px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800/60">${item}</span>`)
                    .join('');
            } else {
                bloqueResumenHe.classList.add('hidden');
                listaHe.innerHTML = '';
            }
        }

        // Mostrar u ocultar filas de Horas Extras y Total Devengado en Mensual / Quincenal
        ['fila_he_m', 'fila_devengado_m', 'fila_he_q', 'fila_devengado_q'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.classList.toggle('hidden', !tieneHe);
        });

        // Mensual
        document.getElementById('r_bruto_m').textContent = formatoDinero.format(salarioBase);
        if (tieneHe) {
            document.getElementById('r_he_m').textContent = '+' + formatoDinero.format(totalHorasExtras);
            document.getElementById('r_devengado_m').textContent = formatoDinero.format(totalDevengado);
        }
        document.getElementById('r_isss_m').textContent = '-' + formatoDinero.format(isss);
        document.getElementById('r_afp_m').textContent = '-' + formatoDinero.format(afp);
        document.getElementById('r_renta_m').textContent = '-' + formatoDinero.format(renta);
        document.getElementById('r_desc_m').textContent = '-' + formatoDinero.format(descuentosMensuales);
        document.getElementById('r_liquido_m').textContent = formatoDinero.format(liquidoMensual);

        // Quincenal
        document.getElementById('r_bruto_q').textContent = formatoDinero.format(salarioBase / 2);
        if (tieneHe) {
            document.getElementById('r_he_q').textContent = '+' + formatoDinero.format(heQ);
            document.getElementById('r_devengado_q').textContent = formatoDinero.format(devengadoQ);
        }
        document.getElementById('r_isss_q').textContent = '-' + formatoDinero.format(isssQ);
        document.getElementById('r_afp_q').textContent = '-' + formatoDinero.format(afpQ);
        document.getElementById('r_renta_q').textContent = '-' + formatoDinero.format(rentaQ);
        document.getElementById('r_desc_q').textContent = '-' + formatoDinero.format(descQ);
        document.getElementById('r_liquido_q').textContent = formatoDinero.format(liquidoQ);

        // Patronal y Prestaciones
        document.getElementById('r_isss_pat').textContent = formatoDinero.format(isssPatronal);
        document.getElementById('r_afp_pat').textContent = formatoDinero.format(afpPatronal);
        document.getElementById('nota_aguinaldo').textContent = notaAguinaldo;
        document.getElementById('r_aguinaldo').textContent = formatoDinero.format(aguinaldoBruto);
        document.getElementById('r_vacacion').textContent = formatoDinero.format(vacacionTotalBruta);
        document.getElementById('r_q25').textContent = aplicaQ25
            ? formatoDinero.format(quincena25)
            : 'No aplica (> $1,500)';

        // --- DATOS PARA LA BOLETA DE IMPRESIÓN ---
        if (fechaInput) {
            const partes = fechaInput.split('-');
            document.getElementById('print_fecha_ingreso').textContent = `${partes[2]}/${partes[1]}/${partes[0]}`;
        } else {
            document.getElementById('print_fecha_ingreso').textContent = 'No especificada';
        }

        const fechaImpresion = hoy.toLocaleDateString('es-SV', { day: 'numeric', month: 'numeric', year: '2-digit' });
        const horaImpresion = hoy.toLocaleTimeString('es-SV', { hour: '2-digit', minute: '2-digit', hour12: false });
        document.getElementById('print_datetime').textContent = `${fechaImpresion}, ${horaImpresion}`;
        // --- ACTUALIZAR BARRA VISUAL Y DATOS PARA COMPARTIR ---
        ultimoResumenDatos = {
            modo: modoCalculo,
            salarioBase,
            totalHorasExtras,
            totalDevengado,
            isss,
            afp,
            renta,
            descuentosMensuales,
            liquidoMensual,
            liquidoQ,
            aguinaldoBruto,
            notaAguinaldo,
            vacacionTotalBruta
        };

        actualizarBarraDistribucion(ultimoResumenDatos);
    });
}

// ==========================================
// 3.5 SIMULADOR DE LIQUIDACIÓN E INDEMNIZACIÓN (ART. 58 CT)
// ==========================================
const liqForm = document.getElementById('liqForm');
const liqFechaRetiroInput = document.getElementById('liq_fecha_retiro');
let ultimoResumenLiquidacion = null;

// Preseleccionar la fecha de hoy en "Fecha de retiro"
if (liqFechaRetiroInput && !liqFechaRetiroInput.value) {
    const hoyLocal = new Date();
    const yyyy = hoyLocal.getFullYear();
    const mm = String(hoyLocal.getMonth() + 1).padStart(2, '0');
    const dd = String(hoyLocal.getDate()).padStart(2, '0');
    liqFechaRetiroInput.value = `${yyyy}-${mm}-${dd}`;
}

function parsearFechaLocal(valorFecha) {
    const [anio, mes, dia] = valorFecha.split('-').map(Number);
    return new Date(anio, mes - 1, dia);
}

function formatearFechaCorta(fecha) {
    const d = String(fecha.getDate()).padStart(2, '0');
    const m = String(fecha.getMonth() + 1).padStart(2, '0');
    const y = fecha.getFullYear();
    return `${d}/${m}/${y}`;
}

function calcularDiferenciaDias(inicio, fin) {
    const MS_DIA = 1000 * 60 * 60 * 24;
    return Math.max(0, Math.round((fin - inicio) / MS_DIA));
}

function obtenerTextoAntiguedad(inicio, fin) {
    let anios = fin.getFullYear() - inicio.getFullYear();
    let meses = fin.getMonth() - inicio.getMonth();
    let dias = fin.getDate() - inicio.getDate();

    if (dias < 0) {
        meses -= 1;
        const diasMesAnterior = new Date(fin.getFullYear(), fin.getMonth(), 0).getDate();
        dias += diasMesAnterior;
    }
    if (meses < 0) {
        anios -= 1;
        meses += 12;
    }

    const partes = [];
    if (anios > 0) partes.push(`${anios} ${anios === 1 ? 'año' : 'años'}`);
    if (meses > 0) partes.push(`${meses} ${meses === 1 ? 'mes' : 'meses'}`);
    if (dias > 0 || partes.length === 0) partes.push(`${dias} ${dias === 1 ? 'día' : 'días'}`);
    return { anios, meses, dias, texto: partes.join(', ') };
}

function generarTextoResumenLiquidacion(d) {
    const lineas = [
        '🇸🇻 *Estimación de Liquidación — Sueldo-SV*',
        `_${d.motivoTexto}_`,
        '',
        `• *Salario Mensual Base:* ${formatoDinero.format(d.salario)}`,
        `• *Período laborado:* ${d.fechaIngresoStr} al ${d.fechaRetiroStr} (${d.antiguedadTexto})`,
        '',
        '📋 *Desglose Estimado*',
        `• ${d.tituloIndemnizacion}: ${formatoDinero.format(d.indemnizacion)}`,
        `• Vacación Proporcional: ${formatoDinero.format(d.vacacionProp)}`,
        `• Aguinaldo Proporcional: ${formatoDinero.format(d.aguinaldoProp)}`,
        `• Salarios Pendientes (${d.diasPendientes} días): ${formatoDinero.format(d.pagoPendientes)}`,
        '',
        `💵 *Total Bruto Estimado:* ${formatoDinero.format(d.totalLiquidacion)}`,
        '',
        'Calculado en: https://sueldo-sv.netlify.app/#liquidacion'
    ];
    return lineas.join('\n');
}

if (liqForm) {
    liqForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const motivo = document.getElementById('liq_motivo').value;
        const salario = parseFloat(document.getElementById('liq_salario').value);
        const salarioMinimoSector = parseFloat(document.getElementById('liq_sector').value);
        const fechaIngresoVal = document.getElementById('liq_fecha_ingreso').value;
        const fechaRetiroVal = document.getElementById('liq_fecha_retiro').value;
        const diasPendientes = Math.max(0, Math.min(30, parseInt(document.getElementById('liq_dias_pendientes').value, 10) || 0));

        if (isNaN(salario) || salario <= 0) {
            alert('Por favor ingresa un salario mensual válido.');
            return;
        }

        const fechaIngreso = parsearFechaLocal(fechaIngresoVal);
        const fechaRetiro = parsearFechaLocal(fechaRetiroVal);

        if (fechaRetiro < fechaIngreso) {
            alert('La fecha de retiro no puede ser anterior a la fecha de ingreso.');
            return;
        }

        const diasTotales = calcularDiferenciaDias(fechaIngreso, fechaRetiro);
        const antiguedad = obtenerTextoAntiguedad(fechaIngreso, fechaRetiro);
        const aniosFraccion = diasTotales / 365;
        const cuotaDiaria = salario / 30;

        // 1. INDEMNIZACIÓN O RENUNCIA VOLUNTARIA
        let indemnizacion = 0;
        let tituloIndemnizacion = '';
        let notaIndemnizacion = '';
        let mensajeAviso = '';

        if (motivo === 'despido') {
            tituloIndemnizacion = 'Indemnización (Art. 58 CT)';
            const topeMensual = salarioMinimoSector * 4;
            const salarioBaseIndem = Math.min(salario, topeMensual);
            const calculoProporcional = salarioBaseIndem * aniosFraccion;
            const minimo15Dias = (salarioBaseIndem / 30) * 15;

            indemnizacion = Math.max(calculoProporcional, minimo15Dias);

            if (calculoProporcional < minimo15Dias) {
                notaIndemnizacion = 'Aplicado piso legal mínimo de 15 días (Art. 58 CT).';
                mensajeAviso = `Como el cálculo proporcional (${formatoDinero.format(calculoProporcional)}) es menor a 15 días de salario, el Art. 58 garantiza un mínimo de ${formatoDinero.format(minimo15Dias)}.`;
            } else {
                notaIndemnizacion = `30 días por año sobre base de ${formatoDinero.format(salarioBaseIndem)} (${diasTotales} días).`;
            }

            if (salario > topeMensual) {
                const avisoTope = `Tu salario supera el tope legal de 4 salarios mínimos del sector (${formatoDinero.format(topeMensual)}). Conforme al Art. 58 CT, la indemnización se calcula sobre ese límite máximo.`;
                mensajeAviso = mensajeAviso ? `${avisoTope} ${mensajeAviso}` : avisoTope;
            }
        } else {
            tituloIndemnizacion = 'Prestación por Renuncia Voluntaria';
            const fechaDosAnios = new Date(fechaIngreso.getFullYear() + 2, fechaIngreso.getMonth(), fechaIngreso.getDate());

            if (fechaRetiro >= fechaDosAnios) {
                const topeMensual = salarioMinimoSector * 2;
                const salarioBaseRenuncia = Math.min(salario, topeMensual);
                indemnizacion = (salarioBaseRenuncia / 2) * aniosFraccion; // 15 días por año
                notaIndemnizacion = `15 días por año sobre base de ${formatoDinero.format(salarioBaseRenuncia)} (requiere preaviso de ley).`;

                if (salario > topeMensual) {
                    mensajeAviso = `Para renuncia voluntaria aplica el tope legal de 2 salarios mínimos del sector (${formatoDinero.format(topeMensual)}).`;
                }
            } else {
                indemnizacion = 0;
                notaIndemnizacion = 'No aplica: requiere al menos 2 años continuos de servicio.';
                mensajeAviso = 'Con menos de 2 años de antigüedad, la renuncia voluntaria no genera prestación económica adicional; solo corresponden vacación y aguinaldo proporcionales y días pendientes.';
            }
        }

        // 2. VACACIÓN PROPORCIONAL (Art. 187 CT: 15 días + 30% prima desde último aniversario)
        let ultimoAniversario = new Date(fechaRetiro.getFullYear(), fechaIngreso.getMonth(), fechaIngreso.getDate());
        if (ultimoAniversario > fechaRetiro) {
            ultimoAniversario = new Date(fechaRetiro.getFullYear() - 1, fechaIngreso.getMonth(), fechaIngreso.getDate());
        }
        if (ultimoAniversario < fechaIngreso) {
            ultimoAniversario = new Date(fechaIngreso);
        }

        const diasCicloVacacion = Math.min(calcularDiferenciaDias(ultimoAniversario, fechaRetiro), 365);
        const vacacionAnualCompleta = cuotaDiaria * 15 * 1.30;
        const vacacionProp = (vacacionAnualCompleta / 365) * diasCicloVacacion;

        // 3. AGUINALDO PROPORCIONAL (Ciclo 12 dic - 11 dic, Art. 198 y 202 CT)
        const dic12AnioRetiro = new Date(fechaRetiro.getFullYear(), 11, 12);
        let inicioCicloAguinaldo = fechaRetiro > dic12AnioRetiro
            ? dic12AnioRetiro
            : new Date(fechaRetiro.getFullYear() - 1, 11, 12);

        if (fechaIngreso > inicioCicloAguinaldo) {
            inicioCicloAguinaldo = new Date(fechaIngreso);
        }

        const diasCicloAguinaldo = Math.min(calcularDiferenciaDias(inicioCicloAguinaldo, fechaRetiro), 365);
        let diasBaseAguinaldo = 15;
        if (antiguedad.anios >= 10) diasBaseAguinaldo = 21;
        else if (antiguedad.anios >= 3) diasBaseAguinaldo = 19;

        const aguinaldoProp = ((cuotaDiaria * diasBaseAguinaldo) / 365) * diasCicloAguinaldo;

        // 4. SALARIOS PENDIENTES DE PAGO
        const pagoPendientes = cuotaDiaria * diasPendientes;
        const totalLiquidacion = indemnizacion + vacacionProp + aguinaldoProp + pagoPendientes;

        // --- RENDERIZAR RESULTADOS ---
        const panelResultados = document.getElementById('resultados-liquidacion');
        panelResultados.classList.remove('hidden');
        panelResultados.classList.remove('animate-fade-in-up');
        void panelResultados.offsetWidth;
        panelResultados.classList.add('animate-fade-in-up');

        const motivoTexto = motivo === 'despido' ? 'Despido Injustificado (Art. 58 CT)' : 'Renuncia Voluntaria';
        document.getElementById('liq_badge_motivo').textContent = motivo === 'despido' ? 'Art. 58 CT' : 'Renuncia Voluntaria';
        document.getElementById('liq_antiguedad_texto').textContent = `Antigüedad: ${antiguedad.texto} (${diasTotales} días laborados)`;
        document.getElementById('r_liq_total').textContent = formatoDinero.format(totalLiquidacion);

        document.getElementById('liq_titulo_indemnizacion').textContent = tituloIndemnizacion;
        document.getElementById('r_liq_indemnizacion').textContent = formatoDinero.format(indemnizacion);
        document.getElementById('liq_nota_indemnizacion').textContent = notaIndemnizacion;

        document.getElementById('r_liq_vacacion').textContent = formatoDinero.format(vacacionProp);
        document.getElementById('liq_nota_vacacion').textContent = `${diasCicloVacacion} días desde ${formatearFechaCorta(ultimoAniversario)} (15 días + 30%).`;

        document.getElementById('r_liq_aguinaldo').textContent = formatoDinero.format(aguinaldoProp);
        document.getElementById('liq_nota_aguinaldo').textContent = `${diasCicloAguinaldo} días desde ${formatearFechaCorta(inicioCicloAguinaldo)} (base ${diasBaseAguinaldo} días).`;

        document.getElementById('r_liq_pendientes').textContent = formatoDinero.format(pagoPendientes);
        document.getElementById('liq_nota_pendientes').textContent = diasPendientes > 0
            ? `${diasPendientes} ${diasPendientes === 1 ? 'día' : 'días'} × ${formatoDinero.format(cuotaDiaria)}/día.`
            : 'Sin días pendientes registrados.';

        // Aviso de tope o piso legal
        const avisoEl = document.getElementById('liq_aviso_tope');
        const avisoTextoEl = document.getElementById('liq_aviso_tope_texto');
        if (avisoEl && avisoTextoEl) {
            if (mensajeAviso) {
                avisoTextoEl.textContent = mensajeAviso;
                avisoEl.classList.remove('hidden');
            } else {
                avisoEl.classList.add('hidden');
            }
        }

        // Subtítulo para impresión
        const printSub = document.getElementById('liq_print_subtitulo');

        if (printSub) {
            printSub.textContent = `${motivoTexto} | Ingreso: ${formatearFechaCorta(fechaIngreso)} — Retiro: ${formatearFechaCorta(fechaRetiro)}`;
        }

        ultimoResumenLiquidacion = {
            motivoTexto,
            salario,
            fechaIngresoStr: formatearFechaCorta(fechaIngreso),
            fechaRetiroStr: formatearFechaCorta(fechaRetiro),
            antiguedadTexto: antiguedad.texto,
            tituloIndemnizacion,
            indemnizacion,
            vacacionProp,
            aguinaldoProp,
            diasPendientes,
            pagoPendientes,
            totalLiquidacion
        };
    });
}

const btnCopiarLiq = document.getElementById('btn-copiar-liq');
const btnWhatsappLiq = document.getElementById('btn-whatsapp-liq');

if (btnCopiarLiq) {
    btnCopiarLiq.addEventListener('click', async () => {
        if (!ultimoResumenLiquidacion) return;
        const texto = generarTextoResumenLiquidacion(ultimoResumenLiquidacion);

        try {
            await navigator.clipboard.writeText(texto);
        } catch (_) {
            const temp = document.createElement('textarea');
            temp.value = texto;
            temp.setAttribute('readonly', '');
            temp.style.position = 'fixed';
            temp.style.opacity = '0';
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            document.body.removeChild(temp);
        }

        const original = btnCopiarLiq.innerHTML;
        btnCopiarLiq.innerHTML = '<i class="bi bi-check2-circle text-sm text-emerald-600 dark:text-emerald-400"></i><span>¡Copiado!</span>';
        btnCopiarLiq.disabled = true;

        setTimeout(() => {
            btnCopiarLiq.innerHTML = original;
            btnCopiarLiq.disabled = false;
        }, 2200);
    });
}

if (btnWhatsappLiq) {
    btnWhatsappLiq.addEventListener('click', () => {
        if (!ultimoResumenLiquidacion) return;
        const texto = generarTextoResumenLiquidacion(ultimoResumenLiquidacion);
        window.open(`https://wa.me/?text=${encodeURIComponent(texto)}`, '_blank', 'noopener,noreferrer');
    });
}

// ==========================================
// 4. FORMULARIO DE CONTACTO (NETLIFY AJAX)
// ==========================================
const formContacto = document.getElementById('form-contacto');
const mensajeExito = document.getElementById('mensaje-exito');
const btnNuevoMensaje = document.getElementById('btn-nuevo-mensaje');

if (formContacto) {
    formContacto.addEventListener('submit', function (e) {
        e.preventDefault();
        e.stopPropagation();

        const btnSubmit = formContacto.querySelector('button[type="submit"]');
        const originalText = btnSubmit.innerHTML;

        btnSubmit.innerHTML = '<i class="bi bi-hourglass-split animate-spin"></i> Enviando...';
        btnSubmit.disabled = true;

        const formData = new FormData(formContacto);
        const data = new URLSearchParams();
        for (const pair of formData) {
            data.append(pair[0], pair[1]);
        }

        fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: data.toString()
        })
            .then(response => {
                if (response.ok) {
                    formContacto.classList.add('hidden');

                    if (mensajeExito) {
                        mensajeExito.classList.remove('hidden');
                        mensajeExito.classList.add('flex');
                        setTimeout(() => {
                            mensajeExito.classList.remove('opacity-0', 'scale-95');
                            mensajeExito.classList.add('opacity-100', 'scale-100');
                        }, 50);
                    }

                    formContacto.reset();
                } else {
                    throw new Error('Error en la respuesta del servidor');
                }
            })
            .catch(() => {
                alert('Hubo un problema de conexión al enviar el mensaje. Por favor, revisa tu internet e intenta de nuevo.');
            })
            .finally(() => {
                btnSubmit.innerHTML = originalText;
                btnSubmit.disabled = false;
            });
    });
}

if (btnNuevoMensaje) {
    btnNuevoMensaje.addEventListener('click', () => {
        if (mensajeExito) {
            mensajeExito.classList.add('hidden', 'opacity-0', 'scale-95');
            mensajeExito.classList.remove('flex', 'opacity-100', 'scale-100');
        }
        if (formContacto) {
            formContacto.classList.remove('hidden');
        }
    });
}

// ==========================================
// 5. GESTIÓN PROFESIONAL DE COOKIES
// ==========================================
const COOKIE_STORAGE_KEY = 'sueldo_sv_cookie_consent';
const cookieBanner = document.getElementById('cookie-banner');
const cookieSettingsPanel = document.getElementById('cookie-settings-panel');
const cookieMainActions = document.getElementById('cookie-main-actions');
const btnAcceptCookies = document.getElementById('btn-accept-cookies');
const btnRejectCookies = document.getElementById('btn-reject-cookies');
const btnToggleCookieSettings = document.getElementById('btn-toggle-cookie-settings');
const btnSaveCookiePrefs = document.getElementById('btn-save-cookie-prefs');
const toggleCookiesAds = document.getElementById('toggle-cookies-ads');

function mostrarBannerCookies(mostrarConfig = false) {
    if (!cookieBanner) return;

    if (mostrarConfig && cookieSettingsPanel && cookieMainActions) {
        cookieSettingsPanel.classList.remove('hidden');
        cookieMainActions.classList.add('hidden');
        if (btnToggleCookieSettings) btnToggleCookieSettings.textContent = 'Ocultar configuración';
    }

    cookieBanner.classList.remove('translate-y-8', 'opacity-0', 'pointer-events-none');
    cookieBanner.classList.add('translate-y-0', 'opacity-100', 'pointer-events-auto');
}

function ocultarBannerCookies() {
    if (!cookieBanner) return;
    cookieBanner.classList.remove('translate-y-0', 'opacity-100', 'pointer-events-auto');
    cookieBanner.classList.add('translate-y-8', 'opacity-0', 'pointer-events-none');
}

function guardarConsentimientoCookies(aceptaPublicidad) {
    const preferencias = {
        essential: true,
        ads: Boolean(aceptaPublicidad),
        updatedAt: new Date().toISOString()
    };
    localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(preferencias));
    ocultarBannerCookies();
}

// Permite reabrir el panel desde el enlace del footer
function abrirPreferenciasCookies() {
    const guardado = localStorage.getItem(COOKIE_STORAGE_KEY);
    if (guardado && toggleCookiesAds) {
        try {
            const prefs = JSON.parse(guardado);
            toggleCookiesAds.checked = Boolean(prefs.ads);
        } catch (_) {
            toggleCookiesAds.checked = true;
        }
    }
    mostrarBannerCookies(true);
}

if (cookieBanner) {
    // Mostrar automáticamente solo en la primera visita
    if (!localStorage.getItem(COOKIE_STORAGE_KEY)) {
        setTimeout(() => mostrarBannerCookies(false), 700);
    }

    if (btnAcceptCookies) {
        btnAcceptCookies.addEventListener('click', () => guardarConsentimientoCookies(true));
    }

    if (btnRejectCookies) {
        btnRejectCookies.addEventListener('click', () => guardarConsentimientoCookies(false));
    }

    if (btnToggleCookieSettings && cookieSettingsPanel && cookieMainActions) {
        btnToggleCookieSettings.addEventListener('click', () => {
            const estaOculto = cookieSettingsPanel.classList.toggle('hidden');
            cookieMainActions.classList.toggle('hidden', !estaOculto);
            btnToggleCookieSettings.textContent = estaOculto
                ? 'Personalizar preferencias'
                : 'Volver a opciones rápidas';
        });
    }

    if (btnSaveCookiePrefs && toggleCookiesAds) {
        btnSaveCookiePrefs.addEventListener('click', () => {
            guardarConsentimientoCookies(toggleCookiesAds.checked);
        });
    }
}

// ==========================================
// 6. PWA: SERVICE WORKER, INSTALACIÓN Y ACTUALIZACIONES
// ==========================================
const pwaUpdateToast = document.getElementById('pwa-update-toast');
const btnActualizarPwa = document.getElementById('btn-actualizar-pwa');
const btnCerrarUpdatePwa = document.getElementById('btn-cerrar-update-pwa');

let waitingWorker = null;
let recargandoPorUpdate = false;

function mostrarAvisoActualizacion(worker) {
    waitingWorker = worker;
    if (!pwaUpdateToast) return;

    pwaUpdateToast.classList.remove('translate-y-8', 'opacity-0', 'pointer-events-none');
    pwaUpdateToast.classList.add('translate-y-0', 'opacity-100', 'pointer-events-auto');
}

function ocultarAvisoActualizacion() {
    if (!pwaUpdateToast) return;

    pwaUpdateToast.classList.remove('translate-y-0', 'opacity-100', 'pointer-events-auto');
    pwaUpdateToast.classList.add('translate-y-8', 'opacity-0', 'pointer-events-none');
}

if (btnActualizarPwa) {
    btnActualizarPwa.addEventListener('click', () => {
        if (!waitingWorker) return;

        btnActualizarPwa.disabled = true;
        btnActualizarPwa.innerHTML = '<i class="bi bi-arrow-repeat animate-spin text-sm"></i><span>Actualizando...</span>';
        waitingWorker.postMessage({ type: 'SKIP_WAITING' });
    });
}

if (btnCerrarUpdatePwa) {
    btnCerrarUpdatePwa.addEventListener('click', ocultarAvisoActualizacion);
}

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                // Caso 1: Ya había una nueva versión descargada esperando activarse
                if (registration.waiting) {
                    mostrarAvisoActualizacion(registration.waiting);
                }

                // Caso 2: Se detecta una nueva versión mientras la app está abierta
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    if (!newWorker) return;

                    newWorker.addEventListener('statechange', () => {
                        // Solo mostrar si ya existía un controlador previo (evita mostrarlo en la primera visita)
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            mostrarAvisoActualizacion(newWorker);
                        }
                    });
                });

                // Revisar si hay actualizaciones cada vez que el usuario vuelve a la pestaña/app
                document.addEventListener('visibilitychange', () => {
                    if (document.visibilityState === 'visible') {
                        registration.update().catch(() => { });
                    }
                });
            })
            .catch((err) => {
                console.warn('No se pudo registrar el Service Worker:', err);
            });
    });

    // Cuando el nuevo Service Worker toma el control, recargar la SPA una sola vez
    navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (recargandoPorUpdate) return;
        recargandoPorUpdate = true;
        window.location.reload();
    });
}

let deferredPrompt = null;
const btnInstalarPwa = document.getElementById('btn-instalar-pwa');

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;

    if (btnInstalarPwa) {
        btnInstalarPwa.classList.remove('hidden');
        btnInstalarPwa.classList.add('inline-flex');
    }
});

if (btnInstalarPwa) {
    btnInstalarPwa.addEventListener('click', async () => {
        if (!deferredPrompt) return;

        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;

        if (outcome === 'accepted') {
            btnInstalarPwa.classList.add('hidden');
            btnInstalarPwa.classList.remove('inline-flex');
        }
        deferredPrompt = null;
    });
}

window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    if (btnInstalarPwa) {
        btnInstalarPwa.classList.add('hidden');
        btnInstalarPwa.classList.remove('inline-flex');
    }
});