// Datos de ejemplo para la aplicación
// En producción, estos datos vendrían de una API o base de datos

const data = {
    regiones: [
        {
            id: 1,
            nombre: "Lima",
            consultoriosTotal: 245,
            icono: "🏙️"
        },
        {
            id: 2,
            nombre: "Arequipa",
            consultoriosTotal: 89,
            icono: "⛰️"
        },
        {
            id: 3,
            nombre: "La Libertad",
            consultoriosTotal: 67,
            icono: "🌊"
        },
        {
            id: 4,
            nombre: "Piura",
            consultoriosTotal: 54,
            icono: "🌴"
        },
        {
            id: 5,
            nombre: "Cusco",
            consultoriosTotal: 43,
            icono: "🏛️"
        },
        {
            id: 6,
            nombre: "Lambayeque",
            consultoriosTotal: 38,
            icono: "🌾"
        },
        {
            id: 7,
            nombre: "Junín",
            consultoriosTotal: 32,
            icono: "⛰️"
        },
        {
            id: 8,
            nombre: "Cajamarca",
            consultoriosTotal: 28,
            icono: "🏔️"
        }
    ],

    ipress: [
        {
            id: 1,
            regionId: 1,
            nombre: "Hospital Nacional Edgardo Rebagliati Martins",
            nivel: "III-1",
            ciudad: "Lima",
            provincia: "Lima",
            consultoriosTotal: 45
        },
        {
            id: 2,
            regionId: 1,
            nombre: "Hospital Nacional Guillermo Almenara Irigoyen",
            nivel: "III-1",
            ciudad: "Lima",
            provincia: "Lima",
            consultoriosTotal: 38
        },
        {
            id: 3,
            regionId: 1,
            nombre: "Centro Médico EsSalud - San Borja",
            nivel: "II-2",
            ciudad: "Lima",
            provincia: "Lima",
            consultoriosTotal: 25
        },
        {
            id: 4,
            regionId: 1,
            nombre: "Policlínico Central",
            nivel: "I-4",
            ciudad: "Lima",
            provincia: "Lima",
            consultoriosTotal: 18
        },
        {
            id: 5,
            regionId: 2,
            nombre: "Hospital Nacional Carlos Alberto Seguín Escobedo",
            nivel: "III-1",
            ciudad: "Arequipa",
            provincia: "Arequipa",
            consultoriosTotal: 32
        },
        {
            id: 6,
            regionId: 2,
            nombre: "Centro Médico EsSalud - Yanahuara",
            nivel: "II-2",
            ciudad: "Arequipa",
            provincia: "Arequipa",
            consultoriosTotal: 15
        },
        {
            id: 7,
            regionId: 3,
            nombre: "Hospital Nacional Almanzor Aguinaga Asenjo",
            nivel: "III-1",
            ciudad: "Trujillo",
            provincia: "Trujillo",
            consultoriosTotal: 28
        },
        {
            id: 8,
            regionId: 4,
            nombre: "Hospital Nacional Cayetano Heredia",
            nivel: "II-2",
            ciudad: "Piura",
            provincia: "Piura",
            consultoriosTotal: 22
        }
    ],

    consultorios: [
        {
            id: 1,
            ipressId: 1,
            nombre: "Consultorio de Medicina General 01",
            tipo: "Medicina",
            estado: "operativo",
            personalCount: 5
        },
        {
            id: 2,
            ipressId: 1,
            nombre: "Consultorio de Medicina General 02",
            tipo: "Medicina",
            estado: "operativo",
            personalCount: 4
        },
        {
            id: 3,
            ipressId: 1,
            nombre: "Consultorio de Odontología 01",
            tipo: "Odontología",
            estado: "operativo",
            personalCount: 3
        },
        {
            id: 4,
            ipressId: 1,
            nombre: "Consultorio de Psicología 01",
            tipo: "Psicología",
            estado: "operativo",
            personalCount: 2
        },
        {
            id: 5,
            ipressId: 1,
            nombre: "Consultorio de Enfermería 01",
            tipo: "Enfermería",
            estado: "operativo",
            personalCount: 6
        },
        {
            id: 6,
            ipressId: 2,
            nombre: "Consultorio de Medicina General 01",
            tipo: "Medicina",
            estado: "operativo",
            personalCount: 4
        },
        {
            id: 7,
            ipressId: 2,
            nombre: "Consultorio de Odontología 01",
            tipo: "Odontología",
            estado: "inactivo",
            personalCount: 0
        },
        {
            id: 8,
            ipressId: 3,
            nombre: "Consultorio de Medicina General 01",
            tipo: "Medicina",
            estado: "operativo",
            personalCount: 3
        },
        {
            id: 9,
            ipressId: 3,
            nombre: "Consultorio de Psicología 01",
            tipo: "Psicología",
            estado: "operativo",
            personalCount: 2
        },
        {
            id: 10,
            ipressId: 5,
            nombre: "Consultorio de Medicina General 01",
            tipo: "Medicina",
            estado: "operativo",
            personalCount: 4
        }
    ],

    personal: [
        {
            id: 1,
            consultorioId: 1,
            nombre: "Dr. Carlos Mendoza García",
            cargo: "Médico",
            dni: "12345678",
            horario: "08:00 - 14:00",
            numeroConsultorio: "101",
            estado: "activo"
        },
        {
            id: 2,
            consultorioId: 1,
            nombre: "Dra. María Elena Torres",
            cargo: "Médico",
            dni: "23456789",
            horario: "14:00 - 20:00",
            numeroConsultorio: "101",
            estado: "activo"
        },
        {
            id: 3,
            consultorioId: 1,
            nombre: "Lic. Ana Sofía Ramírez",
            cargo: "Enfermero",
            dni: "34567890",
            horario: "08:00 - 16:00",
            numeroConsultorio: "101",
            estado: "activo"
        },
        {
            id: 4,
            consultorioId: 1,
            nombre: "Tec. Juan Pérez López",
            cargo: "Tecnólogo",
            dni: "45678901",
            horario: "08:00 - 14:00",
            numeroConsultorio: "101",
            estado: "activo"
        },
        {
            id: 5,
            consultorioId: 1,
            nombre: "Lic. Rosa Martínez",
            cargo: "Enfermero",
            dni: "56789012",
            horario: "14:00 - 20:00",
            numeroConsultorio: "101",
            estado: "licencia"
        },
        {
            id: 6,
            consultorioId: 3,
            nombre: "Dr. Luis Alberto Vega",
            cargo: "Odontólogo",
            dni: "67890123",
            horario: "08:00 - 14:00",
            numeroConsultorio: "203",
            estado: "activo"
        },
        {
            id: 7,
            consultorioId: 3,
            nombre: "Dra. Carmen Silva",
            cargo: "Odontólogo",
            dni: "78901234",
            horario: "14:00 - 20:00",
            numeroConsultorio: "203",
            estado: "activo"
        },
        {
            id: 8,
            consultorioId: 3,
            nombre: "Tec. Pedro Gómez",
            cargo: "Tecnólogo",
            dni: "89012345",
            horario: "08:00 - 16:00",
            numeroConsultorio: "203",
            estado: "rotación"
        },
        {
            id: 9,
            consultorioId: 4,
            nombre: "Lic. Patricia Fernández",
            cargo: "Psicólogo",
            dni: "90123456",
            horario: "09:00 - 15:00",
            numeroConsultorio: "305",
            estado: "activo"
        },
        {
            id: 10,
            consultorioId: 4,
            nombre: "Lic. Roberto Sánchez",
            cargo: "Psicólogo",
            dni: "01234567",
            horario: "15:00 - 21:00",
            numeroConsultorio: "305",
            estado: "activo"
        },
        {
            id: 11,
            consultorioId: 5,
            nombre: "Lic. Elena Morales",
            cargo: "Enfermero",
            dni: "11223344",
            horario: "08:00 - 14:00",
            numeroConsultorio: "401",
            estado: "activo"
        },
        {
            id: 12,
            consultorioId: 5,
            nombre: "Lic. Jorge Díaz",
            cargo: "Enfermero",
            dni: "22334455",
            horario: "14:00 - 20:00",
            numeroConsultorio: "401",
            estado: "activo"
        }
    ]
};

// Función para enmascarar DNI
function maskDNI(dni) {
    if (!dni) return '';
    const str = dni.toString();
    if (str.length <= 4) return '***' + str;
    return '***' + str.slice(-4);
}

// Función para obtener iniciales del nombre
function getInitials(nombre) {
    const parts = nombre.split(' ');
    if (parts.length >= 2) {
        return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return nombre.substring(0, 2).toUpperCase();
}

// Funciones de almacenamiento local
const storage = {
    // Guardar datos del responsable
    saveResponsable(consultorioId, responsableData) {
        const key = `responsable_${consultorioId}`;
        localStorage.setItem(key, JSON.stringify(responsableData));
    },

    // Obtener datos del responsable
    getResponsable(consultorioId) {
        const key = `responsable_${consultorioId}`;
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    },

    // Guardar datos CENATE
    saveCENATE(cenateData) {
        localStorage.setItem('cenate_data', JSON.stringify(cenateData));
    },

    // Obtener datos CENATE
    getCENATE() {
        const data = localStorage.getItem('cenate_data');
        return data ? JSON.parse(data) : null;
    },

    // Limpiar todos los datos
    clearAll() {
        localStorage.clear();
    }
};

