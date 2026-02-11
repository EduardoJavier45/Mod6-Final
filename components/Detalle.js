// Componente Detalle - Vista de información detallada de un lugar
const Detalle = {
    template: `
        <div class="detalle">
            <div class="container">
                <!-- Mensaje si no se encuentra el lugar -->
                <div v-if="!lugar" class="no-encontrado">
                    <i class="fas fa-exclamation-triangle"></i>
                    <h2>Lugar no encontrado</h2>
                    <p>No se pudo encontrar la información del lugar solicitado.</p>
                    <router-link to="/" class="btn-volver">
                        <i class="fas fa-arrow-left"></i> Volver al inicio
                    </router-link>
                </div>

                <!-- Contenido del detalle -->
                <div v-else>
                    <!-- Botón volver -->
                    <router-link to="/" class="btn-volver-simple">
                        <i class="fas fa-arrow-left"></i> Volver al listado
                    </router-link>

                    <!-- Cabecera del lugar -->
                    <div class="detalle-header">
                        <div class="header-emoji">{{ lugar.imagen }}</div>
                        <div class="header-info">
                            <h1>{{ lugar.nombre }}</h1>
                            <p class="header-pais">
                                <i class="fas fa-map-marker-alt"></i> {{ lugar.pais }}
                            </p>
                            <p class="header-descripcion">{{ lugar.descripcion }}</p>
                        </div>
                    </div>

                    <!-- Selector de unidad -->
                    <div class="unit-selector-detalle">
                        <label>
                            <i class="fas fa-temperature-high"></i>
                            Unidad:
                        </label>
                        <select v-model="unidadTemp" class="unit-select">
                            <option value="celsius">Celsius (°C)</option>
                            <option value="fahrenheit">Fahrenheit (°F)</option>
                        </select>
                    </div>

                    <!-- Clima actual - destacado -->
                    <div class="clima-actual-detalle">
                        <h2><i class="fas fa-cloud-sun"></i> Clima Actual</h2>
                        <div class="clima-actual-grid">
                            <div class="clima-principal">
                                <i :class="'fas ' + lugar.climaActual.icono" class="icono-grande"></i>
                                <div class="temp-grande">
                                    {{ convertirTemp(lugar.climaActual.temperatura) }}°
                                    <span class="unidad">{{ unidadTemp === 'celsius' ? 'C' : 'F' }}</span>
                                </div>
                                <p class="condicion-grande">{{ lugar.climaActual.condicion }}</p>
                            </div>
                            
                            <div class="clima-detalles-grid">
                                <div class="detalle-item">
                                    <i class="fas fa-temperature-high"></i>
                                    <span class="detalle-label">Sensación térmica</span>
                                    <span class="detalle-valor">{{ convertirTemp(lugar.climaActual.sensacion) }}°{{ unidadTemp === 'celsius' ? 'C' : 'F' }}</span>
                                </div>
                                <div class="detalle-item">
                                    <i class="fas fa-tint"></i>
                                    <span class="detalle-label">Humedad</span>
                                    <span class="detalle-valor">{{ lugar.climaActual.humedad }}%</span>
                                </div>
                                <div class="detalle-item">
                                    <i class="fas fa-wind"></i>
                                    <span class="detalle-label">Viento</span>
                                    <span class="detalle-valor">{{ lugar.climaActual.viento }} km/h</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Pronóstico de la semana -->
                    <div class="pronostico-semana">
                        <h2><i class="fas fa-calendar-week"></i> Pronóstico de la Semana</h2>
                        <div class="pronostico-grid">
                            <div 
                                v-for="(dia, index) in lugar.pronostico" 
                                :key="index" 
                                class="pronostico-dia"
                            >
                                <p class="dia-nombre">{{ dia.dia }}</p>
                                <i :class="'fas ' + dia.icono" class="dia-icono"></i>
                                <p class="dia-condicion">{{ dia.condicion }}</p>
                                <div class="dia-temperaturas">
                                    <span class="temp-max">
                                        <i class="fas fa-arrow-up"></i>
                                        {{ convertirTemp(dia.tempMax) }}°
                                    </span>
                                    <span class="temp-min">
                                        <i class="fas fa-arrow-down"></i>
                                        {{ convertirTemp(dia.tempMin) }}°
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Estadísticas de la semana -->
                    <div class="estadisticas-semana">
                        <h2><i class="fas fa-chart-line"></i> Estadísticas de la Semana</h2>
                        <div class="stats-grid">
                            <div class="stat-card">
                                <i class="fas fa-temperature-high stat-icon temp-max-icon"></i>
                                <div class="stat-content">
                                    <p class="stat-label">Temperatura Máxima</p>
                                    <p class="stat-value">{{ convertirTemp(estadisticas.tempMax) }}°{{ unidadTemp === 'celsius' ? 'C' : 'F' }}</p>
                                    <p class="stat-detalle">{{ estadisticas.diaMax }}</p>
                                </div>
                            </div>
                            
                            <div class="stat-card">
                                <i class="fas fa-temperature-low stat-icon temp-min-icon"></i>
                                <div class="stat-content">
                                    <p class="stat-label">Temperatura Mínima</p>
                                    <p class="stat-value">{{ convertirTemp(estadisticas.tempMin) }}°{{ unidadTemp === 'celsius' ? 'C' : 'F' }}</p>
                                    <p class="stat-detalle">{{ estadisticas.diaMin }}</p>
                                </div>
                            </div>
                            
                            <div class="stat-card">
                                <i class="fas fa-thermometer-half stat-icon temp-avg-icon"></i>
                                <div class="stat-content">
                                    <p class="stat-label">Temperatura Promedio</p>
                                    <p class="stat-value">{{ convertirTemp(estadisticas.tempPromedio) }}°{{ unidadTemp === 'celsius' ? 'C' : 'F' }}</p>
                                    <p class="stat-detalle">De toda la semana</p>
                                </div>
                            </div>
                            
                            <div class="stat-card">
                                <i class="fas fa-sun stat-icon dias-soleados-icon"></i>
                                <div class="stat-content">
                                    <p class="stat-label">Días Soleados</p>
                                    <p class="stat-value">{{ estadisticas.diasSoleados }}</p>
                                    <p class="stat-detalle">De 7 días</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,
    
    data() {
        return {
            lugar: null,
            unidadTemp: 'celsius'
        };
    },
    
    computed: {
        estadisticas() {
            if (!this.lugar || !this.lugar.pronostico) {
                return {
                    tempMax: 0,
                    tempMin: 0,
                    tempPromedio: 0,
                    diaMax: '',
                    diaMin: '',
                    diasSoleados: 0
                };
            }
            
            const pronostico = this.lugar.pronostico;
            
            // Temperatura máxima
            const maxTemp = Math.max(...pronostico.map(d => d.tempMax));
            const diaMax = pronostico.find(d => d.tempMax === maxTemp);
            
            // Temperatura mínima
            const minTemp = Math.min(...pronostico.map(d => d.tempMin));
            const diaMin = pronostico.find(d => d.tempMin === minTemp);
            
            // Temperatura promedio
            const sumaTemps = pronostico.reduce((acc, d) => acc + d.tempMax + d.tempMin, 0);
            const tempPromedio = Math.round(sumaTemps / (pronostico.length * 2));
            
            // Días soleados
            const diasSoleados = pronostico.filter(d => 
                d.condicion.toLowerCase().includes('soleado') || 
                d.icono.includes('sun')
            ).length;
            
            return {
                tempMax: maxTemp,
                tempMin: minTemp,
                tempPromedio: tempPromedio,
                diaMax: diaMax ? diaMax.dia : '',
                diaMin: diaMin ? diaMin.dia : '',
                diasSoleados: diasSoleados
            };
        }
    },
    
    methods: {
        convertirTemp(celsius) {
            if (this.unidadTemp === 'fahrenheit') {
                return Math.round(celsius * 9/5 + 32);
            }
            return celsius;
        },
        
        cargarLugar() {
            const id = parseInt(this.$route.params.id);
            this.lugar = climaData.lugares.find(l => l.id === id);
        }
    },
    
    created() {
        this.cargarLugar();
    },
    
    watch: {
        '$route'() {
            this.cargarLugar();
        }
    }
};
