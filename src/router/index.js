import { createRouter, createWebHistory } from 'vue-router';
import Drop from '../views/Drop.vue';
import Throw from '../views/Throw.vue';
const routes = [
    { path: '/', name: 'Drop', component: Drop },
    { path: '/throw', name: 'Throw', component: Throw },
];
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
});
export default router;