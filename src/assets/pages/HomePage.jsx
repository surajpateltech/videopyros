import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const features = [
    {
      icon: 'fa-cut',
      title: 'Trim & Cut',
      description: 'Easily trim, cut, and split your videos with precision.'
    },
    {
      icon: 'fa-magic',
      title: 'Add Effects',
      description: 'Enhance your videos with stunning transitions and effects.'
    },
    {
      icon: 'fa-music',
      title: 'Audio Editing',
      description: 'Add background music or adjust audio levels seamlessly.'
    },
    {
      icon: 'fa-text-width',
      title: 'Text & Titles',
      description: 'Create professional titles and add text overlays.'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Content Creator',
      quote: 'VideoPyros has revolutionized my video editing workflow!',
      avatar: '/assets/images/avatar1.jpg'
    },
    {
      name: 'Mike Rodriguez',
      role: 'Marketing Professional',
      quote: 'Intuitive interface and powerful editing tools.',
      avatar: '/assets/images/avatar2.jpg'
    }
  ];

  return (
    <div className="home-page">
      <header className="hero-section">
        <div className="hero-content">
          <h1>Professional Video Editing, Made Simple</h1>
          <p>Create stunning videos with our powerful online editor</p>
          <div className="hero-cta">
            <Link to="/editor" className="btn btn-primary">Start Editing</Link>
            <Link to="/features" className="btn btn-secondary">Learn More</Link>
          </div>
        </div>
        <div className="hero-image">
          <img 
            src="/assets/images/video-editing-hero.png" 
            alt="Video Editing Interface" 
          />
        </div>
      </header>

      <section className="features-section">
        <h2>Powerful Editing Tools</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                <i className={`fa ${feature.icon}`}></i>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps-container">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Upload Your Video</h3>
            <p>Easily upload your video from your device or cloud storage.</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Edit & Enhance</h3>
            <p>Use our intuitive tools to trim, add effects, and customize.</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Export & Share</h3>
            <p>Download or directly share your edited masterpiece.</p>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <h2>What Our Users Say</h2>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <p>"{testimonial.quote}"</p>
              <div className="testimonial-author">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="author-avatar" 
                />
                <div>
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Create Amazing Videos?</h2>
        <p>Join thousands of creators using VideoPyros</p>
        <div className="cta-buttons">
          <Link to="/signup" className="btn btn-primary">Create Free Account</Link>
          <Link to="/features" className="btn btn-secondary">Explore Features</Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;