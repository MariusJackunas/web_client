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
        
        return {
            organization,
            services: servicesData.services || [],
            members: membersData.members || []
        };
    } catch (e) {
        throw error(404, 'Salonas nerastas');
    }
};
