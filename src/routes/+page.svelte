<script lang="ts">
  import type { PageData } from './$types';
  import { MapPin, ArrowRight, Scissors } from 'lucide-svelte';
  export let data: PageData;
  const { organizations } = data;
</script>

<svelte:head>
  <title>Kirpėjų Užrašinė | Rezervacijos</title>
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
  <div class="max-w-4xl mx-auto">
    <!-- Header -->
    <div class="text-center mb-16">
      <div class="inline-flex items-center justify-center p-3 bg-black text-white rounded-2xl mb-6 shadow-xl animate-bounce">
        <Scissors class="w-8 h-8" />
      </div>
      <h1 class="text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
        Kirpimo Paslaugos
      </h1>
      <p class="text-xl text-gray-600 max-w-2xl mx-auto">
        Greita ir paprasta rezervacija pas geriausius meistrus. Pasirinkite saloną ir pradėkite.
      </p>
    </div>

    <!-- Organizations Grid -->
    <div class="grid gap-6 sm:grid-cols-2">
      {#each organizations as org}
        <a 
          href="/{org.slug}"
          class="group relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:border-blue-200 transition-all duration-300 transform hover:-translate-y-1 active:scale-[0.98]"
        >
          <div class="flex items-start justify-between">
            <div class="space-y-3">
              <div class="inline-block p-2 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <MapPin class="w-5 h-5" />
              </div>
              <div>
                <h3 class="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {org.name}
                </h3>
                <p class="text-sm text-gray-500 font-medium">@{org.slug}</p>
              </div>
            </div>
            <ArrowRight class="w-6 h-6 text-gray-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
          </div>
          
          <div class="mt-6 flex items-center gap-2">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
              Aktyvus
            </span>
            <span class="text-xs text-gray-400">Atidaryta rezervacijoms</span>
          </div>
        </a>
      {:else}
        <div class="col-span-full bg-white rounded-2xl p-12 text-center border-2 border-dashed border-gray-200">
          <p class="text-gray-500 text-lg">Šiuo metu salonų sąrašas tuščias.</p>
          <p class="text-sm text-gray-400 mt-2">Užsukite vėliau arba susisiekite su administratoriumi.</p>
        </div>
      {/each}
    </div>

    <!-- Footer / Help -->
    <div class="mt-20 text-center border-t border-gray-200 pt-8">
      <p class="text-gray-400 text-sm">
        &copy; 2026 Kirpėjų Užrašinė. Visos teisės saugomos.
      </p>
    </div>
  </div>
</div>

<style>
  :global(body) {
    @apply antialiased text-gray-900;
  }
</style>
