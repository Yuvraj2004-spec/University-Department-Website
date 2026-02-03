# Department of Biotechnology & Food Technology Engineering Website

**Chandigarh University, Mohali**

A modern, responsive website for the Department of Biotechnology & Food Technology Engineering showcasing faculty, research facilities, achievements, and departmental information.

---

## 📋 Project Overview

**Title:** Design and Development of a Dynamic Web Portal for the Department of Biotechnology & Food Technology Engineering

**Purpose:** To create a centralized, informative, and interactive website representing the department digitally, serving as a one-stop platform for students, faculty, and visitors.

**Technologies Used:**
- HTML5
- CSS3 (with CSS Variables)
- Bootstrap 5.3.2
- JavaScript (ES6+)
- GSAP (GreenSock Animation Platform)
- Font Awesome 6.4.2

---

## 🎯 Features

### Pages Included:
1. **🏠 Home Page** - Welcome message, HOD message, vision & mission, quick stats
2. **👨‍🏫 Faculty** - Interactive faculty cards with detailed profiles
3. **🧪 Labs & Research** - State-of-the-art facilities and research areas
4. **🏆 Achievements** - Department accomplishments, placements, awards
5. **📅 Events & Notices** - Upcoming events and important notices
6. **📂 Downloads** - Syllabus, notes, forms, and academic resources
7. **📞 Contact Us** - Contact form, location map, office hours

### Key Features:
- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Modern UI with purple/biotechnology theme
- ✅ Smooth animations and transitions
- ✅ Interactive faculty cards with hover effects
- ✅ Animated statistics counter
- ✅ Working contact form with validation
- ✅ Social media integration (Instagram, Facebook)
- ✅ Google Maps integration
- ✅ Back-to-top button
- ✅ Smooth scroll navigation
- ✅ Loading animations with GSAP

---

## 📁 Project Structure

```
biotech/
│
├── index.html              # Home page
├── faculty.html            # Faculty profiles
├── labs.html               # Labs & Research
├── achievements.html       # Achievements & Awards
├── events.html             # Events & Notices
├── downloads.html          # Downloadable resources
├── contact.html            # Contact information & form
│
├── css/
│   ├── style.css          # Main stylesheet
│   └── faculty.css        # Faculty-specific styles
│
├── js/
│   ├── main.js            # Main JavaScript functionality
│   ├── prism.js           # Background animation
│   ├── faculty-bento.js   # Faculty card animations
│   └── contact.js         # Contact form handling
│
├── assets/
│   ├── images/            # General images
│   ├── faculty/           # Faculty photos (placeholders)
│   └── pdfs/              # Downloadable PDF documents
│
└── README.md              # This file
```

---

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- VS Code (recommended) with Live Server extension
- OR any local web server

### Installation & Setup

1. **Clone or Download the Project**
   ```bash
   # If using Git
   git clone <repository-url>
   cd biotech
   ```

2. **Open in VS Code**
   ```bash
   code .
   ```

3. **Install Live Server Extension** (if not already installed)
   - Open VS Code
   - Go to Extensions (Ctrl+Shift+X / Cmd+Shift+X)
   - Search for "Live Server"
   - Install the extension by Ritwick Dey

4. **Launch the Website**
   - Right-click on `index.html`
   - Select "Open with Live Server"
   - The website will open in your default browser at `http://127.0.0.1:5500`

### Alternative Methods

**Method 1: Python HTTP Server**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
Then open `http://localhost:8000` in your browser.

**Method 2: Node.js HTTP Server**
```bash
npx http-server -p 8000
```

---

## 📸 Adding Content

### Adding Faculty Photos

1. Place faculty photos in `assets/faculty/` folder
2. Name them appropriately (e.g., `hod.jpg`, `neha.jpg`, etc.)
3. Update the image sources in `faculty.html`:
   ```html
   <img src="assets/faculty/your-image.jpg" alt="Faculty Name">
   ```

**Recommended Image Specifications:**
- Format: JPG or PNG
- Size: 500x500px (square, minimum)
- File size: < 200KB (optimized)

### Adding PDF Documents

1. Place PDF files in `assets/pdfs/` folder
2. Update the links in `downloads.html`:
   ```html
   <a href="assets/pdfs/your-document.pdf" target="_blank">
   ```

**Required PDFs:**
- `btech-syllabus.pdf` - B.Tech program syllabus
- `mtech-syllabus.pdf` - M.Tech program syllabus
- `phd-guidelines.pdf` - PhD program guidelines

### Adding Social Media Icons

The website already includes clickable social media icons:
- **Instagram**: https://www.instagram.com/bioinnovatorssociety.btft.uie
- **Facebook**: https://m.facebook.com/61577898037261/

These links are in the footer of every page and on the Downloads page.

---

## 🎨 Customization

### Changing Colors

Edit the CSS variables in `css/style.css`:

```css
:root {
    --primary-color: #8400ff;      /* Main purple color */
    --primary-dark: #6a00cc;       /* Darker purple */
    --accent-color: #00d9ff;       /* Accent cyan */
    --bg-dark: #060010;            /* Dark background */
    /* ... more variables ... */
}
```

### Modifying Content

All content is in HTML files and can be edited directly:
- Department information: `index.html`
- Faculty details: `faculty.html`
- Lab descriptions: `labs.html`
- Achievements: `achievements.html`

---

## 🌐 Deployment

### GitHub Pages

1. Push code to GitHub repository
2. Go to repository Settings → Pages
3. Select branch (main/master) and root folder
4. Save and wait for deployment
5. Access at `https://username.github.io/repository-name`

### Netlify

1. Create account at netlify.com
2. Drag and drop project folder
3. Site will be live instantly
4. Configure custom domain if needed

### Other Hosting

Upload all files to your web hosting via FTP/SFTP maintaining the folder structure.

---

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🔧 Troubleshooting

### Images Not Loading
- Check file paths are correct (case-sensitive)
- Ensure images are in `assets/` folders
- Verify file extensions match (jpg vs jpeg)

### Animations Not Working
- Check browser console for errors (F12)
- Ensure GSAP CDN is loading
- Clear browser cache (Ctrl+Shift+R)

### Contact Form Not Submitting
- Currently configured for demo mode
- To make it functional, implement backend API
- See comments in `js/contact.js` for integration guide

---

## 📊 Project Outcomes

✅ **Functional Department Website** - Fully operational with multiple pages  
✅ **Improved Information Accessibility** - Easy access to resources  
✅ **Department Visibility** - Showcases achievements and infrastructure  
✅ **Learning Outcomes** - Practical web development experience  
✅ **Scalability** - Can be extended with backend integration  

---

## 🔮 Future Enhancements

- [ ] Backend integration (PHP/Node.js/Django)
- [ ] Student dashboard with login
- [ ] Database for dynamic content
- [ ] Research paper repository
- [ ] Alumni network section
- [ ] Chatbot for queries
- [ ] News/blog section
- [ ] Event registration system
- [ ] Online lab booking
- [ ] Faculty research profiles

---

## 📝 Contact & Support

**Department Contact:**
- **Address:** 8TH FLOOR, BLOCK: B4, Chandigarh University, Mohali
- **Email:** hod.uie.biotech@cumail.in
- **HOD:** Dr. Naveen Dwivedi

**Social Media:**
- Instagram: [@bioinnovatorssociety.btft.uie](https://www.instagram.com/bioinnovatorssociety.btft.uie)
- Facebook: [Department Page](https://m.facebook.com/61577898037261/)

---

## 📄 License

This project is created for academic purposes for the Department of Biotechnology & Food Technology Engineering, Chandigarh University.

---

## 👥 Credits

**Developed for:**
Department of Biotechnology & Food Technology Engineering  
Chandigarh University, Mohali, Punjab, India

**Project Date:** November 2025

---

## 🆘 Quick Commands Reference

```bash
# Start Live Server (VS Code)
# Right-click index.html → Open with Live Server

# Start Python Server
python -m http.server 8000

# Start Node Server
npx http-server -p 8000

# Open in browser
http://localhost:8000
```

---

**Made with ❤️ for Chandigarh University**