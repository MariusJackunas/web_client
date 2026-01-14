import type { PageLoad } from './$types';
import { api } from '$lib/api';
import { error } from '@sveltejs/kit';

export const load: PageLoad = async ({ params }) => {
    const { slug, visitId } = params;

    try {
        const [organization, visit] = await Promise.all([
            api.getOrganization(slug),
            api.getVisit(visitId)
        ]);

        return {
            organization,
            visit
        };
    } catch (err) {
        throw error(404, 'Booking not found');
    }
};
