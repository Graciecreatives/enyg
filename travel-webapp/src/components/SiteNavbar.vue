<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'

const isOpen = ref(false)
const isScrolled = ref(false)
const route = useRoute()
const isDark = ref(false)

function toggleMenu() {
  isOpen.value = !isOpen.value
}

function handleScroll() {
  isScrolled.value = window.scrollY > 50
}

function applyTheme(dark) {
  const root = document.documentElement
  if (dark) {
    root.classList.add('dark')
    root.classList.remove('force-light')
    root.classList.add('force-dark')
  } else {
    root.classList.remove('dark')
    root.classList.remove('force-dark')
    root.classList.add('force-light')
  }
}

function toggleTheme() {
  isDark.value = !isDark.value
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
  applyTheme(isDark.value)
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  const stored = localStorage.getItem('theme')
  if (stored === 'dark') {
    isDark.value = true
  } else if (stored === 'light') {
    isDark.value = false
  } else {
    // respect OS preference by default
    isDark.value = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
  }
  applyTheme(isDark.value)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <div>
    <div class="topbar">
      <div class="container topbar-inner">
        <div class="topbar-left">
          <span>Magodo GRA Phase 1, Lagos</span>
          <span>travels@enygmatravels.com</span>
          <span>07083908765</span>
        </div>
        <div class="topbar-right">
          <a href="https://www.facebook.com/enygmatravels" target="_blank" rel="noopener" aria-label="Facebook" class="icon-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12.06C22 6.49 17.52 2 12 2S2 6.49 2 12.06c0 5.02 3.66 9.19 8.44 9.94v-7.03H7.9v-2.91h2.54V9.41c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.23.2 2.23.2v2.45h-1.26c-1.24 0-1.62.77-1.62 1.56v1.87h2.76l-.44 2.91h-2.32v7.03C18.34 21.25 22 17.08 22 12.06z"/></svg>
          </a>
          <a href="https://instagram.com/enygmatrvlsandtours" target="_blank" rel="noopener" aria-label="Instagram" class="icon-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2.2A2.8 2.8 0 1 0 12 15.8 2.8 2.8 0 0 0 12 9.2zm5.6-.9a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"/></svg>
          </a>
        </div>
      </div>
    </div>
    <header class="navbar" :class="{ scrolled: isScrolled }">
      <div class="container nav-inner">
        <RouterLink class="brand" to="/">
          <img class="brand-logo" src="/logo.jpg" alt="Eny-gma Travel & Tours" />
          <span class="sr-only">Eny-gma Travel & Tours</span>
        </RouterLink>

        <div class="right-controls">
          <button class="theme-toggle" @click="toggleTheme" :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'">
            <span v-if="!isDark">🌙</span>
            <span v-else>☀️</span>
          </button>

          <button class="menu-toggle" @click="toggleMenu" aria-label="Toggle menu">
            <span class="hamburger" :class="{ active: isOpen }"></span>
          </button>
        </div>

        <nav :class="['links', { open: isOpen }]">
          <RouterLink :class="{ active: route.name === 'home' }" to="/" @click="isOpen = false">Home</RouterLink>
          <RouterLink :class="{ active: route.name === 'about' }" to="/about" @click="isOpen = false">About</RouterLink>
          <RouterLink :class="{ active: route.name === 'services' }" to="/services" @click="isOpen = false">Services</RouterLink>
          <RouterLink :class="{ active: route.name === 'contact' }" to="/contact" @click="isOpen = false">Contact</RouterLink>
          <div class="cta-nav">
            <RouterLink class="cta-button" to="/contact" @click="isOpen = false">Get Quote</RouterLink>
          </div>
        </nav>
      </div>
    </header>
    <div class="spacer" />
  </div>
</template>

<style scoped>
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
/* Topbar */
.topbar { background: #003366; color: #ffffff; font-size: 0.85rem; }
.topbar-inner { display: flex; align-items: center; justify-content: space-between; gap: 16px; height: 38px; }
.topbar-left { display: flex; gap: 16px; opacity: 0.95; }
.topbar-right { display: flex; gap: 12px; }
.topbar a { color: #ffffff; text-decoration: none; opacity: 0.9; }
.topbar a:hover { opacity: 1; }
.icon-link { display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; border-radius: 6px; background: rgba(255,255,255,0.08); }
.icon-link:hover { background: rgba(255,255,255,0.16); }
/* Navbar */
.navbar { position: fixed; top: 0; left: 0; right: 0; background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(10px); border-bottom: 1px solid rgba(0, 51, 102, 0.08); z-index: 1000; transition: all 0.3s ease; }
.dark .navbar { background: rgba(2, 6, 23, 0.75); border-bottom-color: rgba(226, 232, 240, 0.06); }
.navbar.scrolled { background: rgba(255, 255, 255, 0.98); box-shadow: 0 6px 24px rgba(0, 0, 0, 0.06); }
.dark .navbar.scrolled { background: rgba(2, 6, 23, 0.85); box-shadow: 0 10px 28px rgba(2, 6, 23, 0.5); }
.spacer { height: 118px; }
.container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
.nav-inner { display: flex; align-items: center; justify-content: space-between; height: 80px; }

/* Brand */
.brand { display: flex; align-items: center; gap: 10px; text-decoration: none; color: #003366; }
.brand-logo { height: 40px; width: auto; display: block; }

/* Right Controls */
.right-controls { display: flex; align-items: center; gap: 10px; }
.theme-toggle { background: transparent; border-radius: 6px; padding: 8px; font-size: 1.1rem; }
.theme-toggle:hover { background: rgba(245, 130, 32, 0.1); }
.dark .theme-toggle:hover { background: rgba(255, 138, 61, 0.12); }

/* Menu Toggle */
.menu-toggle { background: transparent; border: none; cursor: pointer; padding: 10px; z-index: 1001; }
.hamburger { display: block; width: 24px; height: 2px; background: #003366; position: relative; transition: all 0.3s ease; }
.dark .hamburger { background: #e2e8f0; }
.hamburger::before, .hamburger::after { content: ''; position: absolute; width: 100%; height: 2px; background: inherit; transition: all 0.3s ease; }
.hamburger::before { top: -7px; }
.hamburger::after { top: 7px; }
.hamburger.active { background: transparent; }
.hamburger.active::before { transform: rotate(45deg); top: 0; }
.hamburger.active::after { transform: rotate(-45deg); top: 0; }

/* Navigation Links */
.links { display: flex; align-items: center; gap: 26px; }
.links a { display: flex; align-items: center; gap: 6px; color: #111827; text-decoration: none; font-weight: 600; font-size: 0.95rem; padding: 10px 12px; border-radius: 6px; transition: all 0.2s ease; position: relative; }
.dark .links a { color: #e2e8f0; }
.links a:hover { color: #F58220; background: rgba(245, 130, 32, 0.08); transform: translateY(-1px); }
.dark .links a:hover { background: rgba(255, 138, 61, 0.1); color: #ffab73; }
.links a.active { color: #F58220; background: rgba(245, 130, 32, 0.1); }
.dark .links a.active { color: #ff8a3d; background: rgba(255, 138, 61, 0.12); }
.links a.active::after { content: ''; position: absolute; bottom: -5px; left: 50%; transform: translateX(-50%); width: 20px; height: 3px; background: #F58220; border-radius: 2px; }
.dark .links a.active::after { background: #ff8a3d; }

/* CTA Button */
.cta-nav { margin-left: 8px; }
.cta-button { background: #F58220; color: white; padding: 10px 16px; border-radius: 8px; text-decoration: none; font-weight: 700; font-size: 0.95rem; transition: all 0.2s ease; box-shadow: 0 4px 14px rgba(245, 130, 32, 0.28); }
.cta-button:hover { background: #e6731a; transform: translateY(-1px); box-shadow: 0 6px 18px rgba(245, 130, 32, 0.35); }

/* Mobile Styles */
@media (max-width: 768px) {
  .topbar { display: none; }
  .spacer { height: 70px; }
  .container { height: 70px; padding: 0 15px; }
  .links { position: fixed; top: 70px; left: 0; right: 0; background: rgba(255, 255, 255, 0.98); backdrop-filter: blur(10px); padding: 20px; flex-direction: column; gap: 12px; transform: translateY(-100%); opacity: 0; visibility: hidden; transition: all 0.25s ease; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08); }
  .dark .links { background: rgba(2, 6, 23, 0.96); }
  .links.open { transform: translateY(0); opacity: 1; visibility: visible; }
  .links a { width: 100%; justify-content: flex-start; padding: 14px 16px; border-radius: 8px; font-size: 1.05rem; }
  .cta-button { width: 100%; text-align: center; padding: 14px 16px; }
}

@media (max-width: 480px) {
  .brand-logo { height: 32px; }
}
</style>
