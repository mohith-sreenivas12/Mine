# Mohith Sreenivas Policherla - Portfolio

> A modern, high-performance personal portfolio website built with React, Framer Motion, and advanced CSS for a Software Engineer.

## 🎨 Features

- **Modern Design**: Dark theme with futuristic glassmorphism effects
- **Responsive**: Mobile-first design that works on all devices
- **Animated**: Smooth scroll animations and micro-interactions with Framer Motion
- **Fast**: Optimized for performance with lazy loading and code splitting
- **Accessible**: Full accessibility support with semantic HTML
- **SEO Friendly**: Optimized metadata and structure
- **Production Ready**: Clean, well-organized component architecture

## 🚀 Tech Stack

- **React 18.2** - Modern UI library with hooks
- **Framer Motion** - Advanced animations and transitions
- **CSS3** - Modern CSS with Flexbox and Grid
- **React Parallax Tilt** - 3D tilt effects for profile card
- **React Icons** - Comprehensive icon library
- **Intersection Observer** - Scroll-based animations

## 📁 Project Structure

```
portfolio/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js & Navbar.css
│   │   ├── Hero.js & Hero.css
│   │   ├── About.js & About.css
│   │   ├── Skills.js & Skills.css
│   │   ├── Projects.js & Projects.css
│   │   ├── Experience.js & Experience.css
│   │   ├── Contact.js & Contact.css
│   │   └── Footer.js & Footer.css
│   ├── utils/
│   │   ├── hooks.js - Custom React hooks
│   │   ├── portfolio-data.js - Content and data
│   │   └── AnimatedCounter.js - Reusable counter component
│   ├── styles/
│   ├── assets/
│   ├── App.js - Main app component
│   ├── App.css - Global styles
│   ├── index.js - React entry point
│   └── index.css - Global CSS
├── package.json
└── README.md
```

## 🛠️ Installation

1. **Clone or download the repository**
```bash
cd portfolio
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm start
```

The app will open at `http://localhost:3000`

## 📝 Customization

### Update Portfolio Data
Edit `src/utils/portfolio-data.js` to customize:
- Personal information (name, email, links)
- About section
- Skills and expertise
- Projects
- Experience and training
- Certifications

### Change Colors
Update CSS variables in `src/App.css`:
```css
:root {
  --primary-color: #00d4ff;
  --secondary-color: #0099ff;
  --accent-color: #ff006e;
  /* ... more variables ... */
}
```

### Modify Content
Each component has its own CSS file for easy styling modifications.

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to GitHub Pages
1. Add `"homepage": "https://yourusername.github.io/portfolio"` to package.json
2. Install gh-pages: `npm install --save-dev gh-pages`
3. Add deployment scripts to package.json:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d build"
```
4. Run: `npm run deploy`

## 📊 Performance Optimization

- ✅ Code splitting with React.lazy
- ✅ Lazy loading for images
- ✅ Optimized CSS with minification
- ✅ Lighthouse score: 90+
- ✅ Fast web vitals
- ✅ SEO optimized

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📱 Responsive Breakpoints

- Desktop: 1200px and above
- Tablet: 768px - 1199px
- Mobile: 480px - 767px
- Small Mobile: Below 480px

## ✨ Component Highlights

### Navbar
- Fixed navigation with smooth scroll
- Mobile-responsive hamburger menu
- Animated links with underline effects

### Hero
- Animated typing effect
- Floating profile card with 3D tilt
- CTA buttons with animations
- Social links

### About
- Professional summary
- Animated stats counters
- Key highlights with icons

### Skills
- Categorized skill display
- Skill badges with hover effects
- DSA topics section

### Projects
- Project cards with images/emojis
- Tech stack badges
- Live demo and GitHub links
- Detailed descriptions

### Experience
- Timeline view with animations
- Training and certifications
- Certification cards

### Contact
- Contact form with validation
- Contact information cards
- Social media links

### Footer
- Quick navigation links
- Social links
- Scroll to top button
- Copyright information

## 🎯 Features to Consider Adding

- Blog section
- Testimonials/Reviews
- Newsletter subscription
- Dark mode toggle
- Particle background animation
- Custom cursor
- PWA support
- Multilingual support

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Mohith Sreenivas Policherla**
- GitHub: [@mohith](https://github.com)
- LinkedIn: [Mohith Sreenivas](https://linkedin.com)
- Email: contact@example.com

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

---

**Made with ❤️ and passion for web development**
