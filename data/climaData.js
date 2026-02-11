// Datos mock de clima para playas del mundo
const climaData = {
    lugares: [
        {
            id: 1,
            nombre: "Copacabana",
            pais: "Brasil",
            descripcion: "Playa icónica de Río de Janeiro con aguas cálidas",
            imagen: "🏖️",
            climaActual: {
                temperatura: 28,
                sensacion: 30,
                humedad: 75,
                viento: 15,
                condicion: "Soleado",
                icono: "fa-sun"
            },
            pronostico: [
                { dia: "Lunes", tempMax: 29, tempMin: 24, condicion: "Soleado", icono: "fa-sun" },
                { dia: "Martes", tempMax: 30, tempMin: 25, condicion: "Parcialmente nublado", icono: "fa-cloud-sun" },
                { dia: "Miércoles", tempMax: 28, tempMin: 23, condicion: "Lluvia ligera", icono: "fa-cloud-rain" },
                { dia: "Jueves", tempMax: 27, tempMin: 22, condicion: "Nublado", icono: "fa-cloud" },
                { dia: "Viernes", tempMax: 29, tempMin: 24, condicion: "Soleado", icono: "fa-sun" },
                { dia: "Sábado", tempMax: 31, tempMin: 26, condicion: "Soleado", icono: "fa-sun" },
                { dia: "Domingo", tempMax: 30, tempMin: 25, condicion: "Parcialmente nublado", icono: "fa-cloud-sun" }
            ]
        },
        {
            id: 2,
            nombre: "Cancún",
            pais: "México",
            descripcion: "Paraíso caribeño con playas de arena blanca",
            imagen: "🌴",
            climaActual: {
                temperatura: 32,
                sensacion: 35,
                humedad: 80,
                viento: 20,
                condicion: "Parcialmente nublado",
                icono: "fa-cloud-sun"
            },
            pronostico: [
                { dia: "Lunes", tempMax: 32, tempMin: 27, condicion: "Parcialmente nublado", icono: "fa-cloud-sun" },
                { dia: "Martes", tempMax: 33, tempMin: 28, condicion: "Soleado", icono: "fa-sun" },
                { dia: "Miércoles", tempMax: 31, tempMin: 26, condicion: "Tormenta", icono: "fa-cloud-showers-heavy" },
                { dia: "Jueves", tempMax: 30, tempMin: 25, condicion: "Lluvia", icono: "fa-cloud-rain" },
                { dia: "Viernes", tempMax: 32, tempMin: 27, condicion: "Soleado", icono: "fa-sun" },
                { dia: "Sábado", tempMax: 34, tempMin: 29, condicion: "Soleado", icono: "fa-sun" },
                { dia: "Domingo", tempMax: 33, tempMin: 28, condicion: "Parcialmente nublado", icono: "fa-cloud-sun" }
            ]
        },
        {
            id: 3,
            nombre: "Bali",
            pais: "Indonesia",
            descripcion: "Isla tropical con playas exóticas y cultura vibrante",
            imagen: "🌺",
            climaActual: {
                temperatura: 30,
                sensacion: 33,
                humedad: 85,
                viento: 12,
                condicion: "Nublado",
                icono: "fa-cloud"
            },
            pronostico: [
                { dia: "Lunes", tempMax: 30, tempMin: 26, condicion: "Nublado", icono: "fa-cloud" },
                { dia: "Martes", tempMax: 31, tempMin: 27, condicion: "Lluvia ligera", icono: "fa-cloud-rain" },
                { dia: "Miércoles", tempMax: 29, tempMin: 25, condicion: "Lluvia", icono: "fa-cloud-rain" },
                { dia: "Jueves", tempMax: 30, tempMin: 26, condicion: "Parcialmente nublado", icono: "fa-cloud-sun" },
                { dia: "Viernes", tempMax: 32, tempMin: 27, condicion: "Soleado", icono: "fa-sun" },
                { dia: "Sábado", tempMax: 31, tempMin: 26, condicion: "Soleado", icono: "fa-sun" },
                { dia: "Domingo", tempMax: 30, tempMin: 25, condicion: "Parcialmente nublado", icono: "fa-cloud-sun" }
            ]
        },
        {
            id: 4,
            nombre: "Maldivas",
            pais: "Maldivas",
            descripcion: "Archipiélago paradisíaco con aguas cristalinas",
            imagen: "🏝️",
            climaActual: {
                temperatura: 31,
                sensacion: 34,
                humedad: 78,
                viento: 18,
                condicion: "Soleado",
                icono: "fa-sun"
            },
            pronostico: [
                { dia: "Lunes", tempMax: 31, tempMin: 28, condicion: "Soleado", icono: "fa-sun" },
                { dia: "Martes", tempMax: 32, tempMin: 28, condicion: "Soleado", icono: "fa-sun" },
                { dia: "Miércoles", tempMax: 31, tempMin: 27, condicion: "Parcialmente nublado", icono: "fa-cloud-sun" },
                { dia: "Jueves", tempMax: 30, tempMin: 27, condicion: "Lluvia ligera", icono: "fa-cloud-rain" },
                { dia: "Viernes", tempMax: 31, tempMin: 28, condicion: "Soleado", icono: "fa-sun" },
                { dia: "Sábado", tempMax: 32, tempMin: 29, condicion: "Soleado", icono: "fa-sun" },
                { dia: "Domingo", tempMax: 31, tempMin: 28, condicion: "Soleado", icono: "fa-sun" }
            ]
        },
        {
            id: 5,
            nombre: "Santorini",
            pais: "Grecia",
            descripcion: "Isla griega con playas volcánicas y vistas impresionantes",
            imagen: "🇬🇷",
            climaActual: {
                temperatura: 26,
                sensacion: 27,
                humedad: 65,
                viento: 25,
                condicion: "Soleado",
                icono: "fa-sun"
            },
            pronostico: [
                { dia: "Lunes", tempMax: 26, tempMin: 22, condicion: "Soleado", icono: "fa-sun" },
                { dia: "Martes", tempMax: 27, tempMin: 23, condicion: "Soleado", icono: "fa-sun" },
                { dia: "Miércoles", tempMax: 25, tempMin: 21, condicion: "Parcialmente nublado", icono: "fa-cloud-sun" },
                { dia: "Jueves", tempMax: 24, tempMin: 20, condicion: "Nublado", icono: "fa-cloud" },
                { dia: "Viernes", tempMax: 26, tempMin: 22, condicion: "Soleado", icono: "fa-sun" },
                { dia: "Sábado", tempMax: 28, tempMin: 24, condicion: "Soleado", icono: "fa-sun" },
                { dia: "Domingo", tempMax: 27, tempMin: 23, condicion: "Soleado", icono: "fa-sun" }
            ]
        },
        {
            id: 6,
            nombre: "Miami Beach",
            pais: "Estados Unidos",
            descripcion: "Playa cosmopolita con vida nocturna vibrante",
            imagen: "🌊",
            climaActual: {
                temperatura: 29,
                sensacion: 31,
                humedad: 72,
                viento: 22,
                condicion: "Parcialmente nublado",
                icono: "fa-cloud-sun"
            },
            pronostico: [
                { dia: "Lunes", tempMax: 29, tempMin: 25, condicion: "Parcialmente nublado", icono: "fa-cloud-sun" },
                { dia: "Martes", tempMax: 30, tempMin: 26, condicion: "Soleado", icono: "fa-sun" },
                { dia: "Miércoles", tempMax: 28, tempMin: 24, condicion: "Lluvia", icono: "fa-cloud-rain" },
                { dia: "Jueves", tempMax: 27, tempMin: 23, condicion: "Tormenta", icono: "fa-cloud-showers-heavy" },
                { dia: "Viernes", tempMax: 29, tempMin: 25, condicion: "Parcialmente nublado", icono: "fa-cloud-sun" },
                { dia: "Sábado", tempMax: 31, tempMin: 27, condicion: "Soleado", icono: "fa-sun" },
                { dia: "Domingo", tempMax: 30, tempMin: 26, condicion: "Soleado", icono: "fa-sun" }
            ]
        }
    ]
};
