import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { IamApi } from '../infrastructure/iam-api.js';

const iamApi = new IamApi();

export default defineStore('iam', () => {
    // ---- State ----
    const token = ref(localStorage.getItem('token') || null);
    const user = ref(JSON.parse(localStorage.getItem('user')) || null);
    const role = ref(localStorage.getItem('role') || null);
    const loading = ref(false);
    const error = ref(null);

    // ---- Computed ----
    const isAuthenticated = computed(() => !!token.value);

    // ---- Actions ----
    async function signIn(username, password, selectedRole) {
        loading.value = true;
        error.value = null;
        try {
            const response = await iamApi.signIn({ username, password });
            const { token: jwt, ...userData } = response.data;

            // Guardar en estado
            token.value = jwt;
            user.value = userData;
            role.value = selectedRole; // Guardamos el rol seleccionado en el frontend

            // Persistir en localStorage
            localStorage.setItem('token', jwt);
            localStorage.setItem('user', JSON.stringify(userData));
            localStorage.setItem('role', selectedRole);

            return true;
        } catch (err) {
            console.error('Sign in error:', err);
            error.value = err.response?.data?.message || 'Credenciales inválidas.';
            return false;
        } finally {
            loading.value = false;
        }
    }

    async function signUp(username, password) {
        loading.value = true;
        error.value = null;
        try {
            await iamApi.signUp({ username, password });
            return true;
        } catch (err) {
            console.error('Sign up error:', err);
            error.value = err.response?.data?.message || 'Error al registrar usuario.';
            return false;
        } finally {
            loading.value = false;
        }
    }

    function signOut() {
        token.value = null;
        user.value = null;
        role.value = null;
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('role');
    }

    return {
        token,
        user,
        role,
        loading,
        error,
        isAuthenticated,
        signIn,
        signUp,
        signOut
    };
});