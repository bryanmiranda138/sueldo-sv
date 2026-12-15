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
// 3. LÓGICA DE CÁLCULO SALARIAL
// ==========================================
const formatoDinero = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
});

const calcForm = document.getElementById('calcForm');

if (calcForm) {
    calcForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const salario = parseFloat(document.getElementById('salario').value);
        const tiempo = document.getElementById('tiempo').value;
        const fechaInput = document.getElementById('fechaInicio').value;

        // Parseo local exacto (evita desfase por zona horaria UTC)
        const [anio, mes, dia] = fechaInput.split('-').map(Number);
        const fechaInicio = new Date(anio, mes - 1, dia);
        const hoy = new Date();

        if (fechaInicio > hoy) {
            alert('La fecha de inicio no puede ser mayor a la fecha actual.');
            return;
        }

        // --- CÁLCULOS POR HORA Y EXTRAS ---
        const salarioDiario = salario / 30;
        const salarioHora = salarioDiario / 8;

        const heDiurna = salarioHora * 2.00;
        const heNocturna = salarioHora * 2.25;
        const heLibreDiurna = salarioHora * 1.50;
        const heLibreNocturna = salarioHora * 1.75;

        // --- CÁLCULOS MENSUALES DE LEY ---
        const salarioISSS = Math.min(salario, 1000);
        const isss = salarioISSS * 0.03;
        const isssPatronal = salarioISSS * 0.075;

        const salarioAFP = Math.min(salario, 7045.06);
        const afp = salarioAFP * 0.0725;
        const afpPatronal = salarioAFP * 0.0875;

        const salarioGravado = salario - isss - afp;
        let renta = 0;

        if (salarioGravado > 0.01 && salarioGravado <= 472.00) {
            renta = 0;
        } else if (salarioGravado >= 472.01 && salarioGravado <= 895.24) {
            renta = ((salarioGravado - 472.00) * 0.10) + 17.67;
        } else if (salarioGravado >= 895.25 && salarioGravado <= 2038.10) {
            renta = ((salarioGravado - 895.24) * 0.20) + 60.00;
        } else if (salarioGravado >= 2038.11) {
            renta = ((salarioGravado - 2038.10) * 0.30) + 288.57;
        }

        const descuentosMensuales = isss + afp + renta;
        const liquidoMensual = salario - descuentosMensuales;

        // --- CÁLCULOS QUINCENALES ---
        const isssQ = isss / 2;
        const afpQ = afp / 2;
        const rentaQ = renta / 2;
        const descQ = descuentosMensuales / 2;
        const liquidoQ = liquidoMensual / 2;

        // --- AGUINALDO Y PRESTACIONES ---
        const cuotaDiaria = salario / 30;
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
        const quincena25 = salario / 2;

        // --- RENDERIZAR RESULTADOS ---
        const resultados = document.getElementById('resultados');
        resultados.classList.remove('hidden');

        resultados.classList.remove('animate-fade-in-up');
        void resultados.offsetWidth;
        resultados.classList.add('animate-fade-in-up');

        document.getElementById('r_diario').textContent = formatoDinero.format(salarioDiario);
        document.getElementById('r_hora').textContent = formatoDinero.format(salarioHora);
        document.getElementById('r_he_diurna').textContent = formatoDinero.format(heDiurna);
        document.getElementById('r_he_nocturna').textContent = formatoDinero.format(heNocturna);
        document.getElementById('r_he_libre_diurna').textContent = formatoDinero.format(heLibreDiurna);
        document.getElementById('r_he_libre_nocturna').textContent = formatoDinero.format(heLibreNocturna);

        document.getElementById('r_bruto_m').textContent = formatoDinero.format(salario);
        document.getElementById('r_isss_m').textContent = '-' + formatoDinero.format(isss);
        document.getElementById('r_afp_m').textContent = '-' + formatoDinero.format(afp);
        document.getElementById('r_renta_m').textContent = '-' + formatoDinero.format(renta);
        document.getElementById('r_desc_m').textContent = '-' + formatoDinero.format(descuentosMensuales);
        document.getElementById('r_liquido_m').textContent = formatoDinero.format(liquidoMensual);

        document.getElementById('r_bruto_q').textContent = formatoDinero.format(salario / 2);
        document.getElementById('r_isss_q').textContent = '-' + formatoDinero.format(isssQ);
        document.getElementById('r_afp_q').textContent = '-' + formatoDinero.format(afpQ);
        document.getElementById('r_renta_q').textContent = '-' + formatoDinero.format(rentaQ);
        document.getElementById('r_desc_q').textContent = '-' + formatoDinero.format(descQ);
        document.getElementById('r_liquido_q').textContent = formatoDinero.format(liquidoQ);

        document.getElementById('r_isss_pat').textContent = formatoDinero.format(isssPatronal);
        document.getElementById('r_afp_pat').textContent = formatoDinero.format(afpPatronal);
        document.getElementById('nota_aguinaldo').textContent = notaAguinaldo;
        document.getElementById('r_aguinaldo').textContent = formatoDinero.format(aguinaldoBruto);
        document.getElementById('r_vacacion').textContent = formatoDinero.format(vacacionTotalBruta);
        document.getElementById('r_q25').textContent = formatoDinero.format(quincena25);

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