<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	import { api, type Service, type BookingRequest } from '$lib/api';
	import { Calendar, Clock, Star, ArrowLeft, User, Phone, Check } from 'lucide-svelte';
	import { onMount } from 'svelte';

	export let data;

	// Wizard state from URL params
	let currentStep = data.currentStep;
	let selectedServiceId = data.preSelectedServiceId || $page.url.searchParams.get('serviceId') || '';
	let selectedBarberId = data.preSelectedBarberId || $page.url.searchParams.get('barberId') || '';
	let selectedDate = $page.url.searchParams.get('date') || getTodayDate();
	let selectedTime = $page.url.searchParams.get('time') || '';
	let clientPhone = '';
	let clientName = '';
	let smsCode = '';

	// UI state
	let availableSlots: string[] = [];
	let loadingSlots = false;
	let showSmsInput = false;
	let submitting = false;
	let errorMessage = '';

	// Computed
	$: selectedService = data.services.find((s: Service) => s.id === selectedServiceId);
	$: selectedBarber = data.members.find((m: any) => m.id === selectedBarberId);

	function getTodayDate(): string {
		return new Date().toISOString().split('T')[0];
	}

	function formatPrice(cents: number): string {
		return `€${(cents / 100).toFixed(2)}`;
	}

	function formatDuration(minutes: number): string {
		const hours = Math.floor(minutes / 60);
		const mins = minutes % 60;
		if (hours > 0 && mins > 0) return `${hours}h ${mins}min`;
		if (hours > 0) return `${hours}h`;
		return `${mins}min`;
	}

	async function selectService(serviceId: string) {
		selectedServiceId = serviceId;
		// If barber pre-selected, skip to step 3, else go to step 2
		if (selectedBarberId) {
			currentStep = 3;
			await fetchAvailability();
		} else {
			currentStep = 2;
		}
		updateUrl();
	}

	function selectBarber(barberId: string) {
		selectedBarberId = barberId;
		currentStep = 3;
		updateUrl();
		fetchAvailability();
	}

	async function fetchAvailability() {
		if (!selectedBarberId || !selectedServiceId || !selectedDate) return;

		loadingSlots = true;
		errorMessage = '';
		try {
			const result = await api.getAvailability(
				data.organization.slug,
				selectedBarberId,
				selectedServiceId,
				selectedDate
			);
			availableSlots = result.slots;
		} catch (err) {
			errorMessage = 'Failed to load availability';
			console.error(err);
		} finally {
			loadingSlots = false;
		}
	}

	function selectTime(time: string) {
		selectedTime = time;
		currentStep = 4;
		updateUrl();
	}

	async function sendVerificationCode() {
		if (!clientPhone || clientPhone.length < 9) {
			errorMessage = 'Please enter a valid phone number';
			return;
		}

		submitting = true;
		errorMessage = '';

		try {
			const dateTime = `${selectedDate}T${selectedTime}:00`;
			const bookingData: BookingRequest = {
				organizationSlug: data.organization.slug,
				barberId: selectedBarberId,
				serviceId: selectedServiceId,
				dateTime,
				clientPhone,
				clientName: clientName || undefined
			};

			const result = await api.createBooking(bookingData);

			if (result.requiresVerification) {
				showSmsInput = true;
			}
		} catch (err: any) {
			errorMessage = err.message || 'Failed to send verification code';
		} finally {
			submitting = false;
		}
	}

	async function confirmBooking() {
		if (!smsCode || smsCode.length !== 4) {
			errorMessage = 'Please enter the 4-digit code';
			return;
		}

		submitting = true;
		errorMessage = '';

		try {
			const dateTime = `${selectedDate}T${selectedTime}:00`;
			const bookingData: BookingRequest = {
				organizationSlug: data.organization.slug,
				barberId: selectedBarberId,
				serviceId: selectedServiceId,
				dateTime,
				clientPhone,
				clientName: clientName || undefined,
				smsCode
			};

			const result = await api.createBooking(bookingData);

			if (result.success && result.visitId) {
				// Success! Navigate to success page
				goto(`/${data.organization.slug}/book/success/${result.visitId}`);
			}
		} catch (err: any) {
			errorMessage = err.message || 'Booking failed. Please try again.';
			submitting = false;
		}
	}

	function updateUrl() {
		const params = new URLSearchParams();
		if (selectedServiceId) params.set('serviceId', selectedServiceId);
		if (selectedBarberId) params.set('barberId', selectedBarberId);
		if (selectedDate) params.set('date', selectedDate);
		if (selectedTime) params.set('time', selectedTime);
		params.set('step', currentStep.toString());
		goto(`?${params.toString()}`, { replaceState: true, noScroll: true });
	}

	function goBack() {
		if (currentStep > 1) {
			if (currentStep === 3 && !data.preSelectedBarberId) {
				currentStep = 2;
			} else if (currentStep === 2 || (currentStep === 3 && data.preSelectedBarberId)) {
				currentStep = 1;
			} else {
				currentStep--;
			}
			updateUrl();
		} else {
			goto(`/${data.organization.slug}`);
		}
	}

	// Fetch availability when date changes
	$: if (currentStep === 3 && selectedDate) {
		fetchAvailability();
	}

	// Generate next 7 days for date picker
	function getNextDays(count: number): { date: string; label: string }[] {
		const days = [];
		const today = new Date();
		for (let i = 0; i < count; i++) {
			const date = new Date(today);
			date.setDate(today.getDate() + i);
			const dateStr = date.toISOString().split('T')[0];
			const label =
				i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : date.toLocaleDateString('en-US', { weekday: 'short' });
			days.push({ date: dateStr, label });
		}
		return days;
	}

	const nextDays = getNextDays(7);
</script>

<div class="min-h-screen bg-gray-50">
	<!-- Header -->
	<div class="bg-white border-b sticky top-0 z-10">
		<div class="container mx-auto px-4 py-4 flex items-center gap-4">
			<button on:click={goBack} class="p-2 hover:bg-gray-100 rounded-full transition">
				<ArrowLeft size={20} />
			</button>
			<div class="flex-1">
				<h1 class="text-lg font-semibold">{data.organization.name}</h1>
				<p class="text-sm text-gray-500">Step {currentStep} of 4</p>
			</div>
		</div>
		<!-- Progress bar -->
		<div class="h-1 bg-gray-200">
			<div
				class="h-full bg-blue-600 transition-all duration-300"
				style="width: {(currentStep / 4) * 100}%"
			/>
		</div>
	</div>

	<div class="container mx-auto px-4 py-8 max-w-2xl">
		{#if errorMessage}
			<div class="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
				{errorMessage}
			</div>
		{/if}

		<!-- Step 1: Service Selection -->
		{#if currentStep === 1}
			<div>
				<h2 class="text-2xl font-bold mb-2">Select Service</h2>
				<p class="text-gray-600 mb-6">Choose the service you'd like to book</p>

				<div class="grid gap-4">
					{#each data.services as service}
						<button
							on:click={() => selectService(service.id)}
							class="p-6 bg-white rounded-xl border-2 transition hover:border-blue-500 hover:shadow-md text-left"
							class:border-blue-500={selectedServiceId === service.id}
						>
							<div class="flex items-start justify-between">
								<div class="flex-1">
									<h3 class="font-semibold text-lg mb-1">{service.name}</h3>
									<div class="flex items-center gap-4 text-sm text-gray-600">
										<span class="flex items-center gap-1">
											<Clock size={16} />
											{formatDuration(service.durationMinutes)}
										</span>
										{#if service.price}
											<span class="flex items-center gap-1">
												<Star size={16} />
												{formatPrice(service.price)}
											</span>
										{/if}
									</div>
								</div>
							</div>
						</button>
					{/each}
				</div>
			</div>
		{/if}

		<!-- Step 2: Barber Selection -->
		{#if currentStep === 2}
			<div>
				<h2 class="text-2xl font-bold mb-2">Select Professional</h2>
				<p class="text-gray-600 mb-6">Choose your preferred barber</p>

				<div class="grid gap-4">
					{#each data.members as member}
						<button
							on:click={() => selectBarber(member.id)}
							class="p-6 bg-white rounded-xl border-2 transition hover:border-blue-500 hover:shadow-md text-left"
							class:border-blue-500={selectedBarberId === member.id}
						>
							<div class="flex items-center gap-4">
								<div class="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-xl font-bold">
									{member.name.charAt(0)}
								</div>
								<div class="flex-1">
									<h3 class="font-semibold text-lg">{member.name}</h3>
									<p class="text-sm text-gray-500">{member.role}</p>
								</div>
							</div>
						</button>
					{/each}
				</div>
			</div>
		{/if}

		<!-- Step 3: Time Selection -->
		{#if currentStep === 3}
			<div>
				<h2 class="text-2xl font-bold mb-2">Select Date & Time</h2>
				<p class="text-gray-600 mb-6">Choose when you'd like to visit</p>

				<!-- Date Scroller -->
				<div class="mb-6 overflow-x-auto pb-2">
					<div class="flex gap-2">
						{#each nextDays as day}
							<button
								on:click={() => (selectedDate = day.date)}
								class="flex-shrink-0 px-6 py-4 rounded-lg border-2 transition hover:border-blue-500 min-w-[100px]"
								class:border-blue-500={selectedDate === day.date}
								class:bg-blue-50={selectedDate === day.date}
							>
								<div class="text-sm font-medium">{day.label}</div>
								<div class="text-xs text-gray-500 mt-1">
									{new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
								</div>
							</button>
						{/each}
					</div>
				</div>

				<!-- Time Slots -->
				<div>
					<h3 class="font-semibold mb-3">Available Times</h3>
					{#if loadingSlots}
						<div class="flex items-center justify-center py-8">
							<div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
						</div>
					{:else if availableSlots.length === 0}
						<p class="text-gray-500 py-8 text-center">No available slots for this date</p>
					{:else}
						<div class="grid grid-cols-3 md:grid-cols-4 gap-3">
							{#each availableSlots as slot}
								<button
									on:click={() => selectTime(slot)}
									class="px-4 py-3 rounded-lg border-2 transition hover:border-blue-500 hover:shadow-sm font-medium"
									class:border-blue-500={selectedTime === slot}
									class:bg-blue-50={selectedTime === slot}
								>
									{slot}
								</button>
							{/each}
						</div>
					{/if}
				</div>
			</div>
		{/if}

		<!-- Step 4: Phone Confirmation -->
		{#if currentStep === 4}
			<div>
				<h2 class="text-2xl font-bold mb-2">Confirm Your Booking</h2>
				<p class="text-gray-600 mb-6">Enter your details to complete the booking</p>

				<!-- Booking Summary -->
				<div class="mb-6 p-6 bg-white rounded-xl border">
					<h3 class="font-semibold mb-4">Booking Details</h3>
					<div class="space-y-2 text-sm">
						<div class="flex justify-between">
							<span class="text-gray-600">Service:</span>
							<span class="font-medium">{selectedService?.name}</span>
						</div>
						<div class="flex justify-between">
							<span class="text-gray-600">Professional:</span>
							<span class="font-medium">{selectedBarber?.name}</span>
						</div>
						<div class="flex justify-between">
							<span class="text-gray-600">Date & Time:</span>
							<span class="font-medium">{selectedDate} at {selectedTime}</span>
						</div>
						{#if selectedService?.price}
							<div class="flex justify-between pt-2 border-t">
								<span class="text-gray-600">Price:</span>
								<span class="font-semibold text-lg">{formatPrice(selectedService.price)}</span>
							</div>
						{/if}
					</div>
				</div>

				<!-- Contact Form -->
				<div class="space-y-4">
					<div>
						<label for="name" class="block text-sm font-medium mb-1">Name (optional)</label>
						<input
							type="text"
							id="name"
							bind:value={clientName}
							placeholder="Your name"
							class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
						/>
					</div>

					<div>
						<label for="phone" class="block text-sm font-medium mb-1">Phone Number *</label>
						<input
							type="tel"
							id="phone"
							bind:value={clientPhone}
							placeholder="+370..."
							disabled={showSmsInput}
							class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition disabled:bg-gray-50"
						/>
					</div>

					{#if showSmsInput}
						<div class="animate-fade-in">
							<label for="sms" class="block text-sm font-medium mb-1">Verification Code</label>
							<input
								type="text"
								id="sms"
								bind:value={smsCode}
								placeholder="Enter 4-digit code"
								maxlength="4"
								class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
							/>
							<p class="text-sm text-gray-500 mt-1">
								We sent a verification code to {clientPhone}
							</p>
						</div>

						<button
							on:click={confirmBooking}
							disabled={submitting || smsCode.length !== 4}
							class="w-full py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
						>
							{#if submitting}
								<div class="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
								Processing...
							{:else}
								<Check size={20} />
								Confirm Booking
							{/if}
						</button>
					{:else}
						<button
							on:click={sendVerificationCode}
							disabled={submitting || !clientPhone}
							class="w-full py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
						>
							{#if submitting}
								<div class="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
								Sending...
							{:else}
								<Phone size={20} />
								Send Verification Code
							{/if}
						</button>
					{/if}
				</div>
			</div>
		{/if}
	</div>
</div>

<style>
	@keyframes fade-in {
		from {
			opacity: 0;
			transform: translateY(-10px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	.animate-fade-in {
		animation: fade-in 0.3s ease-out;
	}
</style>
