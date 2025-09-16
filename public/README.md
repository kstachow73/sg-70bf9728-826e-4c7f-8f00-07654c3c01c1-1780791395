# A Healthier You Counseling Center

A modern, responsive therapy website built with Next.js, TypeScript, and Supabase. This website provides comprehensive mental health services information and includes advanced features for client engagement and practice management.

## 🌟 Features

### Core Functionality
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Performance Optimized**: Fast loading with Next.js optimization
- **SEO Optimized**: Comprehensive meta tags and schema markup
- **Accessibility**: WCAG compliant with screen reader support
- **HIPAA Compliant**: Secure handling of sensitive information

### Advanced Features
- **Interactive Chatbot**: AI-powered assistance for visitors
- **Mental Health Assessments**: PHQ-9, GAD-7, and custom tools
- **Appointment Scheduling**: Integration with SimplePractice
- **Client Portal**: Secure access for existing clients
- **Testimonial Management**: Admin interface for reviews
- **Blog System**: Content management for mental health resources
- **Analytics Integration**: Google Analytics and Facebook Pixel

### WordPress Migration Toolkit
- **Complete Migration Tools**: Export content, theme, and database
- **Automation Scripts**: One-click migration processes
- **Plugin Recommendations**: Curated WordPress plugins
- **Performance Optimization**: Speed and SEO enhancements
- **Development Environment**: Docker and local setup guides

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account (optional, for backend features)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd therapy-website
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Configure your environment variables in `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_key
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=your_ga_id
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Shadcn/UI components
│   ├── layout/         # Layout components (Header, Footer)
│   ├── home/           # Homepage sections
│   ├── migration/      # WordPress migration tools
│   ├── chatbot/        # AI chatbot components
│   ├── testimonials/   # Review management
│   └── ...
├── pages/              # Next.js pages
├── styles/             # Global styles and themes
├── lib/                # Utility functions
├── hooks/              # Custom React hooks
├── types/              # TypeScript type definitions
└── services/           # API and external service integrations
```

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (Page Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/UI
- **Database**: Supabase (optional)
- **Analytics**: Google Analytics, Facebook Pixel
- **Deployment**: Vercel (recommended)

## 🔧 Configuration

### Supabase Setup (Optional)
If you want to use backend features like testimonials and contact forms:

1. Create a Supabase project
2. Run the SQL setup script in `docs/supabase-setup.sql`
3. Add your Supabase credentials to `.env.local`

### Google Services
- **Maps API**: For location display
- **Analytics**: For visitor tracking
- **Search Console**: For SEO monitoring

## 📱 WordPress Migration

This project includes a comprehensive WordPress migration toolkit:

### Migration Tools Available:
- **Content Exporter**: Export all pages, posts, and custom content
- **Theme Generator**: Generate WordPress theme files
- **Database Migration**: Export testimonials and custom data
- **SEO Migration**: Transfer meta tags and schema markup
- **Plugin Recommendations**: Curated WordPress plugins
- **Automation Scripts**: One-click migration processes

### Migration Process:
1. Use the migration tools in the admin interface
2. Export all content and configurations
3. Set up WordPress environment
4. Import exported data
5. Apply theme and customizations

## 🎨 Customization

### Theming
- Colors and fonts can be customized in `src/styles/globals.css`
- Component themes are in `src/styles/light-sage.css`
- Tailwind configuration in `tailwind.config.ts`

### Content Management
- Update therapist information in `src/config/therapistInfo.ts`
- Modify site configuration in `src/config/siteConfig.ts`
- Add blog posts in `src/data/blogPosts.ts`

## 🔒 Security & Privacy

- HIPAA compliant design patterns
- Secure form handling
- Privacy policy and terms of service included
- Content Security Policy implemented
- No sensitive data stored in frontend

## 📊 Analytics & SEO

- Google Analytics 4 integration
- Facebook Pixel tracking
- Comprehensive schema markup
- Sitemap generation
- Meta tag optimization
- Local SEO optimization

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms
- Netlify: Works with minimal configuration
- AWS Amplify: Requires build settings adjustment
- Traditional hosting: Build with `npm run build` and serve `out/` directory

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Check the documentation in `/docs`
- Review the migration guides
- Contact the development team

## 🔄 Updates

This project is actively maintained with regular updates for:
- Security patches
- Performance improvements
- New features
- WordPress migration enhancements

---

Built with ❤️ for mental health professionals
