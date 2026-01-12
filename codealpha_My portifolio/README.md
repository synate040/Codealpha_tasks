# Modern Portfolio Website

A beautiful, fully responsive portfolio website with modern design, animations, and interactive features. Built with HTML, CSS, and vanilla JavaScript.

## Features

### Design & UI
- **Animated Tech Background** (Grid pattern, floating shapes, moving lines)
- Modern Header Navigation (Fixed on Top)
- Fully Responsive Design (Desktop, Tablet, Mobile)
- Hamburger Menu for Mobile Devices
- Dark/Light Theme Toggle with Persistence
- Smooth Scroll Animations
- Gradient Colors & Glassmorphism Effects
- Card Tilt Effects on Hover
- Professional Color Scheme

### Navigation
- Sticky Header that Shrinks on Scroll
- Active Section Highlighting
- Smooth Scrolling Between Sections
- Mobile-Friendly Hamburger Menu
- Clean, Minimal Header Design

### Sections

#### Home Section
- Profile picture with animated ring
- Introduction with typing effect
- Call-to-action buttons
- Social media links with hover effects

#### About Me Section
- Detailed bio
- **Download CV button** with gradient styling
- Interactive statistics cards
- Projects, Certifications, Experience stats

#### Education Section
- **NEW!** Dedicated education timeline
- Degree program information
- Start and end years with badge styling
- University/Institution name
- Key subjects and highlights
- Animated timeline with icons
- Expandable for multiple degrees

#### Skills Section
- **NEW!** Accordion/Dropdown style for better organization
- **NEW!** Click to expand/collapse each skill category
- **NEW!** Animated progress bars showing skill levels
- Percentage indicators for each skill
- Categorized by:
  - Programming Languages
  - Web Development
  - Database & Tools
- Shimmer animation effect
- Opens first category by default

#### Certifications Section
- **NEW!** View Certificate button (opens modal)
- **NEW!** Download Certificate button
- Beautiful certificate cards
- Certificate modal for full-screen viewing
- Hover effects and animations

#### Projects Section
- **NEW!** View Live button (links to live demo)
- **NEW!** Source Code button (links to GitHub)
- Project images with overlay effects
- Technology tags
- Detailed project descriptions

#### Hobbies & Interests Section
- **NEW!** Six hobby cards with icons
- Animated hover effects
- Professional descriptions

#### Contact Section
- Contact form with validation
- Contact information cards
- Email, phone, location details
- Email copy-to-clipboard feature

### Interactive Features
- Certificate viewing in modal
- Certificate download functionality
- CV download from header
- Back-to-top button
- Notification system
- Scroll-triggered animations
- Card tilt effects on mouse move
- Counter animations for stats
- Keyboard navigation (ESC to close modals)

## File Structure

```
portfolio/
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── script.js           # JavaScript functionality
└── README.md           # Documentation
```

## Quick Start

### 1. Basic Setup

Simply open `index.html` in your browser, or use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`

### 2. Customization

#### Personal Information

**In `index.html`:**

1. **Header**: Update logo (line 13-16)
2. **Profile Picture**: Replace image URL (line 45)
3. **Your Name**: Search and replace "Your Name" throughout
4. **Introduction**: Update lines 51-57
5. **Social Links**: Add your URLs (lines 70-77)
6. **About Me**: Update bio text (lines 86-94)
7. **Skills**: Modify skill bars and percentages (lines 111-200)
8. **Certifications**: Add your certificates (lines 210-280)
9. **Projects**: Update with your projects (lines 295-390)
10. **Hobbies**: Customize hobbies (lines 400-450)
11. **Contact**: Add your contact info (lines 470-490)

**In `script.js`:**

1. **Certificate URLs** (line 76-81): Replace with your actual certificate image URLs
2. **CV File Path** (line 120): Update with your CV file location
3. **Footer Text** (line 320): Update your name

#### Colors & Theme

Edit CSS variables in `styles.css` (lines 2-18):

```css
:root {
    --primary-color: #6366f1;      /* Main purple */
    --secondary-color: #8b5cf6;    /* Secondary purple */
    --accent-color: #ec4899;       /* Pink accent */
    --success-color: #10b981;      /* Green */
}
```

#### Adding Your Certificates

1. Save your certificate images
2. Update the `certificates` object in `script.js`:

```javascript
const certificates = {
    cert1: 'path/to/your/certificate1.jpg',
    cert2: 'path/to/your/certificate2.pdf',
    // Add more certificates
};
```

#### Adding Your CV

1. Place your CV file in the project folder
2. Update the CV path in `script.js`:

```javascript
const cvUrl = 'path/to/your/cv.pdf';
```

## Customization Guide

### Adding a New Skill

```html
<div class="skill-bar">
    <div class="skill-info">
        <span>Skill Name</span>
        <span class="skill-percentage">85%</span>
    </div>
    <div class="progress-bar">
        <div class="progress-fill" data-progress="85"></div>
    </div>
</div>
```

### Adding a New Project

```html
<div class="project-card">
    <div class="project-image">
        <img src="project-image.jpg" alt="Project Name">
        <div class="project-overlay">
            <h4>Project Title</h4>
            <p>Short description</p>
        </div>
    </div>
    <div class="project-content">
        <h3>Project Name</h3>
        <p>Detailed description here...</p>
        <div class="project-tags">
            <span class="tag">React</span>
            <span class="tag">Node.js</span>
        </div>
        <div class="project-actions">
            <a href="live-url" class="btn-project btn-live">
                <i class="fas fa-external-link-alt"></i>
                <span>View Live</span>
            </a>
            <a href="github-url" class="btn-project btn-code">
                <i class="fab fa-github"></i>
                <span>Source Code</span>
            </a>
        </div>
    </div>
</div>
```

### Adding a New Certification

```html
<div class="cert-card">
    <div class="cert-badge">
        <i class="fas fa-award"></i>
    </div>
    <div class="cert-content">
        <h3>Certificate Name</h3>
        <p class="cert-issuer"><i class="fas fa-building"></i> Issuer</p>
        <p class="cert-date"><i class="fas fa-calendar"></i> Year</p>
        <p class="cert-description">Description...</p>
        <div class="cert-actions">
            <button class="btn-cert view-cert" data-cert="certX">
                <i class="fas fa-eye"></i> View
            </button>
            <button class="btn-cert download-cert" data-cert="certX">
                <i class="fas fa-download"></i> Download
            </button>
        </div>
    </div>
</div>
```

### Adding a New Hobby

```html
<div class="hobby-card">
    <div class="hobby-icon">
        <i class="fas fa-icon-name"></i>
    </div>
    <h3>Hobby Name</h3>
    <p>Description of your hobby...</p>
</div>
```

## Responsive Breakpoints

- **Desktop**: > 1024px (Full header navigation)
- **Tablet**: 768px - 1024px (Responsive grid)
- **Mobile**: < 768px (Hamburger menu, stacked layout)
- **Small Mobile**: < 480px (Optimized for small screens)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Opera (latest)

## Dependencies

- **Font Awesome 6.4.0** (for icons) - CDN included
- **No frameworks required!** Pure HTML, CSS, JavaScript

## Tips & Best Practices

### Images
- Use high-quality images (profile: 300x300px, projects: 400x300px)
- Optimize images for web (use tools like TinyPNG)
- Use WebP format for better performance

### Content
- Keep descriptions concise and impactful
- Use action verbs in project descriptions
- Highlight measurable achievements

### Performance
- Lazy load images for faster initial load
- Minify CSS and JS for production
- Use CDN for Font Awesome

### SEO
- Add meta tags in `<head>`:
```html
<meta name="description" content="Your portfolio description">
<meta name="keywords" content="web developer, software engineer, your name">
<meta property="og:title" content="Your Name - Portfolio">
<meta property="og:image" content="preview-image.jpg">
```

## Deployment

### GitHub Pages
1. Push code to GitHub repository
2. Go to Settings → Pages
3. Select branch and save

### Netlify
1. Drag and drop your folder to Netlify
2. Or connect your GitHub repository
3. Deploy!

### Vercel
```bash
npm i -g vercel
vercel
```

## What's New in This Version

### Header Improvements
- Removed sidebar navigation
- Added top header navigation bar
- Hamburger menu for mobile
- Download CV button in header
- Fixed header on scroll

### Skills Enhancement
- Progress bars with percentages
- Animated skill level indicators
- Categorized skills sections
- Shimmer effect on progress bars

### Certifications Enhancement
- View certificate in modal
- Download certificate functionality
- Better card design
- Improved hover effects

### Projects Enhancement
- View Live button
- Source Code button
- Better overlay effects
- Improved card animations

### New Sections
- Hobbies & Interests section
- Separate Skills section
- Enhanced About section

### Better Interactions
- Card tilt effects
- Notification system
- Counter animations
- Keyboard navigation
- Copy email on click

## To-Do Before Publishing

- [ ] Replace "Your Name" with your actual name
- [ ] Update profile picture
- [ ] Add your CV file and update path
- [ ] Replace certificate placeholders with real certificates
- [ ] Update project images and links
- [ ] Add your contact information
- [ ] Update social media links
- [ ] Test on multiple devices
- [ ] Optimize images
- [ ] Add meta tags for SEO

## Support

If you need help customizing your portfolio:
1. Check this README
2. Review the code comments
3. Test on multiple browsers

## License

Free to use for personal and commercial projects.

## Author

**Computer Science Student**  
National University of Science and Technology (NUST)

---

**Made with love and lots of coffee**

### Quick Links
- [Email](mailto:your.email@example.com)
- [LinkedIn](#)
- [GitHub](#)
- [Twitter](#)

---

**Happy Coding!**
