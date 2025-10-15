# Ann Hagan - Personal Portfolio Website

A modern, mobile-friendly React personal website built with flexbox for responsive design.

## Features

- **Home Page**: About section with featured projects
- **Expandable Project Cards**: Each project can be expanded to show more details, technologies used, and has a placeholder for images
- **Blog Page**: Blog posts about projects with links to GitHub repositories
- **Responsive Design**: Fully mobile-friendly using flexbox layouts
- **Modern UI**: Beautiful gradient design with smooth animations

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository

```bash
git clone <your-repo-url>
cd Hagan_Website
```

2. Install dependencies

```bash
npm install
```

3. Start the development server

```bash
npm start
```

The app will open in your browser at [http://localhost:3000](http://localhost:3000)

## Project Structure

```
Hagan_Website/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navigation.js
│   │   ├── Navigation.css
│   │   ├── ProjectCard.js
│   │   └── ProjectCard.css
│   ├── pages/
│   │   ├── Home.js
│   │   ├── Home.css
│   │   ├── Blog.js
│   │   └── Blog.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Customization

### Adding Your Own Projects

Edit `src/pages/Home.js` and modify the `projects` array:

```javascript
const projects = [
  {
    title: "Your Project Title",
    description: "Brief description",
    fullDescription: "Detailed description shown when expanded",
    imagePlaceholder: "🚀", // You can use emoji or replace with actual images
    technologies: ["Tech1", "Tech2", "Tech3"],
  },
  // Add more projects...
];
```

### Adding Blog Posts

Edit `src/pages/Blog.js` and modify the `blogPosts` array:

```javascript
const blogPosts = [
  {
    title: "Your Blog Post Title",
    date: "Date",
    excerpt: "Short preview",
    content: "Full blog post content",
    githubLink: "https://github.com/yourusername/your-repo",
    tags: ["Tag1", "Tag2"],
  },
  // Add more posts...
];
```

### Adding Images

To use actual images instead of emoji placeholders:

1. Add your images to `public/images/`
2. In `ProjectCard.js`, replace the placeholder div with an `<img>` tag:

```javascript
<img src="/images/your-image.jpg" alt={title} className="project-image" />
```

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Technologies Used

- React 18.2
- React Router DOM 6.16
- CSS3 with Flexbox
- Modern JavaScript (ES6+)

## License

MIT License - feel free to use this template for your own portfolio!
