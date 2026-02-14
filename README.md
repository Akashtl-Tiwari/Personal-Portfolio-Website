<img width="1920" height="1080" alt="desktop" src="https://github.com/user-attachments/assets/f34f8588-c20f-476f-8825-168ddd0db706" /><img width="1920" height="1080" alt="desktop" src="https://github.com/user-attachments/assets/8acb5032-b0df-4d4b-87ae-0007c6885f22" /># Personal Portfolio Website

A modern, responsive portfolio website showcasing skills, projects, and professional information. Built with HTML5, CSS3, JavaScript, and Bootstrap 5.

## 🌟 Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Smooth Animations**: Eye-catching scroll animations and transitions
- **Interactive Elements**: Hover effects, typing animation, and progress bars
- **Modern UI/UX**: Clean, professional design with gradient accents
- **Performance Optimized**: Fast loading with lazy loading and minification
- **Cross-Browser Compatible**: Works on all modern browsers
- **Accessibility**: Semantic HTML and ARIA labels for better accessibility

## 🚀 Live Demo

Visit the live website: [https://akashtl-tiwari.github.io/Personal-Portfolio-Website/]

## 📸 Screenshots

### Desktop View
<img width="1920" height="1080" alt="desktop" src="https://github.com/user-attachments/assets/442d6036-aac9-4156-8c82-39da349d9bf1" />


### Mobile View
<img width="720" height="1600" alt="mobile" src="https://github.com/user-attachments/assets/836905e3-9bfc-479a-af47-5fbfeb55cb05" />

## 🛠️ Technologies Used

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Flexbox, Grid, Animations, Custom Properties
- **JavaScript (ES6+)**: Modern JavaScript features
- **Bootstrap 5.3**: Responsive framework

### Libraries & Tools
- **Typed.js**: Dynamic typing animation
- **Font Awesome**: Icon library
- **Google Fonts**: Custom typography (Playfair Display, Poppins)

### Development Tools
- **Visual Studio Code**: Code editor
- **Git & GitHub**: Version control
- **GitHub Pages**: Hosting

## 📁 Project Structure

```
portfolio-website/
│
├── index.html              # Main HTML file
│
├── css/
│   ├── style.css          # Main stylesheet
│   └── responsive.css     # Responsive media queries
│
├── js/
│   ├── main.js            # Main JavaScript logic
│   └── animations.js      # Animation handlers
│
├── images/
│   ├── profile.jpg        # Profile photo
│   ├── bytebite.png       # Project screenshot
│   ├── contact-sys.png    # Project screenshot
│   ├── weather-app.png    # Project screenshot
│   ├── ecommerce.png      # Project screenshot
│   ├── task-manager.png   # Project screenshot
│   └── blog-platform.png  # Project screenshot
│
├── assets/
│   └── resume.pdf         # Downloadable resume
│
└── README.md              # Project documentation
```

## 🎨 Color Palette

```css
--primary-color: #2563eb;     /* Blue */
--secondary-color: #8b5cf6;   /* Purple */
--accent-color: #f59e0b;      /* Amber */
--text-primary: #1f2937;      /* Dark Gray */
--text-secondary: #6b7280;    /* Medium Gray */
--bg-primary: #ffffff;        /* White */
--bg-secondary: #f9fafb;      /* Light Gray */
```

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Laptop**: 992px to 1199px
- **Tablet**: 768px to 991px
- **Mobile**: 576px to 767px
- **Small Mobile**: Below 576px

## ⚙️ Installation & Setup

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Git (for cloning the repository)
- A code editor (VS Code recommended)

### Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Akashtl-Tiwari/portfolio.git
   cd portfolio
   ```

2. **Open the project**
   - Open `index.html` directly in your browser, or
   - Use a local development server (Live Server extension in VS Code)

3. **Customize the content**
   - Update personal information in `index.html`
   - Replace project images in `images/` folder
   - Add your resume to `assets/` folder
   - Modify colors in `css/style.css`

## 🚀 Deployment

### GitHub Pages

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Enable GitHub Pages**
   - Go to repository Settings
   - Navigate to Pages section
   - Select `main` branch as source
   - Click Save

3. **Access your site**
   - Your site will be available at `https://[username].github.io/[repository-name]`

### Other Hosting Options
- **Netlify**: Drag and drop deployment
- **Vercel**: Git-based deployment
- **AWS S3**: Static website hosting

## 📝 Customization Guide

### Changing Colors
Edit CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #your-color;
    --secondary-color: #your-color;
    /* ... */
}
```

### Adding Projects
Add a new project card in `index.html`:
```html
<div class="col-lg-4 col-md-6 mb-4">
    <div class="project-card">
        <!-- Your project content -->
    </div>
</div>
```

### Modifying Skills
Update skill percentages in `index.html`:
```html
<div class="progress-fill" data-progress="85"></div>
```

### Updating Typed Animation
Edit strings in `js/main.js`:
```javascript
strings: [
    'Your Role 1',
    'Your Role 2',
    // ...
]
```

## ✨ Features Breakdown

### Navigation
- Sticky navigation bar
- Smooth scrolling to sections
- Active section highlighting
- Responsive hamburger menu

### Hero Section
- Animated typing effect (multiple roles)
- Floating profile image
- Call-to-action buttons
- Social media links

### About Section
- Personal information display
- Service cards with icons
- Resume download button
- Responsive grid layout

### Projects Section
- Grid of project cards
- Hover effects with overlay
- Technology badges
- External links to demos and GitHub

### Skills Section
- Categorized skills
- Animated progress bars
- Skill percentage indicators
- Scroll-triggered animations

### Contact Section
- Client-side form validation
- Email format validation
- Success/error messages
- Contact information cards

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Opera (latest)

## 📊 Performance

- Page load time: < 3 seconds
- First Contentful Paint: < 1.5 seconds
- Lighthouse Score: 90+
- Mobile-friendly: Yes

## 🐛 Known Issues

- Form submission currently simulated (no backend)
- Some animations disabled on mobile for performance

## 🔜 Future Enhancements

- [ ] Backend integration for contact form
- [ ] Dark mode toggle
- [ ] Blog section
- [ ] Google Analytics integration
- [ ] CMS for easy content updates
- [ ] Multilingual support
- [ ] Progressive Web App (PWA) features

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Akash Tiwari**
- GitHub: [@Akashtl-Tiwari](https://github.com/Akashtl-Tiwari)
- LinkedIn: [Akash Tiwari](https://linkedin.com/in/akash-tiwari-641163294)
- Email: akash.tiwari@example.com

## 🙏 Acknowledgments

- Bootstrap team for the amazing framework
- Font Awesome for the icon library
- Google Fonts for beautiful typography
- Typed.js for the typing animation
- Inspiration from various portfolio designs

## 📞 Support

If you have any questions or need help with the project, feel free to:
- Open an issue on GitHub
- Contact me via email
- Connect on LinkedIn

## ⭐ Show Your Support

If you like this project, please give it a ⭐ on GitHub!

---

**Made with ❤️ and lots of ☕ by Akash Tiwari**

*Last Updated: February 2024*
