<script lang="ts">
    import type { PageData } from './$types';
    import { Calendar, Clock, Star, Users, MapPin } from 'lucide-svelte';
    
    export let data: PageData;
    const { organization, services, members } = data;
</script>

<svelte:head>
    <title>{organization.name} | Book Appointment</title>
</svelte:head>

<div class="min-h-screen bg-gray-50 pb-20">
    <!-- Hero Section -->
    <div class="relative h-64 bg-gray-900 overflow-hidden">
        <!-- Placeholder for Hero Image - In production this would be dynamic -->
        <div class="absolute inset-0 bg-cover bg-center opacity-60" style="background-image: url('https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80');"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
        
        <div class="absolute bottom-0 left-0 p-6 text-white w-full">
            <h1 class="text-3xl font-bold mb-1">{organization.name}</h1>
            <div class="flex items-center text-sm font-medium space-x-2">
                <span class="bg-yellow-400 text-black px-1.5 py-0.5 rounded flex items-center">
                    ★ 4.9
                </span>
                <span class="text-gray-300">• 150 reviews</span>
                <span class="text-gray-300">• {organization.slug}</span>
            </div>
        </div>
    </div>

    <!-- Content -->
    <div class="p-4 space-y-6 max-w-lg mx-auto">
        
        <!-- About Section -->
        <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <h2 class="text-lg font-semibold mb-2">About Us</h2>
            <p class="text-gray-600 text-sm leading-relaxed">
                Experience premium grooming services tailored just for you. 
                We combine traditional techniques with modern styles.
            </p>
        </div>

        <!-- Social Proof Card -->
        <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <div class="flex items-center justify-between flex-wrap gap-3">
                <div class="flex items-center gap-2">
                    <Star class="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    <span class="font-semibold">4.9</span>
                    <span class="text-gray-600 text-sm">(150 atsiliepimų)</span>
                </div>
                
                {#if members && members.length > 0}
                    <div class="flex items-center gap-2 text-gray-600">
                        <Users class="w-5 h-5" />
                        <span class="text-sm">{members.length} meistrai</span>
                    </div>
                {/if}
            </div>
        </div>
        
        <!-- Services Section -->
        <div>
            <h2 class="text-lg font-semibold mb-3 px-1">Mūsų paslaugos</h2>
            <div class="space-y-3">
                {#if services && services.length > 0}
                    {#each services.slice(0, 5) as service}
                        <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center active:scale-[0.98] transition-transform hover:border-gray-300">
                            <div>
                                <h3 class="font-medium text-gray-900">{service.name}</h3>
                                <div class="flex items-center gap-2 text-xs text-gray-500 mt-1">
                                    <Clock class="w-3 h-3" />
                                    <span>{service.durationMinutes} min</span>
                                </div>
                            </div>
                            {#if service.price}
                                <span class="font-semibold text-gray-900">€{service.price}</span>
                            {/if}
                        </div>
                    {/each}
                    
                    {#if services.length > 5}
                         <button class="w-full py-3 text-sm text-blue-600 font-medium hover:text-blue-700">
                            Žiūrėti visas ({services.length}) paslaugas
                         </button>
                    {/if}
                {:else}
                    <p class="text-gray-600 text-sm">Paslaugos šiuo metu nėra skelbiamos.</p>
                {/if}
            </div>
        </div>
        
        <!-- Team Section -->
        {#if members && members.length > 0}
            <div>
                <h2 class="text-lg font-semibold mb-3 px-1">Mūsų komanda</h2>
                <div class="grid grid-cols-2 gap-3">
                    {#each members as member}
                        <a 
                            href="/{organization.slug}/{member.slug || member.id}"
                            class="group bg-white p-4 rounded-xl shadow-sm border border-gray-100 active:scale-[0.98] transition-all hover:shadow-md"
                        >
                            <!-- Avatar -->
                            <div class="w-full aspect-square bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg mb-2 flex items-center justify-center text-white text-2xl font-bold">
                                {member.name.charAt(0)}
                            </div>
                            
                            <h3 class="font-medium text-gray-900 text-sm group-hover:text-blue-600 transition text-center">
                                {member.name}
                            </h3>
                            
                            {#if member.role}
                                <p class="text-xs text-gray-500 text-center capitalize mt-1">
                                    {member.role}
                                </p>
                            {/if}
                        </a>
                    {/each}
                </div>
            </div>
        {/if}
    </div>

    <!-- Sticky Action Button -->
    <div class="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 p-4 safe-area-pb z-50">
        <a href="/{organization.slug}/book" class="block w-full bg-black text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-gray-800 transition-colors active:scale-[0.99] text-center">
            Book Appointment
        </a>
    </div>
</div>

<style>
    /* Safe area padding for mobile devices with home indicator */
    .safe-area-pb {
        padding-bottom: env(safe-area-inset-bottom, 1rem);
    }
</style>
