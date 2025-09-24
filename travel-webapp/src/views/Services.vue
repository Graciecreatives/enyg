<script setup>
import { ref, computed, onMounted } from 'vue'

const services = ref([
  {
    id: 1,
    title: "Flight Booking & Ticketing",
    description: "Access to 500+ airlines with competitive private fares, instant confirmations, and 24/7 support for all your travel needs.",
    icon: 'plane',
    price: "From ₦50,000",
    features: ["Private & Published Fares", "Instant Confirmations", "24/7 Support", "Multi-City Bookings"],
    popular: false,
    category: 'Flights'
  },
  {
    id: 2,
    title: "Hotel Reservations",
    description: "3000+ hotels worldwide with preferred rates through our global network. From budget to luxury accommodations.",
    icon: 'hotel',
    price: "From ₦15,000/night",
    features: ["Global Inventory", "Preferred Rates", "Instant Booking", "Free Cancellation"],
    popular: true,
    category: 'Hotels'
  },
  {
    id: 3,
    title: "Custom Tours & Packages",
    description: "Personalized itineraries for families, couples, and groups. Adventure, cultural, honeymoon, and business tours.",
    icon: 'map',
    price: "From ₦200,000",
    features: ["Personalized Itineraries", "Expert Guides", "All-Inclusive", "Flexible Dates"],
    popular: false,
    category: 'Tours'
  },
  {
    id: 4,
    title: "Travel Insurance",
    description: "Comprehensive coverage for medical emergencies, trip cancellations, and lost luggage protection.",
    icon: 'shield',
    price: "From ₦5,000",
    features: ["Medical Coverage", "Trip Cancellation", "Baggage Protection", "24/7 Emergency"],
    popular: false,
    category: 'Protection'
  },
  {
    id: 5,
    title: "Visa Services",
    description: "Complete visa processing assistance with documentation guidance and application support for all destinations.",
    icon: 'document',
    price: "From ₦25,000",
    features: ["Documentation Help", "Application Support", "Fast Processing", "Success Guarantee"],
    popular: false,
    category: 'Visas'
  },
  {
    id: 6,
    title: "Airport Transfers",
    description: "Reliable ground transportation with professional drivers and comfortable vehicles for all group sizes.",
    icon: 'car',
    price: "From ₦8,000",
    features: ["Professional Drivers", "Comfortable Vehicles", "Meet & Greet", "Flight Tracking"],
    popular: false,
    category: 'Transport'
  },
  {
    id: 7,
    title: "Group Travel",
    description: "End-to-end coordination for corporate groups, family reunions, and special events with dedicated support.",
    icon: 'users',
    price: "Custom Quote",
    features: ["Dedicated Coordinator", "Group Discounts", "Custom Itineraries", "Onsite Support"],
    popular: false,
    category: 'Groups'
  },
  {
    id: 8,
    title: "Corporate Travel",
    description: "Complete business travel management with policy design, reporting, and cost optimization solutions.",
    icon: 'briefcase',
    price: "Custom Quote",
    features: ["Travel Policy Design", "Monthly Reporting", "Cost Optimization", "Dedicated Account Manager"],
    popular: false,
    category: 'Corporate'
  }
])

const iconMap = {
  plane: '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M21.48 13.36l-8.99-2.57 3.57-7.21c.23-.46.02-1.02-.45-1.25-.3-.15-.66-.14-.95.04L3.35 8.26c-.48.3-.63.93-.33 1.42.12.19.3.34.5.42l7.41 3.03-3.2 5.35-2.17-.53c-.33-.08-.67.12-.75.45-.02.08-.02.16 0 .24l.66 2.64c.09.36.46.58.82.49.06-.02.12-.04.17-.08l1.93-1.36 4.98 1.25c.28.07.56-.08.68-.34l3.41-7.07 3.64.95c.5.13 1.01-.17 1.14-.67.1-.39-.09-.8-.48-.94z"/></svg>',
  hotel: '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M3 12V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v7h4v7h-2v-2H5v2H3v-7h0zm2 0h8V5H5v7zm2-5h2v2H7V7zm4 0h2v2h-2V7z"/></svg>',
  map: '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M9.5 3l-5 2v16l5-2 5 2 5-2V3l-5 2-5-2zm5 4l3-1v12l-3 1V7zm-2 12l-3-1V6l3 1v12zM6.5 6l3-1v12l-3 1V6z"/></svg>',
  shield: '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l7 4v6c0 5-3.5 9.74-7 10-3.5-.26-7-5-7-10V6l7-4z"/></svg>',
  document: '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M6 2h7l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm7 1.5V8h4.5L13 3.5zM8 12h8v2H8v-2zm0 4h8v2H8v-2z"/></svg>',
  car: '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11v6a1 1 0 0 1-1 1h-1a2 2 0 1 1-4 0H11a2 2 0 1 1-4 0H6a1 1 0 0 1-1-1v-6h0zm2.1-4l-1 3h11.8l-1-3a1 1 0 0 0-1-.7H8.1a1 1 0 0 0-1 .7z"/></svg>',
  users: '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 3-1.57 3-3.5S17.66 4 16 4s-3 1.57-3 3.5S14.34 11 16 11zM8 11c1.66 0 3-1.57 3-3.5S9.66 4 8 4 5 5.57 5 7.5 6.34 11 8 11zm0 2c-2.33 0-7 1.17-7 3.5V20h14v-3.5C15 14.17 10.33 13 8 13zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V20h6v-3.5c0-2.33-4.67-3.5-7-3.5z"/></svg>',
  briefcase: '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M9 3h6a2 2 0 0 1 2 2v2h3a2 2 0 0 1 2 2v3H2V9a2 2 0 0 1 2-2h3V5a2 2 0 0 1 2-2zm1 2v2h4V5h-4zM2 13h22v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/></svg>'
}

const categories = ['All','Flights','Hotels','Tours','Protection','Visas','Transport','Groups','Corporate']
const activeCategory = ref('All')
const filteredServices = computed(() => activeCategory.value === 'All' ? services.value : services.value.filter(s => s.category === activeCategory.value))

const specialDeals = ref([
  {
    title: "Early Bird Special",
    description: "Book 60 days in advance and save up to 20% on international flights",
    discount: "20% OFF",
    validUntil: "Valid until Dec 31, 2024"
  },
  {
    title: "Family Package Deal",
    description: "Kids under 12 travel free on selected family vacation packages",
    discount: "FREE",
    validUntil: "Valid until Mar 31, 2025"
  },
  {
    title: "Honeymoon Special",
    description: "Complimentary room upgrade and romantic dinner for honeymooners",
    discount: "UPGRADE",
    validUntil: "Valid until Dec 31, 2024"
  }
])

const faqs = ref([
  { q: 'Do you offer installment payment plans?', a: 'Yes, we offer flexible payment options for select packages and services. Ask our consultants for eligibility.' },
  { q: 'Can you handle last-minute travel?', a: 'We can assist with urgent travel within 24-48 hours, subject to availability and airline rules.' },
  { q: 'Do you support corporate travel policies?', a: 'We design and enforce corporate travel policies, with monthly reporting and cost optimization.' },
])

const activeFaq = ref(null)
function toggleFaq(i){ activeFaq.value = activeFaq.value === i ? null : i }

onMounted(() => {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target) } })
  }, { threshold: 0.15 })
  document.querySelectorAll('.reveal').forEach(el => io.observe(el))
})
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="hero-section reveal">
    <div class="hero-overlay">
      <div class="hero-content">
        <h1>Our Services & Travel Packages</h1>
        <p>Comprehensive travel solutions designed to make your journey unforgettable</p>
      </div>
    </div>
  </section>

  <!-- Special Deals Section -->
  <section class="special-deals section">
    <div class="container">
      <h2 class="section-title">Special Deals & Offers</h2>
      <div class="deals-grid reveal">
        <div v-for="deal in specialDeals" :key="deal.title" class="deal-card">
          <div class="deal-badge">{{ deal.discount }}</div>
          <h3>{{ deal.title }}</h3>
          <p>{{ deal.description }}</p>
          <span class="deal-valid">{{ deal.validUntil }}</span>
        </div>
      </div>
    </div>
  </section>

  <!-- Categories Filter -->
  <section class="category-filter">
    <div class="container">
      <div class="filter-strip reveal">
        <button
          v-for="cat in categories"
          :key="cat"
          :class="['filter-chip', { active: activeCategory === cat }]"
          @click="activeCategory = cat"
        >{{ cat }}</button>
      </div>
    </div>
  </section>

  <!-- Services Section -->
  <section class="services-section">
    <div class="container">
      <h2>Our Travel Services</h2>
      <p class="services-intro">Choose from our comprehensive range of travel services, each designed to provide exceptional value and unforgettable experiences.</p>

      <div class="services-grid reveal">
        <div v-for="service in filteredServices" :key="service.id" class="service-card" :class="{ popular: service.popular }">
          <div v-if="service.popular" class="popular-badge">Most Popular</div>
          <div class="service-icon" v-html="iconMap[service.icon]"></div>
          <h3>{{ service.title }}</h3>
          <p class="service-description">{{ service.description }}</p>
          <div class="service-price">{{ service.price }}</div>
          <ul class="service-features">
            <li v-for="feature in service.features" :key="feature">{{ feature }}</li>
          </ul>
          <button class="service-cta">Learn More</button>
        </div>
      </div>
    </div>
  </section>

  <!-- Process Strip -->
  <section class="process-strip">
    <div class="container">
      <div class="strip-grid reveal">
        <div class="strip-item"><span class="badge">1</span><strong>Consult</strong><span>Share your goals and budget</span></div>
        <div class="strip-item"><span class="badge">2</span><strong>Curate</strong><span>We present tailored options</span></div>
        <div class="strip-item"><span class="badge">3</span><strong>Confirm</strong><span>Lock in your itinerary</span></div>
        <div class="strip-item"><span class="badge">4</span><strong>Support</strong><span>Travel with 24/7 help</span></div>
      </div>
    </div>
  </section>

  <!-- Featured Packages -->
  <section class="featured-packages">
    <div class="container">
      <h2>Featured Travel Packages</h2>
      <div class="packages-grid reveal">
        <div class="package-card">
          <div class="package-image">
            <img src="https://images.unsplash.com/photo-1491555103944-7c647fd857e6?q=80&w=1200" alt="Desert Safari" />
            <div class="package-badge">Adventure</div>
          </div>
          <div class="package-content">
            <h3>Desert Safari Experience</h3>
            <p>3-day guided desert adventure with luxury camping and traditional entertainment</p>
            <div class="package-price">From ₦250,000 per person</div>
            <div class="package-features">
              <span>✓ Luxury Camping</span>
              <span>✓ Camel Riding</span>
              <span>✓ Traditional Dinner</span>
            </div>
          </div>
        </div>

        <div class="package-card">
          <div class="package-image">
            <img src="https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?q=80&w=1200" alt="City Break" />
            <div class="package-badge">City Break</div>
          </div>
          <div class="package-content">
            <h3>European City Break</h3>
            <p>5-day cultural tour of Paris, Rome, or Barcelona with guided tours and premium hotels</p>
            <div class="package-price">From ₦450,000 per person</div>
            <div class="package-features">
              <span>✓ Guided Tours</span>
              <span>✓ Premium Hotels</span>
              <span>✓ Airport Transfers</span>
            </div>
          </div>
        </div>

        <div class="package-card">
          <div class="package-image">
            <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200" alt="Honeymoon" />
            <div class="package-badge">Honeymoon</div>
          </div>
          <div class="package-content">
            <h3>Maldives Honeymoon</h3>
            <p>7-day romantic getaway with overwater bungalows and private beach access</p>
            <div class="package-price">From ₦800,000 per couple</div>
            <div class="package-features">
              <span>✓ Overwater Bungalow</span>
              <span>✓ Private Beach</span>
              <span>✓ Couples Spa</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Partner Logos -->
  <section class="partner-logos">
    <div class="container logos reveal">
      <span>IATA</span>
      <span>UFTAA</span>
      <span>NANTA</span>
      <span>WIN</span>
      <span>Amadeus</span>
      <span>Worldspan</span>
    </div>
  </section>

  <!-- Services FAQ -->
  <section class="services-faq section">
    <div class="container">
      <h2 class="section-title">Services FAQs</h2>
      <div class="faq-list reveal">
        <div v-for="(f,i) in faqs" :key="f.q" class="faq-item" :class="{ active: activeFaq === i }">
          <button class="faq-question" @click="toggleFaq(i)">
            <span>{{ f.q }}</span>
            <span class="faq-icon">{{ activeFaq === i ? '−' : '+' }}</span>
          </button>
          <div class="faq-answer" :class="{ active: activeFaq === i }">
            <p>{{ f.a }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA Section -->
  <section class="cta-section">
    <div class="container">
      <h3>Ready to Plan Your Next Adventure?</h3>
      <p>Contact us today for a personalized travel consultation and custom quote</p>
      <div class="cta-buttons">
        <RouterLink class="cta-button primary" to="/contact">Get Custom Quote</RouterLink>
        <RouterLink class="cta-button secondary" to="/contact">Speak to Consultant</RouterLink>
      </div>
    </div>
  </section>
  </div>
</template>

<style scoped>
/* Hero Section */
.hero-section {
  position: relative;
  background-image: url('https://images.unsplash.com/photo-1491555103944-7c647fd857e6?q=80&w=1800');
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
  font-weight: 800;
  margin: 0 0 16px;
  color: white;
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.7), 0 0 20px rgba(0, 0, 0, 0.5);
  filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.3));
}

.hero-content p {
  font-size: 1.15rem;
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

/* Special Deals Section */
.special-deals {
  padding: 60px 0;
  background: linear-gradient(135deg, #F58220, #e6731a);
  color: white;
}

.special-deals h2 {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 40px;
  font-weight: 700;
}

.deals-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.deal-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: 30px 20px;
  border-radius: 12px;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: transform 0.3s ease;
}

.deal-card:hover {
  transform: translateY(-5px);
}

.deal-card h3 { color: #ffffff; }
.deal-card p, .deal-valid { color: #ffffff; opacity: 0.95; }

.deal-badge {
  background: white;
  color: #F58220;
  padding: 8px 16px;
  border-radius: 20px;
  font-weight: 700;
  font-size: 0.9rem;
  display: inline-block;
  margin-bottom: 20px;
}

.deal-card h3 {
  font-size: 1.3rem;
  margin-bottom: 15px;
  font-weight: 600;
}

.deal-card p {
  margin-bottom: 15px;
  opacity: 0.9;
  line-height: 1.5;
}

.deal-valid {
  font-size: 0.85rem;
  opacity: 0.8;
  font-style: italic;
}

/* Category Filter */
.category-filter { background: #ffffff; padding: 24px 0; }
.filter-strip { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }
.filter-chip { padding: 8px 14px; border-radius: 20px; border: 1px solid #e6e6e6; background: #fff; color: #003366; font-weight: 600; }
.filter-chip.active, .filter-chip:hover { border-color: #F58220; color: #F58220; }

/* Services Section */
.services-section {
  padding: 80px 0;
  background: white;
}

/* Process Strip */
.process-strip { padding: 40px 0; background: #f8f9fa; }
.strip-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.strip-item { background: #fff; border: 1px solid #e6e6e6; border-radius: 10px; padding: 16px; display: flex; align-items: center; gap: 12px; }
.strip-item .badge { background: #F58220; color: #fff; width: 28px; height: 28px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-weight: 700; }
.strip-item strong { color: #003366; }
.strip-item span { color: #666; font-size: 0.95rem; }

.services-section h2 {
  text-align: center;
  font-size: 2.5rem;
  color: #003366;
  margin-bottom: 20px;
  font-weight: 700;
}

.services-intro {
  text-align: center;
  font-size: 1.1rem;
  color: #666;
  margin-bottom: 50px;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.service-card {
  background: white;
  border: 2px solid #f0f0f0;
  border-radius: 12px;
  padding: 30px 20px;
  text-align: center;
  position: relative;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
}

.service-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  border-color: #F58220;
}

.service-card.popular::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-radius: 12px;
  box-shadow: 0 0 0 2px rgba(245, 130, 32, 0.2) inset;
}

.service-card.popular {
  border-color: #F58220;
  box-shadow: 0 5px 20px rgba(245, 130, 32, 0.2);
}

.popular-badge {
  position: absolute;
  top: -10px;
  left: 50%;
  transform: translateX(-50%);
  background: #F58220;
  color: white;
  padding: 5px 20px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
}

.service-icon { font-size: 0; margin-bottom: 16px; color: var(--primary-blue); display: flex; align-items: center; justify-content: center; }
.service-icon svg { display: block; }

.service-card h3 {
  color: #003366;
  font-size: 1.3rem;
  margin-bottom: 15px;
  font-weight: 600;
}

.service-description {
  color: #666;
  line-height: 1.6;
  margin-bottom: 20px;
  font-size: 0.95rem;
}

.service-price {
  color: #F58220;
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 20px;
}

.service-features {
  list-style: none;
  padding: 0;
  margin-bottom: 25px;
}

.service-features li {
  color: #555;
  font-size: 0.9rem;
  margin-bottom: 8px;
  padding-left: 20px;
  position: relative;
}

.service-features li::before {
  content: "✓";
  color: #F58220;
  font-weight: bold;
  position: absolute;
  left: 0;
}

.service-cta {
  background: #003366;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s ease;
  width: 100%;
}

.service-cta:hover {
  background: #004080;
}

/* Featured Packages */
.featured-packages {
  padding: 80px 0;
  background: linear-gradient(135deg, #f8f9fa, #e6f7ff);
}

/* Partner Logos */
.partner-logos { padding: 24px 0; background: #ffffff; }
.logos { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }
.logos span { border: 1px solid #e6e6e6; padding: 6px 12px; border-radius: 8px; color: #003366; font-weight: 700; background: #fff; }

.featured-packages h2 {
  text-align: center;
  font-size: 2.5rem;
  color: #003366;
  margin-bottom: 50px;
  font-weight: 700;
}

.packages-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
}

.package-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.package-card:hover {
  transform: translateY(-5px);
}

.package-content h3 { font-weight: 700; }

.package-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.package-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.package-card:hover .package-image img {
  transform: scale(1.05);
}

.package-badge {
  position: absolute;
  top: 15px;
  right: 15px;
  background: #F58220;
  color: white;
  padding: 5px 12px;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 600;
}

.package-content {
  padding: 25px 20px;
}

.package-content h3 {
  color: #003366;
  font-size: 1.3rem;
  margin-bottom: 10px;
  font-weight: 600;
}

.package-content p {
  color: #666;
  line-height: 1.5;
  margin-bottom: 15px;
  font-size: 0.95rem;
}

.package-price {
  color: #F58220;
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 15px;
}

.package-features {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.package-features span {
  background: #f0f8ff;
  color: #003366;
  padding: 5px 10px;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 500;
}

/* Services FAQ */
.services-faq { background: #ffffff; }
.faq-list { max-width: 840px; margin: 0 auto; }
.faq-item { background: #fff; border-radius: 8px; margin-bottom: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.08); overflow: hidden; }
.faq-question { width: 100%; background: #fff; border: none; padding: 18px 22px; text-align: left; cursor: pointer; display: flex; justify-content: space-between; align-items: center; font-size: 1.05rem; font-weight: 700; color: #003366; }
.faq-answer { max-height: 0; overflow: hidden; transition: max-height .3s ease; }
.faq-answer.active { max-height: 200px; }
.faq-answer p { padding: 0 22px 18px; color: #666; margin: 0; }
.faq-icon { font-size: 1.4rem; color: #F58220; }

/* CTA Section */
.cta-section {
  padding: 80px 0;
  background: #003366;
  color: white;
  text-align: center;
}

.cta-section h3 {
  font-size: 2.5rem;
  margin-bottom: 20px;
  font-weight: 700;
}

.cta-section p {
  font-size: 1.2rem;
  margin-bottom: 30px;
  opacity: 0.9;
}

.cta-buttons {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

.cta-button {
  display: inline-block;
  padding: 15px 30px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 700;
  font-size: 1.1rem;
  transition: all 0.3s ease;
}

.cta-button.primary {
  background: #F58220;
  color: white;
  box-shadow: 0 4px 15px rgba(245, 130, 32, 0.3);
}

.cta-button.primary:hover {
  background: #e6731a;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(245, 130, 32, 0.4);
}

.cta-button.secondary {
  background: transparent;
  color: white;
  border: 2px solid white;
}

.cta-button.secondary:hover {
  background: white;
  color: #003366;
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero-content h1 { font-size: 2.2rem; }
  .services-section h2,
  .featured-packages h2 { font-size: 2rem; }
  .cta-section h3 { font-size: 2rem; }
  .cta-buttons { flex-direction: column; align-items: center; }
  .strip-grid { grid-template-columns: 1fr 1fr; }
  .cta-button { width: 100%; max-width: 300px; }
}

@media (max-width: 480px) {
  .hero-content h1 { font-size: 1.8rem; }
  .services-grid,
  .packages-grid { grid-template-columns: 1fr; }
  .deals-grid { grid-template-columns: 1fr; }
}
</style>



