# Web Client - Kirpėjas Užrašinė

Modern, mobile-first web application for booking barbershop appointments. Built with SvelteKit and designed for seamless customer experience without requiring user registration.

## 🎯 Overview

This is the public-facing web client for the Kirpėjas Užrašinė (Barber's Notebook) system. It provides a streamlined booking interface where clients can:

- Browse barbershop services and team members
- View real-time availability
- Book appointments with SMS verification
- View booking confirmations and details

## ✨ Features

### 🏪 Organization Landing Pages
- Dynamic organization profiles with custom slugs
- Service catalog with pricing and duration
- Team member showcase with individual profiles
- Responsive hero section with branding

### 📅 Smart Booking Flow
**4-Step Wizard Interface:**
1. **Service Selection** - Browse and select available services
2. **Professional Selection** - Choose preferred barber
3. **Date & Time** - Interactive calendar and time slot picker
4. **Confirmation** - SMS verification for secure bookings

### 📱 Mobile-First Design
- Optimized for mobile devices with touch-friendly UI
- Safe area insets for modern iOS/Android devices
- Sticky action buttons for easy access
- Smooth animations and transitions

### 🔐 Security Features
- SMS-based phone verification
- No password or account required
- Secure booking confirmation codes
- UUID-based visit identifiers

## 🛠 Tech Stack

- **Framework**: [SvelteKit](https://kit.svelte.dev/) v2.0
- **Language**: TypeScript
- **Styling**: [TailwindCSS](https://tailwindcss.com/) v3.3
- **Icons**: [Lucide Svelte](https://lucide.dev/)
- **Adapter**: Cloudflare Pages (with auto-fallback support)
- **Build Tool**: Vite v5.0

## 📁 Project Structure

```
web_client/
├── src/
│   ├── lib/
│   │   ├── api.ts           # API client and type definitions
│   │   └── config.ts        # Environment configuration
│   ├── routes/
│   │   ├── +layout.svelte   # Global layout with Tailwind
│   │   ├── +page.svelte     # Homepage
│   │   ├── [slug]/          # Organization pages
│   │   │   ├── +page.svelte          # Organization landing
│   │   │   ├── +page.ts              # Data loader
│   │   │   ├── [barber]/             # Individual barber profiles
│   │   │   └── book/                 # Booking wizard
│   │   │       ├── +page.svelte      # Main booking flow
│   │   │       ├── +page.ts          # Booking data loader
│   │   │       └── success/[visitId]/
│   │   │           ├── +page.svelte  # Success confirmation
│   │   │           └── +page.ts      # Visit details loader
│   │   └── v/[uuid]/        # Visit lookup by UUID
│   ├── app.css              # Global Tailwind imports
│   ├── app.d.ts             # TypeScript type declarations
│   └── app.html             # HTML template
├── svelte.config.js         # SvelteKit configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite build configuration
└── package.json             # Dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/MariusJackunas/web_client.git
cd web_client
```

2. Install dependencies:
```bash
npm install
```

3. Create environment configuration:
```bash
# Create a .env file
echo "VITE_API_URL=http://localhost:8787" > .env
```

### Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Building

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

### Type Checking

Run TypeScript type checking:
```bash
npm run check
```

## 🌐 API Integration

The web client communicates with a backend API (typically running on Cloudflare Workers). Configure the API endpoint via environment variables.

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:8787` |

### API Endpoints Used

- `GET /public/organizations/:slug` - Organization details
- `GET /public/organizations/:slug/services` - Service listing
- `GET /public/organizations/:slug/members` - Team members
- `GET /public/organizations/:slug/availability` - Available time slots
- `POST /public/bookings` - Create/confirm booking
- `GET /public/visits/:uuid` - Visit details

## 📱 Routes & Pages

### Public Routes

- `/` - Homepage
- `/:slug` - Organization landing page
- `/:slug/:barber` - Individual barber profile
- `/:slug/book` - Booking wizard
- `/:slug/book/success/:visitId` - Booking confirmation
- `/v/:uuid` - Visit lookup (shareable link)

### URL Parameters

The booking wizard maintains state via URL parameters:
- `step` - Current wizard step (1-4)
- `serviceId` - Selected service ID
- `barberId` - Selected barber ID
- `date` - Selected date (YYYY-MM-DD)
- `time` - Selected time (HH:MM)

## 🎨 Design System

### Colors
- Primary: Blue (`#2563eb`)
- Accent: Purple (`#9333ea`)
- Success: Green
- Warning: Yellow
- Error: Red

### Typography
- Font: System default (sans-serif)
- Headings: Bold, various sizes
- Body: Regular weight

### Spacing
- Base unit: 4px (Tailwind default)
- Container max-width: 640px (mobile-optimized)

## 🔄 State Management

- **URL-based state**: Wizard progress stored in URL parameters
- **Local component state**: Form inputs and UI interactions
- **No global store**: Simplified architecture for better performance

## 🧪 Testing

Currently, the project doesn't include automated tests. Recommended testing strategy:

1. **Unit tests**: Vitest for utility functions
2. **Component tests**: Playwright Component Testing
3. **E2E tests**: Playwright for critical user flows

## 📦 Deployment

### Cloudflare Pages

This project is configured for Cloudflare Pages deployment:

1. Connect your GitHub repository to Cloudflare Pages
2. Set build command: `npm run build`
3. Set build output directory: `.svelte-kit/cloudflare`
4. Add environment variable: `VITE_API_URL`

### Other Platforms

The project uses `@sveltejs/adapter-auto` as fallback, supporting:
- Vercel
- Netlify
- Node.js

## 🤝 Contributing

This project is part of the Kirpėjas Užrašinė system. For contributions:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly on mobile devices
5. Submit a pull request

## 📄 License

This project is part of the Kirpėjas Užrašinė system.

## 🐛 Known Issues

- SMS verification requires backend Twilio integration
- Organization images use placeholder URLs
- Review scores are hardcoded (not from API)

## 🗺 Roadmap

- [ ] Add internationalization (i18n) support
- [ ] Implement image upload for organizations
- [ ] Add real-time availability updates
- [ ] Include customer reviews from API
- [ ] Add booking cancellation flow
- [ ] Implement appointment reminders
- [ ] Add Google Calendar integration
- [ ] Support multiple time zones

## 📞 Support

For issues or questions about the web client, please open an issue on GitHub.

## 🙏 Acknowledgments

- Built with SvelteKit
- Icons by Lucide
- Styling with TailwindCSS
- Deployed on Cloudflare Pages
