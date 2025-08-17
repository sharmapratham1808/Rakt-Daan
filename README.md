# 🩸 Rakt Daan - Blood Donation Platform

A comprehensive blood donation platform built with React, TypeScript, and Supabase to connect blood donors with recipients in need.

## 🌟 Features

### Core Functionality
- **Blood Request System** - Emergency blood requests with urgency levels
- **Donor Registration** - Complete donor profile management with eligibility checks
- **Blood Availability Dashboard** - Real-time blood bank inventory tracking
- **Hospital Directory** - Comprehensive hospital and blood bank listings
- **Donor Matching System** - AI-powered donor-recipient matching
- **Health Dashboard** - Personal health metrics and donation history tracking

### Advanced Features
- **AI Health Assessment** - Intelligent health evaluation system
- **Donor Chatbot** - Interactive assistance for donors
- **Reward System** - Points, badges, and recognition for donors
- **Payment Integration** - Razorpay payment gateway for donations
- **3D Blood Drop Visualization** - Interactive 3D graphics using Three.js
- **Location Services** - Map integration for finding nearby facilities
- **Social Sharing** - Easy sharing of donation campaigns

### User Experience
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Real-time Updates** - Live notifications and status updates
- **Multi-language Support** - Internationalization ready
- **Accessibility** - WCAG compliant components
- **Progressive Web App** - Offline capabilities and app-like experience

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icon library

### Backend & Database
- **Supabase** - Backend-as-a-Service with PostgreSQL
- **Row Level Security** - Secure data access policies
- **Real-time Subscriptions** - Live data updates
- **Authentication** - Built-in auth with social providers

### Additional Libraries
- **React Query** - Server state management
- **React Hook Form** - Form handling with validation
- **Zod** - Schema validation
- **React Router** - Client-side routing
- **Three.js** - 3D graphics and animations
- **Razorpay** - Payment processing
- **QR Code** - QR code generation

## 📁 Project Structure

```
client/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ui/             # Base UI components (shadcn/ui)
│   │   ├── BloodRequestForm.tsx
│   │   ├── DonorRegistration.tsx
│   │   ├── BloodAvailabilityDashboard.tsx
│   │   ├── HealthDashboard.tsx
│   │   ├── DonorProfile.tsx
│   │   └── ...
│   ├── pages/              # Page components
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions
│   ├── services/           # API services
│   └── integrations/       # Third-party integrations
├── supabase/               # Database migrations and functions
│   ├── migrations/         # SQL migration files
│   └── functions/          # Edge functions
└── public/                 # Static assets
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd rakt-daan
   ```

2. **Install dependencies**
   ```bash
   cd client
   npm install
   ```

3. **Set up Supabase**
   - Create a new Supabase project
   - Copy your project URL and anon key
   - Create a `.env.local` file in the client directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run database migrations**
   ```bash
   npx supabase db push
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:5173`

## 🗄️ Database Schema

### Tables
- **profiles** - User profiles with blood type and location
- **donations** - Donation history and records
- **health_records** - Health metrics and vitals

### Key Features
- Row Level Security (RLS) enabled
- Automatic timestamp updates
- User authentication integration
- Optimized indexes for performance

## 🎨 UI Components

The project uses a comprehensive set of UI components built with:
- **shadcn/ui** - Modern component library
- **Radix UI** - Accessible primitives
- **Tailwind CSS** - Styling and animations
- **Custom components** - Specialized blood donation features

## 🔐 Security Features

- **Row Level Security** - Database-level access control
- **Authentication** - Secure user authentication
- **Input Validation** - Client and server-side validation
- **CORS Protection** - Cross-origin request security
- **Environment Variables** - Secure configuration management

## 📱 Mobile Responsiveness

- **Mobile-first design** - Optimized for mobile devices
- **Touch-friendly interfaces** - Gesture support
- **Progressive Web App** - App-like experience
- **Offline capabilities** - Service worker support

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deploy to Vercel/Netlify
The project is configured for easy deployment to popular platforms.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Step2gether Foundation** - Social foundation partner
- **DKMS India** - Stem cell registry integration
- **Blood Banks & Hospitals** - Real-world data integration
- **Open Source Community** - Libraries and tools used

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**Made with ❤️ for saving lives through blood donation**
