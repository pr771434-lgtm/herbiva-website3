import React, { useState, useEffect } from 'react';
import './App.css';

// SVG Icons for Social Media
const FacebookIcon = () => <svg viewBox="0 0 320 512"><path d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z"/></svg>;
const InstagramIcon = () => <svg viewBox="0 0 448 512"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.9c-41.4 0-75-33.6-75-75s33.6-75 75-75 75 33.6 75 75-33.6 75-75 75zm146.2-194.3c0 14.9-12 26.9-26.9 26.9-14.9 0-26.9-12-26.9-26.9s12-26.9 26.9-26.9c14.9 0 26.9 12 26.9 26.9zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9s-58-34.5-93.9-36.2c-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.5 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2s34.5-58 36.2-93.9c2.1-37 2.1-147.8 0-184.8zM402.5 392.5c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-135.9 9s-106.4 2.6-135.9-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-135.9s-2.6-106.4 9-135.9c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5 9 135.9-9s106.4-2.6 135.9 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 135.9s2.6 106.4-9 135.9z"/></svg>;
const YoutubeIcon = () => <svg viewBox="0 0 576 512"><path d="M549.7 124.1c-6.3-23.7-24.8-42.3-48.3-48.6C458.8 64 288 64 288 64S117.2 64 74.6 75.5c-23.5 6.3-42 24.9-48.3 48.6-11.4 42.9-11.4 132.3-11.4 132.3s0 89.4 11.4 132.3c6.3 23.7 24.8 41.5 48.3 47.8C117.2 448 288 448 288 448s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48.3-47.8 11.4-42.9 11.4-132.3 11.4-132.3s0-89.4-11.4-132.3zm-317.5 213.5V175.2l142.7 81.2-142.7 81.2z"/></svg>;

function App() {
  const [toast, setToast] = useState({ show: false, message: '' });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentView, setCurrentView] = useState('home');

  // Smooth Navigation
  const navigateToSection = (id) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 90;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const showToast = (msg = '✓ Added to Cart!') => {
    setToast({ show: true, message: msg });
    setTimeout(() => setToast({ show: false, message: '' }), 2500);
  };

  // --- Intersection Observer for Fade-in ---
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [currentView]);

  // --- Particle generation for Hero ---
  useEffect(() => {
    const hero = document.getElementById('hero-particles');
    if (!hero) return;
    const particleCount = 10;
    
    const createParticle = (index) => {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.animationDelay = `${index * 0.5 + Math.random() * 2}s`;
      particle.style.animationDuration = `${5 + Math.random() * 4}s`;
      hero.appendChild(particle);
    };

    for (let i = 0; i < particleCount; i++) {
      createParticle(i);
    }
    
    return () => { hero.innerHTML = ''; }; 
  }, [currentView]);

  // --- Working Placeholder Images (Powders & Herbs) ---
  const categories = [
    { name: 'Immunity', img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=400', details: 'Natural defense formulas' },
    { name: 'Energy', img: 'https://images.unsplash.com/photo-1611078813353-83d319aa226b?auto=format&fit=crop&q=80&w=400', details: 'Boost stamina & focus' },
    { name: 'Sleep & Calm', img: 'https://images.unsplash.com/photo-1596647249339-e4e207d3910c?auto=format&fit=crop&q=80&w=400', details: 'Relax nervous system' },
    { name: 'Digestion', img: 'https://images.unsplash.com/photo-1512438248247-f0f1a5a8d786?auto=format&fit=crop&q=80&w=400', details: 'Gut wellness churnas' },
    { name: 'Skin Glow', img: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=400', details: 'Detoxifying powder mixes' }
  ];

  const products = [
    { name: 'Pure Ashwagandha Powder', img: 'https://images.unsplash.com/photo-1615485925820-2f96e4268e3f?auto=format&fit=crop&q=80&w=600', desc: 'Stress relief and sustainable energy booster.' },
    { name: 'Himalayan Tulsi Churna', img: 'https://images.unsplash.com/photo-1582298538104-fe2e74c27f59?auto=format&fit=crop&q=80&w=600', desc: 'Daily immunity powerhouse & hormonal balance.' },
    { name: 'Brahmi Brain Mix', img: 'https://images.unsplash.com/photo-1546552702-861c8cc93051?auto=format&fit=crop&q=80&w=600', desc: 'Enhances focus, memory & mental clarity.' },
    { name: 'Kumkumadi Radiance Churna', img: 'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&q=80&w=600', desc: 'Skin detoxification from within for natural glow.' }
  ];

  const team = [
    { name: 'Rahul Sharma', role: 'Founder & Herbologist', img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400', details: '10+ years in Ayurvedic formulation.' },
    { name: 'Ankit Verma', role: 'Director of Operations', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400', details: 'Ensuring pure and safe sourcing.' }
  ];

  // Duplicating array for seamless auto-scroll
  const duplicatedProducts = [...products, ...products, ...products];

  return (
    <>
      {/* TOAST */}
      <div className={`toast ${toast.show ? 'show' : ''}`} id="toast">
        {toast.message}
      </div>

      {/* HEADER */}
      <header className="site-header">
        <div className="top-bar">
          <span>✉️ info@vanaherbal.com</span>
          <span>📞 +91 9876543210</span>
        </div>
        <nav>
          <div className="logo" onClick={() => {setCurrentView('home'); window.scrollTo(0,0);}}>Vana<span>Herbal</span></div>
          
          <button className="hamburger" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? '✕' : '☰'}
          </button>

          <ul className={`nav-links ${isMobileMenuOpen ? 'mobile-active' : ''}`}>
            <li><a onClick={() => {setCurrentView('home'); navigateToSection('about');}}>About</a></li>
            <li><a onClick={() => {setCurrentView('products'); window.scrollTo(0,0);}}>Products</a></li>
            <li><a onClick={() => {setCurrentView('home'); navigateToSection('categories');}}>Pillars</a></li>
            <li><a onClick={() => navigateToSection('contact')}>Contact</a></li>
            <li>
              <button className="nav-cta" onClick={() => {setCurrentView('products'); window.scrollTo(0,0);}}>Explore Products</button>
            </li>
          </ul>
        </nav>
      </header>

      {/* WHATSAPP FLOAT */}
      <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="whatsapp-float">
        <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zM223.9 413.2c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 334.1l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.2-186.6 184.2zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-15.3 7.4-5.6 6-21.3 20.8-21.3 50.9s21.8 59.3 24.8 63.3c3.1 4.2 43.1 65.8 104.4 92.2 14.6 6.1 26 9.8 35 12.5 14.7 4.7 28.1 4 38.6 2.4 11.7-1.8 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"></path></svg>
      </a>

      {currentView === 'home' ? (
        <main>
          {/* HERO SECTION */}
          <section className="hero" id="home">
            <div className="hero-particles" id="hero-particles"></div>
            <div className="hero-badge">🌿 100% Ayurvedic Formula</div>
            <h1>Pure <span>Nature</span> In Every Scoop</h1>
            <p>Premium Ayurvedic powders, churnas, and herbal formulations crafted for purity, sustainable energy, immunity, and modern wellness standards.</p>
            
            <div className="hero-btns" style={{marginTop: '24px'}}>
              <button className="btn-primary" onClick={() => {setCurrentView('products'); window.scrollTo(0,0);}}>Explore Products 🌿</button>
            </div>
            
            <div className="scroll-indicator">
              <div className="scroll-dot"></div>
              <span style={{ fontSize: '10px', letterSpacing: '1px' }}>SCROLL</span>
            </div>
          </section>

          {/* CATEGORIES SECTION */}
          <section className="ingredients" id="categories">
            <div className="section-tag reveal">Pillars of Health</div>
            <h2 className="section-title reveal">Shop By Wellness Need</h2>
            <p className="section-sub reveal reveal-delay-1">Discover natural solutions tailored to your body's unique requirements.</p>
            <div className="cat-grid">
              {categories.map((cat, i) => (
                <div key={i} className="cat-card reveal" style={{transitionDelay: `${i*0.1}s`}}>
                  <img src={cat.img} alt={cat.name} className="cat-img" />
                  <div className="cat-name">{cat.name}</div>
                  <div className="cat-details">{cat.details}</div>
                </div>
              ))}
            </div>
          </section>

          {/* PRODUCTS SECTION (AUTO-SCROLL) */}
          <section className="products" id="products">
            <div className="section-tag reveal">Curated Collection</div>
            <h2 className="section-title reveal">Premium Herbal Powders</h2>
            
            <div className="products-scroll-container">
              <div className="products-scroll">
                {duplicatedProducts.map((prod, i) => (
                  <div key={i} className="product-card" onClick={() => {setCurrentView('products'); window.scrollTo(0,0);}}>
                    <img src={prod.img} alt={prod.name} className="product-img" />
                    <div className="product-name">{prod.name}</div>
                    <div className="product-desc">{prod.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            <button className="btn-primary reveal" style={{marginTop: '24px'}} onClick={() => {setCurrentView('products'); window.scrollTo(0,0);}}>View Catalog ➜</button>
          </section>

          {/* ABOUT & COMPANY SECTION */}
          <section className="about" id="about">
            <div className="section-tag reveal">About VanaHerbal</div>
            <h2 className="section-title reveal">Rooted In Ayurveda</h2>
            
            <div className="about-images reveal">
               <img src="https://images.unsplash.com/photo-1512438248247-f0f1a5a8d786?auto=format&fit=crop&q=80&w=400" alt="Herbal Processing" className="about-img" />
               <img src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=400" alt="Ayurvedic Powders" className="about-img" />
            </div>

            <p className="section-sub reveal reveal-delay-1" style={{marginTop: '32px', textAlign: 'left', maxWidth: '600px'}}>
              Our herbs are sourced directly from certified organic farms, maintaining full traceability. Every batch undergoes rigorous testing for purity, potency, and heavy metals at NABL-accredited labs, ensuring modern science validates centuries of Ayurvedic wisdom.
            </p>

            {/* TEAM SECTION */}
            <div className="team-grid">
              {team.map((member, i) => (
                <div key={i} className="team-card reveal" style={{transitionDelay: `${i*0.2}s`}}>
                  <img src={member.img} alt={member.name} className="team-img" />
                  <div className="team-name">{member.name}</div>
                  <div className="team-role">{member.role}</div>
                  <div className="team-details">{member.details}</div>
                  <div className="team-social" style={{marginTop: '12px'}}>
                    <a href="#!" className="ts-btn"><FacebookIcon/></a>
                    <a href="#!" className="ts-btn"><InstagramIcon/></a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* VIDEO SECTION */}
          <div className="video-section">
            <div className="video-bg-text">NATURE HEALS</div>
            <div className="play-btn" onClick={() => alert('Purity Process Video coming soon! 🎬')}>
              <div className="play-triangle"></div>
            </div>
            <h2>Purity Is Our Process</h2>
            <p>Watch how we ensure nature's power is packed perfectly for your wellness.</p>
            <button className="btn-outline">Watch Our Journey 🎬</button>
          </div>
        </main>

      ) : (
        /* PRODUCTS VIEW */
        <main className="page-view">
          <div className="page-header reveal">
            <div className="section-tag">Pure Wellness</div>
            <h1 className="section-title">Product Catalog</h1>
            <p className="section-sub">Browse our complete range of 100% natural Ayurvedic formulations.</p>
          </div>
          <div className="grid-layout">
            {products.map((prod, i) => (
              <div key={i} className="product-card reveal" style={{width: '100%'}}>
                <img src={prod.img} alt={prod.name} className="product-img" />
                <div className="product-name">{prod.name}</div>
                <div className="product-desc">{prod.desc}</div>
              </div>
            ))}
          </div>
        </main>
      )}

      {/* FOOTER */}
      <footer className="new-footer" id="contact">
        <div className="f-brand">
          <div className="f-brand-logo" onClick={() => {setCurrentView('home'); window.scrollTo(0,0);}}>Vana<span>Herbal</span></div>
          <p className="f-brand-desc">Trusted healthcare, skincare, and wellness products defined by Ayurvedic purity and modern service experiences.</p>
          <div className="team-social">
            <a href="#!" className="ts-btn"><FacebookIcon/></a>
            <a href="#!" className="ts-btn"><InstagramIcon/></a>
            <a href="#!" className="ts-btn"><YoutubeIcon/></a>
          </div>
        </div>

        <div className="f-grid">
          <div className="f-col">
            <h4>Company</h4>
            <ul>
              <li><a onClick={() => {setCurrentView('home'); window.scrollTo(0,0);}}>Home</a></li>
              <li><a onClick={() => {setCurrentView('products'); window.scrollTo(0,0);}}>Catalog</a></li>
              <li><a onClick={() => {setCurrentView('home'); navigateToSection('about');}}>Our Story</a></li>
            </ul>
          </div>
        </div>

        <div className="f-bottom">
          <span>Pan-India delivery | Free shipping above ₹499</span>
          <span>© 2026 VanaHerbal. Made by Sylekt Us.</span>
        </div>
      </footer>
    </>
  );
}

export default App;