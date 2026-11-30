<script setup>
import { onMounted, ref } from 'vue';
import useProfilesStore from '../../application/profiles.store.js';
import { UserRole } from '../../domain/entities/profile.entity.js';

const store = useProfilesStore();
const showForm = ref(false);

// Estado local para el formulario
const newProfile = ref({
  userId: 1, // Simulado, en un caso real vendría del IAM
  firstName: '',
  lastName: '',
  phone: '',
  role: UserRole.PARENT,
  relationship: 'Mother',
  licenseNumber: '',
  taxId: '',
  legalName: ''
});

async function handleSave() {
  try {
    await store.createProfile(newProfile.value);
    showForm.value = false;
    // Limpiar formulario
    newProfile.value = { userId: 1, firstName: '', lastName: '', phone: '', role: UserRole.PARENT };
  } catch (error) {
    alert('Error al guardar el perfil');
  }
}

onMounted(() => {
  store.fetchProfiles();
});
</script>

<template>
  <section class="profile-page">
    <header class="hero-panel">
      <div>
        <small>User Management</small>
        <h1>Profiles</h1>
        <p>Manage parents, drivers, and company administrators.</p>
      </div>
      <pv-button @click="showForm = !showForm">
        <i class="material-symbols-outlined">add</i>
        New Profile
      </pv-button>
    </header>

    <!-- Formulario de Creación -->
    <div v-if="showForm" class="form-card">
      <h2>Create Profile</h2>
      <div class="form-grid">
        <label>
          <span>First Name</span>
          <input v-model="newProfile.firstName" type="text" />
        </label>
        <label>
          <span>Last Name</span>
          <input v-model="newProfile.lastName" type="text" />
        </label>
        <label>
          <span>Phone</span>
          <input v-model="newProfile.phone" type="text" />
        </label>
        <label>
          <span>Role</span>
          <select v-model="newProfile.role">
            <option :value="UserRole.PARENT">Parent</option>
            <option :value="UserRole.DRIVER">Driver</option>
            <option :value="UserRole.COMPANY_ADMIN">Company Admin</option>
          </select>
        </label>
      </div>
      <div class="form-actions">
        <pv-button @click="showForm = false">Cancel</pv-button>
        <pv-button @click="handleSave">Save Profile</pv-button>
      </div>
    </div>

    <!-- Tabla de Perfiles -->
    <div class="table-card">
      <table>
        <thead>
        <tr>
          <th>User</th>
          <th>Role</th>
          <th>Phone</th>
          <th>Details</th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="profile in store.profiles" :key="profile.id">
          <td>
            <div class="user-info">
              <div class="avatar">{{ profile.initials }}</div>
              <div>
                <strong>{{ profile.fullName }}</strong>
                <small>User ID: {{ profile.userId }}</small>
              </div>
            </div>
          </td>
          <td>
            <span class="role-badge" :class="profile.role">{{ profile.role }}</span>
          </td>
          <td>{{ profile.phone || 'N/A' }}</td>
          <td>
            <span v-if="profile.role === 'Parent'">Rel: {{ profile.parentProfile?.relationship }}</span>
            <span v-if="profile.role === 'Driver'">Lic: {{ profile.driverProfile?.licenseNumber }}</span>
            <span v-if="profile.role === 'CompanyAdmin'">RUC: {{ profile.companyProfile?.taxId }}</span>
          </td>
        </tr>
        <tr v-if="store.profiles.length === 0 && !store.loading">
          <td colspan="4" class="empty-state">No profiles found in the database.</td>
        </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.profile-page {
  padding: 32px;
  display: grid;
  gap: 24px;
  color: #0f172a;
}

.hero-panel {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(120deg, #ffffff, #eaf4ff);
  padding: 24px 32px;
  border-radius: 24px;
  border: 1px solid #e2e8f0;
}

.hero-panel small { color: #1683d5; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; }
.hero-panel h1 { margin: 8px 0; font-size: 2.5rem; letter-spacing: -0.05em; }
.hero-panel p { margin: 0; color: #64748b; }

.form-card, .table-card {
  background: #fff;
  border-radius: 20px;
  padding: 24px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 10px 30px rgba(15, 78, 123, 0.05);
}

.form-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin-bottom: 20px; }
.form-grid label { display: grid; gap: 6px; }
.form-grid span { font-size: 0.85rem; font-weight: 700; color: #475569; }
.form-grid input, .form-grid select {
  padding: 10px 14px;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  font-size: 1rem;
}
.form-actions { display: flex; justify-content: flex-end; gap: 12px; }

table { width: 100%; border-collapse: collapse; }
th { text-align: left; padding: 14px; background: #f1f6fb; color: #64748b; font-size: 0.75rem; text-transform: uppercase; }
td { padding: 16px 14px; border-bottom: 1px solid #f1f5f9; }

.user-info { display: flex; align-items: center; gap: 12px; }
.avatar {
  width: 40px; height: 40px; border-radius: 12px;
  background: #e6f4ff; color: #1683d5;
  display: grid; place-items: center; font-weight: 800;
}
.user-info strong, .user-info small { display: block; }
.user-info small { color: #64748b; font-size: 0.8rem; margin-top: 2px; }

.role-badge {
  padding: 6px 12px; border-radius: 999px; font-weight: 700; font-size: 0.8rem;
}
.role-badge.Parent { background: #d1fae5; color: #047857; }
.role-badge.Driver { background: #fef3c7; color: #b45309; }
.role-badge.CompanyAdmin { background: #e0f2fe; color: #0369a1; }
.empty-state { text-align: center; color: #94a3b8; padding: 40px !important; }
</style>