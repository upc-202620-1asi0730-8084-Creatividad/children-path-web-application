import { BaseApi } from '../../shared/infrastructure/base-api.js';

const tripsPath = import.meta.env.VITE_TRIPS_ENDPOINT_PATH;

export class TripsApi extends BaseApi {
    getRecords() {
        return this.http.get(tripsPath);
    }

    getById(id) {
        return this.http.get(`${tripsPath}/${this.#toNumericId(id)}`);
    }

    getByStatus(status) {
        // status: 'Scheduled' | 'InProgress' | 'Delayed' | 'Completed' | 'Cancelled'
        return this.http.get(`${tripsPath}/status/${status}`);
    }

    getByShift(shift) {
        // shift: 'Morning' | 'Afternoon'
        return this.http.get(`${tripsPath}/shift/${shift}`);
    }

    createTrip(resource) {
        return this.http.post(tripsPath, resource);
    }

    startTrip(id) {
        return this.http.patch(`${tripsPath}/${this.#toNumericId(id)}/start`, {});
    }

    completeTrip(id) {
        return this.http.patch(`${tripsPath}/${this.#toNumericId(id)}/complete`, {});
    }

    cancelTrip(id) {
        return this.http.patch(`${tripsPath}/${this.#toNumericId(id)}/cancel`, {});
    }

    addRouteStop(id, resource) {
        return this.http.post(`${tripsPath}/${this.#toNumericId(id)}/stops`, resource);
    }

    #toNumericId(id) {
        if (typeof id === 'number' && Number.isInteger(id)) return id;
        const n = Number(id);
        if (!Number.isInteger(n)) {
            throw new Error(
                `TripsApi: se esperaba trip.id numérico, llegó "${id}". ` +
                `Usa trip.id (1,2,3...) y no trip.code ("TRP-1001").`
            );
        }
        return n;
    }
}