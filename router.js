// Configuración de Vue Router
const routes = [
    {
        path: '/',
        name: 'home',
        component: Home
    },
    {
        path: '/lugar/:id',
        name: 'detalle',
        component: Detalle
    },
    {
        path: '/:pathMatch(.*)*',
        redirect: '/'
    }
];

const router = VueRouter.createRouter({
    history: VueRouter.createWebHashHistory(),
    routes
});
