import { config } from './config';

export interface Service {
    id: string;
    name: string;
    durationMinutes: number;
    price: number;
}

export interface Barber {
    id: string;
    name: string;
    slug: string;
}

export interface AvailabilitySlot {
    slots: string[]; // e.g. ["09:00", "10:30", "14:00"]
}

export interface BookingRequest {
    organizationSlug: string;
    barberId: string;
    serviceId: string;
    dateTime: string; // ISO8601 format
    clientPhone: string;
    clientName?: string;
    smsCode?: string;
}

export interface BookingResponse {
    requiresVerification?: boolean;
    success?: boolean;
    visitId?: string;
    message?: string;
    error?: string;
}

export class ApiClient {
    private baseUrl: string;

    constructor() {
        this.baseUrl = config.apiBaseUrl;
    }

    async getOrganizations() {
        const res = await fetch(`${this.baseUrl}/public/organizations`);
        if (!res.ok) throw new Error('Failed to fetch organizations');
        return res.json();
    }

    async getOrganization(slug: string) {
        const res = await fetch(`${this.baseUrl}/public/organizations/${slug}`);
        if (!res.ok) throw new Error('Organization not found');
        return res.json();
    }

    async getServices(slug: string) {
        const res = await fetch(`${this.baseUrl}/public/organizations/${slug}/services`);
        return res.json();
    }

    async getMembers(slug: string) {
        const res = await fetch(`${this.baseUrl}/public/organizations/${slug}/members`);
        return res.json();
    }
    
    async getVisit(uuid: string) {
        const res = await fetch(`${this.baseUrl}/public/visits/${uuid}`);
        if (!res.ok) throw new Error('Visit not found');
        return res.json();
    }

    async getAvailability(slug: string, barberId: string, serviceId: string, date: string): Promise<AvailabilitySlot> {
        const params = new URLSearchParams({ barberId, serviceId, date });
        const res = await fetch(`${this.baseUrl}/public/organizations/${slug}/availability?${params}`);
        if (!res.ok) throw new Error('Failed to fetch availability');
        return res.json();
    }

    async createBooking(data: BookingRequest): Promise<BookingResponse> {
        const res = await fetch(`${this.baseUrl}/public/bookings`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const result = await res.json();
        if (!res.ok) {
            throw new Error(result.error || 'Booking failed');
        }
        return result;
    }
}

export const api = new ApiClient();
