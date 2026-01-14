<script lang="ts">
    import type { PageData } from './$types';
    import { Calendar, Clock, User, Navigation, CheckCircle2, XCircle, ArrowLeft, Scissors } from 'lucide-svelte';
    
    export let data: PageData;
    const { visit } = data;
    
    // Format date for display
    const visitDate = new Date(visit.dateTime);
    const dateOptions: Intl.DateTimeFormatOptions = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    const timeOptions: Intl.DateTimeFormatOptions = { 
        hour: '2-digit', 
        minute: '2-digit' 
    };
    
    const formattedDate = visitDate.toLocaleDateString('lt-LT', dateOptions);
    const formattedTime = visitDate.toLocaleTimeString('lt-LT', timeOptions);
    
    // Status helpers
    const statusLabels = ['Suplanuota', 'Patvirtinta', 'Įvyko', 'Atšaukta', 'Neatvyko'];
    const statusColors = ['bg-blue-100 text-blue-800', 'bg-green-100 text-green-800', 'bg-gray-100 text-gray-800', 'bg-red-100 text-red-800', 'bg-orange-100 text-orange-800'];
    
    const isPast = visitDate < new Date();
    const isCancelled = visit.status === 3;
    
    // Navigation with Waze (Premium UX per docs/07_UI_UX_SPECS.md)
    function openWaze() {
        const address = visit.organizationName; // TODO: Use actual address from visit data
        window.open(`https://waze.com/ul?q=${encodeURIComponent(address)}`, '_blank');
    }
    
    function handleCancel() {
        if (confirm('Ar tikrai norite atšaukti šį vizitą?')) {
            // TODO: API call to cancel appointment
            alert('Vizitas atšauktas. Patvirtinimas išsiųstas SMS.');
        }
    }
    
    function handleReschedule() {
        // TODO: Navigate to booking wizard
        alert('Perkėlimo funkcija netrukus bus prieinama.');
    }
</script>

<svelte:head>
    <title>Jūsų Vizitas | {visit.organizationName}</title>
</svelte:head>

<div class="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
    <!-- Header -->
    <div class="bg-white border-b border-gray-100">
        <div class="max-w-lg mx-auto p-4">
            <a href="/{visit.organizationSlug}" class="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1">
                <ArrowLeft class="w-4 h-4" />
                {visit.organizationName}
            </a>
        </div>
    </div>

    <!-- Main Content -->
    <div class="max-w-lg mx-auto p-4 space-y-4">
        <!-- Visit Card -->
        <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <!-- Status Badge -->
            <div class="p-4 border-b border-gray-50">
                <span class="{statusColors[visit.status]} text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {statusLabels[visit.status]}
                </span>
            </div>
            
            <!-- Date & Time -->
            <div class="p-6 text-center border-b border-gray-50">
                <div class="text-4xl font-black text-gray-900 mb-1">
                    {formattedTime}
                </div>
                <div class="text-gray-500 capitalize">
                    {formattedDate}
                </div>
            </div>
            
            <!-- Details -->
            <div class="p-4 space-y-4">
                <!-- Service -->
                <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-3">
                        <div class="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                            <Scissors class="w-5 h-5 text-gray-500" />
                        </div>
                        <div>
                            <p class="font-semibold text-gray-900">{visit.serviceName}</p>
                            <p class="text-xs text-gray-500">{visit.durationMinutes} min</p>
                        </div>
                    </div>
                </div>
                
                <!-- Barber -->
                <div class="flex items-center space-x-3">
                    <div class="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-bold">
                        {visit.barberName.charAt(0)}
                    </div>
                    <div>
                        <p class="font-semibold text-gray-900">{visit.barberName}</p>
                        <p class="text-xs text-gray-500">Jūsų meistras</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Actions -->
        {#if !isPast && !isCancelled}
            <div class="space-y-3">
                <!-- Waze Navigation Button (Premium UX) -->
                <button
                    on:click={openWaze}
                    class="flex items-center justify-center w-full bg-blue-600 text-white py-4 rounded-xl font-bold shadow-sm hover:bg-blue-700 transition-colors gap-2"
                >
                    <Navigation class="w-5 h-5" />
                    Navigacija (Waze)
                </button>
                
                <!-- Action Row -->
                <div class="flex space-x-3">
                    <button 
                        on:click={handleReschedule}
                        class="flex-1 bg-white border border-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                    >
                        Perkelti
                    </button>
                    <button 
                        on:click={handleCancel}
                        class="flex-1 bg-white border border-red-200 text-red-600 py-3 rounded-xl font-semibold hover:bg-red-50 transition-colors"
                    >
                        Atšaukti
                    </button>
                </div>
            </div>
        {/if}

        <!-- Add to Calendar -->
        {#if !isPast && !isCancelled}
            <div class="bg-white rounded-xl border border-gray-100 p-4">
                <p class="text-sm text-gray-500 mb-3">Pridėti prie kalendoriaus</p>
                <div class="flex justify-center space-x-4">
                    <button class="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors" title="Google Calendar">
                        <svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 100-16 8 8 0 000 16zm1-8h4v2h-6V7h2v5z"/>
                        </svg>
                    </button>
                    <button class="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors" title="Apple Calendar">
                        <svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M11.624 7.222c-.876 0-2.232-.996-3.66-.96-1.884.024-3.612 1.092-4.584 2.784-1.956 3.396-.504 8.412 1.404 11.172.936 1.344 2.04 2.856 3.504 2.808 1.404-.06 1.932-.912 3.636-.912 1.692 0 2.172.912 3.66.876 1.512-.024 2.472-1.368 3.396-2.724 1.068-1.56 1.512-3.072 1.536-3.156-.036-.012-2.94-1.128-2.976-4.488-.024-2.808 2.292-4.152 2.4-4.212-1.32-1.932-3.348-2.148-4.056-2.196-1.848-.144-3.396 1.008-4.26 1.008zm3.12-2.832c.78-.936 1.296-2.244 1.152-3.54-1.116.048-2.46.744-3.264 1.68-.72.828-1.344 2.16-1.176 3.432 1.236.096 2.508-.636 3.288-1.572z"/>
                        </svg>
                    </button>
                </div>
            </div>
        {/if}

        <!-- Past/Cancelled State -->
        {#if isPast && !isCancelled}
            <div class="bg-white rounded-xl border border-gray-100 p-6 text-center">
                <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 class="w-8 h-8 text-green-600" />
                </div>
                <h3 class="text-lg font-bold text-gray-900 mb-1">Vizitas įvyko</h3>
                <p class="text-gray-500 text-sm">Ačiū, kad lankėtės!</p>
                <a 
                    href="/{visit.organizationSlug}" 
                    class="mt-4 inline-block bg-black text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors"
                >
                    Rezervuoti dar kartą
                </a>
            </div>
        {/if}

        {#if isCancelled}
            <div class="bg-white rounded-xl border border-red-100 p-6 text-center">
                <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <XCircle class="w-8 h-8 text-red-600" />
                </div>
                <h3 class="text-lg font-bold text-gray-900 mb-1">Vizitas atšauktas</h3>
                <p class="text-gray-500 text-sm">Šis vizitas buvo atšauktas.</p>
                <a 
                    href="/{visit.organizationSlug}" 
                    class="mt-4 inline-block bg-black text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors"
                >
                    Rezervuoti naują
                </a>
            </div>
        {/if}
    </div>
</div>
