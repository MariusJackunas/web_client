<script lang="ts">
    import type { PageData } from './$types';
    import { Calendar, Clock, Star, ArrowLeft } from 'lucide-svelte';
    
    export let data: PageData;
    const { organization, barber, services } = data;
</script>

<svelte:head>
    <title>{barber.name} @ {organization.name}</title>
</svelte:head>

<div class="min-h-screen bg-gray-50 pb-20">
    <!-- Header with Back Button -->
    <div class="p-4 flex items-center bg-white border-b border-gray-100">
        <a href="/{organization.slug}" class="p-2 -ml-2 text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
        </a>
        <h1 class="ml-2 text-lg font-bold truncate">{organization.name}</h1>
    </div>

    <!-- Barber Profile -->
    <div class="bg-white p-6 flex flex-col items-center border-b border-gray-100">
        <div class="w-32 h-32 rounded-full bg-gray-200 mb-4 overflow-hidden shadow-inner">
            <!-- Placeholder for Barber Photo -->
            <div class="w-full h-full flex items-center justify-center text-gray-400 text-4xl font-bold bg-gray-100">
                {barber.name.charAt(0)}
            </div>
        </div>
        <h2 class="text-2xl font-bold text-gray-900">{barber.name}</h2>
        <p class="text-gray-500 font-medium capitalize">{barber.role}</p>
        
        <div class="mt-4 flex space-x-2">
             <span class="bg-blue-50 text-blue-600 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                Top Rated
             </span>
             <span class="bg-gray-100 text-gray-600 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                Expert
             </span>
        </div>
    </div>

    <!-- Content -->
    <div class="p-4 space-y-6 max-w-lg mx-auto">
        
        <!-- Services Section -->
        <div>
            <h3 class="text-lg font-semibold mb-3">Paslaugos</h3>
            
            {#if services && services.length > 0}
                <div class="space-y-3">
                    {#each services as service}
                        <a
                            href="/{organization.slug}/book?barberId={barber.id}&serviceId={service.id}"
                            class="block w-full bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center hover:border-blue-300 hover:shadow-md transition-all active:scale-[0.98]"
                        >
                            <div>
                                <h4 class="font-medium text-gray-900">{service.name}</h4>
                                <div class="flex items-center gap-2 text-xs text-gray-500 mt-1">
                                    <Clock class="w-3 h-3" />
                                    <span>{service.durationMinutes} min</span>
                                </div>
                            </div>
                            
                            {#if service.price}
                                <div class="text-right">
                                    <span class="font-semibold text-gray-900">€{service.price}</span>
                                    <div class="text-xs text-blue-600 font-medium mt-1">Pasirinkti</div>
                                </div>
                            {/if}
                        </a>
                    {/each}
                </div>
            {:else}
                <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
                    <p class="text-gray-600 text-sm">Šis meistras šiuo metu nesiūlo paslaugų per sistemą.</p>
                    <p class="text-gray-500 text-xs mt-2">Susisiekite su salonu dėl rezervacijos.</p>
                </div>
            {/if}
        </div>
    </div>

    <!-- Sticky Action Button -->
    <div class="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 p-4 safe-area-pb z-50">
        <a href="/{organization.slug}/book?barberId={barber.id}" class="block w-full bg-black text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-gray-800 transition-colors active:scale-[0.99] text-center">
            Book with {barber.name.split(' ')[0]}
        </a>
    </div>
</div>

<style>
    .safe-area-pb {
        padding-bottom: env(safe-area-inset-bottom, 1rem);
    }
    
    /* Hide scrollbar for Chrome, Safari and Opera */
    .scrollbar-hide::-webkit-scrollbar {
      display: none;
    }

    /* Hide scrollbar for IE, Edge and Firefox */
    .scrollbar-hide {
      -ms-overflow-style: none;  /* IE and Edge */
      scrollbar-width: none;  /* Firefox */
    }
</style>
