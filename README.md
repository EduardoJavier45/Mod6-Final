# 🌴 App de Clima - Playas del Mundo

Aplicación de una sola página (SPA) desarrollada con Vue.js 3 que muestra información meteorológica de playas alrededor del mundo. Proyecto final del Módulo 6 del curso de Desarrollador Frontend Trainee de SENCE Chile.

![Vue.js](https://img.shields.io/badge/Vue.js-3.x-4FC08D?style=flat&logo=vue.js)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat&logo=javascript)
![CSS3](https://img.shields.io/badge/CSS3-Responsive-1572B6?style=flat&logo=css3)

## 📋 Descripción

Esta aplicación permite explorar diferentes playas paradisíacas del mundo y consultar su información climática actual, pronóstico de la semana y estadísticas meteorológicas. La temática elegida para el proyecto es **Playas del Mundo**, presentando destinos turísticos icónicos como Copacabana, Cancún, Bali, Maldivas, Santorini y Miami Beach.

## ✨ Características Principales

### 🏠 Vista Home (Página Principal)
- **Listado de lugares**: Muestra 6 playas con información básica del clima
- **Búsqueda en tiempo real**: Permite filtrar playas por nombre, país o descripción
- **Selector de unidades**: Opción para cambiar entre Celsius (°C) y Fahrenheit (°F)
- **Clima actual**: Visualización de temperatura, condición climática, humedad y viento
- **Estadísticas globales**: Muestra temperatura máxima, mínima, promedio y total de playas
- **Navegación reactiva**: Click en cualquier tarjeta para ver más detalles

### 📊 Vista Detalle (Información Ampliada)
- **Información completa del lugar**: Nombre, país, descripción con emoji representativo
- **Clima actual detallado**: Temperatura, sensación térmica, humedad y velocidad del viento
- **Pronóstico semanal**: 7 días con temperaturas máximas y mínimas, condiciones climáticas e iconos
- **Estadísticas de la semana**:
  - Temperatura máxima y día en que ocurre
  - Temperatura mínima y día en que ocurre
  - Temperatura promedio de toda la semana
  - Cantidad de días soleados
- **Selector de unidades**: Conversión entre °C y °F en tiempo real
- **Navegación**: Botón para volver al listado principal

### 🎨 Características de Interfaz
- **Diseño responsivo**: Funciona perfectamente en desktop, tablet y móvil
- **Animaciones suaves**: Transiciones y efectos hover
- **Gradientes modernos**: Fondo degradado y tarjetas con estilo
- **Iconos Font Awesome**: Representación visual de condiciones climáticas
- **Feedback visual**: Estados hover y activos en elementos interactivos

## 🗂️ Estructura del Proyecto

```
Mod6-Final/
├── index.html              # Archivo HTML principal
├── styles.css              # Estilos CSS completos y responsivos
├── app.js                  # Inicialización de la aplicación Vue
├── router.js               # Configuración de Vue Router
├── components/
│   ├── Home.js            # Componente de la vista principal
│   └── Detalle.js         # Componente de vista de detalles
└── data/
    └── climaData.js       # Datos mock de clima para las playas
```

## 🛣️ Rutas Configuradas en Vue Router

La aplicación utiliza Vue Router 4 con las siguientes rutas:

| Ruta | Nombre | Componente | Descripción |
|------|--------|------------|-------------|
| `/` | home | Home | Vista principal con listado de playas |
| `/lugar/:id` | detalle | Detalle | Vista detallada de una playa específica |
| `*` (cualquier otra) | - | Redirect a / | Redirección a home para rutas no encontradas |

### Ejemplo de Navegación:
- **Home**: `http://localhost/index.html#/`
- **Detalle de Copacabana**: `http://localhost/index.html#/lugar/1`
- **Detalle de Cancún**: `http://localhost/index.html#/lugar/2`

## 🚀 Tecnologías Utilizadas

- **Vue.js 3**: Framework JavaScript progresivo para construir interfaces de usuario
- **Vue Router 4**: Enrutamiento oficial para Vue.js
- **JavaScript ES6+**: Sintaxis moderna de JavaScript
- **CSS3**: Estilos avanzados con Flexbox, Grid y animaciones
- **Font Awesome 6**: Biblioteca de iconos
- **HTML5**: Estructura semántica

## 💻 Conceptos de Vue.js Implementados

### Templates y Directivas
- `{{ }}`: Interpolación de datos
- `v-for`: Renderizado de listas (lugares, pronóstico)
- `v-if` / `v-show`: Renderizado condicional
- `v-model`: Two-way data binding para formularios
- `@click` / `@submit`: Manejo de eventos

### Componentes
- Componente raíz en `index.html`
- Componente `Home` con estado local
- Componente `Detalle` con parámetros dinámicos

### Computed Properties
- `lugaresFiltrados`: Filtrado reactivo basado en búsqueda
- `tempMaxGlobal`, `tempMinGlobal`, `tempPromedioGlobal`: Cálculos estadísticos
- `estadisticas`: Cálculo de métricas de la semana

### Methods
- `convertirTemp()`: Conversión entre Celsius y Fahrenheit
- `verDetalle()`: Navegación programática
- `cargarLugar()`: Carga de datos específicos

### Lifecycle Hooks
- `created()`: Inicialización de datos al crear el componente

### Watchers
- `$route`: Observador de cambios en la ruta para recargar datos

## 📦 Instrucciones de Instalación y Ejecución

### Opción 1: Ejecutar directamente (Recomendado)

1. **Descargar el proyecto**
   ```bash
   # Si tienes el .zip, descomprímelo
   unzip Mod6-Final.zip
   cd Mod6-Final
   ```

2. **Abrir con un servidor local**
   
   **Opción A - Live Server (VS Code)**
   - Instala la extensión "Live Server" en VS Code
   - Click derecho en `index.html` → "Open with Live Server"
   
   **Opción B - Python**
   ```bash
   # Python 3
   python -m http.server 8000
   # Abrir en el navegador: http://localhost:8000
   ```
   
   **Opción C - Node.js**
   ```bash
   npx serve
   # Abrir en el navegador según la indicación en terminal
   ```

3. **Abrir en el navegador**
   - La aplicación se ejecutará en el servidor local
   - Navega a la URL indicada (por ejemplo: `http://localhost:8000`)

### Opción 2: Ejecutar sin servidor (Limitado)

1. Simplemente abre el archivo `index.html` directamente en tu navegador
2. **Nota**: Algunas funcionalidades pueden no funcionar correctamente sin un servidor local

## 📱 Uso de la Aplicación

### En la Vista Home:
1. **Explorar playas**: Desplázate por las tarjetas de las diferentes playas
2. **Buscar**: Escribe en el campo de búsqueda para filtrar por nombre, país o descripción
3. **Cambiar unidades**: Selecciona entre °C o °F en el selector de unidades
4. **Ver detalles**: Haz click en cualquier tarjeta o en el botón "Ver más detalles"
5. **Consultar estadísticas**: Revisa las estadísticas generales al final de la página

### En la Vista Detalle:
1. **Revisar clima actual**: Observa la temperatura, sensación térmica, humedad y viento
2. **Ver pronóstico**: Consulta el pronóstico de los próximos 7 días
3. **Analizar estadísticas**: Revisa las métricas de la semana
4. **Cambiar unidades**: Alterna entre °C y °F para ver las temperaturas
5. **Volver**: Usa el botón "Volver al listado" para regresar al home

## 🌐 Datos Incluidos

La aplicación incluye información de **6 playas**:

1. **Copacabana, Brasil** 🏖️ - Playa icónica de Río de Janeiro
2. **Cancún, México** 🌴 - Paraíso caribeño con arena blanca
3. **Bali, Indonesia** 🌺 - Isla tropical exótica
4. **Maldivas** 🏝️ - Archipiélago paradisíaco
5. **Santorini, Grecia** 🇬🇷 - Isla con playas volcánicas
6. **Miami Beach, EE.UU.** 🌊 - Playa cosmopolita

Cada lugar tiene:
- Clima actual completo
- Pronóstico de 7 días
- Estadísticas calculadas automáticamente

## 🎯 Objetivos de Aprendizaje Cumplidos

✅ Uso de conceptos fundamentales de Vue.js y componentes  
✅ Implementación de templates y directivas ({{ }}, v-for, v-if/v-show)  
✅ Formularios interactivos con v-model (two-way binding)  
✅ Manejo de eventos (@click, @submit)  
✅ Navegación entre vistas con Vue Router  
✅ Gestión del proyecto con Git/GitHub  
✅ Aplicación de estilos CSS responsivos  
✅ Computed properties para cálculos reactivos  
✅ Métodos y lifecycle hooks  

## 🔄 Posibles Mejoras Futuras

- 🌐 Integración con API de clima real (OpenWeatherMap, WeatherAPI)
- 🌍 Agregar más destinos playeros
- 📍 Geolocalización para mostrar playas cercanas
- 💾 LocalStorage para guardar preferencias del usuario
- 🌙 Modo oscuro
- 📊 Gráficas con Chart.js para visualizar tendencias
- 🔔 Notificaciones de cambios climáticos significativos
- 🗺️ Integración con mapas (Google Maps / Leaflet)

## 👨‍💻 Autor

**Proyecto Módulo 6 - Desarrollador Frontend Trainee**  
SENCE Chile - 2026

## 📄 Licencia

Este proyecto es de uso educativo para el curso de Desarrollador Frontend Trainee de SENCE Chile.

## 🔗 Repositorio GitHub

[https://github.com/EduardoJavier45/Mod6-Final](https://github.com/EduardoJavier45/Mod6-Final)

---

## 📝 Notas Técnicas

### Ventajas de Vue.js en este Proyecto:
- **Reactividad**: Los cambios en los datos se reflejan automáticamente en la interfaz
- **Componentes**: Código organizado y reutilizable
- **Vue Router**: Navegación sin recargar la página (SPA)
- **Two-way binding**: Sincronización automática entre formularios y datos
- **Computed properties**: Cálculos eficientes que se actualizan solo cuando es necesario

### Arquitectura de la Aplicación:
- **SPA (Single Page Application)**: Una sola página HTML que cambia su contenido dinámicamente
- **Component-based**: Arquitectura basada en componentes reutilizables
- **Reactive data flow**: Flujo de datos reactivo y unidireccional
- **Router-based navigation**: Navegación mediante rutas sin recargas

---

¡Gracias por revisar este proyecto! 🌴☀️🌊
