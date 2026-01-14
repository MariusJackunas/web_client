<script lang="ts">
	import { CheckCircle2, Calendar, MapPin, User, Clock, Navigation } from 'lucide-svelte';
	import { onMount } from 'svelte';

	export let data;

	let showAnimation = false;

	onMount(() => {
		setTimeout(() => {
			showAnimation = true;
		}, 100);
	});

	function formatDateTime(dateTime: string): string {
		const date = new Date(dateTime);
		return date.toLocaleDateString('en-US', {
			weekday: 'long',
			year: 'numeric',
			month: 'long',
			day: 'numeric',
			hour: '2-digit',
			minute: '2-digit'
		});
	}

	function formatPrice(cents: number): string {
		return `€${(cents / 100).toFixed(2)}`;
	}

	function addToCalendar() {
		// Create ICS file for calendar
		const event = {
			title: `${data.visit.serviceName} at ${data.visit.organizationName}`,
			start: new Date(data.visit.dateTime),
			duration: data.visit.durationMinutes,
			description: `Appointment with ${data.visit.barberName}`
		};

		// Simple ICS format
		const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
DTSTART:${event.start.toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DURATION:PT${event.duration}M
SUMMARY:${event.title}
DESCRIPTION:${event.description}
END:VEVENT
END:VCALENDAR`;

		const blob = new Blob([icsContent], { type: 'text/calendar' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = 'appointment.ics';
		a.click();
		URL.revokeObjectURL(url);
	}

	function openWaze() {
		// TODO: Get actual address from organization settings
		const address = encodeURIComponent(data.visit.organizationName);
		window.open(`https://waze.com/ul?q=${address}`, '_blank');
	}
</script>

<div class="min-h-screen bg-gray-50 flex items-center justify-center p-4">
	<div class="max-w-lg w-full">
		<!-- Success Animation -->
		<div class="text-center mb-8">
			<div
				class="inline-block mb-4"
				class:scale-0={!showAnimation}
				class:scale-100={showAnimation}
				class:animate-bounce-in={showAnimation}
			>
				<CheckCircle2 size={80} class="text-green-500" />
			</div>
			<h1 class="text-3xl font-bold mb-2">Booking Confirmed!</h1>
			<p class="text-gray-600">We've sent a confirmation to your phone</p>
		</div>

		<!-- Visit Details Card -->
		<div class="bg-white rounded-2xl shadow-lg p-6 mb-6">
			<h2 class="font-semibold text-lg mb-4">Appointment Details</h2>

			<div class="space-y-4">
				<!-- Service -->
				<div class="flex items-start gap-3">
					<div class="p-2 bg-blue-50 rounded-lg">
						<Clock size={20} class="text-blue-600" />
					</div>
					<div class="flex-1">
						<p class="text-sm text-gray-500">Service</p>
						<p class="font-medium">{data.visit.serviceName}</p>
						<p class="text-sm text-gray-500">{data.visit.durationMinutes} minutes</p>
					</div>
				</div>

				<!-- Professional -->
				<div class="flex items-start gap-3">
					<div class="p-2 bg-purple-50 rounded-lg">
						<User size={20} class="text-purple-600" />
					</div>
					<div class="flex-1">
						<p class="text-sm text-gray-500">Professional</p>
						<p class="font-medium">{data.visit.barberName}</p>
					</div>
				</div>

				<!-- Date & Time -->
				<div class="flex items-start gap-3">
					<div class="p-2 bg-green-50 rounded-lg">
						<Calendar size={20} class="text-green-600" />
					</div>
					<div class="flex-1">
						<p class="text-sm text-gray-500">When</p>
						<p class="font-medium">{formatDateTime(data.visit.dateTime)}</p>
					</div>
				</div>

				<!-- Location -->
				<div class="flex items-start gap-3">
					<div class="p-2 bg-orange-50 rounded-lg">
						<MapPin size={20} class="text-orange-600" />
					</div>
					<div class="flex-1">
						<p class="text-sm text-gray-500">Location</p>
						<p class="font-medium">{data.visit.organizationName}</p>
					</div>
				</div>
			</div>
		</div>

		<!-- Action Buttons -->
		<div class="space-y-3">
			<button
				on:click={addToCalendar}
				class="w-full py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2"
			>
				<Calendar size={20} />
				Add to Calendar
			</button>

			<button
				on:click={openWaze}
				class="w-full py-4 bg-white border-2 border-gray-300 rounded-xl font-semibold hover:border-blue-500 transition flex items-center justify-center gap-2"
			>
				<Navigation size={20} />
				Get Directions
			</button>

			<a
				href="/v/{data.visit.id}"
				class="block w-full py-4 bg-white border-2 border-gray-300 rounded-xl font-semibold hover:border-blue-500 transition text-center"
			>
				View My Booking
			</a>

			<a
				href="/{data.organization.slug}"
				class="block w-full py-4 text-gray-600 hover:text-gray-900 transition text-center"
			>
				Back to {data.organization.name}
			</a>
		</div>
	</div>
</div>

<style>
	@keyframes bounce-in {
		0% {
			transform: scale(0);
		}
		50% {
			transform: scale(1.1);
		}
		100% {
			transform: scale(1);
		}
	}

	.animate-bounce-in {
		animation: bounce-in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
	}

	.scale-0 {
		transform: scale(0);
	}

	.scale-100 {
		transform: scale(1);
	}
</style>
