import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { ProfilesApi } from '../infrastructure/profiles-api.js';
import { Profile } from '../domain/entities/profile.entity.js';

const profilesApi = new ProfilesApi();

export default defineStore('profiles', () => {
    // ---- State ----
    const profiles = ref([]);
    const loading = ref(false);
    const errors = ref([]);

    // ---- Computed ----
    const totalProfiles = computed(() => profiles.value.length);

    // ---- Actions ----
    async function fetchProfiles() {
        loading.value = true;
        try {
            const response = await profilesApi.getAll();
            // Mapeamos los datos de la API a nuestras entidades
            profiles.value = response.data.map(item => new Profile(item));
            errors.value = [];
        } catch (error) {
            console.error('Error fetching profiles:', error);
            errors.value.push(error);
        } finally {
            loading.value = false;
        }
    }

    async function createProfile(profileData) {
        try {
            const response = await profilesApi.createProfile(profileData);
            const newProfile = new Profile(response.data);
            profiles.value.push(newProfile);
            return newProfile;
        } catch (error) {
            console.error('Error creating profile:', error);
            errors.value.push(error);
            throw error;
        }
    }

    return {
        profiles,
        loading,
        errors,
        totalProfiles,
        fetchProfiles,
        createProfile
    };
});