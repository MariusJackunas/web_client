import type { PageLoad } from './$types';
import { api } from '$lib/api';
import { error } from '@sveltejs/kit';

export const load: PageLoad = async ({ params, url }) => {
    const { slug } = params;
    
    // Get optional pre-selected values from URL params
    const barberId = url.searchParams.get('barberId') || undefined;
    const serviceId = url.searchParams.get('serviceId') || undefined;
    const step = url.searchParams.get('step') || '1';

    try {
        // Fetch organization, services, and members in parallel
        const [organization, services, members] = await Promise.all([
            api.getOrganization(slug),
            api.getServices(slug),
            api.getMembers(slug)
        ]);

        return {
            organization,
            services,
            members,
            preSelectedBarberId: barberId,
            preSelectedServiceId: serviceId,
            currentStep: parseInt(step)
        };
    } catch (err) {
        throw error(404, 'Organization not found');
    }
};
