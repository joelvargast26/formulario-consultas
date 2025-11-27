// Aplicación del Formulario de Diagnóstico Situacional

const app = {
    // Estado del formulario
    state: {
        redSeleccionada: null,
        ipressSeleccionada: null,
        datosGenerales: {},
        recursosHumanos: { personal: [] },
        infraestructura: {},
        equipamiento: {
            informatico: [],
            biomedico: []
        },
        conectividad: {},
        servicios: {},
        necesidades: {
            requerimientos: []
        }
    },

    // Inicialización
    init() {
        this.cargarDatosGuardados();
        this.setupEventListeners();
    },

    setupEventListeners() {
        // Búsqueda de IPRESS
        const searchInput = document.getElementById('ipress-search');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.filtrarIPRESS(e.target.value);
            });
        }
    },

    // ========== NAVEGACIÓN ==========
    cambiarPantalla(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        const screen = document.getElementById(screenId);
        if (screen) {
            screen.classList.add('active');
        }
    },

    seleccionarMacroRegion(macroRegionId) {
        // Remover selección anterior
        document.querySelectorAll('.red-card').forEach(card => {
            card.classList.remove('selected');
        });

        // Marcar como seleccionada
        const card = document.querySelector(`[data-red="${macroRegionId}"]`);
        if (card) {
            card.classList.add('selected');
        }

        // Guardar selección
        this.state.macroRegionSeleccionada = macroRegionId;
        const redInput = document.getElementById('red-telesalud');
        if (redInput) {
            redInput.value = macroRegionId;
        }

        // Actualizar indicador
        this.actualizarIndicador();

        // Continuar automáticamente después de un breve delay
        setTimeout(() => {
            this.cargarRedesAsistenciales();
            this.cambiarPantalla('red-asistencial-screen');
        }, 300);
    },

    seleccionarRed() {
        const redInput = document.getElementById('red-telesalud');
        if (!redInput || !redInput.value) {
            alert('Por favor seleccione una macro región');
            return;
        }

        this.seleccionarMacroRegion(redInput.value);
    },

    actualizarIndicador() {
        const indicador = document.getElementById('red-indicator');
        const macroRegionName = document.getElementById('macro-region-name');
        const redAsistencialName = document.getElementById('red-asistencial-name');
        const centroName = document.getElementById('centro-name');
        
        if (!indicador) return;

        // Macro Región
        if (this.state.macroRegionSeleccionada && macroRegionName) {
            const macroRegion = macroRegiones[this.state.macroRegionSeleccionada];
            if (macroRegion) {
                macroRegionName.textContent = macroRegion.nombre;
            } else {
                macroRegionName.textContent = '';
            }
        } else if (macroRegionName) {
            macroRegionName.textContent = '';
        }

        // Red Asistencial
        if (this.state.redAsistencialSeleccionada && redAsistencialName) {
            const macroRegion = macroRegiones[this.state.macroRegionSeleccionada];
            if (macroRegion && macroRegion.redesAsistenciales[this.state.redAsistencialSeleccionada]) {
                redAsistencialName.textContent = macroRegion.redesAsistenciales[this.state.redAsistencialSeleccionada].nombre;
            } else {
                redAsistencialName.textContent = '';
            }
        } else if (redAsistencialName) {
            redAsistencialName.textContent = '';
        }

        // Centro
        if (this.state.ipressSeleccionada && centroName) {
            centroName.textContent = this.state.ipressSeleccionada.nombre || '';
        } else if (centroName) {
            centroName.textContent = '';
        }

        // Mostrar indicador si hay al menos macro región seleccionada
        if (this.state.macroRegionSeleccionada) {
            indicador.classList.remove('hidden');
        } else {
            indicador.classList.add('hidden');
        }
    },

    volverAInstrucciones() {
        this.cambiarPantalla('instrucciones-screen');
    },

    volverAIPRESS() {
        this.cambiarPantalla('ipress-screen');
    },

    init() {
        this.cargarDatosGuardados();
        this.setupEventListeners();
        
        // Si hay datos guardados, actualizar el indicador
        if (this.state.macroRegionSeleccionada) {
            this.actualizarIndicador();
        }
    },

    // ========== GESTIÓN DE REDES ASISTENCIALES ==========
    cargarRedesAsistenciales() {
        const container = document.getElementById('redes-asistenciales-list');
        if (!container) return;

        const macroRegion = macroRegiones[this.state.macroRegionSeleccionada];
        if (!macroRegion) return;

        const redes = Object.keys(macroRegion.redesAsistenciales).map(key => ({
            id: key,
            ...macroRegion.redesAsistenciales[key]
        }));

        if (redes.length === 0) {
            container.innerHTML = '<p class="form-help">No hay redes asistenciales disponibles.</p>';
            return;
        }

        container.innerHTML = redes.map(red => `
            <div class="ipress-card" onclick="app.seleccionarRedAsistencial('${red.id}')">
                <h4>${red.nombre}</h4>
                <p><strong>IPRESS disponibles:</strong> ${red.ipress.length}</p>
            </div>
        `).join('');

        // Actualizar indicador
        this.actualizarIndicador();
    },

    seleccionarRedAsistencial(redAsistencialId) {
        this.state.redAsistencialSeleccionada = redAsistencialId;
        this.actualizarIndicador();
        this.cargarIPRESS();
        this.cambiarPantalla('ipress-screen');
    },

    volverARedAsistencial() {
        this.cambiarPantalla('red-asistencial-screen');
    },

    // ========== GESTIÓN DE IPRESS ==========
    cargarIPRESS() {
        const ipressList = document.getElementById('ipress-list');
        if (!ipressList) return;

        const macroRegion = macroRegiones[this.state.macroRegionSeleccionada];
        if (!macroRegion) return;

        const redAsistencial = macroRegion.redesAsistenciales[this.state.redAsistencialSeleccionada];
        if (!redAsistencial) return;

        const ipress = redAsistencial.ipress || [];
        this.state.ipressDisponibles = ipress;
        this.renderizarIPRESS(ipress);
    },

    renderizarIPRESS(ipress) {
        const container = document.getElementById('ipress-list');
        if (!container) return;

        if (ipress.length === 0) {
            container.innerHTML = '<p class="form-help">No hay IPRESS disponibles en esta red.</p>';
            return;
        }

        container.innerHTML = ipress.map(ip => `
            <div class="ipress-card" onclick="app.seleccionarIPRESS(${ip.id})">
                <h4>${ip.nombre}</h4>
                <p><strong>Código:</strong> ${ip.codigo || 'N/A'}</p>
                <p><strong>Nivel:</strong> ${ip.nivel}</p>
                <p><strong>Tipo:</strong> ${ip.tipo}</p>
                <p><strong>Ubicación:</strong> ${ip.distrito}, ${ip.provincia}</p>
            </div>
        `).join('');
    },

    filtrarIPRESS(termino) {
        const ipress = this.state.ipressDisponibles || [];
        const term = termino.toLowerCase().trim();

        if (!term) {
            this.renderizarIPRESS(ipress);
            return;
        }

        const filtradas = ipress.filter(ip =>
            ip.nombre.toLowerCase().includes(term) ||
            ip.codigo?.toLowerCase().includes(term) ||
            ip.distrito.toLowerCase().includes(term)
        );

        this.renderizarIPRESS(filtradas);
    },

    seleccionarIPRESS(ipressId) {
        const ipress = this.state.ipressDisponibles.find(i => i.id === ipressId);
        if (!ipress) return;

        this.state.ipressSeleccionada = ipress;
        this.actualizarIndicador();
        this.renderizarFormularios();
        this.cambiarPantalla('formulario-screen');
    },

    mostrarFormularioNuevoCentro() {
        const form = document.getElementById('form-nuevo-centro');
        if (form) {
            form.classList.remove('hidden');
        }
    },

    ocultarFormularioNuevoCentro() {
        const form = document.getElementById('form-nuevo-centro');
        if (form) {
            form.classList.add('hidden');
            document.getElementById('form-agregar-centro').reset();
        }
    },

    agregarNuevoCentro(event) {
        event.preventDefault();

        const nuevoCentro = {
            id: Date.now(),
            nombre: document.getElementById('nuevo-centro-nombre').value,
            codigo: document.getElementById('nuevo-centro-codigo').value,
            nivel: document.getElementById('nuevo-centro-nivel').value,
            tipo: document.getElementById('nuevo-centro-tipo').value,
            region: document.getElementById('nuevo-centro-region').value,
            provincia: document.getElementById('nuevo-centro-provincia').value,
            distrito: document.getElementById('nuevo-centro-distrito').value,
            direccion: document.getElementById('nuevo-centro-direccion').value
        };

        this.state.ipressSeleccionada = nuevoCentro;
        this.actualizarIndicador();
        this.ocultarFormularioNuevoCentro();
        this.renderizarFormularios();
        this.cambiarPantalla('formulario-screen');
    },

    // ========== RENDERIZADO DE FORMULARIOS ==========
    renderizarFormularios() {
        this.renderizarDatosGenerales();
        this.renderizarRecursosHumanos();
        this.renderizarInfraestructura();
        this.renderizarEquipamiento();
        this.renderizarConectividad();
        this.renderizarServicios();
        this.renderizarNecesidades();
    },

    // ========== PESTAÑA 1: DATOS GENERALES ==========
    renderizarDatosGenerales() {
        const form = document.getElementById('form-datos-generales');
        if (!form) return;

        const ipress = this.state.ipressSeleccionada || {};

        form.innerHTML = `
            <div class="form-section">
                <h3 class="form-section-title">📋 Información de la IPRESS</h3>
                
                <div class="form-row">
                    <div class="form-group">
                        <label for="ipress-nombre" class="form-label">
                            Nombre de la IPRESS <span class="required">*</span>
                        </label>
                        <input type="text" id="ipress-nombre" class="form-input yellow-field" value="${ipress.nombre || ''}" required>
                    </div>
                    <div class="form-group">
                        <label for="ipress-codigo" class="form-label">
                            Código de la IPRESS
                        </label>
                        <input type="text" id="ipress-codigo" class="form-input yellow-field" value="${ipress.codigo || ''}">
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="ipress-nivel" class="form-label">
                            Nivel de Atención <span class="required">*</span>
                        </label>
                        <select id="ipress-nivel" class="form-select yellow-field" required>
                            <option value="">Seleccione...</option>
                            <option value="I-1" ${ipress.nivel === 'I-1' ? 'selected' : ''}>I-1</option>
                            <option value="I-2" ${ipress.nivel === 'I-2' ? 'selected' : ''}>I-2</option>
                            <option value="I-3" ${ipress.nivel === 'I-3' ? 'selected' : ''}>I-3</option>
                            <option value="I-4" ${ipress.nivel === 'I-4' ? 'selected' : ''}>I-4</option>
                            <option value="II-1" ${ipress.nivel === 'II-1' ? 'selected' : ''}>II-1</option>
                            <option value="II-2" ${ipress.nivel === 'II-2' ? 'selected' : ''}>II-2</option>
                            <option value="II-E" ${ipress.nivel === 'II-E' ? 'selected' : ''}>II-E</option>
                            <option value="III-1" ${ipress.nivel === 'III-1' ? 'selected' : ''}>III-1</option>
                            <option value="III-2" ${ipress.nivel === 'III-2' ? 'selected' : ''}>III-2</option>
                            <option value="III-E" ${ipress.nivel === 'III-E' ? 'selected' : ''}>III-E</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="ipress-tipo" class="form-label">
                            Tipo de Establecimiento <span class="required">*</span>
                        </label>
                        <select id="ipress-tipo" class="form-select yellow-field" required>
                            <option value="">Seleccione...</option>
                            <option value="Hospital" ${ipress.tipo === 'Hospital' ? 'selected' : ''}>Hospital</option>
                            <option value="Centro Médico" ${ipress.tipo === 'Centro Médico' ? 'selected' : ''}>Centro Médico</option>
                            <option value="Policlínico" ${ipress.tipo === 'Policlínico' ? 'selected' : ''}>Policlínico</option>
                            <option value="Posta" ${ipress.tipo === 'Posta' ? 'selected' : ''}>Posta</option>
                            <option value="Centro de Salud" ${ipress.tipo === 'Centro de Salud' ? 'selected' : ''}>Centro de Salud</option>
                        </select>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="ipress-region" class="form-label">
                            Región <span class="required">*</span>
                        </label>
                        <input type="text" id="ipress-region" class="form-input yellow-field" value="${ipress.region || ''}" required>
                    </div>
                    <div class="form-group">
                        <label for="ipress-provincia" class="form-label">
                            Provincia <span class="required">*</span>
                        </label>
                        <input type="text" id="ipress-provincia" class="form-input yellow-field" value="${ipress.provincia || ''}" required>
                    </div>
                    <div class="form-group">
                        <label for="ipress-distrito" class="form-label">
                            Distrito <span class="required">*</span>
                        </label>
                        <input type="text" id="ipress-distrito" class="form-input yellow-field" value="${ipress.distrito || ''}" required>
                    </div>
                </div>

                <div class="form-group">
                    <label for="ipress-direccion" class="form-label">
                        Dirección Completa
                    </label>
                    <input type="text" id="ipress-direccion" class="form-input yellow-field" value="${ipress.direccion || ''}">
                </div>
            </div>

            <div class="form-section">
                <h3 class="form-section-title">👤 Responsable del Centro de Telesalud</h3>
                
                <div class="form-row">
                    <div class="form-group">
                        <label for="responsable-nombre" class="form-label">
                            Nombre Completo <span class="required">*</span>
                        </label>
                        <input type="text" id="responsable-nombre" class="form-input yellow-field" required>
                    </div>
                    <div class="form-group">
                        <label for="responsable-cargo" class="form-label">
                            Cargo <span class="required">*</span>
                        </label>
                        <input type="text" id="responsable-cargo" class="form-input yellow-field" placeholder="Ej: Director, Coordinador" required>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="responsable-dni" class="form-label">
                            DNI <span class="required">*</span>
                        </label>
                        <input type="text" id="responsable-dni" class="form-input yellow-field" pattern="[0-9]{8}" maxlength="8" required>
                    </div>
                    <div class="form-group">
                        <label for="responsable-celular" class="form-label">
                            Celular <span class="required">*</span>
                        </label>
                        <input type="tel" id="responsable-celular" class="form-input yellow-field" pattern="[0-9]{9}" maxlength="9" required>
                        <small class="form-help">Número de celular para teleconsulta</small>
                    </div>
                    <div class="form-group">
                        <label for="responsable-email" class="form-label">
                            Correo Electrónico <span class="required">*</span>
                        </label>
                        <input type="email" id="responsable-email" class="form-input yellow-field" required>
                        <small class="form-help">Email para teleconsulta</small>
                    </div>
                </div>
            </div>

            <div class="form-section">
                <h3 class="form-section-title">📝 Persona que Registra los Datos</h3>
                
                <div class="form-row">
                    <div class="form-group">
                        <label for="registrador-nombre" class="form-label">
                            Nombre Completo <span class="required">*</span>
                        </label>
                        <input type="text" id="registrador-nombre" class="form-input yellow-field" required>
                    </div>
                    <div class="form-group">
                        <label for="registrador-cargo" class="form-label">
                            Cargo <span class="required">*</span>
                        </label>
                        <input type="text" id="registrador-cargo" class="form-input yellow-field" required>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="registrador-dni" class="form-label">
                            DNI <span class="required">*</span>
                        </label>
                        <input type="text" id="registrador-dni" class="form-input yellow-field" pattern="[0-9]{8}" maxlength="8" required>
                    </div>
                    <div class="form-group">
                        <label for="registrador-email" class="form-label">
                            Correo Electrónico <span class="required">*</span>
                        </label>
                        <input type="email" id="registrador-email" class="form-input yellow-field" required>
                    </div>
                    <div class="form-group">
                        <label for="registrador-fecha" class="form-label">
                            Fecha de Registro <span class="required">*</span>
                        </label>
                        <input type="date" id="registrador-fecha" class="form-input yellow-field" required>
                    </div>
                </div>
            </div>
        `;

        // Establecer fecha actual
        const fechaInput = document.getElementById('registrador-fecha');
        if (fechaInput && !fechaInput.value) {
            const today = new Date().toISOString().split('T')[0];
            fechaInput.value = today;
        }
    },

    // ========== PESTAÑA 2: RECURSOS HUMANOS ==========
    renderizarRecursosHumanos() {
        const form = document.getElementById('form-recursos-humanos');
        if (!form) return;

        form.innerHTML = `
            <div class="form-section">
                <h3 class="form-section-title">👥 Personal Asignado al Servicio de Telesalud</h3>
                
                <div id="personal-container">
                    <!-- Se agregará dinámicamente -->
                </div>

                <button type="button" class="btn-add" onclick="app.agregarPersonal()">
                    ➕ Agregar Personal
                </button>
            </div>

            <div class="form-section">
                <h3 class="form-section-title">📊 Resumen de Recursos Humanos</h3>
                
                <div class="form-row">
                    <div class="form-group">
                        <label for="rh-total-medicos" class="form-label">
                            Total de Médicos
                        </label>
                        <input type="number" id="rh-total-medicos" class="form-input yellow-field" min="0" readonly>
                    </div>
                    <div class="form-group">
                        <label for="rh-total-enfermeros" class="form-label">
                            Total de Enfermeros
                        </label>
                        <input type="number" id="rh-total-enfermeros" class="form-input yellow-field" min="0" readonly>
                    </div>
                    <div class="form-group">
                        <label for="rh-total-tecnologos" class="form-label">
                            Total de Tecnólogos
                        </label>
                        <input type="number" id="rh-total-tecnologos" class="form-input yellow-field" min="0" readonly>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="rh-total-personal" class="form-label">
                            Total de Personal
                        </label>
                        <input type="number" id="rh-total-personal" class="form-input yellow-field" min="0" readonly>
                    </div>
                    <div class="form-group">
                        <label for="rh-personal-capacitado" class="form-label">
                            Personal Capacitado en Telesalud
                        </label>
                        <input type="number" id="rh-personal-capacitado" class="form-input yellow-field" min="0">
                    </div>
                </div>
            </div>
        `;

        this.renderizarListaPersonal();
    },

    agregarPersonal() {
        const personalId = Date.now();
        if (!this.state.recursosHumanos.personal) {
            this.state.recursosHumanos.personal = [];
        }
        this.state.recursosHumanos.personal.push({
            id: personalId,
            nombre: '',
            cargo: '',
            dni: '',
            celular: '',
            email: '',
            horario: '',
            estado: 'activo'
        });
        this.renderizarListaPersonal();
    },

    eliminarPersonal(personalId) {
        this.state.recursosHumanos.personal = this.state.recursosHumanos.personal.filter(p => p.id !== personalId);
        this.renderizarListaPersonal();
        this.actualizarResumenRH();
    },

    actualizarPersonal(personalId, campo, valor) {
        const personal = this.state.recursosHumanos.personal.find(p => p.id === personalId);
        if (personal) {
            personal[campo] = valor;
            this.actualizarResumenRH();
        }
    },

    renderizarListaPersonal() {
        const container = document.getElementById('personal-container');
        if (!container) return;

        if (!this.state.recursosHumanos.personal || this.state.recursosHumanos.personal.length === 0) {
            container.innerHTML = '<p class="form-help">No hay personal registrado. Haga clic en "Agregar Personal" para comenzar.</p>';
            this.actualizarResumenRH();
            return;
        }

        container.innerHTML = this.state.recursosHumanos.personal.map((person, index) => `
            <div class="dynamic-item">
                <div class="dynamic-item-header">
                    <h4 class="dynamic-item-title">Personal ${index + 1}</h4>
                    <button type="button" class="btn-remove" onclick="app.eliminarPersonal(${person.id})" title="Eliminar">
                        ×
                    </button>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Nombre Completo <span class="required">*</span></label>
                        <input type="text" class="form-input yellow-field" value="${person.nombre || ''}"
                               onchange="app.actualizarPersonal(${person.id}, 'nombre', this.value)" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Cargo <span class="required">*</span></label>
                        <select class="form-select yellow-field" onchange="app.actualizarPersonal(${person.id}, 'cargo', this.value)" required>
                            <option value="">Seleccione...</option>
                            <option value="Médico" ${person.cargo === 'Médico' ? 'selected' : ''}>Médico</option>
                            <option value="Enfermero" ${person.cargo === 'Enfermero' ? 'selected' : ''}>Enfermero</option>
                            <option value="Tecnólogo" ${person.cargo === 'Tecnólogo' ? 'selected' : ''}>Tecnólogo</option>
                            <option value="Odontólogo" ${person.cargo === 'Odontólogo' ? 'selected' : ''}>Odontólogo</option>
                            <option value="Psicólogo" ${person.cargo === 'Psicólogo' ? 'selected' : ''}>Psicólogo</option>
                            <option value="Administrativo" ${person.cargo === 'Administrativo' ? 'selected' : ''}>Administrativo</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">DNI <span class="required">*</span></label>
                        <input type="text" class="form-input yellow-field" value="${person.dni || ''}" pattern="[0-9]{8}" maxlength="8"
                               onchange="app.actualizarPersonal(${person.id}, 'dni', this.value)" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Celular</label>
                        <input type="tel" class="form-input yellow-field" value="${person.celular || ''}" pattern="[0-9]{9}" maxlength="9"
                               onchange="app.actualizarPersonal(${person.id}, 'celular', this.value)">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Email</label>
                        <input type="email" class="form-input yellow-field" value="${person.email || ''}"
                               onchange="app.actualizarPersonal(${person.id}, 'email', this.value)">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Horario</label>
                        <input type="text" class="form-input yellow-field" value="${person.horario || ''}" placeholder="Ej: 08:00 - 14:00"
                               onchange="app.actualizarPersonal(${person.id}, 'horario', this.value)">
                    </div>
                </div>
                <div class="form-group">
                    <label class="form-label">Estado <span class="required">*</span></label>
                    <select class="form-select yellow-field" onchange="app.actualizarPersonal(${person.id}, 'estado', this.value)" required>
                        <option value="activo" ${person.estado === 'activo' ? 'selected' : ''}>Activo</option>
                        <option value="licencia" ${person.estado === 'licencia' ? 'selected' : ''}>En Licencia</option>
                        <option value="rotacion" ${person.estado === 'rotacion' ? 'selected' : ''}>En Rotación</option>
                    </select>
                </div>
            </div>
        `).join('');

        this.actualizarResumenRH();
    },

    actualizarResumenRH() {
        const personal = this.state.recursosHumanos.personal || [];
        const totalMedicos = personal.filter(p => p.cargo === 'Médico').length;
        const totalEnfermeros = personal.filter(p => p.cargo === 'Enfermero').length;
        const totalTecnologos = personal.filter(p => p.cargo === 'Tecnólogo').length;

        const totalMedicosInput = document.getElementById('rh-total-medicos');
        const totalEnfermerosInput = document.getElementById('rh-total-enfermeros');
        const totalTecnologosInput = document.getElementById('rh-total-tecnologos');
        const totalPersonalInput = document.getElementById('rh-total-personal');

        if (totalMedicosInput) totalMedicosInput.value = totalMedicos;
        if (totalEnfermerosInput) totalEnfermerosInput.value = totalEnfermeros;
        if (totalTecnologosInput) totalTecnologosInput.value = totalTecnologos;
        if (totalPersonalInput) totalPersonalInput.value = personal.length;
    },

    // ========== PESTAÑA 3: INFRAESTRUCTURA ==========
    renderizarInfraestructura() {
        const form = document.getElementById('form-infraestructura');
        if (!form) return;

        form.innerHTML = `
            <div class="form-section">
                <h3 class="form-section-title">🏢 Espacios Físicos</h3>
                
                <div class="form-row">
                    <div class="form-group">
                        <label for="infra-consultorios-total" class="form-label">
                            Total de Consultorios <span class="required">*</span>
                        </label>
                        <input type="number" id="infra-consultorios-total" class="form-input yellow-field" min="0" required>
                    </div>
                    <div class="form-group">
                        <label for="infra-consultorios-telesalud" class="form-label">
                            Consultorios para Telesalud <span class="required">*</span>
                        </label>
                        <input type="number" id="infra-consultorios-telesalud" class="form-input yellow-field" min="0" required>
                    </div>
                    <div class="form-group">
                        <label for="infra-consultorios-operativos" class="form-label">
                            Consultorios Operativos
                        </label>
                        <input type="number" id="infra-consultorios-operativos" class="form-input yellow-field" min="0">
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="infra-area-total" class="form-label">
                            Área Total (m²)
                        </label>
                        <input type="number" id="infra-area-total" class="form-input yellow-field" min="0" step="0.01">
                    </div>
                    <div class="form-group">
                        <label for="infra-area-telesalud" class="form-label">
                            Área para Telesalud (m²)
                        </label>
                        <input type="number" id="infra-area-telesalud" class="form-input yellow-field" min="0" step="0.01">
                    </div>
                </div>
            </div>

            <div class="form-section">
                <h3 class="form-section-title">🔌 Infraestructura Eléctrica</h3>
                
                <div class="form-group">
                    <label class="form-label">¿Cuenta con sistema de energía eléctrica estable? <span class="required">*</span></label>
                    <div class="radio-group">
                        <div class="radio-item">
                            <input type="radio" id="energia-si" name="energia-estable" value="si" required>
                            <label for="energia-si">Sí</label>
                        </div>
                        <div class="radio-item">
                            <input type="radio" id="energia-no" name="energia-estable" value="no">
                            <label for="energia-no">No</label>
                        </div>
                    </div>
                </div>

                <div class="form-group">
                    <label class="form-label">¿Cuenta con sistema de respaldo (UPS/Generador)?</label>
                    <div class="radio-group">
                        <div class="radio-item">
                            <input type="radio" id="respaldo-si" name="respaldo-energia" value="si">
                            <label for="respaldo-si">Sí</label>
                        </div>
                        <div class="radio-item">
                            <input type="radio" id="respaldo-no" name="respaldo-energia" value="no">
                            <label for="respaldo-no">No</label>
                        </div>
                    </div>
                </div>

                <div class="form-group">
                    <label for="infra-tomas-electricas" class="form-label">
                        Número de Tomas Eléctricas Disponibles
                    </label>
                    <input type="number" id="infra-tomas-electricas" class="form-input yellow-field" min="0">
                </div>
            </div>

            <div class="form-section">
                <h3 class="form-section-title">🌡️ Condiciones Ambientales</h3>
                
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">¿Cuenta con aire acondicionado? <span class="required">*</span></label>
                        <div class="radio-group">
                            <div class="radio-item">
                                <input type="radio" id="aire-si" name="aire-acondicionado" value="si" required>
                                <label for="aire-si">Sí</label>
                            </div>
                            <div class="radio-item">
                                <input type="radio" id="aire-no" name="aire-acondicionado" value="no">
                                <label for="aire-no">No</label>
                            </div>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">¿Cuenta con iluminación adecuada? <span class="required">*</span></label>
                        <div class="radio-group">
                            <div class="radio-item">
                                <input type="radio" id="iluminacion-si" name="iluminacion" value="si" required>
                                <label for="iluminacion-si">Sí</label>
                            </div>
                            <div class="radio-item">
                                <input type="radio" id="iluminacion-no" name="iluminacion" value="no">
                                <label for="iluminacion-no">No</label>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="form-group">
                    <label for="infra-observaciones" class="form-label">
                        Observaciones sobre Infraestructura
                    </label>
                    <textarea id="infra-observaciones" class="form-textarea yellow-field" rows="4"></textarea>
                </div>
            </div>
        `;
    },

    // ========== PESTAÑA 4: EQUIPAMIENTO ==========
    renderizarEquipamiento() {
        const form = document.getElementById('form-equipamiento');
        if (!form) return;

        form.innerHTML = `
            <div class="form-section">
                <h3 class="form-section-title">💻 4.1 Equipamiento Informático para Telesalud</h3>
                
                <div id="equipos-informaticos-container">
                    <!-- Se agregará dinámicamente -->
                </div>

                <button type="button" class="btn-add" onclick="app.agregarEquipoInformatico()">
                    ➕ Agregar Equipo Informático
                </button>
            </div>

            <div class="form-section">
                <h3 class="form-section-title">🏥 4.2 Equipamiento Biomédico Digital</h3>
                
                <div id="equipos-biomedicos-container">
                    <!-- Se agregará dinámicamente -->
                </div>

                <button type="button" class="btn-add" onclick="app.agregarEquipoBiomedico()">
                    ➕ Agregar Equipo Biomédico
                </button>
            </div>

            <div class="form-section">
                <h3 class="form-section-title">📊 Resumen de Equipamiento</h3>
                
                <div class="form-row">
                    <div class="form-group">
                        <label for="equip-total-informatico" class="form-label">
                            Total Equipos Informáticos
                        </label>
                        <input type="number" id="equip-total-informatico" class="form-input yellow-field" min="0" readonly>
                    </div>
                    <div class="form-group">
                        <label for="equip-total-biomedico" class="form-label">
                            Total Equipos Biomédicos
                        </label>
                        <input type="number" id="equip-total-biomedico" class="form-input yellow-field" min="0" readonly>
                    </div>
                    <div class="form-group">
                        <label for="equip-total-operativos" class="form-label">
                            Total Equipos Operativos
                        </label>
                        <input type="number" id="equip-total-operativos" class="form-input yellow-field" min="0" readonly>
                    </div>
                </div>
            </div>
        `;

        this.renderizarEquiposInformaticos();
        this.renderizarEquiposBiomedicos();
    },

    agregarEquipoInformatico() {
        const equipoId = Date.now();
        if (!this.state.equipamiento.informatico) {
            this.state.equipamiento.informatico = [];
        }
        this.state.equipamiento.informatico.push({
            id: equipoId,
            tipo: '',
            marca: '',
            modelo: '',
            serie: '',
            cantidad: 1,
            estado: 'operativo',
            observaciones: ''
        });
        this.renderizarEquiposInformaticos();
    },

    eliminarEquipoInformatico(equipoId) {
        this.state.equipamiento.informatico = this.state.equipamiento.informatico.filter(e => e.id !== equipoId);
        this.renderizarEquiposInformaticos();
        this.actualizarResumenEquipamiento();
    },

    actualizarEquipoInformatico(equipoId, campo, valor) {
        const equipo = this.state.equipamiento.informatico.find(e => e.id === equipoId);
        if (equipo) {
            equipo[campo] = valor;
            this.actualizarResumenEquipamiento();
        }
    },

    renderizarEquiposInformaticos() {
        const container = document.getElementById('equipos-informaticos-container');
        if (!container) return;

        if (!this.state.equipamiento.informatico || this.state.equipamiento.informatico.length === 0) {
            container.innerHTML = '<p class="form-help">No hay equipos informáticos registrados.</p>';
            this.actualizarResumenEquipamiento();
            return;
        }

        container.innerHTML = this.state.equipamiento.informatico.map((equipo, index) => `
            <div class="dynamic-item">
                <div class="dynamic-item-header">
                    <h4 class="dynamic-item-title">Equipo Informático ${index + 1}</h4>
                    <button type="button" class="btn-remove" onclick="app.eliminarEquipoInformatico(${equipo.id})">×</button>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Tipo de Equipo <span class="required">*</span></label>
                        <select class="form-select yellow-field" onchange="app.actualizarEquipoInformatico(${equipo.id}, 'tipo', this.value)" required>
                            <option value="">Seleccione...</option>
                            <option value="Computadora" ${equipo.tipo === 'Computadora' ? 'selected' : ''}>Computadora</option>
                            <option value="Laptop" ${equipo.tipo === 'Laptop' ? 'selected' : ''}>Laptop</option>
                            <option value="Tablet" ${equipo.tipo === 'Tablet' ? 'selected' : ''}>Tablet</option>
                            <option value="Cámara Web" ${equipo.tipo === 'Cámara Web' ? 'selected' : ''}>Cámara Web</option>
                            <option value="Micrófono" ${equipo.tipo === 'Micrófono' ? 'selected' : ''}>Micrófono</option>
                            <option value="Altavoces" ${equipo.tipo === 'Altavoces' ? 'selected' : ''}>Altavoces</option>
                            <option value="Monitor" ${equipo.tipo === 'Monitor' ? 'selected' : ''}>Monitor</option>
                            <option value="Impresora" ${equipo.tipo === 'Impresora' ? 'selected' : ''}>Impresora</option>
                            <option value="Escáner" ${equipo.tipo === 'Escáner' ? 'selected' : ''}>Escáner</option>
                            <option value="Otro" ${equipo.tipo === 'Otro' ? 'selected' : ''}>Otro</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Marca</label>
                        <input type="text" class="form-input yellow-field" value="${equipo.marca || ''}"
                               onchange="app.actualizarEquipoInformatico(${equipo.id}, 'marca', this.value)">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Modelo</label>
                        <input type="text" class="form-input yellow-field" value="${equipo.modelo || ''}"
                               onchange="app.actualizarEquipoInformatico(${equipo.id}, 'modelo', this.value)">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Número de Serie</label>
                        <input type="text" class="form-input yellow-field" value="${equipo.serie || ''}"
                               onchange="app.actualizarEquipoInformatico(${equipo.id}, 'serie', this.value)">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Cantidad</label>
                        <input type="number" class="form-input yellow-field" value="${equipo.cantidad || 1}" min="1"
                               onchange="app.actualizarEquipoInformatico(${equipo.id}, 'cantidad', parseInt(this.value))">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Estado <span class="required">*</span></label>
                        <select class="form-select yellow-field" onchange="app.actualizarEquipoInformatico(${equipo.id}, 'estado', this.value)" required>
                            <option value="operativo" ${equipo.estado === 'operativo' ? 'selected' : ''}>Operativo</option>
                            <option value="mantenimiento" ${equipo.estado === 'mantenimiento' ? 'selected' : ''}>En Mantenimiento</option>
                            <option value="inactivo" ${equipo.estado === 'inactivo' ? 'selected' : ''}>Inactivo</option>
                        </select>
                    </div>
                </div>
                <div class="form-group">
                    <label class="form-label">Observaciones</label>
                    <textarea class="form-textarea yellow-field" rows="2" onchange="app.actualizarEquipoInformatico(${equipo.id}, 'observaciones', this.value)">${equipo.observaciones || ''}</textarea>
                </div>
            </div>
        `).join('');

        this.actualizarResumenEquipamiento();
    },

    agregarEquipoBiomedico() {
        const equipoId = Date.now();
        if (!this.state.equipamiento.biomedico) {
            this.state.equipamiento.biomedico = [];
        }
        this.state.equipamiento.biomedico.push({
            id: equipoId,
            tipo: '',
            marca: '',
            modelo: '',
            serie: '',
            cantidad: 1,
            estado: 'operativo',
            observaciones: ''
        });
        this.renderizarEquiposBiomedicos();
    },

    eliminarEquipoBiomedico(equipoId) {
        this.state.equipamiento.biomedico = this.state.equipamiento.biomedico.filter(e => e.id !== equipoId);
        this.renderizarEquiposBiomedicos();
        this.actualizarResumenEquipamiento();
    },

    actualizarEquipoBiomedico(equipoId, campo, valor) {
        const equipo = this.state.equipamiento.biomedico.find(e => e.id === equipoId);
        if (equipo) {
            equipo[campo] = valor;
            this.actualizarResumenEquipamiento();
        }
    },

    renderizarEquiposBiomedicos() {
        const container = document.getElementById('equipos-biomedicos-container');
        if (!container) return;

        if (!this.state.equipamiento.biomedico || this.state.equipamiento.biomedico.length === 0) {
            container.innerHTML = '<p class="form-help">No hay equipos biomédicos registrados.</p>';
            this.actualizarResumenEquipamiento();
            return;
        }

        container.innerHTML = this.state.equipamiento.biomedico.map((equipo, index) => `
            <div class="dynamic-item">
                <div class="dynamic-item-header">
                    <h4 class="dynamic-item-title">Equipo Biomédico ${index + 1}</h4>
                    <button type="button" class="btn-remove" onclick="app.eliminarEquipoBiomedico(${equipo.id})">×</button>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Tipo de Equipo <span class="required">*</span></label>
                        <select class="form-select yellow-field" onchange="app.actualizarEquipoBiomedico(${equipo.id}, 'tipo', this.value)" required>
                            <option value="">Seleccione...</option>
                            <option value="Estetoscopio Digital" ${equipo.tipo === 'Estetoscopio Digital' ? 'selected' : ''}>Estetoscopio Digital</option>
                            <option value="Otoscopio Digital" ${equipo.tipo === 'Otoscopio Digital' ? 'selected' : ''}>Otoscopio Digital</option>
                            <option value="Dermatoscopio Digital" ${equipo.tipo === 'Dermatoscopio Digital' ? 'selected' : ''}>Dermatoscopio Digital</option>
                            <option value="Termómetro Digital" ${equipo.tipo === 'Termómetro Digital' ? 'selected' : ''}>Termómetro Digital</option>
                            <option value="Tensiómetro Digital" ${equipo.tipo === 'Tensiómetro Digital' ? 'selected' : ''}>Tensiómetro Digital</option>
                            <option value="Pulsioxímetro" ${equipo.tipo === 'Pulsioxímetro' ? 'selected' : ''}>Pulsioxímetro</option>
                            <option value="Glucómetro" ${equipo.tipo === 'Glucómetro' ? 'selected' : ''}>Glucómetro</option>
                            <option value="Báscula Digital" ${equipo.tipo === 'Báscula Digital' ? 'selected' : ''}>Báscula Digital</option>
                            <option value="ECG Portátil" ${equipo.tipo === 'ECG Portátil' ? 'selected' : ''}>ECG Portátil</option>
                            <option value="Otro" ${equipo.tipo === 'Otro' ? 'selected' : ''}>Otro</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Marca</label>
                        <input type="text" class="form-input yellow-field" value="${equipo.marca || ''}"
                               onchange="app.actualizarEquipoBiomedico(${equipo.id}, 'marca', this.value)">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Modelo</label>
                        <input type="text" class="form-input yellow-field" value="${equipo.modelo || ''}"
                               onchange="app.actualizarEquipoBiomedico(${equipo.id}, 'modelo', this.value)">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Número de Serie</label>
                        <input type="text" class="form-input yellow-field" value="${equipo.serie || ''}"
                               onchange="app.actualizarEquipoBiomedico(${equipo.id}, 'serie', this.value)">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Cantidad</label>
                        <input type="number" class="form-input yellow-field" value="${equipo.cantidad || 1}" min="1"
                               onchange="app.actualizarEquipoBiomedico(${equipo.id}, 'cantidad', parseInt(this.value))">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Estado <span class="required">*</span></label>
                        <select class="form-select yellow-field" onchange="app.actualizarEquipoBiomedico(${equipo.id}, 'estado', this.value)" required>
                            <option value="operativo" ${equipo.estado === 'operativo' ? 'selected' : ''}>Operativo</option>
                            <option value="mantenimiento" ${equipo.estado === 'mantenimiento' ? 'selected' : ''}>En Mantenimiento</option>
                            <option value="inactivo" ${equipo.estado === 'inactivo' ? 'selected' : ''}>Inactivo</option>
                        </select>
                    </div>
                </div>
                <div class="form-group">
                    <label class="form-label">Observaciones</label>
                    <textarea class="form-textarea yellow-field" rows="2" onchange="app.actualizarEquipoBiomedico(${equipo.id}, 'observaciones', this.value)">${equipo.observaciones || ''}</textarea>
                </div>
            </div>
        `).join('');

        this.actualizarResumenEquipamiento();
    },

    actualizarResumenEquipamiento() {
        const informaticos = this.state.equipamiento.informatico || [];
        const biomedicos = this.state.equipamiento.biomedico || [];
        const totalInformaticos = informaticos.reduce((sum, e) => sum + (e.cantidad || 1), 0);
        const totalBiomedicos = biomedicos.reduce((sum, e) => sum + (e.cantidad || 1), 0);
        const totalOperativos = [...informaticos, ...biomedicos].filter(e => e.estado === 'operativo').length;

        const totalInfoInput = document.getElementById('equip-total-informatico');
        const totalBioInput = document.getElementById('equip-total-biomedico');
        const totalOpInput = document.getElementById('equip-total-operativos');

        if (totalInfoInput) totalInfoInput.value = totalInformaticos;
        if (totalBioInput) totalBioInput.value = totalBiomedicos;
        if (totalOpInput) totalOpInput.value = totalOperativos;
    },

    // ========== PESTAÑA 5: CONECTIVIDAD Y SISTEMAS ==========
    renderizarConectividad() {
        const form = document.getElementById('form-conectividad');
        if (!form) return;

        form.innerHTML = `
            <div class="form-section">
                <h3 class="form-section-title">🌐 Conectividad a Internet</h3>
                
                <div class="form-group">
                    <label class="form-label">¿Cuenta con conexión a Internet? <span class="required">*</span></label>
                    <div class="radio-group">
                        <div class="radio-item">
                            <input type="radio" id="internet-si" name="tiene-internet" value="si" required>
                            <label for="internet-si">Sí</label>
                        </div>
                        <div class="radio-item">
                            <input type="radio" id="internet-no" name="tiene-internet" value="no">
                            <label for="internet-no">No</label>
                        </div>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="conect-tipo-internet" class="form-label">
                            Tipo de Conexión
                        </label>
                        <select id="conect-tipo-internet" class="form-select yellow-field">
                            <option value="">Seleccione...</option>
                            <option value="Fibra Óptica">Fibra Óptica</option>
                            <option value="ADSL">ADSL</option>
                            <option value="Cable">Cable</option>
                            <option value="Satelital">Satelital</option>
                            <option value="Radio Enlace">Radio Enlace</option>
                            <option value="4G/5G">4G/5G</option>
                            <option value="Otro">Otro</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="conect-velocidad-descarga" class="form-label">
                            Velocidad de Descarga (Mbps)
                        </label>
                        <input type="number" id="conect-velocidad-descarga" class="form-input yellow-field" min="0" step="0.1">
                    </div>
                    <div class="form-group">
                        <label for="conect-velocidad-subida" class="form-label">
                            Velocidad de Subida (Mbps)
                        </label>
                        <input type="number" id="conect-velocidad-subida" class="form-input yellow-field" min="0" step="0.1">
                    </div>
                </div>

                <div class="form-group">
                    <label class="form-label">¿La conexión es estable para videollamadas? <span class="required">*</span></label>
                    <div class="radio-group">
                        <div class="radio-item">
                            <input type="radio" id="estable-si" name="conexion-estable" value="si" required>
                            <label for="estable-si">Sí</label>
                        </div>
                        <div class="radio-item">
                            <input type="radio" id="estable-no" name="conexion-estable" value="no">
                            <label for="estable-no">No</label>
                        </div>
                    </div>
                </div>
            </div>

            <div class="form-section">
                <h3 class="form-section-title">📡 Red Local (LAN)</h3>
                
                <div class="form-group">
                    <label class="form-label">¿Cuenta con red local (LAN)? <span class="required">*</span></label>
                    <div class="radio-group">
                        <div class="radio-item">
                            <input type="radio" id="lan-si" name="tiene-lan" value="si" required>
                            <label for="lan-si">Sí</label>
                        </div>
                        <div class="radio-item">
                            <input type="radio" id="lan-no" name="tiene-lan" value="no">
                            <label for="lan-no">No</label>
                        </div>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="conect-puntos-red" class="form-label">
                            Número de Puntos de Red Disponibles
                        </label>
                        <input type="number" id="conect-puntos-red" class="form-input yellow-field" min="0">
                    </div>
                    <div class="form-group">
                        <label for="conect-wifi" class="form-label">
                            ¿Cuenta con WiFi?
                        </label>
                        <select id="conect-wifi" class="form-select yellow-field">
                            <option value="">Seleccione...</option>
                            <option value="si">Sí</option>
                            <option value="no">No</option>
                        </select>
                    </div>
                </div>
            </div>

            <div class="form-section">
                <h3 class="form-section-title">💻 Sistemas Informáticos</h3>
                
                <div class="form-group">
                    <label class="form-label">¿Cuenta con sistema de información hospitalaria (HIS)?</label>
                    <div class="radio-group">
                        <div class="radio-item">
                            <input type="radio" id="his-si" name="tiene-his" value="si">
                            <label for="his-si">Sí</label>
                        </div>
                        <div class="radio-item">
                            <input type="radio" id="his-no" name="tiene-his" value="no">
                            <label for="his-no">No</label>
                        </div>
                    </div>
                </div>

                <div class="form-group">
                    <label for="conect-nombre-sistema" class="form-label">
                        Nombre del Sistema Utilizado
                    </label>
                    <input type="text" id="conect-nombre-sistema" class="form-input yellow-field">
                </div>

                <div class="form-group">
                    <label class="form-label">¿El sistema está integrado con telesalud?</label>
                    <div class="radio-group">
                        <div class="radio-item">
                            <input type="radio" id="integrado-si" name="sistema-integrado" value="si">
                            <label for="integrado-si">Sí</label>
                        </div>
                        <div class="radio-item">
                            <input type="radio" id="integrado-no" name="sistema-integrado" value="no">
                            <label for="integrado-no">No</label>
                        </div>
                    </div>
                </div>

                <div class="form-group">
                    <label for="conect-observaciones" class="form-label">
                        Observaciones sobre Conectividad y Sistemas
                    </label>
                    <textarea id="conect-observaciones" class="form-textarea yellow-field" rows="4"></textarea>
                </div>
            </div>
        `;
    },

    // ========== PESTAÑA 6: SERVICIOS DE TELESALUD ==========
    renderizarServicios() {
        const form = document.getElementById('form-servicios');
        if (!form) return;

        form.innerHTML = `
            <div class="form-section">
                <h3 class="form-section-title">🏥 Servicios Ofrecidos</h3>
                
                <div class="form-group">
                    <label class="form-label">¿Ofrece servicios de telesalud? <span class="required">*</span></label>
                    <div class="radio-group">
                        <div class="radio-item">
                            <input type="radio" id="ofrece-si" name="ofrece-servicios" value="si" required>
                            <label for="ofrece-si">Sí</label>
                        </div>
                        <div class="radio-item">
                            <input type="radio" id="ofrece-no" name="ofrece-servicios" value="no">
                            <label for="ofrece-no">No</label>
                        </div>
                    </div>
                </div>

                <div class="form-section">
                    <h3 class="form-section-title">📋 Modalidades de Servicios de Telesalud</h3>
                    
                    <div class="form-group">
                        <label class="form-label">Seleccione los servicios que ofrece:</label>
                        <div class="checkbox-group">
                            <div class="checkbox-item">
                                <input type="checkbox" id="servicio-teleconsulta" name="servicios" value="teleconsulta">
                                <label for="servicio-teleconsulta"><strong>Teleconsulta</strong></label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="servicio-teleorientacion" name="servicios" value="teleorientacion">
                                <label for="servicio-teleorientacion"><strong>Teleorientación</strong></label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="servicio-telemonitoreo" name="servicios" value="telemonitoreo">
                                <label for="servicio-telemonitoreo"><strong>Telemonitoreo</strong></label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="servicio-teleinterconsulta" name="servicios" value="teleinterconsulta">
                                <label for="servicio-teleinterconsulta"><strong>Teleinterconsulta</strong></label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="servicio-teleurgencia" name="servicios" value="teleurgencia">
                                <label for="servicio-teleurgencia"><strong>Teleurgencia</strong></label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="servicio-teletriaje" name="servicios" value="teletriaje">
                                <label for="servicio-teletriaje"><strong>Teletriaje</strong></label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="servicio-telerradiografia" name="servicios" value="telerradiografia">
                                <label for="servicio-telerradiografia"><strong>Telerradiografía</strong></label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="servicio-telemamografia" name="servicios" value="telemamografia">
                                <label for="servicio-telemamografia"><strong>Telemamografía</strong></label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="servicio-teletomografia" name="servicios" value="teletomografia">
                                <label for="servicio-teletomografia"><strong>Teletomografía</strong></label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="servicio-telecapacitacion" name="servicios" value="telecapacitacion">
                                <label for="servicio-telecapacitacion"><strong>Telecapacitación</strong></label>
                            </div>
                            <div class="checkbox-item">
                                <input type="checkbox" id="servicio-teleiec" name="servicios" value="teleiec">
                                <label for="servicio-teleiec"><strong>TeleIEC (Información, Educación, Comunicación)</strong></label>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="form-section">
                    <h3 class="form-section-title">📊 Estadísticas de Atención</h3>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="servicios-atenciones-mes" class="form-label">
                                Atenciones por Mes (Promedio)
                            </label>
                            <input type="number" id="servicios-atenciones-mes" class="form-input yellow-field" min="0">
                        </div>
                        <div class="form-group">
                            <label for="servicios-horario-atencion" class="form-label">
                                Horario de Atención
                            </label>
                            <input type="text" id="servicios-horario-atencion" class="form-input yellow-field" 
                                   placeholder="Ej: Lunes a Viernes 08:00 - 17:00">
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="servicios-especialidades" class="form-label">
                            Especialidades Ofrecidas
                        </label>
                        <textarea id="servicios-especialidades" class="form-textarea yellow-field" rows="3" 
                                  placeholder="Ej: Medicina General, Pediatría, Ginecología..."></textarea>
                    </div>
                </div>

                <div class="form-section">
                    <h3 class="form-section-title">📝 Observaciones</h3>
                    <div class="form-group">
                        <label for="servicios-observaciones" class="form-label">
                            Observaciones sobre Servicios de Telesalud
                        </label>
                        <textarea id="servicios-observaciones" class="form-textarea yellow-field" rows="4"></textarea>
                    </div>
                </div>
        `;
    },

    // ========== PESTAÑA 7: NECESIDADES Y REQUERIMIENTOS ==========
    renderizarNecesidades() {
        const form = document.getElementById('form-necesidades');
        if (!form) return;

        form.innerHTML = `
            <div class="form-section">
                <h3 class="form-section-title">📋 Necesidades Identificadas</h3>
                
                <div class="form-group">
                    <label class="form-label">Áreas que requieren mejoras:</label>
                    <div class="checkbox-group">
                        <div class="checkbox-item">
                            <input type="checkbox" id="necesidad-infraestructura" name="necesidades" value="infraestructura">
                            <label for="necesidad-infraestructura">Infraestructura</label>
                        </div>
                        <div class="checkbox-item">
                            <input type="checkbox" id="necesidad-equipamiento" name="necesidades" value="equipamiento">
                            <label for="necesidad-equipamiento">Equipamiento</label>
                        </div>
                        <div class="checkbox-item">
                            <input type="checkbox" id="necesidad-conectividad" name="necesidades" value="conectividad">
                            <label for="necesidad-conectividad">Conectividad</label>
                        </div>
                        <div class="checkbox-item">
                            <input type="checkbox" id="necesidad-capacitacion" name="necesidades" value="capacitacion">
                            <label for="necesidad-capacitacion">Capacitación del Personal</label>
                        </div>
                        <div class="checkbox-item">
                            <input type="checkbox" id="necesidad-personal" name="necesidades" value="personal">
                            <label for="necesidad-personal">Recursos Humanos</label>
                        </div>
                        <div class="checkbox-item">
                            <input type="checkbox" id="necesidad-sistemas" name="necesidades" value="sistemas">
                            <label for="necesidad-sistemas">Sistemas Informáticos</label>
                        </div>
                    </div>
                </div>

                <div class="form-group">
                    <label for="necesidades-descripcion" class="form-label">
                        Descripción Detallada de Necesidades <span class="required">*</span>
                    </label>
                    <textarea id="necesidades-descripcion" class="form-textarea yellow-field" rows="5" required
                              placeholder="Describa detalladamente las necesidades identificadas..."></textarea>
                </div>
            </div>

            <div class="form-section">
                <h3 class="form-section-title">🎯 Requerimientos Prioritarios</h3>
                
                <div id="requerimientos-container">
                    <!-- Se agregará dinámicamente -->
                </div>

                <button type="button" class="btn-add" onclick="app.agregarRequerimiento()">
                    ➕ Agregar Requerimiento
                </button>
            </div>

            <div class="form-section">
                <h3 class="form-section-title">💡 Propuestas de Mejora</h3>
                
                <div class="form-group">
                    <label for="necesidades-propuestas" class="form-label">
                        Propuestas de Mejora
                    </label>
                    <textarea id="necesidades-propuestas" class="form-textarea yellow-field" rows="5"
                              placeholder="Describa sus propuestas para mejorar el servicio de telesalud..."></textarea>
                </div>
            </div>
        `;

        this.renderizarRequerimientos();
    },

    agregarRequerimiento() {
        const requerimientoId = Date.now();
        if (!this.state.necesidades.requerimientos) {
            this.state.necesidades.requerimientos = [];
        }
        this.state.necesidades.requerimientos.push({
            id: requerimientoId,
            descripcion: '',
            observaciones: ''
        });
        this.renderizarRequerimientos();
    },

    eliminarRequerimiento(requerimientoId) {
        this.state.necesidades.requerimientos = this.state.necesidades.requerimientos.filter(r => r.id !== requerimientoId);
        this.renderizarRequerimientos();
    },

    actualizarRequerimiento(requerimientoId, campo, valor) {
        const requerimiento = this.state.necesidades.requerimientos.find(r => r.id === requerimientoId);
        if (requerimiento) {
            requerimiento[campo] = valor;
        }
    },

    renderizarRequerimientos() {
        const container = document.getElementById('requerimientos-container');
        if (!container) return;

        if (!this.state.necesidades.requerimientos || this.state.necesidades.requerimientos.length === 0) {
            container.innerHTML = '<p class="form-help">No hay requerimientos registrados.</p>';
            return;
        }

        container.innerHTML = this.state.necesidades.requerimientos.map((req, index) => `
            <div class="dynamic-item">
                <div class="dynamic-item-header">
                    <h4 class="dynamic-item-title">Requerimiento ${index + 1}</h4>
                    <button type="button" class="btn-remove" onclick="app.eliminarRequerimiento(${req.id})">×</button>
                </div>
                <div class="form-group">
                    <label class="form-label">Descripción <span class="required">*</span></label>
                    <textarea class="form-textarea yellow-field" rows="2" required
                              onchange="app.actualizarRequerimiento(${req.id}, 'descripcion', this.value)">${req.descripcion || ''}</textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Observaciones</label>
                    <textarea class="form-textarea yellow-field" rows="2"
                              onchange="app.actualizarRequerimiento(${req.id}, 'observaciones', this.value)">${req.observaciones || ''}</textarea>
                </div>
            </div>
        `).join('');
    },

    // ========== NAVEGACIÓN DE PESTAÑAS ==========
    cambiarTab(tabId) {
        // Actualizar botones
        document.querySelectorAll('.tab-button').forEach(btn => {
            btn.classList.remove('active');
        });
        const button = document.querySelector(`[data-tab="${tabId}"]`);
        if (button) {
            button.classList.add('active');
        }

        // Actualizar paneles
        document.querySelectorAll('.tab-panel').forEach(panel => {
            panel.classList.remove('active');
        });
        const panel = document.getElementById(`tab-${tabId}`);
        if (panel) {
            panel.classList.add('active');
        }
    },

    siguienteHoja() {
        const tabs = ['datos-generales', 'recursos-humanos', 'infraestructura', 'equipamiento', 'conectividad', 'servicios', 'necesidades'];
        const currentTab = document.querySelector('.tab-panel.active');
        
        if (!currentTab) return;

        const currentTabId = currentTab.id.replace('tab-', '');
        const currentIndex = tabs.indexOf(currentTabId);

        if (currentIndex < tabs.length - 1) {
            // Ir a la siguiente pestaña
            this.cambiarTab(tabs[currentIndex + 1]);
            
            // Scroll al inicio de la pestaña
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            // Si está en la última pestaña, mostrar mensaje
            alert('Ya estás en la última hoja del formulario. Puedes enviar el formulario o revisar las pestañas anteriores.');
        }
    },

    // ========== GUARDADO Y CARGA DE DATOS ==========
    guardarProgreso() {
        this.recopilarDatos();
        const datosCompletos = JSON.stringify(this.state);
        localStorage.setItem('formulario_diagnostico', datosCompletos);
        this.mostrarMensaje('Progreso guardado exitosamente', 'success');
    },

    cargarDatosGuardados() {
        const datosGuardados = localStorage.getItem('formulario_diagnostico');
        if (datosGuardados) {
            try {
                const datos = JSON.parse(datosGuardados);
                this.state = { ...this.state, ...datos };
            } catch (e) {
                console.error('Error al cargar datos guardados:', e);
            }
        }
    },

    recopilarDatos() {
        // Recopilar datos generales
        const datosGenerales = {};
        const inputsGenerales = document.querySelectorAll('#form-datos-generales input, #form-datos-generales select, #form-datos-generales textarea');
        inputsGenerales.forEach(input => {
            if (input.id) {
                if (input.type === 'checkbox' || input.type === 'radio') {
                    if (input.checked) {
                        datosGenerales[input.id] = input.value;
                    }
                } else {
                    datosGenerales[input.id] = input.value;
                }
            }
        });
        this.state.datosGenerales = datosGenerales;

        // Recopilar otros datos de formularios simples
        // (Los datos complejos como personal y equipos ya están en el state)
    },

    enviarFormulario() {
        // Validar formularios
        const forms = document.querySelectorAll('.formulario-tab');
        let valido = true;

        forms.forEach(form => {
            if (!form.checkValidity()) {
                form.reportValidity();
                valido = false;
            }
        });

        if (!valido) {
            this.mostrarMensaje('Por favor complete todos los campos obligatorios', 'error');
            return;
        }

        // Recopilar todos los datos
        this.recopilarDatos();

        // Guardar datos finales
        const datosCompletos = JSON.stringify(this.state);
        localStorage.setItem('formulario_diagnostico_completo', datosCompletos);

        // Aquí puedes enviar los datos a un servidor
        console.log('Formulario completo:', this.state);

        // Mostrar pantalla de confirmación
        this.cambiarPantalla('confirmacion-screen');
    },

    mostrarMensaje(mensaje, tipo) {
        // Crear y mostrar mensaje temporal
        const mensajeDiv = document.createElement('div');
        mensajeDiv.className = `form-message ${tipo}`;
        mensajeDiv.textContent = mensaje;
        mensajeDiv.style.position = 'fixed';
        mensajeDiv.style.top = '100px';
        mensajeDiv.style.right = '20px';
        mensajeDiv.style.zIndex = '10000';
        mensajeDiv.style.minWidth = '300px';

        document.body.appendChild(mensajeDiv);

        setTimeout(() => {
            mensajeDiv.remove();
        }, 3000);
    }
};

// Inicializar aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});

