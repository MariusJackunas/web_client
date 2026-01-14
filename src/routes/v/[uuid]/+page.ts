import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { config } from '$lib/config';

export const load: PageLoad = async ({ params, fetch }) => {
    try {
        // In production, this would call a real API endpoint
        const res = await fetch(`${config.apiBaseUrl}/public/visits/${params.uuid}`);
        
        if (!res.ok) {
            throw error(404, 'Visit not found');
        }
        
        const visit = await res.json();
        return { visit };
    } catch (e) {
        // For now, return mock data for development
        return {
            visit: {
                id: params.uuid,
                clientName: 'Demo Client',
                serviceName: 'Premium Haircut',
                barberName: 'Jonas Kirpėjas',
                organizationName: 'Cool Cuts Studio',
                organizationSlug: 'cool-cuts',
                dateTime: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
                durationMinutes: 45,
                status: 0, // planned
                canCancel: true,
                canReschedule: true
            }
        };
    }
};
