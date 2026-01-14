import { error } from '@sveltejs/kit';
import { api } from '$lib/api';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
    try {
        // Parallel fetch for optimal performance (Premium UX)
        const [organization, servicesData, membersData] = await Promise.all([
            api.getOrganization(params.slug),
            api.getServices(params.slug),
            api.getMembers(params.slug)
        ]);
        
        const barberId = params.barber;
        const members = membersData.members || membersData;
        const barber = members.find((m: any) => m.slug === barberId || m.id === barberId);

        if (!barber) {
            throw error(404, 'Meistras nerastas');
        }

        return {
            organization,
            barber,
            services: servicesData.services || []
        };
    } catch (e: any) {
        if (e.status === 404) throw e;
        throw error(404, 'Meistras arba organizacija nerasta');
    }
};
