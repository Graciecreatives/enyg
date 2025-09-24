<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target) } })
  }, { threshold: 0.15 })
  document.querySelectorAll('.reveal').forEach(el => io.observe(el))
})
</script>

<template>
  <div>
    <!-- Hero Banner -->
    <section class="hero-banner reveal">
    <div class="hero-overlay">
      <div class="hero-content">
        <h1>About Eny-gma Travels & Tours</h1>
        <p>Building trust through professional, innovative, and customer-focused travel management</p>
      </div>
    </div>
  </section>

  <!-- Our Story Section -->
  <section class="our-story section">
    <div class="container">
      <h2 class="section-title">Our Story</h2>
      <div class="story-content reveal">
        <div class="story-text">
          <p>
            Founded in 2008, Eny-gma Travels & Tours has grown from a small local agency to a recognized leader in the Nigerian travel industry. Our journey began with a simple vision: to make world-class travel accessible to everyone while maintaining the personal touch that sets us apart.
          </p>
          <p>
            Over the past 15+ years, we've achieved significant milestones including IATA accreditation, UFTAA membership, and NANTA certification. We've also become proud partners in the WIN global network, connecting us to over 8,000 agencies worldwide.
          </p>
          <p>
            Today, we serve thousands of satisfied customers annually, from individual travelers seeking unique experiences to corporate clients requiring comprehensive travel management solutions.
          </p>
        </div>
        <div class="story-image">
          <img src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1600" alt="Our team planning travel experiences" />
        </div>
      </div>
    </div>
  </section>

  <!-- Stats Strip -->
  <section class="stats-strip reveal">
    <div class="container">
      <div class="stats-grid">
        <div class="stat">
          <div class="stat-value">15+<span>yrs</span></div>
          <div class="stat-label">Industry Experience</div>
        </div>
        <div class="stat">
          <div class="stat-value">8k+</div>
          <div class="stat-label">Global Partners (WIN)</div>
        </div>
        <div class="stat">
          <div class="stat-value">3k+</div>
          <div class="stat-label">Hotels at Preferred Rates</div>
        </div>
        <div class="stat">
          <div class="stat-value">24/7</div>
          <div class="stat-label">Customer Support</div>
        </div>
      </div>
    </div>
  </section>

  <!-- Mission, Vision & Values -->
  <section class="mission-vision-values section">
    <div class="container">
      <div class="mvv-grid reveal">
        <div class="mvv-card">
          <div class="mvv-icon">🎯</div>
          <h3>Our Mission</h3>
          <p>To provide unforgettable, enjoyable travel experiences with guaranteed services that consistently exceed our clients' expectations, making every journey memorable and stress-free.</p>
        </div>
        <div class="mvv-card">
          <div class="mvv-icon">👁️</div>
          <h3>Our Vision</h3>
          <p>To be the most innovative and creative travel company in Nigeria, recognized globally for our professionalism, high-quality products, and exceptional customer service.</p>
        </div>
        <div class="mvv-card">
          <div class="mvv-icon">💎</div>
          <h3>Our Values</h3>
          <ul>
            <li><strong>Integrity:</strong> Honest and transparent in all our dealings</li>
            <li><strong>Excellence:</strong> Committed to delivering superior service quality</li>
            <li><strong>Teamwork:</strong> Collaborative approach to achieving common goals</li>
            <li><strong>Innovation:</strong> Continuously improving our services and processes</li>
            <li><strong>Customer-First:</strong> Putting our clients' needs at the center of everything we do</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- Leadership Principles -->
  <section class="principles section">
    <div class="container">
      <h2 class="section-title">Leadership Principles</h2>
      <p class="section-subtitle">The standards that guide how we serve our clients and partners.</p>
      <div class="principles-grid reveal">
        <div class="principle-card">
          <h4>Client Obsession</h4>
          <p>We start with the client and work backwards, ensuring outcomes that delight.</p>
        </div>
        <div class="principle-card">
          <h4>Ownership</h4>
          <p>We act on behalf of the entire company beyond our own team or role.</p>
        </div>
        <div class="principle-card">
          <h4>High Standards</h4>
          <p>We relentlessly raise the bar for quality, safety, and professionalism.</p>
        </div>
        <div class="principle-card">
          <h4>Bias for Action</h4>
          <p>We value calculated risk-taking to move fast on behalf of our clients.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Timeline / Process -->
  <section class="timeline-section reveal">
    <div class="container">
      <h2>Our Process</h2>
      <div class="timeline">
        <div class="timeline-item">
          <div class="dot"></div>
          <div class="content">
            <h4>Consultation & Discovery</h4>
            <p>We understand your goals, budget, and preferences to shape the perfect trip.</p>
          </div>
        </div>
        <div class="timeline-item">
          <div class="dot"></div>
          <div class="content">
            <h4>Itinerary Design</h4>
            <p>Our experts curate flight, hotel, and tour options with clear comparisons.</p>
          </div>
        </div>
        <div class="timeline-item">
          <div class="dot"></div>
          <div class="content">
            <h4>Seamless Booking</h4>
            <p>We confirm reservations, process visas, insurance, and ground transport.</p>
          </div>
        </div>
        <div class="timeline-item">
          <div class="dot"></div>
          <div class="content">
            <h4>On-Trip Support</h4>
            <p>Travel with peace of mind backed by our dedicated 24/7 assistance.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Team Section -->
  <section class="team-section section">
    <div class="container">
      <h2>Meet Our Team</h2>
      <p class="team-intro">Our experienced professionals are dedicated to making your travel dreams come true</p>
      <div class="team-grid reveal">
        <div class="team-member">
          <div class="member-photo">
            <img src="https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=600" alt="Grace Egbewale" />
          </div>
          <h4>Grace Egbewale</h4>
          <p class="member-role">Founder & CEO</p>
          <p class="member-bio">With over 15 years in the travel industry, Grace leads our team with passion and expertise in creating exceptional travel experiences.</p>
        </div>
        <div class="team-member">
          <div class="member-photo">
            <img src="https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=600" alt="Sarah Johnson" />
          </div>
          <h4>Sarah Johnson</h4>
          <p class="member-role">Head of Operations</p>
          <p class="member-bio">Sarah ensures every detail of your journey is perfectly coordinated, from booking to return, with meticulous attention to customer satisfaction.</p>
        </div>
        <div class="team-member">
          <div class="member-photo">
            <img src="https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=600" alt="Michael Chen" />
          </div>
          <h4>Michael Chen</h4>
          <p class="member-role">Corporate Travel Specialist</p>
          <p class="member-bio">Michael specializes in corporate travel solutions, helping businesses optimize their travel programs while ensuring cost efficiency.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- What Sets Us Apart -->
  <section class="differentiators reveal">
    <div class="container">
      <h2>What Sets Us Apart</h2>
      <div class="differentiators-content">
        <div class="differentiators-text">
          <p>
            As an independent, owner-managed agency and accredited member of IATA, UFTAA, and NANTA, we combine personal accountability with global reach. Our network connects directly to airline reservation systems, supported by Amadeus and Worldspan technologies, enabling private fares and instant confirmations.
          </p>
          <p>
            Through the WIN global network of 8,000+ agencies, we offer a comprehensive preferred hotel directory and truly international service. This unique combination allows us to provide:
          </p>
          <ul class="differentiators-list">
            <li>Access to 500+ airlines with private and published fares</li>
            <li>Preferred rates at 3,000+ hotels worldwide</li>
            <li>44 car rental brands for ground transportation</li>
            <li>24/7 customer support and emergency assistance</li>
            <li>Personalized service with dedicated travel consultants</li>
          </ul>
        </div>
        <div class="accreditations">
          <h3>Our Accreditations</h3>
          <div class="accreditation-badges">
            <div class="badge">
              <h4>IATA</h4>
              <p>International Air Transport Association</p>
            </div>
            <div class="badge">
              <h4>UFTAA</h4>
              <p>Universal Federation of Travel Agents' Associations</p>
            </div>
            <div class="badge">
              <h4>NANTA</h4>
              <p>National Association of Nigeria Travel Agencies</p>
            </div>
            <div class="badge">
              <h4>WIN</h4>
              <p>Worldwide Independent Network</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA Band -->
  <section class="cta-band-alt">
    <div class="container cta-inner">
      <div class="cta-text">
        <h3>Partner with a trusted travel team</h3>
        <p>From leisure to corporate, we deliver professional service end-to-end.</p>
      </div>
      <RouterLink class="cta-button" to="/contact">Speak to Us</RouterLink>
    </div>
  </section>
  </div>
</template>

<style scoped>
/* Hero Banner */
.hero-banner {
  position: relative;
  background-image: url('https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=1800');
  background-size: cover;
  background-position: center;
  height: 60vh;
  min-height: 400px;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(11,27,43,.65), rgba(11,27,43,.25));
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-content {
  text-align: center;
  max-width: 800px;
  padding: 0 20px;
  z-index: 2;
}

.hero-content h1 {
  font-size: 3rem;
  font-weight: 700;
  margin: 0 0 20px;
  color: white;
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.7), 0 0 20px rgba(0, 0, 0, 0.5);
  filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.3));
}

.hero-content p {
  font-size: 1.2rem;
  color: white;
  text-shadow: 2px 2px 6px rgba(0, 0, 0, 0.7), 0 0 15px rgba(0, 0, 0, 0.5);
  filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.2));
}

/* Container */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Our Story Section */
.our-story {
  padding: 80px 0;
  background: white;
}

/* Reveal */
.reveal { opacity: 0; transform: translateY(16px); transition: opacity .6s ease, transform .6s ease; }
.reveal.visible { opacity: 1; transform: translateY(0); }

/* Stats Strip */
.stats-strip {
  padding: 40px 0;
  background: linear-gradient(135deg, #003366, #004080);
  color: white;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.stat {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 12px;
  padding: 24px 16px;
  text-align: center;
}

.stat-value {
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: 0.5px;
}

.stat-value span {
  font-size: 1rem;
  margin-left: 4px;
  opacity: 0.9;
}

.stat-label {
  margin-top: 6px;
  font-weight: 600;
  opacity: 0.9;
}

.our-story h2 {
  text-align: center;
  font-size: 2.5rem;
  color: #003366;
  margin-bottom: 50px;
  font-weight: 700;
}

.story-content {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 50px;
  align-items: center;
}

.story-text p {
  font-size: 1.1rem;
  line-height: 1.8;
  color: #555;
  margin-bottom: 20px;
}

.story-image img {
  width: 100%;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

/* Mission, Vision & Values */
.mission-vision-values {
  padding: 80px 0;
  background: linear-gradient(135deg, #f8f9fa, #e6f7ff);
}

.mvv-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 40px;
}

.mvv-card {
  background: white;
  padding: 40px 30px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.mvv-card:hover {
  transform: translateY(-5px);
}

.mvv-icon {
  font-size: 3rem;
  margin-bottom: 20px;
}

.mvv-card h3 {
  color: #003366;
  font-size: 1.5rem;
  margin-bottom: 20px;
  font-weight: 600;
}

.mvv-card p {
  color: #666;
  line-height: 1.6;
  margin-bottom: 15px;
}

.mvv-card ul {
  text-align: left;
  padding-left: 20px;
}

.mvv-card li {
  color: #555;
  line-height: 1.6;
  margin-bottom: 10px;
}

/* Leadership Principles */
.principles { background: #ffffff; }
.principles-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; }
.principle-card { background: #fff; border: 2px solid #f0f0f0; border-radius: 12px; padding: 20px; box-shadow: 0 6px 18px rgba(0,0,0,0.06); }
.principle-card h4 { margin: 0 0 8px; color: #003366; }
.principle-card p { margin: 0; color: #666; }

/* Team Section */
.team-section {
  padding: 80px 0;
  background: white;
}

.team-section h2 {
  text-align: center;
  font-size: 2.5rem;
  color: #003366;
  margin-bottom: 20px;
  font-weight: 700;
}

.team-intro {
  text-align: center;
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 50px;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 40px;
}

.team-member {
  text-align: center;
  background: white;
  padding: 30px 20px;
  border-radius: 12px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.team-member:hover {
  transform: translateY(-5px);
}

.member-photo {
  margin-bottom: 20px;
}

.member-photo img {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #F58220;
}

.team-member h4 {
  color: #003366;
  font-size: 1.3rem;
  margin-bottom: 5px;
  font-weight: 600;
}

.member-role {
  color: #F58220;
  font-weight: 600;
  margin-bottom: 15px;
}

.member-bio {
  color: #666;
  line-height: 1.6;
  font-size: 0.95rem;
}

/* Differentiators Section */
.differentiators {
  padding: 80px 0;
  background: linear-gradient(135deg, #e6f7ff, #f0f8ff);
}

/* Timeline */
.timeline-section { padding: 80px 0; background: #ffffff; }
.timeline-section h2 { text-align: center; font-size: 2.5rem; color: #003366; margin-bottom: 40px; font-weight: 700; }
.timeline { position: relative; margin: 0 auto; max-width: 900px; }
.timeline:before { content: ''; position: absolute; left: 50%; top: 0; bottom: 0; width: 2px; background: #e6e6e6; transform: translateX(-50%); }
.timeline-item { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin-bottom: 30px; }
.timeline-item .dot { position: absolute; left: 50%; top: 12px; transform: translate(-50%, 0); width: 14px; height: 14px; border-radius: 50%; background: #F58220; box-shadow: 0 0 0 6px rgba(245, 130, 32, 0.15); }
.timeline-item .content { background: #fff; border: 2px solid #f0f0f0; border-radius: 12px; padding: 20px; box-shadow: 0 5px 15px rgba(0,0,0,0.06); }
.timeline-item:nth-child(odd) .content { grid-column: 1; }
.timeline-item:nth-child(even) .content { grid-column: 2; }
@media (max-width: 768px) {
  .timeline:before { left: 10px; transform: none; }
  .timeline-item { grid-template-columns: 1fr; padding-left: 26px; }
  .timeline-item .dot { left: 10px; }
  .timeline-item .content { grid-column: 1; }
}

.differentiators h2 {
  text-align: center;
  font-size: 2.5rem;
  color: #003366;
  margin-bottom: 50px;
  font-weight: 700;
}

.differentiators-content {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 50px;
  align-items: start;
}

.differentiators-text p {
  font-size: 1.1rem;
  line-height: 1.8;
  color: #555;
  margin-bottom: 20px;
}

.differentiators-list {
  padding-left: 20px;
  margin-top: 20px;
}

.differentiators-list li {
  color: #555;
  line-height: 1.6;
  margin-bottom: 10px;
  font-size: 1.05rem;
}

.accreditations h3 {
  color: #003366;
  font-size: 1.5rem;
  margin-bottom: 30px;
  font-weight: 600;
}

.accreditation-badges {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.badge {
  background: white;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
  border: 2px solid #F58220;
}

.badge h4 {
  color: #003366;
  font-size: 1.2rem;
  margin-bottom: 10px;
  font-weight: 700;
}

.badge p {
  color: #666;
  font-size: 0.9rem;
  line-height: 1.4;
}

/* CTA Band */
.cta-band-alt { background: linear-gradient(135deg, #003366, #004080); color: white; padding: 40px 0; }
.cta-inner { display: flex; align-items: center; justify-content: space-between; gap: 20px; }
.cta-text h3 { margin: 0 0 6px; font-weight: 800; }
.cta-text p { margin: 0; color: rgba(255,255,255,0.9); }
.cta-band-alt .cta-button { background: #F58220; color: white; padding: 12px 22px; border-radius: 8px; text-decoration: none; font-weight: 700; transition: all 0.3s ease; }
.cta-band-alt .cta-button:hover { background: #e6731a; transform: translateY(-2px); }

/* Responsive Design */
@media (max-width: 768px) {
  .hero-content h1 {
    font-size: 2.2rem;
  }

  .our-story h2,
  .team-section h2,
  .differentiators h2 {
    font-size: 2rem;
  }

  .story-content,
  .differentiators-content {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .mvv-grid {
    grid-template-columns: 1fr;
  }

  .team-grid {
    grid-template-columns: 1fr;
  }

  .accreditation-badges {
    grid-template-columns: 1fr;
  }

  .cta-inner { flex-direction: column; text-align: center; }
}

@media (max-width: 480px) {
  .hero-content h1 {
    font-size: 1.8rem;
  }

  .mvv-card,
  .team-member {
    padding: 20px 15px;
  }
}
</style>



