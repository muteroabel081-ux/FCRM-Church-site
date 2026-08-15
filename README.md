 Fountain of Christ Restoration Ministries – Website
A modern, responsive church website built with HTML, CSS, and TypeScript. It features a clean blue-and-white design, smooth scroll-triggered animations, and a mobile-friendly layout – all packaged in separate

📁 Project Structure
text
church-site/
│
├── index.html          # Main page structure
├── style.css           # All styles (blue/white theme + animations)
├── script.ts           # TypeScript logic (data, menu, animations)
└── script.js           # (auto-generated after compiling TS)
🚀 Getting Started
1️⃣ Prerequisites
Node.js (to install and run TypeScript)

A code editor like Visual Studio Code

A modern web browser (Chrome, Edge, Firefox, etc.)

2️⃣ Installation
Create a new folder for your project, e.g., church-site.

Copy the three files (index.html, style.css, script.ts) into that folder.

Open the folder in Visual Studio Code.

Install TypeScript globally (if you haven't already):

bash
npm install -g typescript
3️⃣ Compile TypeScript to JavaScript
Open a terminal inside your project folder and run:

bash
tsc script.ts
This will generate script.js in the same folder.

Tip: If you prefer, you can skip TypeScript entirely and write plain JavaScript – just rename script.ts to script.js and remove the TypeScript-specific syntax (interfaces and type annotations).

4️⃣ Run the Website
Option A: Open index.html directly in your browser.

Option B (recommended): Install the Live Server extension in VSCode, then right-click index.html and choose Open with Live Server – this gives you auto-reload on every save.

✨ Features
Church Logo Header – Displays "FOUNTAIN OF CHRIST RESTORATION MINISTRIES" with a pulsing cross icon.

Fully Responsive – Works on desktop, tablet, and mobile.

Blue & White Theme – Clean, professional, and faith-inspired colours.

Scroll-Triggered Animations – Sermon and event cards fade in as you scroll, with staggered delays.

Interactive Mobile Menu – Hamburger menu slides down on smaller screens.

Dynamic Content – Sermons and events are rendered from data arrays inside script.ts.

Donation Button Alert – Shows a friendly pop-up message (ready to connect to a real payment gateway).

Header Shadow on Scroll – Adds depth when you scroll down.

Hover Effects – Buttons, cards, and images respond with smooth transitions.

🎨 Customisation Guide
Change the Church Name
Open index.html and update the text inside the .logo-line1 and .logo-line2 spans.

Also update the <title> tag, the hero heading, the about section, and the footer.

Change the Colour Scheme
Open style.css and look for the colour variables used throughout:

#0d47a1 – primary blue

#1565c0 – light blue

#f0f7ff – light background

#0a1e3d – dark footer

Use the "Find and Replace" feature in VSCode to swap these with your own hex codes.

Update Sermons / Events
Open script.ts and edit the sermons and events arrays inside the "DATA" section.

Each entry has a title, date, description, speaker/location – add, remove, or change as you like.

Add a Real Logo Image
Replace the <i class="fas fa-cross logo-icon"></i> icon with an <img> tag, or keep both.

Example:

html
<img src="your-logo.png" alt="Logo" class="logo-img">
Add a little CSS to set the image height (e.g., height: 50px;).

🛠️ Technologies Used
HTML5 – Semantic markup

CSS3 – Flexbox, Grid, Keyframe animations, transitions

TypeScript – Clean, type-safe JavaScript logic

Font Awesome – Icon library (loaded via CDN)

📝 Notes
This is a static demo. For a production site, you would need to:

Replace placeholder images with real photos.

Connect the donation button to a real payment processor (Stripe, PayPal, etc.).

Add a backend (e.g., WordPress, Node.js) if you need dynamic content management.

The website is fully functional as-is and can be deployed to any static hosting service like Netlify, Vercel, or GitHub Pages.

📄 License
This project is free to use and modify for any personal or church-related purpose. No attribution required.

🙏 Enjoy building your church website!
If you have any questions or need further customisation, feel free to ask.

