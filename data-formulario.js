// Estructura de Macro Regiones y Redes Asistenciales

const macroRegiones = {
    'macro-norte': {
        nombre: 'Macro Región Norte',
        redesAsistenciales: {
            'red-libertad': {
                nombre: 'Red Asistencial La Libertad',
                ipress: [
                    { id: 1, nombre: 'Hospital Nacional Almanzor Aguinaga Asenjo', codigo: 'HNAAA', nivel: 'III-1', tipo: 'Hospital', region: 'La Libertad', provincia: 'Trujillo', distrito: 'Trujillo' }
                ]
            },
            'red-piura': {
                nombre: 'Red Asistencial Piura',
                ipress: [
                    { id: 2, nombre: 'Hospital Nacional Cayetano Heredia', codigo: 'HNCH', nivel: 'II-2', tipo: 'Hospital', region: 'Piura', provincia: 'Piura', distrito: 'Piura' }
                ]
            },
            'red-lambayeque': {
                nombre: 'Red Asistencial Lambayeque',
                ipress: [
                    { id: 3, nombre: 'Centro Médico EsSalud - Chiclayo', codigo: 'CMECH', nivel: 'II-2', tipo: 'Centro Médico', region: 'Lambayeque', provincia: 'Chiclayo', distrito: 'Chiclayo' }
                ]
            }
        }
    },
    'macro-centro': {
        nombre: 'Macro Región Centro',
        redesAsistenciales: {
            'red-lima-metropolitana': {
                nombre: 'Red Asistencial Lima Metropolitana',
                ipress: [
                    { id: 4, nombre: 'Hospital Nacional Dos de Mayo', codigo: 'HNDM', nivel: 'III-1', tipo: 'Hospital', region: 'Lima', provincia: 'Lima', distrito: 'Lima' },
                    { id: 5, nombre: 'Hospital Nacional Edgardo Rebagliati Martins', codigo: 'HNERM', nivel: 'III-1', tipo: 'Hospital', region: 'Lima', provincia: 'Lima', distrito: 'Jesús María' }
                ]
            },
            'red-junin': {
                nombre: 'Red Asistencial Junín',
                ipress: [
                    { id: 6, nombre: 'Centro Médico EsSalud - Huancayo', codigo: 'CMEHU', nivel: 'II-2', tipo: 'Centro Médico', region: 'Junín', provincia: 'Huancayo', distrito: 'Huancayo' }
                ]
            }
        }
    },
    'macro-sur': {
        nombre: 'Macro Región Sur',
        redesAsistenciales: {
            'red-arequipa': {
                nombre: 'Red Asistencial Arequipa',
                ipress: [
                    { id: 7, nombre: 'Hospital Nacional Carlos Alberto Seguín Escobedo', codigo: 'HNCASE', nivel: 'III-1', tipo: 'Hospital', region: 'Arequipa', provincia: 'Arequipa', distrito: 'Arequipa' }
                ]
            },
            'red-cusco': {
                nombre: 'Red Asistencial Cusco',
                ipress: [
                    { id: 8, nombre: 'Centro Médico EsSalud - Cusco', codigo: 'CMECU', nivel: 'II-2', tipo: 'Centro Médico', region: 'Cusco', provincia: 'Cusco', distrito: 'Cusco' }
                ]
            }
        }
    },
    'macro-lima': {
        nombre: 'Macro Región Lima',
        redesAsistenciales: {
            'red-lima-norte': {
                nombre: 'Red Asistencial Lima Norte',
                ipress: [
                    { id: 9, nombre: 'Hospital Nacional Guillermo Almenara Irigoyen', codigo: 'HNGAI', nivel: 'III-1', tipo: 'Hospital', region: 'Lima', provincia: 'Lima', distrito: 'La Victoria' }
                ]
            },
            'red-lima-sur': {
                nombre: 'Red Asistencial Lima Sur',
                ipress: [
                    { id: 10, nombre: 'Centro Médico EsSalud - San Borja', codigo: 'CMESB', nivel: 'II-2', tipo: 'Centro Médico', region: 'Lima', provincia: 'Lima', distrito: 'San Borja' },
                    { id: 11, nombre: 'Policlínico Central', codigo: 'POLCEN', nivel: 'I-4', tipo: 'Policlínico', region: 'Lima', provincia: 'Lima', distrito: 'Lima' }
                ]
            }
        }
    },
    'macro-oriente': {
        nombre: 'Macro Región Oriente',
        redesAsistenciales: {
            'red-loreto': {
                nombre: 'Red Asistencial Loreto',
                ipress: [
                    { id: 12, nombre: 'Hospital Nacional Iquitos', codigo: 'HNIQ', nivel: 'II-2', tipo: 'Hospital', region: 'Loreto', provincia: 'Maynas', distrito: 'Iquitos' }
                ]
            },
            'red-ucayali': {
                nombre: 'Red Asistencial Ucayali',
                ipress: [
                    { id: 13, nombre: 'Centro Médico EsSalud - Pucallpa', codigo: 'CMEPU', nivel: 'II-1', tipo: 'Centro Médico', region: 'Ucayali', provincia: 'Coronel Portillo', distrito: 'Callería' }
                ]
            }
        }
    }
};
