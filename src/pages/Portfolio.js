import React, { useState } from 'react';

const projectsData = [
  {
    id: 1,
    title: 'E-Commerce Website',
    description: 'A full-stack e-commerce platform with payment gateway integration.',
    tech: 'React, Node.js, MongoDB',
    imageUrl: '/images/ecommerce.png',
    liveDemo: 'https://ecommerce.example.com',
    github: 'https://github.com/yourusername/ecommerce',
    category: 'Web',
  },
  {
    id: 2,
    title: 'Mobile Fitness App',
    description: 'A cross-platform fitness tracker built with Flutter.',
    tech: 'Flutter, Firebase',
    imageUrl: '/images/fitnessapp.png',
    liveDemo: 'https://fitnessapp.example.com',
    github: 'https://github.com/yourusername/fitnessapp',
    category: 'Mobile',
  },
  {
    id: 3,
    title: 'Crop Disease Detection',
    description: 'A machine learning project that detects crop diseases from images using deep learning.',
    tech: 'Python, TensorFlow, CNN',
    imageUrl: '/images/crop-disease-detection.png', // add your ML project image here
    liveDemo: 'https://your-ml-project-demo.com',    // if any demo available
    github: 'https://github.com/yourusername/crop-disease-detection',
    category: 'Machine Learning',
  },
  {
    id: 4,
    title: 'Cloud Infrastructure Automation',
    description: 'Automated deployment and scaling of cloud infrastructure using Terraform and Kubernetes.',
    tech: 'Terraform, Kubernetes, AWS, Docker',
    imageUrl: '/images/cloud-devops.png',  // add your project image path here
    liveDemo: 'https://your-cloud-project-demo.com', // if any live demo exists
    github: 'https://github.com/yourusername/cloud-infra-automation',
    category: 'Cloud & DevOps',
  }
  // Add your own projects here
];

export default function Portfolio() {
  const [filter, setFilter] = useState('All');

  const filteredProjects = filter === 'All' ? projectsData : projectsData.filter(p => p.category === filter);

  return (
    <div className="container">
      <h2>Portfolio</h2>

      <div className="filter-buttons" style={{ marginBottom: '20px' }}>
        {['All', 'Web', 'Mobile', 'Machine Learning', 'Cloud & DevOps'].map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              marginRight: '10px',
              padding: '8px 16px',
              backgroundColor: filter === cat ? '#007bff' : '#ddd',
              color: filter === cat ? '#fff' : '#000',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px'
      }}>
        {filteredProjects.map(project => (
          <div key={project.id} style={{
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            padding: '15px',
            borderRadius: '8px',
            backgroundColor: '#fff',
            transition: 'transform 0.3s ease',
          }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <img src={project.imageUrl} alt={project.title} style={{ width: '100%', borderRadius: '5px' }} />
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <p><b>Tech Stack:</b> {project.tech}</p>
            <p>
              <a href={project.liveDemo} target="_blank" rel="noreferrer" style={{ marginRight: '10px', color: '#007bff' }}>Live Demo</a>
              <a href={project.github} target="_blank" rel="noreferrer" style={{ color: '#007bff' }}>GitHub</a>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

