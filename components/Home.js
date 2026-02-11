// Componente Home - Vista principal con listado de lugares
const Home = {
    template: `
        <div class="home">
            <div class="container">
                <!-- Sección de controles -->
                <div class="controls">
                    <div class="search-box">
                        <i class="fas fa-search"></i>
                        <input 
                            type="text" 
                            v-model="busqueda" 
                            placeholder="Buscar playa por nombre o país..."
                            class="search-input"
                        >
                    </div>
                    
                    <div class="unit-selector">
                        <label>
                            <i class="fas fa-temperature-high"></i>
                            Unidad de temperatura:
                        </label>
                        <select v-model="unidadTemp" class="unit-select">
                            <option value="celsius">Celsius (°C)</option>
                            <option value="fahrenheit">Fahrenheit (°F)</option>
                        </select>
                    </div>
                </div>

                <!-- Mensaje si no hay resultados -->
                <div v-if="lugaresFiltrados.length === 0" class="no-results">
                    <i class="fas fa-exclamation-circle"></i>
                    <p>No se encontraron playas que coincidan con tu búsqueda.</p>
                </div>

                <!-- Grid de tarjetas de lugares -->
                <div v-else class="lugares-grid">
                    <div 
                        v-for="lugar in lugaresFiltrados" 
                        :key="lugar.id" 
                        class="lugar-card"
                        @click="verDetalle(lugar.id)"
                    >
                        <div class="lugar-emoji">{{ lugar.imagen }}</div>
                        <h2 class="lugar-nombre">{{ lugar.nombre }}</h2>
                        <p class="lugar-pais">
                            <i class="fas fa-map-marker-alt"></i> {{ lugar.pais }}
                        </p>
                        <p class="lugar-descripcion">{{ lugar.descripcion }}</p>
                        
                        <div class="clima-actual">
                            <div class="temperatura-principal">
                                <i :class="'fas ' + lugar.climaActual.icono" class="clima-icono"></i>
                                <span class="temp-valor">{{ convertirTemp(lugar.climaActual.temperatura) }}°</span>
                                <span class="temp-unidad">{{ unidadTemp === 'celsius' ? 'C' : 'F' }}</span>
                            </div>
                            <p class="condicion">{{ lugar.climaActual.condicion }}</p>
                            
                            <div class="clima-detalles">
                                <span>
                                    <i class="fas fa-tint"></i> {{ lugar.climaActual.humedad }}%
                                </span>
                                <span>
                                    <i class="fas fa-wind"></i> {{ lugar.climaActual.viento }} km/h
                                </span>
                            </div>
                        </div>
                        
                        <button class="btn-detalle">
                            Ver más detalles <i class="fas fa-arrow-right"></i>
                        </button>
                    </div>
                </div>

                <!-- Estadísticas generales -->
                <div v-if="lugaresFiltrados.length > 0" class="estadisticas-generales">
                    <h3><i class="fas fa-chart-bar"></i> Estadísticas Generales</h3>
                    <div class="stats-grid">
                        <div class="stat-item">
                            <i class="fas fa-thermometer-full"></i>
                            <div>
                                <p class="stat-label">Temp. más alta</p>
                                <p class="stat-value">{{ convertirTemp(tempMaxGlobal) }}°{{ unidadTemp === 'celsius' ? 'C' : 'F' }}</p>
                            </div>
                        </div>
                        <div class="stat-item">
                            <i class="fas fa-thermometer-empty"></i>
                            <div>
                                <p class="stat-label">Temp. más baja</p>
                                <p class="stat-value">{{ convertirTemp(tempMinGlobal) }}°{{ unidadTemp === 'celsius' ? 'C' : 'F' }}</p>
                            </div>
                        </div>
                        <div class="stat-item">
                            <i class="fas fa-thermometer-half"></i>
                            <div>
                                <p class="stat-label">Temp. promedio</p>
                                <p class="stat-value">{{ convertirTemp(tempPromedioGlobal) }}°{{ unidadTemp === 'celsius' ? 'C' : 'F' }}</p>
                            </div>
                        </div>
                        <div class="stat-item">
                            <i class="fas fa-umbrella-beach"></i>
                            <div>
                                <p class="stat-label">Total de playas</p>
                                <p class="stat-value">{{ lugaresFiltrados.length }}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,
    
    data() {
        return {
            lugares: climaData.lugares,
            busqueda: '',
            unidadTemp: 'celsius'
        };
    },
    
    computed: {
        lugaresFiltrados() {
            if (!this.busqueda.trim()) {
                return this.lugares;
            }
            
            const busquedaLower = this.busqueda.toLowerCase();
            return this.lugares.filter(lugar => 
                lugar.nombre.toLowerCase().includes(busquedaLower) ||
                lugar.pais.toLowerCase().includes(busquedaLower) ||
                lugar.descripcion.toLowerCase().includes(busquedaLower)
            );
        },
        
        tempMaxGlobal() {
            if (this.lugaresFiltrados.length === 0) return 0;
            return Math.max(...this.lugaresFiltrados.map(l => l.climaActual.temperatura));
        },
        
        tempMinGlobal() {
            if (this.lugaresFiltrados.length === 0) return 0;
            return Math.min(...this.lugaresFiltrados.map(l => l.climaActual.temperatura));
        },
        
        tempPromedioGlobal() {
            if (this.lugaresFiltrados.length === 0) return 0;
            const suma = this.lugaresFiltrados.reduce((acc, l) => acc + l.climaActual.temperatura, 0);
            return Math.round(suma / this.lugaresFiltrados.length);
        }
    },
    
    methods: {
        convertirTemp(celsius) {
            if (this.unidadTemp === 'fahrenheit') {
                return Math.round(celsius * 9/5 + 32);
            }
            return celsius;
        },
        
        verDetalle(id) {
            this.$router.push({ name: 'detalle', params: { id } });
        }
    }
};
