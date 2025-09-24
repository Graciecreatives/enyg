<script setup></script>

<template>
  <footer class="footer">
    <div class="brand-band" />
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="brand-header">
            <div class="brand-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M21.48 13.36l-8.99-2.57 3.57-7.21c.23-.46.02-1.02-.45-1.25-.3-.15-.66-.14-.95.04L3.35 8.26c-.48.3-.63.93-.33 1.42.12.19.3.34.5.42l7.41 3.03-3.2 5.35-2.17-.53c-.33-.08-.67.12-.75.45-.02.08-.02.16 0 .24l.66 2.64c.09.36.46.58.82.49.06-.02.12-.04.17-.08l1.93-1.36 4.98 1.25c.28.07.56-.08.68-.34l3.41-7.07 3.64.95c.5.13 1.01-.17 1.14-.67.1-.39-.09-.8-.48-.94z"/></svg>
            </div>
            <h3>Eny-gma Travels & Tours</h3>
          </div>
          <p class="brand-tagline">Premium travel for executives, families, and groups.</p>
        </div>

        <div class="footer-links">
          <h4>Company</h4>
          <ul>
            <li><RouterLink to="/">Home</RouterLink></li>
            <li><RouterLink to="/about">About</RouterLink></li>
            <li><RouterLink to="/services">Services</RouterLink></li>
            <li><RouterLink to="/contact">Contact</RouterLink></li>
          </ul>
        </div>

        <div class="footer-contact">
          <h4>Contact</h4>
          <ul>
            <li>Plt 2b Block 30, Opeyemi Crescent, Magodo GRA Phase 1, Isheri-Lagos</li>
            <li>07083908765 • 08023547392 • +971505854176</li>
            <li><a href="mailto:travels@enygmatravels.com">travels@enygmatravels.com</a></li>
            <li><a href="mailto:info@enygmatravels.com">info@enygmatravels.com</a></li>
          </ul>
          <div class="social">
            <a href="https://www.facebook.com/enygmatravels" target="_blank" rel="noopener" aria-label="Facebook" class="icon-link">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12.06C22 6.49 17.52 2 12 2S2 6.49 2 12.06c0 5.02 3.66 9.19 8.44 9.94v-7.03H7.9v-2.91h2.54V9.41c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.23.2 2.23.2v2.45h-1.26c-1.24 0-1.62.77-1.62 1.56v1.87h2.76l-.44 2.91h-2.32v7.03C18.34 21.25 22 17.08 22 12.06z"/></svg>
            </a>
            <a href="https://instagram.com/enygmatrvlsandtours" target="_blank" rel="noopener" aria-label="Instagram" class="icon-link">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2.2A2.8 2.8 0 1 0 12 15.8 2.8 2.8 0 0 0 12 9.2zm5.6-.9a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"/></svg>
            </a>
          </div>
        </div>
      </div>

      <div class="legal">
        <p>RC 2759742 • © {{ new Date().getFullYear() }} Eny-gma Logistics Limited. All rights reserved.</p>
        <div class="legal-links">
          <a href="/sitemap.xml">Sitemap</a>
          <a href="/robots.txt">Robots</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer { background: #ffffff; border-top: 1px solid var(--border-light); position: relative; }
.brand-band { height: 6px; background: linear-gradient(90deg, var(--accent-orange), var(--accent-orange-light)); }
.container { max-width: 1200px; margin: 0 auto; padding: 40px 20px; }
.footer-grid { display: grid; grid-template-columns: 2fr 1fr 1.2fr; gap: 40px; align-items: start; }

.footer-brand .brand-header { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
.brand-icon { color: var(--accent-orange); }
.footer-brand h3 { margin: 0; color: var(--primary-blue); font-size: 1.3rem; font-weight: 800; letter-spacing: .2px; }
.brand-tagline { margin: 6px 0 0; color: var(--text-secondary); }

.footer-links h4, .footer-contact h4 { margin: 0 0 12px; color: var(--primary-blue); font-weight: 800; }
.footer-links ul, .footer-contact ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }
.footer-links a { color: var(--text-secondary); text-decoration: none; }
.footer-links a:hover { color: var(--accent-orange); }
.footer-contact li { color: var(--text-secondary); }
.footer-contact a { color: var(--accent-orange); text-decoration: none; }
.footer-contact a:hover { color: var(--accent-orange-dark); }

.social { display: flex; gap: 10px; margin-top: 12px; }
.icon-link { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 8px; background: linear-gradient(135deg, var(--brand-grad-top), var(--brand-grad-bottom)); color: var(--primary-blue); border: 1px solid var(--border-light); }

.legal { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding-top: 24px; border-top: 1px solid var(--border-light); flex-wrap: wrap; }
.legal p { margin: 0; color: var(--text-light); font-size: 0.95rem; }
.legal-links { display: flex; gap: 12px; }
.legal-links a { color: var(--text-secondary); text-decoration: none; font-size: 0.95rem; }
.legal-links a:hover { color: var(--accent-orange); }

@media (max-width: 900px) {
  .footer-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 600px) {
  .footer-grid { grid-template-columns: 1fr; }
  .container { padding: 28px 16px; }
}
</style>



