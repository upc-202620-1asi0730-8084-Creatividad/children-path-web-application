import { BaseApi } from '../../shared/infrastructure/base-api.js';

const signInPath = import.meta.env.VITE_SIGNIN_ENDPOINT_PATH || '/Tokens';
const signUpPath = import.meta.env.VITE_SIGNUP_ENDPOINT_PATH || '/Users';

export class IamApi extends BaseApi {
    signIn(credentials) {
        return this.http.post(signInPath, credentials);
    }

    signUp(userData) {
        return this.http.post(signUpPath, userData);
    }
}