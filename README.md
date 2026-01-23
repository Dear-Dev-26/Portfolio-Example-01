# Modern Personal Portfolio Website

A responsive, modern portfolio website built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- Responsive design that works on all devices
- Dark/light mode toggle with system preference detection
- Smooth animations and transitions
- Modern UI with gradient accents and glassmorphism effects
- Complete portfolio sections:
  - Hero section with animated profile
  - About Me with profile information
  - Skills organized by category
  - Projects with filtering capability
  - Work experience timeline
  - Achievements showcase
  - Contact form with social links
  - Comprehensive footer

## Tech Stack

- **React** - Component-based UI library
- **TypeScript** - Typed superset of JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Production-ready motion library for React
- **Vite** - Next generation frontend tooling

## Folder Structure

```
src/
├── components/
│   ├── About.tsx
│   ├── Achievements.tsx
│   ├── Contact.tsx
│   ├── Experience.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Navbar.tsx
│   ├── Projects.tsx
│   └── Skills.tsx
├── contexts/
│   └── ThemeContext.tsx
├── hooks/
│   └── useScrollAnimation.ts
├── App.tsx
├── index.css
└── main.tsx
```

## Customization Guide

### 1. Update Personal Information

To customize the portfolio with your personal information, edit the following files:

#### Hero Section (`src/components/Hero.tsx`)
- Update the name (currently "John Doe")
- Update the main title (currently "Front-end Developer & UX/UI Designer")
- Update the tagline paragraph

#### About Section (`src/components/About.tsx`)
- Replace the profile picture placeholder with your image
- Update the introduction text
- Modify the background and interests information

#### Skills Section (`src/components/Skills.tsx`)
- Modify the `skillCategories` array to reflect your actual skills
- Each category contains a name and an array of skills

#### Projects Section (`src/components/Projects.tsx`)
- Update the `projects` array with your actual projects
- Each project should have:
  - Title
  - Description
  - Technologies used
  - Category (Web, Hardware, AI, Robotics)
  - Image URL (when you add actual images)

#### Experience Section (`src/components/Experience.tsx`)
- Update the `experiences` array with your work history
- Each experience should have:
  - Company name
  - Position
  - Period (dates)
  - Description
  - Achievements/bullet points

#### Achievements Section (`src/components/Achievements.tsx`)
- Update the `achievements` array with your recognitions
- Each achievement should have:
  - Title
  - Description
  - Date
  - Type (award, certificate, competition, event, project)

#### Contact Section (`src/components/Contact.tsx`)
- Update contact information (email, phone)
- Update social media links
- Customize the social media icons if needed

#### Footer (`src/components/Footer.tsx`)
- Update the brand name
- Update the description
- Update social media links
- Update newsletter information
- Update copyright information

### 2. Adding Images

To add your actual images:

1. Place your images in the `public` folder
2. Update the image URLs in the respective components:
   - Hero section profile image
   - About section profile picture
   - Project thumbnails

### 3. Updating Social Links

Update all social media links in:
- Navbar component
- Contact section
- Footer component

### 4. Changing Color Scheme

The primary colors are defined in the Tailwind configuration. To change the color scheme:

1. Modify the gradient colors in various components:
   - Primary gradient: `from-blue-600 to-purple-600`
   - Secondary gradient: `from-blue-500 to-purple-600`
   - Adjust these classes to match your preferred color scheme

### 5. Adding New Sections

To add new sections to your portfolio:

1. Create a new component in the `src/components` folder
2. Import and add it to the `App.tsx` file in the desired order
3. Add corresponding navigation links in the Navbar component

## Development

### Running the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5174` (or the next available port).

### Building for Production

```bash
npm run build
```

### Previewing the Production Build

```bash
npm run preview
```

## Deployment

This portfolio can be deployed to any static hosting service such as:

- Vercel
- Netlify
- GitHub Pages
- Firebase Hosting

Simply run the build command and deploy the `dist` folder.

## Dependencies

- framer-motion: For smooth animations
- react: Core library
- react-dom: DOM-specific methods for React
- tailwindcss: Utility-first CSS framework
- @tailwindcss/vite: Tailwind CSS plugin for Vite

## Browser Support

This portfolio works on all modern browsers that support:
- CSS Grid
- CSS Flexbox
- CSS Custom Properties
- ES6 JavaScript features

For older browsers, you may need to add polyfills.

## Contributing

Feel free to fork this project and customize it for your own use. If you have suggestions for improvements, please open an issue or submit a pull request.

## License

This project is open source and available under the MIT License.