import useIamStore from '@/iam/application/iam.store.js';

router.beforeEach((to, from, next) => {
    // Si la ruta no requiere autenticación (ej. login, registro), pasa.
    const publicPages = ['iam-role-selection', 'iam-sign-in', 'iam-sign-up'];
    const authRequired = !publicPages.includes(to.name);

    // Si estamos usando Pinia en un guard, debemos asegurarnos de instanciarlo
    const iamStore = useIamStore();

    if (authRequired && !iamStore.isAuthenticated) {
        // Si intenta entrar a una ruta privada sin token -> al login
        next({ name: 'iam-sign-in' });
    } else if (!authRequired && iamStore.isAuthenticated && to.name === 'iam-sign-in') {
        // Si ya está logueado y va al login -> al dashboard
        next({ name: 'dashboard' });
    } else {
        next();
    }
});