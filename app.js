// Inicialización de la aplicación Vue
const { createApp } = Vue;

// Crear la aplicación Vue sin template (usará el HTML del index.html)
const app = createApp({});

// Registrar el router
app.use(router);

// Montar la aplicación
app.mount('#app');
