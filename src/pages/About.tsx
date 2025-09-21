import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Users, Globe, Heart, CheckCircle, Star } from 'lucide-react';
import './About.css';

const About: React.FC = () => {
  const stats = [
    { number: '50+', label: 'Beautiful Rooms', icon: <Award size={24} /> },
    { number: '10K+', label: 'Happy Customers', icon: <Users size={24} /> },
    { number: '25+', label: 'Countries', icon: <Globe size={24} /> },
    { number: '99%', label: 'Satisfaction', icon: <Heart size={24} /> }
  ];

  const values = [
    {
      title: 'Quality First',
      description: 'We source only the finest materials and work with skilled craftsmen to ensure every piece meets our high standards.',
      icon: <CheckCircle size={32} />
    },
    {
      title: 'Sustainable Design',
      description: 'Our commitment to sustainability means we use eco-friendly materials and responsible manufacturing processes.',
      icon: <Globe size={32} />
    },
    {
      title: 'Customer Focus',
      description: 'Your satisfaction is our priority. We provide exceptional service and support throughout your furniture journey.',
      icon: <Heart size={32} />
    }
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & CEO',
      image: 'https://via.placeholder.com/200x200/B88E2F/FFFFFF?text=SJ',
      bio: 'Passionate about creating beautiful, functional spaces that enhance daily life.'
    },
    {
      name: 'Michael Chen',
      role: 'Head of Design',
      image: 'https://via.placeholder.com/200x200/2E8B57/FFFFFF?text=MC',
      bio: 'Award-winning designer with over 15 years of experience in furniture design.'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Customer Experience',
      image: 'https://via.placeholder.com/200x200/4682B4/FFFFFF?text=ER',
      bio: 'Dedicated to ensuring every customer has an exceptional experience with our brand.'
    }
  ];

  const testimonials = [
    {
      name: 'Jennifer Smith',
      location: 'New York, NY',
      rating: 5,
      text: 'The quality of furniture from Furniro exceeded my expectations. The delivery was prompt and the customer service was outstanding.',
      image: 'https://via.placeholder.com/60x60/B88E2F/FFFFFF?text=JS'
    },
    {
      name: 'David Wilson',
      location: 'Los Angeles, CA',
      rating: 5,
      text: 'I love how the furniture transformed my living space. The design is modern yet timeless, and the quality is exceptional.',
      image: 'https://via.placeholder.com/60x60/2E8B57/FFFFFF?text=DW'
    },
    {
      name: 'Maria Garcia',
      location: 'Chicago, IL',
      rating: 5,
      text: 'Furniro made furnishing my new home so easy. The team was helpful and the furniture arrived in perfect condition.',
      image: 'https://via.placeholder.com/60x60/4682B4/FFFFFF?text=MG'
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={i < rating ? 'star filled' : 'star empty'}
      />
    ));
  };

  return (
    <div className="about">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">About Furniro</h1>
              <p className="hero-description">
                We believe that furniture should be more than just functional – it should be a reflection of your personality, 
                a source of comfort, and a statement of your style. Since our founding, we've been dedicated to creating 
                beautiful, high-quality furniture that transforms houses into homes.
              </p>
              <div className="hero-actions">
                <Link to="/shop" className="btn btn-primary">
                  Explore Our Collection
                </Link>
                <Link to="/contact" className="btn btn-outline">
                  Get in Touch
                </Link>
              </div>
            </div>
            <div className="hero-image">
              <img 
                src="https://via.placeholder.com/600x400/B88E2F/FFFFFF?text=About+Furniro" 
                alt="Furniro showroom" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="story-section">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2 className="section-title">Our Story</h2>
              <p className="story-description">
                Founded in 2015, Furniro began as a small family business with a simple mission: to create furniture 
                that combines timeless design with modern functionality. What started as a passion project has grown 
                into a trusted brand serving customers worldwide.
              </p>
              <p className="story-description">
                Our journey has been marked by continuous innovation, sustainable practices, and an unwavering 
                commitment to quality. We work with skilled artisans and use only the finest materials to ensure 
                that every piece of furniture we create is built to last.
              </p>
              <p className="story-description">
                Today, we're proud to be a leading furniture brand that helps people create beautiful, comfortable 
                spaces they love to call home. Our diverse collection includes everything from elegant dining sets 
                to cozy bedroom furniture, all designed with your lifestyle in mind.
              </p>
            </div>
            <div className="story-image">
              <img 
                src="https://via.placeholder.com/500x400/2E8B57/FFFFFF?text=Our+Story" 
                alt="Furniro workshop" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Values</h2>
            <p className="section-description">
              These core values guide everything we do and shape the way we serve our customers.
            </p>
          </div>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Meet Our Team</h2>
            <p className="section-description">
              The passionate people behind Furniro who make it all possible.
            </p>
          </div>
          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-member">
                <div className="member-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="member-info">
                  <h3 className="member-name">{member.name}</h3>
                  <p className="member-role">{member.role}</p>
                  <p className="member-bio">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">What Our Customers Say</h2>
            <p className="section-description">
              Don't just take our word for it – hear from our satisfied customers.
            </p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-header">
                  <img src={testimonial.image} alt={testimonial.name} className="testimonial-avatar" />
                  <div className="testimonial-info">
                    <h4 className="testimonial-name">{testimonial.name}</h4>
                    <p className="testimonial-location">{testimonial.location}</p>
                    <div className="testimonial-rating">
                      {renderStars(testimonial.rating)}
                    </div>
                  </div>
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Transform Your Space?</h2>
            <p className="cta-description">
              Discover our collection of beautiful, high-quality furniture and create the home of your dreams.
            </p>
            <div className="cta-actions">
              <Link to="/shop" className="btn btn-primary btn-lg">
                Shop Now
              </Link>
              <Link to="/contact" className="btn btn-outline btn-lg">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
