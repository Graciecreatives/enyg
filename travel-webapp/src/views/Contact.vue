<script setup>
import { ref, onMounted } from 'vue'

const fullName = ref('')
const email = ref('')
const phone = ref('')
const message = ref('')
const submitted = ref(false)
const activeFaq = ref(null)

const faqs = ref([
  {
    question: "How far in advance should I book my trip?",
    answer: "We recommend booking international trips at least 60-90 days in advance for the best rates and availability. For domestic travel, 2-4 weeks ahead is usually sufficient."
  },
  {
    question: "Do you offer travel insurance?",
    answer: "Yes, we provide comprehensive travel insurance covering medical emergencies, trip cancellations, and lost luggage. Our insurance partners offer competitive rates and 24/7 support."
  },
  {
    question: "Can you help with visa applications?",
    answer: "Absolutely! We provide complete visa processing assistance including documentation guidance, application support, and follow-up services for all major destinations."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, bank transfers, and cash payments. We also offer flexible payment plans for larger bookings and group travel."
  },
  {
    question: "Do you offer group discounts?",
    answer: "Yes, we provide special rates for groups of 10 or more people. Group discounts vary by destination and travel dates, so contact us for a custom quote."
  },
  {
    question: "What if I need to cancel or change my booking?",
    answer: "Our cancellation and change policies vary by service provider and booking type. We'll explain all terms before booking and help you understand your options if changes are needed."
  }
])

function submitForm(e) {
  e.preventDefault()
  submitted.value = true
  setTimeout(() => {
    submitted.value = false
    fullName.value = ''
    email.value = ''
    phone.value = ''
    message.value = ''
  }, 3000)
}

function toggleFaq(index) {
  activeFaq.value = activeFaq.value === index ? null : index
}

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
        <h1>Contact Us</h1>
        <p>We respond quickly—let's plan your next adventure together</p>
      </div>
    </div>
  </section>

  <!-- Contact Form & Info Section -->
  <section class="contact-section section">
    <div class="container">
      <div class="contact-grid reveal">
        <!-- Contact Form -->
        <div class="form-container">
          <div class="form-header">
            <h2>Send Us a Message</h2>
            <p>Fill out the form below and we'll get back to you within 24 hours</p>
          </div>

          <form class="contact-form" @submit="submitForm">
            <div class="form-group">
              <label for="fullName">Full Name *</label>
              <input
                id="fullName"
                v-model="fullName"
                type="text"
                required
                placeholder="Enter your full name"
                class="form-input"
              />
            </div>

            <div class="form-group">
              <label for="email">Email Address *</label>
              <input
                id="email"
                v-model="email"
                type="email"
                required
                placeholder="Enter your email address"
                class="form-input"
              />
            </div>

            <div class="form-group">
              <label for="phone">Phone Number</label>
              <input
                id="phone"
                v-model="phone"
                type="tel"
                placeholder="Enter your phone number"
                class="form-input"
              />
            </div>

            <div class="form-group">
              <label for="message">Message *</label>
              <textarea
                id="message"
                v-model="message"
                rows="5"
                required
                placeholder="Tell us about your travel plans, destination preferences, or any questions you have..."
                class="form-textarea"
              ></textarea>
            </div>

            <button type="submit" class="submit-btn" :disabled="submitted">
              {{ submitted ? 'Message Sent!' : 'Send Message' }}
            </button>

            <div v-if="submitted" class="success-message">
              <p>✓ Thank you for your message! We'll get back to you within 24 hours.</p>
            </div>
          </form>
        </div>

        <!-- Contact Information -->
        <div class="info-container">
          <div class="info-card">
            <h3>Get in Touch</h3>
            <div class="contact-item">
              <div class="contact-icon">📍</div>
              <div class="contact-details">
                <h4>Office Address</h4>
                <p>Plt 2b Block 30, Opeyemi Crescent off Gbolahan Bakare Street, Magodo GRA Phase 1, Isheri-Lagos</p>
              </div>
            </div>

            <div class="contact-item">
              <div class="contact-icon">📞</div>
              <div class="contact-details">
                <h4>Phone Numbers</h4>
                <p>07083908765</p>
                <p>08023547392</p>
                <p>+971505854176</p>
              </div>
            </div>

            <div class="contact-item">
              <div class="contact-icon">✉️</div>
              <div class="contact-details">
                <h4>Email Addresses</h4>
                <p><a href="mailto:travels@enygmatravels.com">travels@enygmatravels.com</a></p>
                <p><a href="mailto:info@enygmatravels.com">info@enygmatravels.com</a></p>
              </div>
            </div>

            <div class="contact-item">
              <div class="contact-icon">🌐</div>
              <div class="contact-details">
                <h4>Follow Us</h4>
                <div class="social-links">
                  <a href="https://www.facebook.com/enygmatravels" target="_blank" rel="noopener" class="social-link">
                    <span class="social-icon">📘</span>
                    <span>Facebook</span>
                  </a>
                  <a href="https://instagram.com/enygmatrvlsandtours" target="_blank" rel="noopener" class="social-link">
                    <span class="social-icon">📷</span>
                    <span>Instagram</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- Map Section -->
          <div class="map-container">
            <h3>Find Us</h3>
            <div class="map-placeholder">
              <img src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=1200" alt="Map showing our office location" />
              <div class="map-overlay">
                <p>📍 Our office is located in Magodo GRA Phase 1, Lagos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Quick Contact CTA -->
  <section class="quick-contact">
    <div class="container qc-inner reveal">
      <div>
        <h3>Prefer WhatsApp or a call?</h3>
        <p>Reach us on WhatsApp or call and we’ll respond promptly.</p>
      </div>
      <div class="qc-buttons">
        <a class="cta-button" href="tel:07083908765">Call Now</a>
        <a class="cta-button outline" href="https://wa.me/2347083908765" target="_blank" rel="noopener">WhatsApp</a>
      </div>
    </div>
  </section>

  <!-- FAQ Section -->
  <section class="faq-section">
    <div class="container">
      <h2>Frequently Asked Questions</h2>
      <p class="faq-intro">Quick answers to common questions about our travel services</p>

      <div class="faq-container reveal">
        <div
          v-for="(faq, index) in faqs"
          :key="index"
          class="faq-item"
          :class="{ active: activeFaq === index }"
        >
          <button class="faq-question" @click="toggleFaq(index)">
            <span>{{ faq.question }}</span>
            <span class="faq-icon">{{ activeFaq === index ? '−' : '+' }}</span>
          </button>
          <div class="faq-answer" :class="{ active: activeFaq === index }">
            <p>{{ faq.answer }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA Band -->
  <section class="cta-band">
    <div class="container cta-inner">
      <div class="cta-text">
        <h3>Ready to plan your next trip?</h3>
        <p>Talk to our consultants for a tailored itinerary and best fares.</p>
      </div>
      <RouterLink class="cta-button" to="/services">Explore Services</RouterLink>
    </div>
  </section>

  <!-- Business Hours -->
  <section class="hours-section">
    <div class="container">
      <h2>Business Hours</h2>
      <div class="hours-grid reveal">
        <div class="hours-card">
          <h3>Office Hours</h3>
          <div class="hours-list">
            <div class="hours-item">
              <span class="day">Monday - Friday</span>
              <span class="time">8:00 AM - 6:00 PM</span>
            </div>
            <div class="hours-item">
              <span class="day">Saturday</span>
              <span class="time">9:00 AM - 4:00 PM</span>
            </div>
            <div class="hours-item">
              <span class="day">Sunday</span>
              <span class="time">Closed</span>
            </div>
          </div>
        </div>

        <div class="hours-card">
          <h3>Emergency Support</h3>
          <p>24/7 emergency assistance for travelers</p>
          <div class="emergency-contact">
            <span class="emergency-number">+971505854176</span>
            <span class="emergency-text">Available 24/7</span>
          </div>
        </div>
      </div>
    </div>
  </section>
  </div>
</template>

<style scoped>
/* Hero Section */
.hero-section {
  position: relative;
  background-image: url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1600');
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
  background: linear-gradient(135deg, rgba(0, 51, 102, 0.4), rgba(230, 255, 255, 0.1));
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

/* Reveal */
.reveal { opacity: 0; transform: translateY(16px); transition: opacity .6s ease, transform .6s ease; }
.reveal.visible { opacity: 1; transform: translateY(0); }

/* Contact Section */
.contact-section {
  padding: 80px 0;
  background: white;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  align-items: start;
}

/* Quick Contact CTA */
.quick-contact { background: #ffffff; padding: 40px 0; }
.qc-inner { display: flex; align-items: center; justify-content: space-between; gap: 16px; border: 1px solid #e6e6e6; border-radius: 12px; padding: 20px; background: #fff; box-shadow: 0 6px 22px rgba(0,0,0,0.08); }
.qc-buttons { display: flex; gap: 10px; flex-wrap: wrap; }
.cta-button { background: #F58220; color: white; padding: 12px 22px; border-radius: 8px; text-decoration: none; font-weight: 700; transition: all 0.3s ease; display: inline-block; }
.cta-button:hover { background: #e6731a; transform: translateY(-2px); }
.cta-button.outline { background: transparent; color: #003366; border: 2px solid #003366; }
.cta-button.outline:hover { background: #003366; color: white; }

/* Form Container */
.form-container {
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  padding: 40px;
}

.form-header {
  margin-bottom: 30px;
}

.form-header h2 {
  color: #003366;
  font-size: 2rem;
  margin-bottom: 10px;
  font-weight: 700;
}

.form-header p {
  color: #666;
  font-size: 1.1rem;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  color: #003366;
  font-weight: 600;
  font-size: 1rem;
}

.form-input,
.form-textarea {
  padding: 15px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
  font-family: inherit;
}

.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: #F58220;
  box-shadow: 0 0 0 3px rgba(245, 130, 32, 0.1);
}

.form-textarea {
  resize: vertical;
  min-height: 120px;
}

.submit-btn {
  background: #F58220;
  color: white;
  border: none;
  padding: 15px 30px;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 10px;
}

.submit-btn:hover:not(:disabled) {
  background: #e6731a;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(245, 130, 32, 0.3);
}

.submit-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
  transform: none;
}

.success-message {
  background: #d4edda;
  color: #155724;
  padding: 15px;
  border-radius: 8px;
  margin-top: 15px;
  border: 1px solid #c3e6cb;
}

.success-message p {
  margin: 0;
  font-weight: 600;
}

/* Info Container */
.info-container {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.info-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  padding: 30px;
}

.info-card h3 {
  color: #003366;
  font-size: 1.5rem;
  margin-bottom: 25px;
  font-weight: 700;
}

.contact-item {
  display: flex;
  gap: 15px;
  margin-bottom: 25px;
  align-items: flex-start;
}

.contact-icon {
  font-size: 1.5rem;
  margin-top: 5px;
  flex-shrink: 0;
}

.contact-details h4 {
  color: #003366;
  font-size: 1.1rem;
  margin-bottom: 8px;
  font-weight: 600;
}

.contact-details p {
  color: #666;
  margin: 5px 0;
  line-height: 1.5;
}

.contact-details a {
  color: #F58220;
  text-decoration: none;
  transition: color 0.3s ease;
}

.contact-details a:hover {
  color: #e6731a;
}

.social-links {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.social-link {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #F58220;
  text-decoration: none;
  padding: 8px 12px;
  border: 1px solid #F58220;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.social-link:hover {
  background: #F58220;
  color: white;
}

.social-icon {
  font-size: 1.2rem;
}

/* Map Container */
.map-container h3 {
  color: #003366;
  font-size: 1.5rem;
  margin-bottom: 20px;
  font-weight: 700;
}

.map-placeholder {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
}

.map-placeholder img {
  width: 100%;
  height: 250px;
  object-fit: cover;
}

.map-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
  color: white;
  padding: 20px;
  text-align: center;
}

.map-overlay p {
  margin: 0;
  font-weight: 600;
}

/* FAQ Section */
.faq-section {
  padding: 80px 0;
  background: linear-gradient(135deg, #f8f9fa, #e6f7ff);
}

.faq-section h2 {
  text-align: center;
  font-size: 2.5rem;
  color: #003366;
  margin-bottom: 20px;
  font-weight: 700;
}

.faq-intro {
  text-align: center;
  font-size: 1.1rem;
  color: #666;
  margin-bottom: 50px;
}

.faq-container {
  max-width: 800px;
  margin: 0 auto;
}

.faq-item {
  background: white;
  border-radius: 8px;
  margin-bottom: 15px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.faq-question {
  width: 100%;
  background: white;
  border: none;
  padding: 20px 25px;
  text-align: left;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 1.1rem;
  font-weight: 600;
  color: #003366;
  transition: background 0.3s ease;
}

.faq-question:hover {
  background: #f8f9fa;
}

.faq-icon {
  font-size: 1.5rem;
  color: #F58220;
  font-weight: bold;
}

.faq-answer {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease;
}

.faq-answer.active {
  max-height: 200px;
}

.faq-answer p {
  padding: 0 25px 20px;
  color: #666;
  line-height: 1.6;
  margin: 0;
}

/* CTA Band */
.cta-band {
  background: linear-gradient(135deg, #003366, #004080);
  color: white;
  padding: 40px 0;
}

.cta-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.cta-text h3 {
  margin: 0 0 6px;
  font-weight: 800;
}

.cta-text p {
  margin: 0;
  color: rgba(255, 255, 255, 0.9);
}

.cta-band .cta-button {
  background: #F58220;
  color: white;
  padding: 12px 22px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 700;
  transition: all 0.3s ease;
}

.cta-band .cta-button:hover {
  background: #e6731a;
  transform: translateY(-2px);
}

/* Business Hours Section */
.hours-section {
  padding: 80px 0;
  background: white;
}

@media (max-width: 768px) {
  .hero-content h1 {
    font-size: 2.2rem;
  }

  .contact-grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .form-container {
    padding: 25px;
  }

  .info-card {
    padding: 20px;
  }

  .faq-section h2,
  .hours-section h2 {
    font-size: 2rem;
  }

  .hours-grid {
    grid-template-columns: 1fr;
  }

  .qc-inner { flex-direction: column; text-align: center; }
}

@media (max-width: 480px) {
  .hero-content h1 {
    font-size: 1.8rem;
  }

  .form-container {
    padding: 20px;
  }

  .contact-item {
    flex-direction: column;
    gap: 10px;
  }

  .social-links {
    justify-content: center;
  }
}
</style>



