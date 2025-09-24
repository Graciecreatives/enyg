<script setup>
import { ref, onMounted } from 'vue'

const currentTestimonial = ref(0)
const testimonials = ref([
  { name: "Sarah Johnson", location: "Lagos, Nigeria", text: "Eny-gma Travels made our honeymoon absolutely perfect! Their attention to detail and personalized service exceeded our expectations.", rating: 5 },
  { name: "Michael Chen", location: "Abuja, Nigeria", text: "Professional, reliable, and always available. They've been handling our corporate travel for 3 years now.", rating: 5 },
  { name: "Aisha Okafor", location: "Port Harcourt, Nigeria", text: "The desert safari tour was incredible! Everything was perfectly organized from start to finish.", rating: 5 }
])

onMounted(() => {
  setInterval(() => { currentTestimonial.value = (currentTestimonial.value + 1) % testimonials.value.length }, 5000)
  const observer = new IntersectionObserver((entries) => { entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target) } }) }, { threshold: 0.15 })
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
})
</script>

<template>
  <div>
  <!-- Hero Section -->
  <section class="hero reveal">
    <div class="hero-overlay">
      <div class="hero-content">
        <h1>Corporate Travel, Curated Luxury</h1>
        <p>Premium itineraries, executive support, and trusted global partners</p>
        <RouterLink class="cta-button" to="/services">Plan Your Trip</RouterLink>
      </div>
    </div>
  </section>

  <!-- Trust Bar -->
  <section class="trustbar">
    <div class="container trustbar-inner reveal">
      <span class="trust">Trusted by executives and families across Nigeria</span>
      <div class="logos">
        <span class="logo">IATA</span>
        <span class="logo">UFTAA</span>
        <span class="logo">NANTA</span>
        <span class="logo">WIN</span>
      </div>
    </div>
  </section>

  <!-- Features Section -->
  <section class="features-section section">
    <div class="container">
      <h2 class="section-title">Our Key Services</h2>
      <p class="section-subtitle">Everything you need—from flights and hotels to visas and curated tours.</p>
      <div class="features-grid reveal">
        <div class="feature-card">
          <div class="feature-thumb"><img src="https://images.unsplash.com/photo-1474302770737-173ee21bab63?q=80&w=800" alt="Flight Booking" /></div>
          <h3>Flight Booking</h3>
          <p>Access to 500+ airlines with competitive private fares and instant confirmations</p>
        </div>
        <div class="feature-card">
          <div class="feature-thumb"><img src="https://images.unsplash.com/photo-1501117716987-c8e0082e9533?q=80&w=800" alt="Hotel Reservations" /></div>
          <h3>Hotel Reservations</h3>
          <p>3000+ hotels worldwide with preferred rates through our global network</p>
        </div>
        <div class="feature-card">
          <div class="feature-thumb"><img src="https://images.unsplash.com/photo-1518544801976-3e159e50e5bb?q=80&w=800" alt="Custom Tours" /></div>
          <h3>Custom Tours</h3>
          <p>Personalized itineraries for families, couples, and corporate groups</p>
        </div>
        <div class="feature-card">
          <div class="feature-thumb"><img src="https://images.unsplash.com/photo-1511910849309-0dffb6f1806d?q=80&w=800" alt="Travel Insurance" /></div>
          <h3>Travel Insurance</h3>
          <p>Comprehensive coverage for your peace of mind during every journey</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Why Choose Us (Revamped) -->
  <section class="why-choose section">
    <div class="container">
      <div class="why-grid reveal">
        <div class="why-images">
          <img class="img-large" src="https://images.unsplash.com/photo-1558980664-10b2d3b1730d?q=80&w=1200" alt="Business class cabin" />
          <div class="img-stack">
            <img src="https://images.unsplash.com/photo-1502920917128-1aa500764b8a?q=80&w=800" alt="City skyline" />
            <img src="https://images.unsplash.com/photo-1494475673543-6a6a27143b22?q=80&w=800" alt="Wine country" />
          </div>
        </div>
        <div class="why-copy">
          <h2 class="section-title">Why Choose Eny‑gma</h2>
          <p class="section-subtitle">Accredited, experienced, and globally connected to deliver seamless journeys.</p>
          <ul class="why-list">
            <li>
              <span class="bullet">✓</span>
              <div>
                <strong>Accredited Reliability</strong>
                <p>IATA, UFTAA, and NANTA certifications with 15+ years of service.</p>
              </div>
            </li>
            <li>
              <span class="bullet">✓</span>
              <div>
                <strong>Global Network</strong>
                <p>WIN network access to 8,000+ partners and 3,000+ preferred hotels.</p>
              </div>
            </li>
            <li>
              <span class="bullet">✓</span>
              <div>
                <strong>Executive‑Level Support</strong>
                <p>24/7 assistance, flexible payments, and private fares for savings.</p>
              </div>
            </li>
            <li>
              <span class="bullet">✓</span>
              <div>
                <strong>Tailored Experiences</strong>
                <p>Custom itineraries for families, honeymoons, and corporate travel.</p>
              </div>
            </li>
          </ul>
          <RouterLink class="cta-button" to="/contact">Talk to an Expert</RouterLink>
        </div>
      </div>
    </div>
  </section>

  <!-- Popular Destinations -->
  <section class="destinations section">
    <div class="container">
      <h2 class="section-title">Popular Destinations</h2>
      <p class="section-subtitle">Handpicked places our travelers love right now.</p>
      <div class="destinations-grid reveal">
        <div class="destination-card">
          <img src="https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?q=80&w=1200" alt="Santorini, Greece" />
          <div class="destination-content">
            <h4>Santorini, Greece</h4>
            <p>Cliffside sunsets and luxury cave suites</p>
          </div>
        </div>
        <div class="destination-card">
          <img src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200" alt="Dubai, UAE" />
          <div class="destination-content">
            <h4>Dubai, UAE</h4>
            <p>Skylines, desert safaris, and fine dining</p>
          </div>
        </div>
        <div class="destination-card">
          <img src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad?q=80&w=1200" alt="Maldives" />
          <div class="destination-content">
            <h4>Maldives</h4>
            <p>Overwater villas and private lagoons</p>
          </div>
        </div>
        <div class="destination-card">
          <img src="https://images.unsplash.com/photo-1494475673543-6a6a27143b22?q=80&w=1200" alt="Cape Town" />
          <div class="destination-content">
            <h4>Cape Town, South Africa</h4>
            <p>Table Mountain views and vineyards</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Remaining sections stay as updated earlier -->
  <section class="process-section reveal">
    <div class="container">
      <h2>How It Works</h2>
      <div class="process-grid">
        <div class="process-step"><div class="step-icon">📝</div><h4>1. Tell Us Your Plan</h4><p>Share your dates, destinations and preferences for a tailored quote.</p></div>
        <div class="process-step"><div class="step-icon">🎯</div><h4>2. Get Curated Options</h4><p>We send flight, hotel and tour options at the best available rates.</p></div>
        <div class="process-step"><div class="step-icon">💳</div><h4>3. Confirm & Book</h4><p>Secure your booking with flexible payments and instant confirmations.</p></div>
        <div class="process-step"><div class="step-icon">🌍</div><h4>4. Enjoy Your Trip</h4><p>Travel with confidence backed by our 24/7 support anywhere you go.</p></div>
      </div>
    </div>
  </section>

  <section class="counters-section reveal"><div class="container"><div class="counters-grid"><div class="counter"><div class="counter-value">15+<span>yrs</span></div><div class="counter-label">Experience</div></div><div class="counter"><div class="counter-value">8k+</div><div class="counter-label">Global Partners</div></div><div class="counter"><div class="counter-value">3k+</div><div class="counter-label">Preferred Hotels</div></div><div class="counter"><div class="counter-value">98%</div><div class="counter-label">Client Satisfaction</div></div></div></div></section>

  <section class="partners-section reveal"><div class="container"><div class="partners-strip"><span class="partner">IATA</span><span class="partner">UFTAA</span><span class="partner">NANTA</span><span class="partner">WIN</span><span class="partner">Amadeus</span><span class="partner">Worldspan</span></div></div></section>

  <section class="faq-preview reveal"><div class="container"><div class="faq-inner"><div class="faq-copy"><h3>Have questions about planning your trip?</h3><p>From visas to insurance, our experts are here to help anytime.</p></div><RouterLink class="cta-button" to="/contact">See FAQs</RouterLink></div></div></section>

  <section class="testimonials-section reveal"><div class="container"><h2>What Our Clients Say</h2><div class="testimonial-carousel"><div class="testimonial-card"><div class="stars"><span v-for="i in testimonials[currentTestimonial].rating" :key="i">★</span></div><p class="testimonial-text">"{{ testimonials[currentTestimonial].text }}"</p><div class="testimonial-author"><strong>{{ testimonials[currentTestimonial].name }}</strong><span>{{ testimonials[currentTestimonial].location }}</span></div></div><div class="testimonial-dots"><button v-for="(testimonial, index) in testimonials" :key="index" :class="['dot', { active: index === currentTestimonial }]" @click="currentTestimonial = index"></button></div></div></div></section>

  <section class="newsletter section"><div class="container"><div class="newsletter-card reveal"><div class="newsletter-copy"><h3>Get travel deals and inspiration</h3><p>Join our newsletter for handpicked offers and trip ideas.</p></div><form class="newsletter-form" @submit.prevent><input type="email" placeholder="Enter your email" required /><button type="submit">Subscribe</button></form></div></div></section>

  <section class="cta-section reveal"><div class="container"><h3>Ready to Plan Your Next Adventure?</h3><p>Contact us today for a personalized travel consultation</p><RouterLink class="cta-button" to="/contact">Get Started</RouterLink></div></section>
  </div>
</template>

<style scoped>
/* Hero Section */
.hero { position: relative; background-image: url('https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=1800'); background-size: cover; background-position: center; height: 68vh; min-height: 520px; color: white; display: flex; align-items: center; justify-content: center; }
.hero-overlay { position: absolute; inset: 0; background: linear-gradient(135deg, rgba(11, 27, 43, 0.7), rgba(11, 27, 43, 0.25)); display: flex; align-items: center; justify-content: center; }
.hero-content { text-align: center; max-width: 760px; padding: 0 20px; z-index: 2; }
.hero h1 { font-size: 3.1rem; font-weight: 800; margin: 0 0 14px; letter-spacing: -0.02em; }
.hero p { font-size: 1.12rem; margin: 0 0 24px; color: rgba(255,255,255,0.96); }

.cta-button { display: inline-block; background: var(--accent-orange); color: white; padding: 14px 26px; border-radius: 10px; text-decoration: none; font-weight: 800; font-size: 1.05rem; transition: all 0.2s ease; box-shadow: 0 6px 18px var(--shadow-orange); }
.cta-button:hover { background: var(--accent-orange-dark); transform: translateY(-1px); }

/* Trust Bar */
.trustbar { background: #ffffff; padding: 18px 0; border-bottom: 1px solid var(--border-light); }
.trustbar-inner { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.trust { color: var(--text-secondary); font-weight: 700; letter-spacing: .2px; }
.trustbar .logos { display: flex; gap: 10px; flex-wrap: wrap; }
.trustbar .logo { color: #0f172a; opacity: 0.6; border: 1px solid var(--border-light); padding: 6px 10px; border-radius: 8px; font-weight: 800; }

/* Features Section */
.features-section { padding: 80px 0; background: linear-gradient(135deg, #f8f9fa, #e6f7ff); }

.container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }

.features-section h2 { text-align: center; font-size: 2.5rem; color: #003366; margin-bottom: 10px; font-weight: 700; }

.features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 30px; margin-top: 30px; }

.feature-card { background: white; padding: 28px 20px; border-radius: 12px; text-align: center; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06); transition: transform 0.2s ease, box-shadow 0.2s ease; }
.feature-card:hover { transform: translateY(-3px); box-shadow: 0 12px 28px rgba(0, 0, 0, 0.1); }

.feature-icon { font-size: 2.6rem; margin-bottom: 16px; }
.feature-card h3 { color: #0f172a; font-size: 1.2rem; margin-bottom: 10px; font-weight: 700; letter-spacing: .2px; }
.feature-card p { color: #5b6775; line-height: 1.6; }

/* Why Choose Us (Revamped) */
.why-choose { background: linear-gradient(180deg, var(--brand-grad-top), var(--brand-grad-bottom)); }
.why-grid { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 36px; align-items: center; }
.why-images { display: grid; grid-template-columns: 1fr; gap: 12px; }
.img-large { width: 100%; height: 320px; object-fit: cover; border-radius: 12px; box-shadow: 0 10px 26px var(--shadow-light); }
.img-stack { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.img-stack img { width: 100%; height: 140px; object-fit: cover; border-radius: 12px; box-shadow: 0 8px 22px var(--shadow-light); }
.why-copy .why-list { list-style: none; padding: 0; display: grid; gap: 12px; margin: 18px 0 22px; }
.why-copy .why-list li { display: grid; grid-template-columns: 26px 1fr; gap: 12px; background: #fff; border: 1px solid var(--border-light); border-radius: 10px; padding: 12px 14px; box-shadow: 0 6px 18px var(--shadow-light); }
.why-copy .bullet { color: var(--accent-orange); font-weight: 800; font-size: 1.1rem; text-align: center; }

/* Popular Destinations */
.destinations { background: #ffffff; }
.destinations-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 24px; }
.destination-card { position: relative; overflow: hidden; border-radius: 12px; box-shadow: 0 8px 24px rgba(0,0,0,0.08); background: #fff; transition: transform .2s ease; }
.destination-card:hover { transform: translateY(-2px); }
.destination-card img { width: 100%; height: 200px; object-fit: cover; transition: transform .3s ease; }
.destination-card:hover img { transform: scale(1.03); }
.destination-content { padding: 14px 16px; }
.destination-content h4 { margin: 0 0 6px; color: #0f172a; }
.destination-content p { margin: 0; color: #64748b; }

/* Process Section */
.process-section { padding: 70px 0; background: #ffffff; }
.process-section h2 { text-align: center; font-size: 2.5rem; color: #003366; margin-bottom: 40px; font-weight: 700; }
.process-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 24px; }
.process-step { background: #ffffff; border: 1px solid #eef0f3; border-radius: 12px; padding: 22px; text-align: center; transition: all 0.2s ease; box-shadow: 0 6px 20px rgba(0,0,0,0.05); }
.process-step:hover { transform: translateY(-3px); box-shadow: 0 10px 24px rgba(0,0,0,0.08); border-color: #f3c39f; }
.step-icon { font-size: 1.8rem; background: #F58220; color: #fff; width: 44px; height: 44px; border-radius: 10px; display: flex; align-items: center; justify-content: center; margin: 0 auto 10px; }
.process-step h4 { color: #0f172a; margin-bottom: 6px; font-weight: 800; letter-spacing: .1px; }
.process-step p { color: #5b6775; }

/* Counters */
.counters-section { padding: 50px 0; background: linear-gradient(135deg, #003366, #004080); color: #fff; }
.counters-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.counter { text-align: center; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.15); border-radius: 12px; padding: 20px 12px; }
.counter-value { font-size: 2rem; font-weight: 900; letter-spacing: .3px; }
.counter-value span { font-size: 1rem; margin-left: 4px; opacity: 0.9; }
.counter-label { margin-top: 6px; font-weight: 700; opacity: 0.95; letter-spacing: .2px; }

/* Partners */
.partners-section { padding: 30px 0; background: #f8f9fa; }
.partners-strip { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }
.partner { border: 1px solid #e6e6e6; padding: 8px 14px; border-radius: 8px; color: #0f172a; background: #fff; font-weight: 800; letter-spacing: .2px; }

/* FAQ Preview */
.faq-preview { padding: 50px 0; background: linear-gradient(135deg, #e6f7ff, #f0f8ff); }
.faq-inner { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.faq-copy h3 { margin: 0 0 6px; font-weight: 900; color: #0f172a; letter-spacing: -.2px; }
.faq-copy p { margin: 0; color: #5b6775; }
.faq-preview .cta-button { background: #F58220; color: #fff; padding: 12px 22px; border-radius: 8px; text-decoration: none; font-weight: 800; }
.faq-preview .cta-button:hover { background: #e6731a; transform: translateY(-1px); }

/* Testimonials Section */
.testimonials-section { padding: 80px 0; background: #ffffff; }
.testimonials-section h2 { text-align: center; font-size: 2.4rem; color: #0f172a; margin-bottom: 36px; font-weight: 900; letter-spacing: -.3px; }
.testimonial-carousel { max-width: 800px; margin: 0 auto; text-align: center; }
.testimonial-card { background: white; padding: 34px 26px; border-radius: 12px; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06); margin-bottom: 24px; }
.stars { color: #F58220; font-size: 1.4rem; margin-bottom: 14px; }
.testimonial-text { font-size: 1.1rem; color: #374151; line-height: 1.65; margin-bottom: 18px; font-style: italic; }
.testimonial-author strong { color: #0f172a; font-size: 1.05rem; display: block; margin-bottom: 4px; font-weight: 800; }
.testimonial-author span { color: #6b7280; font-size: 0.95rem; }
.testimonial-dots { display: flex; justify-content: center; gap: 8px; }
.dot { width: 10px; height: 10px; border-radius: 50%; border: none; background: #cbd5e1; cursor: pointer; transition: background 0.2s ease; }
.dot.active { background: #F58220; }

/* Newsletter CTA */
.newsletter { background: #ffffff; }
.newsletter-card { display: flex; align-items: center; justify-content: space-between; gap: 16px; background: linear-gradient(135deg, #003366, #004080); color: #fff; padding: 24px; border-radius: 12px; box-shadow: 0 10px 28px rgba(0,0,0,0.12); flex-wrap: wrap; }
.newsletter-copy h3 { margin: 0 0 6px; font-weight: 900; letter-spacing: -.2px; }
.newsletter-copy p { margin: 0; color: rgba(255,255,255,0.95); }
.newsletter-form { display: flex; gap: 10px; flex-wrap: wrap; }
.newsletter-form input { flex: 1 1 260px; border-radius: 8px; border: 1px solid #e2e8f0; padding: 12px 14px; }
.newsletter-form button { background: #F58220; color: #fff; border-radius: 8px; padding: 12px 18px; font-weight: 800; }
.newsletter-form button:hover { background: #e6731a; }

/* CTA Section */
.cta-section { padding: 80px 0; background: #003366; color: white; text-align: center; }
.cta-section h3 { font-size: 2.3rem; margin-bottom: 18px; font-weight: 900; letter-spacing: -.3px; }
.cta-section p { font-size: 1.1rem; margin-bottom: 24px; opacity: 0.95; }

/* Reveal helper */
.reveal { opacity: 0; transform: translateY(16px); transition: opacity .6s ease, transform .6s ease; }
.reveal.visible { opacity: 1; transform: translateY(0); }

/* Responsive Design */
@media (max-width: 768px) {
  .hero h1 { font-size: 2.3rem; }
  .hero p { font-size: 1.05rem; }
  .features-section h2, .why-choose-us h2, .testimonials-section h2 { font-size: 2rem; }
  .cta-section h3 { font-size: 2rem; }
  .benefits-grid { grid-template-columns: 1fr; }
  .benefit-item { flex-direction: column; text-align: center; }
  .counters-grid { grid-template-columns: 1fr 1fr; }
  .faq-inner { flex-direction: column; text-align: center; }
  .newsletter-card { align-items: stretch; }
  .why-grid { grid-template-columns: 1fr; }
  .img-large { height: 220px; }
}

@media (max-width: 480px) {
  .hero h1 { font-size: 1.9rem; }
  .features-grid { grid-template-columns: 1fr; }
}
</style>



