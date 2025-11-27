// Aplicación principal - Manejo de navegación y lógica

const app = {
    // Estado de la aplicación
    state: {
        selectedRegion: null,
        selectedIPRESS: null,
        selectedConsultorio: null,
        filteredRegions: [],
        filteredIPRESS: [],
        filteredConsultorios: [],
        filteredPersonal: [],
        equipos: [],
        responsableData: null,
        cenateData: null
    },

    // Inicialización
    init() {
        this.loadRegions();
        this.setupEventListeners();
        this.updateBreadcrumb('region');
    },

    // Configurar event listeners
    setupEventListeners() {
        // Búsqueda de regiones
        const regionSearch = document.getElementById('region-search');
        if (regionSearch) {
            regionSearch.addEventListener('input', (e) => {
                this.filterRegions(e.target.value);
            });
        }

        // Búsqueda de IPRESS
        const ipressSearch = document.getElementById('ipress-search');
        if (ipressSearch) {
            ipressSearch.addEventListener('input', (e) => {
                this.filterIPRESS(e.target.value);
            });
        }

        // Filtros de IPRESS
        const ipressProvinceFilter = document.getElementById('ipress-province-filter');
        const ipressTypeFilter = document.getElementById('ipress-type-filter');
        if (ipressProvinceFilter) {
            ipressProvinceFilter.addEventListener('change', () => {
                this.applyIPRESSFilters();
            });
        }
        if (ipressTypeFilter) {
            ipressTypeFilter.addEventListener('change', () => {
                this.applyIPRESSFilters();
            });
        }

        // Búsqueda de consultorios
        const consultorioSearch = document.getElementById('consultorio-search');
        if (consultorioSearch) {
            consultorioSearch.addEventListener('input', (e) => {
                this.filterConsultorios(e.target.value);
            });
        }

        // Filtros de consultorios
        const consultorioTypeFilter = document.getElementById('consultorio-type-filter');
        const consultorioStatusFilter = document.getElementById('consultorio-status-filter');
        const consultorioSort = document.getElementById('consultorio-sort');
        if (consultorioTypeFilter) {
            consultorioTypeFilter.addEventListener('change', () => {
                this.applyConsultorioFilters();
            });
        }
        if (consultorioStatusFilter) {
            consultorioStatusFilter.addEventListener('change', () => {
                this.applyConsultorioFilters();
            });
        }
        if (consultorioSort) {
            consultorioSort.addEventListener('change', () => {
                this.applyConsultorioFilters();
            });
        }

        // Búsqueda de personal
        const personalSearch = document.getElementById('personal-search');
        if (personalSearch) {
            personalSearch.addEventListener('input', (e) => {
                this.filterPersonal(e.target.value);
            });
        }

        // Filtros de personal
        const personalCargoFilter = document.getElementById('personal-cargo-filter');
        const personalStatusFilter = document.getElementById('personal-status-filter');
        if (personalCargoFilter) {
            personalCargoFilter.addEventListener('change', () => {
                this.applyPersonalFilters();
            });
        }
        if (personalStatusFilter) {
            personalStatusFilter.addEventListener('change', () => {
                this.applyPersonalFilters();
            });
        }

        // Breadcrumb navigation
        document.querySelectorAll('.breadcrumb-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const level = e.target.getAttribute('data-level');
                if (level && this.canNavigateTo(level)) {
                    this.navigateTo(level);
                }
            });
        });

        // Validación de email en formulario responsable
        const emailInput = document.getElementById('responsable-email');
        const emailConfirmInput = document.getElementById('responsable-email-confirm');
        if (emailInput && emailConfirmInput) {
            emailConfirmInput.addEventListener('blur', () => {
                this.validateEmailMatch();
            });
        }
    },

    // Navegación entre pantallas
    navigateTo(screen) {
        // Ocultar todas las pantallas
        document.querySelectorAll('.screen').forEach(s => {
            s.classList.remove('active');
        });

        // Mostrar pantalla seleccionada
        const targetScreen = document.getElementById(`${screen}-screen`);
        if (targetScreen) {
            targetScreen.classList.add('active', 'slide-enter');
            this.updateBreadcrumb(screen);
        }

        // Cargar datos según la pantalla
        switch (screen) {
            case 'region':
                this.loadRegions();
                break;
            case 'ipress':
                if (this.state.selectedRegion) {
                    this.loadIPRESS();
                }
                break;
            case 'consultorios':
                if (this.state.selectedIPRESS) {
                    this.loadConsultorios();
                }
                break;
            case 'personal':
                if (this.state.selectedConsultorio) {
                    this.loadPersonal();
                }
                break;
            case 'responsable':
                if (this.state.selectedConsultorio) {
                    this.loadResponsableForm();
                }
                break;
            case 'cenate':
                this.loadCENATEForm();
                break;
        }
    },

    // Verificar si se puede navegar a un nivel
    canNavigateTo(level) {
        switch (level) {
            case 'region':
                return true;
            case 'ipress':
                return this.state.selectedRegion !== null;
            case 'consultorio':
                return this.state.selectedIPRESS !== null;
            case 'personal':
                return this.state.selectedConsultorio !== null;
            case 'responsable':
                return this.state.selectedConsultorio !== null;
            case 'cenate':
                return true; // Siempre accesible
            default:
                return false;
        }
    },

    // Actualizar breadcrumb
    updateBreadcrumb(activeLevel) {
        const levels = ['region', 'ipress', 'consultorio', 'personal'];
        document.querySelectorAll('.breadcrumb-item').forEach((item, index) => {
            const level = levels[index];
            if (level === activeLevel) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    },

    // Cargar regiones
    loadRegions() {
        const grid = document.getElementById('regions-grid');
        if (!grid) return;

        this.state.filteredRegions = [...data.regiones];
        this.renderRegions();
    },

    // Renderizar regiones
    renderRegions() {
        const grid = document.getElementById('regions-grid');
        if (!grid) return;

        if (this.state.filteredRegions.length === 0) {
            grid.innerHTML = `
                <div class="empty-message">
                    <div class="empty-message-icon">🔍</div>
                    <p>No se encontraron regiones</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = this.state.filteredRegions.map(region => `
            <div class="card" onclick="app.selectRegion(${region.id})">
                <div class="card-header">
                    <h3 class="card-title">${region.nombre}</h3>
                    <span class="card-icon">${region.icono}</span>
                </div>
                <div class="card-body">
                    <div class="card-info">
                        <div class="card-info-item">
                            <span>📊</span>
                            <span><strong>${region.consultoriosTotal}</strong> consultorios registrados</span>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    },

    // Filtrar regiones
    filterRegions(searchTerm) {
        const term = searchTerm.toLowerCase().trim();
        if (!term) {
            this.state.filteredRegions = [...data.regiones];
        } else {
            this.state.filteredRegions = data.regiones.filter(region =>
                region.nombre.toLowerCase().includes(term)
            );
        }
        this.renderRegions();
    },

    // Seleccionar región
    selectRegion(regionId) {
        const region = data.regiones.find(r => r.id === regionId);
        if (!region) return;

        this.state.selectedRegion = region;
        this.navigateTo('ipress');
    },

    // Cargar IPRESS
    loadIPRESS() {
        if (!this.state.selectedRegion) return;

        const title = document.getElementById('selected-region-name');
        if (title) {
            title.textContent = this.state.selectedRegion.nombre;
        }

        // Filtrar IPRESS por región
        let ipressList = data.ipress.filter(ip => ip.regionId === this.state.selectedRegion.id);
        this.state.filteredIPRESS = [...ipressList];

        // Cargar provincias únicas para el filtro
        const provinces = [...new Set(ipressList.map(ip => ip.provincia))].sort();
        const provinceFilter = document.getElementById('ipress-province-filter');
        if (provinceFilter) {
            const currentValue = provinceFilter.value;
            provinceFilter.innerHTML = '<option value="">Todas las provincias</option>' +
                provinces.map(p => `<option value="${p}">${p}</option>`).join('');
            if (provinces.includes(currentValue)) {
                provinceFilter.value = currentValue;
            }
        }

        this.applyIPRESSFilters();
    },

    // Aplicar filtros de IPRESS
    applyIPRESSFilters() {
        if (!this.state.selectedRegion) return;

        let ipressList = data.ipress.filter(ip => ip.regionId === this.state.selectedRegion.id);

        // Filtro por búsqueda
        const searchTerm = document.getElementById('ipress-search')?.value.toLowerCase().trim() || '';
        if (searchTerm) {
            ipressList = ipressList.filter(ip =>
                ip.nombre.toLowerCase().includes(searchTerm)
            );
        }

        // Filtro por provincia
        const provinceFilter = document.getElementById('ipress-province-filter')?.value;
        if (provinceFilter) {
            ipressList = ipressList.filter(ip => ip.provincia === provinceFilter);
        }

        // Filtro por tipo
        const typeFilter = document.getElementById('ipress-type-filter')?.value;
        if (typeFilter) {
            ipressList = ipressList.filter(ip => ip.nivel === typeFilter);
        }

        this.state.filteredIPRESS = ipressList;
        this.renderIPRESS();
    },

    // Filtrar IPRESS (solo búsqueda)
    filterIPRESS(searchTerm) {
        this.applyIPRESSFilters();
    },

    // Renderizar IPRESS
    renderIPRESS() {
        const grid = document.getElementById('ipress-grid');
        if (!grid) return;

        if (this.state.filteredIPRESS.length === 0) {
            grid.innerHTML = `
                <div class="empty-message">
                    <div class="empty-message-icon">🔍</div>
                    <p>No se encontraron IPRESS</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = this.state.filteredIPRESS.map(ipress => `
            <div class="card" onclick="app.selectIPRESS(${ipress.id})">
                <div class="card-header">
                    <h3 class="card-title">${ipress.nombre}</h3>
                    <span class="card-badge badge-operativo">${ipress.nivel}</span>
                </div>
                <div class="card-body">
                    <div class="card-info">
                        <div class="card-info-item">
                            <span>📍</span>
                            <span>${ipress.ciudad}, ${ipress.provincia}</span>
                        </div>
                        <div class="card-info-item">
                            <span>🏥</span>
                            <span><strong>${ipress.consultoriosTotal}</strong> consultorios</span>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    },

    // Seleccionar IPRESS
    selectIPRESS(ipressId) {
        const ipress = data.ipress.find(i => i.id === ipressId);
        if (!ipress) return;

        this.state.selectedIPRESS = ipress;
        this.navigateTo('consultorios');
    },

    // Cargar consultorios
    loadConsultorios() {
        if (!this.state.selectedIPRESS) return;

        const title = document.getElementById('selected-ipress-name');
        if (title) {
            title.textContent = this.state.selectedIPRESS.nombre;
        }

        let consultoriosList = data.consultorios.filter(c => c.ipressId === this.state.selectedIPRESS.id);
        this.state.filteredConsultorios = [...consultoriosList];

        this.applyConsultorioFilters();
    },

    // Aplicar filtros de consultorios
    applyConsultorioFilters() {
        if (!this.state.selectedIPRESS) return;

        let consultoriosList = data.consultorios.filter(c => c.ipressId === this.state.selectedIPRESS.id);

        // Filtro por búsqueda
        const searchTerm = document.getElementById('consultorio-search')?.value.toLowerCase().trim() || '';
        if (searchTerm) {
            consultoriosList = consultoriosList.filter(c =>
                c.nombre.toLowerCase().includes(searchTerm)
            );
        }

        // Filtro por tipo
        const typeFilter = document.getElementById('consultorio-type-filter')?.value;
        if (typeFilter) {
            consultoriosList = consultoriosList.filter(c => c.tipo === typeFilter);
        }

        // Filtro por estado
        const statusFilter = document.getElementById('consultorio-status-filter')?.value;
        if (statusFilter) {
            consultoriosList = consultoriosList.filter(c => c.estado === statusFilter);
        }

        // Ordenamiento
        const sortValue = document.getElementById('consultorio-sort')?.value || 'name-asc';
        consultoriosList.sort((a, b) => {
            switch (sortValue) {
                case 'name-asc':
                    return a.nombre.localeCompare(b.nombre);
                case 'name-desc':
                    return b.nombre.localeCompare(a.nombre);
                case 'staff-desc':
                    return b.personalCount - a.personalCount;
                case 'staff-asc':
                    return a.personalCount - b.personalCount;
                default:
                    return 0;
            }
        });

        this.state.filteredConsultorios = consultoriosList;
        this.renderConsultorios();
    },

    // Filtrar consultorios (solo búsqueda)
    filterConsultorios(searchTerm) {
        this.applyConsultorioFilters();
    },

    // Renderizar consultorios
    renderConsultorios() {
        const grid = document.getElementById('consultorios-grid');
        if (!grid) return;

        if (this.state.filteredConsultorios.length === 0) {
            grid.innerHTML = `
                <div class="empty-message">
                    <div class="empty-message-icon">🔍</div>
                    <p>No se encontraron consultorios</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = this.state.filteredConsultorios.map(consultorio => `
            <div class="card" onclick="app.selectConsultorio(${consultorio.id})">
                <div class="card-header">
                    <h3 class="card-title">${consultorio.nombre}</h3>
                    <span class="card-badge ${consultorio.estado === 'operativo' ? 'badge-operativo' : 'badge-inactivo'}">
                        ${consultorio.estado === 'operativo' ? 'Operativo' : 'Inactivo'}
                    </span>
                </div>
                <div class="card-body">
                    <div class="card-info">
                        <div class="card-info-item">
                            <span>🏥</span>
                            <span><strong>Tipo:</strong> ${consultorio.tipo}</span>
                        </div>
                        <div class="card-info-item">
                            <span>👥</span>
                            <span><strong>${consultorio.personalCount}</strong> personal asignado</span>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    },

    // Seleccionar consultorio
    selectConsultorio(consultorioId) {
        const consultorio = data.consultorios.find(c => c.id === consultorioId);
        if (!consultorio) return;

        this.state.selectedConsultorio = consultorio;
        this.navigateTo('personal');
    },

    // Cargar personal
    loadPersonal() {
        if (!this.state.selectedConsultorio) return;

        const consultorio = this.state.selectedConsultorio;
        const nameElement = document.getElementById('consultorio-detail-name');
        const typeElement = document.getElementById('consultorio-detail-type');

        if (nameElement) {
            nameElement.textContent = consultorio.nombre;
        }
        if (typeElement) {
            typeElement.textContent = `${consultorio.tipo} - ${consultorio.estado === 'operativo' ? 'Operativo' : 'Inactivo'}`;
        }

        let personalList = data.personal.filter(p => p.consultorioId === consultorio.id);
        this.state.filteredPersonal = [...personalList];

        this.applyPersonalFilters();
    },

    // Aplicar filtros de personal
    applyPersonalFilters() {
        if (!this.state.selectedConsultorio) return;

        let personalList = data.personal.filter(p => p.consultorioId === this.state.selectedConsultorio.id);

        // Filtro por búsqueda
        const searchTerm = document.getElementById('personal-search')?.value.toLowerCase().trim() || '';
        if (searchTerm) {
            personalList = personalList.filter(p =>
                p.nombre.toLowerCase().includes(searchTerm) ||
                p.cargo.toLowerCase().includes(searchTerm)
            );
        }

        // Filtro por cargo
        const cargoFilter = document.getElementById('personal-cargo-filter')?.value;
        if (cargoFilter) {
            personalList = personalList.filter(p => p.cargo === cargoFilter);
        }

        // Filtro por estado
        const statusFilter = document.getElementById('personal-status-filter')?.value;
        if (statusFilter) {
            personalList = personalList.filter(p => p.estado === statusFilter);
        }

        this.state.filteredPersonal = personalList;
        this.renderPersonal();
    },

    // Filtrar personal (solo búsqueda)
    filterPersonal(searchTerm) {
        this.applyPersonalFilters();
    },

    // Renderizar personal
    renderPersonal() {
        const grid = document.getElementById('personal-grid');
        if (!grid) return;

        if (this.state.filteredPersonal.length === 0) {
            grid.innerHTML = `
                <div class="empty-message">
                    <div class="empty-message-icon">👤</div>
                    <p>No se encontró personal asignado</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = this.state.filteredPersonal.map(person => `
            <div class="personal-card">
                <div class="personal-header">
                    <div class="personal-avatar">
                        ${getInitials(person.nombre)}
                    </div>
                    <div>
                        <h3 class="personal-name">${person.nombre}</h3>
                        <p class="personal-cargo">${person.cargo}</p>
                    </div>
                </div>
                <div class="personal-details">
                    <div class="personal-detail-item">
                        <span>🆔</span>
                        <span>DNI: ${maskDNI(person.dni)}</span>
                    </div>
                    <div class="personal-detail-item">
                        <span>🕐</span>
                        <span>Horario: ${person.horario}</span>
                    </div>
                    <div class="personal-detail-item">
                        <span>🚪</span>
                        <span>Consultorio: ${person.numeroConsultorio}</span>
                    </div>
                    <div class="personal-detail-item">
                        <span class="card-badge ${
                            person.estado === 'activo' ? 'badge-activo' :
                            person.estado === 'licencia' ? 'badge-licencia' :
                            'badge-rotacion'
                        }">
                            ${person.estado === 'activo' ? 'Activo' :
                              person.estado === 'licencia' ? 'En Licencia' :
                              'En Rotación'}
                        </span>
                    </div>
                </div>
            </div>
        `).join('');
    },

    // Cargar formulario de responsable
    loadResponsableForm() {
        if (!this.state.selectedConsultorio || !this.state.selectedIPRESS) return;

        const consultorio = this.state.selectedConsultorio;
        const ipress = this.state.selectedIPRESS;

        // Llenar campos automáticos
        const centroInput = document.getElementById('responsable-centro');
        const ipressInput = document.getElementById('responsable-ipress');

        if (centroInput) {
            centroInput.value = consultorio.nombre;
        }
        if (ipressInput) {
            ipressInput.value = ipress.nombre;
        }

        // Cargar datos guardados desde localStorage
        const savedData = storage.getResponsable(consultorio.id);
        if (savedData) {
            this.state.responsableData = savedData;
            document.getElementById('responsable-nombre').value = savedData.nombre || '';
            document.getElementById('responsable-cargo').value = savedData.cargo || '';
            document.getElementById('responsable-dni').value = savedData.dni || '';
            document.getElementById('responsable-celular').value = savedData.celular || '';
            document.getElementById('responsable-email').value = savedData.email || '';
            document.getElementById('responsable-email-confirm').value = savedData.email || '';
        } else {
            // Limpiar campos si no hay datos guardados
            document.getElementById('responsable-nombre').value = '';
            document.getElementById('responsable-cargo').value = '';
            document.getElementById('responsable-dni').value = '';
            document.getElementById('responsable-celular').value = '';
            document.getElementById('responsable-email').value = '';
            document.getElementById('responsable-email-confirm').value = '';
        }
    },

    // Validar que los emails coincidan
    validateEmailMatch() {
        const email = document.getElementById('responsable-email')?.value;
        const emailConfirm = document.getElementById('responsable-email-confirm')?.value;
        const emailConfirmInput = document.getElementById('responsable-email-confirm');

        if (emailConfirm && email !== emailConfirm) {
            emailConfirmInput.setCustomValidity('Los correos electrónicos no coinciden');
            emailConfirmInput.style.borderColor = '#d32f2f';
        } else {
            emailConfirmInput.setCustomValidity('');
            emailConfirmInput.style.borderColor = '';
        }
    },

    // Guardar información del responsable
    saveResponsable(event) {
        event.preventDefault();

        // Validar emails
        this.validateEmailMatch();
        if (!event.target.checkValidity()) {
            event.target.reportValidity();
            return;
        }

        const responsableData = {
            nombre: document.getElementById('responsable-nombre').value,
            cargo: document.getElementById('responsable-cargo').value,
            dni: document.getElementById('responsable-dni').value,
            celular: document.getElementById('responsable-celular').value,
            email: document.getElementById('responsable-email').value,
            centro: document.getElementById('responsable-centro').value,
            ipress: document.getElementById('responsable-ipress').value,
            consultorioId: this.state.selectedConsultorio?.id,
            fechaRegistro: new Date().toISOString()
        };

        this.state.responsableData = responsableData;

        // Guardar en localStorage
        storage.saveResponsable(this.state.selectedConsultorio.id, responsableData);

        // Aquí puedes enviar los datos a un servidor
        console.log('Datos del responsable guardados:', responsableData);

        // Mostrar mensaje de éxito
        this.showMessage('responsable-form', 'Información del responsable guardada exitosamente', 'success');

        // Opcional: redirigir después de guardar
        setTimeout(() => {
            this.navigateTo('personal');
        }, 2000);
    },

    // Cargar formulario CENATE
    loadCENATEForm() {
        // Cargar datos guardados desde localStorage
        const savedData = storage.getCENATE();
        if (savedData) {
            this.state.cenateData = savedData;
            document.getElementById('cenate-cantidad').value = savedData.cantidadCentros || '';
            document.getElementById('cenate-centros-activos').value = savedData.centrosActivos || '';
            document.getElementById('cenate-centros-mantenimiento').value = savedData.centrosMantenimiento || '';
            document.getElementById('cenate-observaciones').value = savedData.observaciones || '';
            if (savedData.fechaActualizacion) {
                document.getElementById('cenate-fecha-actualizacion').value = savedData.fechaActualizacion;
            }

            // Cargar equipos
            if (savedData.equipos && savedData.equipos.length > 0) {
                this.state.equipos = savedData.equipos;
                this.renderEquipos();
            } else {
                this.state.equipos = [];
                this.addEquipo();
            }
        } else {
            // Inicializar con un equipo vacío
            this.state.equipos = [];
            this.addEquipo();
        }

        // Establecer fecha actual si no hay fecha guardada
        const fechaInput = document.getElementById('cenate-fecha-actualizacion');
        if (fechaInput && !fechaInput.value) {
            const today = new Date().toISOString().split('T')[0];
            fechaInput.value = today;
        }
    },

    // Agregar equipo
    addEquipo() {
        const equipoId = Date.now();
        this.state.equipos.push({
            id: equipoId,
            nombre: '',
            marca: '',
            modelo: '',
            serie: '',
            estado: 'operativo'
        });
        this.renderEquipos();
    },

    // Eliminar equipo
    removeEquipo(equipoId) {
        this.state.equipos = this.state.equipos.filter(e => e.id !== equipoId);
        this.renderEquipos();
    },

    // Renderizar equipos
    renderEquipos() {
        const container = document.getElementById('equipos-container');
        if (!container) return;

        if (this.state.equipos.length === 0) {
            container.innerHTML = '<p class="form-help-text">No hay equipos registrados. Haga clic en "Agregar Equipo" para comenzar.</p>';
            return;
        }

        container.innerHTML = this.state.equipos.map((equipo, index) => `
            <div class="equipo-item">
                <div class="equipo-header">
                    <h4 class="equipo-title">Equipo ${index + 1}</h4>
                    <button type="button" class="btn-remove" onclick="app.removeEquipo(${equipo.id})" title="Eliminar equipo">
                        ×
                    </button>
                </div>
                <div class="equipo-fields">
                    <div class="form-group">
                        <label class="form-label">Nombre del Equipo <span class="required">*</span></label>
                        <input type="text" 
                               class="form-input" 
                               placeholder="Ej: Equipo de Teleconsulta 01"
                               value="${equipo.nombre}"
                               onchange="app.updateEquipo(${equipo.id}, 'nombre', this.value)"
                               required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Marca</label>
                        <input type="text" 
                               class="form-input" 
                               placeholder="Ej: Logitech, Polycom"
                               value="${equipo.marca}"
                               onchange="app.updateEquipo(${equipo.id}, 'marca', this.value)">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Modelo</label>
                        <input type="text" 
                               class="form-input" 
                               placeholder="Ej: C920, HDX 7000"
                               value="${equipo.modelo}"
                               onchange="app.updateEquipo(${equipo.id}, 'modelo', this.value)">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Número de Serie</label>
                        <input type="text" 
                               class="form-input" 
                               placeholder="Número de serie del equipo"
                               value="${equipo.serie}"
                               onchange="app.updateEquipo(${equipo.id}, 'serie', this.value)">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Estado <span class="required">*</span></label>
                        <select class="form-select" 
                                onchange="app.updateEquipo(${equipo.id}, 'estado', this.value)"
                                required>
                            <option value="operativo" ${equipo.estado === 'operativo' ? 'selected' : ''}>Operativo</option>
                            <option value="mantenimiento" ${equipo.estado === 'mantenimiento' ? 'selected' : ''}>En Mantenimiento</option>
                            <option value="inactivo" ${equipo.estado === 'inactivo' ? 'selected' : ''}>Inactivo</option>
                        </select>
                    </div>
                </div>
            </div>
        `).join('');
    },

    // Actualizar equipo
    updateEquipo(equipoId, field, value) {
        const equipo = this.state.equipos.find(e => e.id === equipoId);
        if (equipo) {
            equipo[field] = value;
        }
    },

    // Guardar información CENATE
    saveCENATE(event) {
        event.preventDefault();

        if (!event.target.checkValidity()) {
            event.target.reportValidity();
            return;
        }

        // Validar que haya al menos un equipo
        if (this.state.equipos.length === 0) {
            alert('Por favor, agregue al menos un equipo de teleconsulta.');
            return;
        }

        const cenateData = {
            equipos: this.state.equipos,
            cantidadCentros: parseInt(document.getElementById('cenate-cantidad').value),
            centrosActivos: parseInt(document.getElementById('cenate-centros-activos').value),
            centrosMantenimiento: parseInt(document.getElementById('cenate-centros-mantenimiento').value) || 0,
            observaciones: document.getElementById('cenate-observaciones').value,
            fechaActualizacion: document.getElementById('cenate-fecha-actualizacion').value,
            fechaRegistro: new Date().toISOString()
        };

        this.state.cenateData = cenateData;

        // Guardar en localStorage
        storage.saveCENATE(cenateData);

        // Aquí puedes enviar los datos a un servidor
        console.log('Datos CENATE guardados:', cenateData);

        // Mostrar mensaje de éxito
        this.showMessage('cenate-form', 'Información CENATE guardada exitosamente', 'success');

        // Opcional: redirigir después de guardar
        setTimeout(() => {
            this.navigateTo('personal');
        }, 2000);
    },

    // Mostrar mensaje
    showMessage(formId, message, type) {
        const form = document.getElementById(formId);
        if (!form) return;

        // Remover mensajes anteriores
        const existingMessage = form.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Crear nuevo mensaje
        const messageDiv = document.createElement('div');
        messageDiv.className = `form-message ${type}`;
        messageDiv.textContent = message;
        form.insertBefore(messageDiv, form.firstChild);

        // Auto-remover después de 5 segundos
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }
};

// Inicializar aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});

