import { BaseApi } from '../../shared/infrastructure/base-api.js';

const profilesPath = import.meta.env.VITE_PROFILES_ENDPOINT_PATH || '/profiles';

export class ProfilesApi extends BaseApi {
    getAll() {
        return this.http.get(profilesPath);
    }

    getById(id) {
        return this.http.get(`${profilesPath}/${id}`);
    }

    createProfile(resource) {
        return this.http.post(profilesPath, resource);
    }
}