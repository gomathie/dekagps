<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue';

const isScrolled = ref(false);
const isMobileMenuOpen = ref(false);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50;
};

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
};

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false;
};

const handleKeydown = (event) => {
  if (event.key === 'Escape') closeMobileMenu();
};

// The open menu covers the page, so the page behind it must not scroll.
watch(isMobileMenuOpen, (open) => {
  document.documentElement.style.overflow = open ? 'hidden' : '';
});

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
  window.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  window.removeEventListener('keydown', handleKeydown);
  document.documentElement.style.overflow = '';
});
</script>

<template>
  <nav class="navbar" :class="{ scrolled: isScrolled, 'menu-open': isMobileMenuOpen }">
    <router-link to="/" class="logo" @click="closeMobileMenu">
      <span class="logo-icon">O</span>
      <span class="logo-text">One<span class="highlight">GPS</span></span>
    </router-link>
    <ul id="site-menu" class="nav-links" :class="{ 'mobile-open': isMobileMenuOpen }">
      <li><router-link to="/" @click="closeMobileMenu">Home</router-link></li>

      <li><router-link to="/services" @click="closeMobileMenu">Services</router-link></li>

      <li><router-link to="/industries" @click="closeMobileMenu">Industries</router-link></li>

      <li class="dropdown">
        <button class="nav-drop-toggle" type="button">
          Resources <i class="fas fa-chevron-down"></i>
        </button>
        <ul class="dropdown-menu">
          <li><router-link to="/docs" @click="closeMobileMenu">User Guide</router-link></li>
          <li><router-link to="/docs/api" @click="closeMobileMenu">API Reference</router-link></li>
          <li><router-link to="/blog" @click="closeMobileMenu">Blog</router-link></li>
          <li><router-link to="/faq" @click="closeMobileMenu">FAQ</router-link></li>
          <li><router-link to="/technical-support" @click="closeMobileMenu">Technical Support</router-link></li>
          <li><router-link to="/privacy-policy" @click="closeMobileMenu">Privacy Policy</router-link></li>
        </ul>
      </li>

      <li><router-link to="/pricing" @click="closeMobileMenu">Pricing</router-link></li>
      <li class="nav-links__actions">
        <router-link to="/contact" class="btn-outline" @click="closeMobileMenu">Contact</router-link>
        <router-link to="/book-a-demo" class="btn-primary" @click="closeMobileMenu">Book a Demo</router-link>
      </li>
    </ul>
    <div class="nav-actions">
      <router-link to="/contact" class="btn-ghost">Contact</router-link>
      <router-link to="/book-a-demo" class="btn-primary">Book a Demo</router-link>
    </div>
    <button
      class="mobile-menu-toggle"
      type="button"
      :aria-label="isMobileMenuOpen ? 'Close menu' : 'Open menu'"
      :aria-expanded="isMobileMenuOpen"
      aria-controls="site-menu"
      @click="toggleMobileMenu"
    >
      <i :class="isMobileMenuOpen ? 'fas fa-times' : 'fas fa-bars'" aria-hidden="true"></i>
    </button>
  </nav>
</template>

<style scoped>
/* The dropdown triggers are <button>s so they are keyboard reachable.
   They intentionally inherit the look of the other nav links. */
.nav-drop-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-secondary);
  font-family: var(--font-heading);
  font-weight: 500;
  font-size: 0.9rem;
  padding: 0;
  transition: var(--transition-fast);
}

.nav-drop-toggle i {
  font-size: 0.65rem;
}

.dropdown:hover .nav-drop-toggle,
.dropdown:focus-within .nav-drop-toggle,
.nav-drop-toggle:hover {
  color: var(--accent-gold);
}

.dropdown:focus-within .dropdown-menu {
  display: block;
}

/* Shown only inside the open mobile menu. */
.nav-links__actions {
  display: none;
}

/* Mobile menu: below 1024px the links move into a full-height panel. */
@media (max-width: 1024px) {
  /* backdrop-filter makes the navbar the containing block of fixed children,
     which would trap the panel inside the 60px bar once the page is scrolled. */
  .navbar.menu-open {
    background: var(--bg-primary);
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    border-bottom-color: var(--border-light);
    transition: none;
  }

  .nav-links.mobile-open {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    position: fixed;
    top: 60px;
    left: 0;
    right: 0;
    bottom: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    background: rgba(0, 23, 45, 0.98);
    backdrop-filter: blur(12px);
    padding: 2rem;
    gap: 1.25rem;
    z-index: 999;
    border-bottom: 1px solid var(--border-light);
  }

  .nav-actions {
    display: none;
  }

  /* Inside the mobile drawer the dropdowns are expanded lists */
  .nav-links.mobile-open .dropdown-menu {
    display: block;
    position: static;
    background: rgba(0, 23, 45, 0.5);
    border: none;
    box-shadow: none;
    margin-top: 0.5rem;
    min-width: 100%;
  }

  .nav-links.mobile-open .nav-links__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    width: 100%;
    max-width: 440px;
    margin-top: 0.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid var(--border-light);
  }

  .nav-links.mobile-open .nav-links__actions a {
    flex: 1 1 140px;
  }
}
</style>
