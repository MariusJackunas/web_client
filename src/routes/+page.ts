import { api } from '$lib/api';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
    try {
        const organizations = await api.getOrganizations();
        return { organizations };
    } catch (e) {
        return { organizations: [] };
    }
};
