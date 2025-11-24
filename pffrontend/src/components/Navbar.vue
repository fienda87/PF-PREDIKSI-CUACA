<template>
  <nav :class="['navbar', { 'nav-scrolled': isScrolled }]">
    <div class="nav-container">
      
      <div class="nav-brand">
        <img :src="logoSrc" alt="Weathering U Logo" class="custom-logo">
      </div>

      <div class="search-container-center">
        <div class="search-box">
          <input type="text" placeholder="Masukkan Lokasi" class="search-input">
          <button class="search-btn">
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
               <path fill-rule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.09l3.197 3.197a.75.75 0 01-1.06 1.06l-3.197-3.197A7 7 0 012 9z" clip-rule="evenodd" />
             </svg>
          </button>
        </div>
      </div>

      <div class="nav-tools">
        <ul :class="['nav-links', { 'active': isMenuOpen }]">
          <li><a href="#" class="nav-item active-link">Home</a></li>
          <li><a href="#api" class="nav-item">API</a></li>
        </ul>

        <button class="menu-toggle" @click="toggleMenu">
          <svg v-if="!isMenuOpen" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
        </button>
      </div>
      
    </div>
  </nav>
</template>

<script>
// PENTING: Ganti jalur impor ini sesuai struktur folder Anda
import CustomLogo from '@/assets/logobre.png'; 

export default {
  name: 'ModernNavbar',
  data() {
    return {
      isMenuOpen: false,
      isScrolled: false,
      logoSrc: CustomLogo 
    };
  },
  methods: {
    toggleMenu() {
      this.isMenuOpen = !this.isMenuOpen;
    },
    handleScroll() {
      this.isScrolled = window.scrollY > 10;
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll);
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll);
  }
};
</script>

<style scoped>
/* ========================
   GLOBAL STYLES (DESKTOP DEFAULT)
======================== */
.navbar * {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';
  box-sizing: border-box;
}

.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background-color: #0d2c4b;
  color: white;
  z-index: 1000;
  transition: box-shadow 0.3s ease-in-out;
  height: 70px; 
}

.nav-scrolled {
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.nav-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  height: 100%; 
  padding: 0 20px; 
}

/* Ukuran Logo Desktop */
.custom-logo {
  width: 120px; 
  height: 120px; 
  object-fit: contain;
  margin-bottom: 0; 
}

/* ========================
   SEARCH BOX DESKTOP (MERAPAT KE KANAN)
======================== */
.search-container-center {
    flex-grow: 0; 
    display: flex;
    justify-content: flex-end; 
    max-width: 350px; 
    margin-right: 40px; 
    /* Mendorong Search Box ke kanan, merapat ke nav-tools */
    margin-left: auto; 
}

.search-box {
  display: flex;
  border-radius: 8px;
  overflow: hidden;
  background-color: #f1f1f1;
  width: 100%; 
  max-width: 300px; 
}

.search-input {
  padding: 8px 12px;
  border: none;
  outline: none;
  font-size: 0.9rem;
  background: transparent;
  flex-grow: 1; 
  color: #333;
}

.search-btn {
  background-color: #1abc9c; 
  border: none;
  padding: 8px 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.search-btn svg {
  width: 20px;
  height: 20px;
  fill: white;
}

/* Menu Links & Tools Desktop */
.nav-tools {
    display: flex;
    align-items: center;
    height: 100%; 
}

.nav-links {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 30px;
  align-items: center; 
  height: 100%;
}

.nav-item {
  color: white;
  text-decoration: none;
  font-size: 1rem;
  font-weight: 500;
  padding: 0 0; 
  position: relative;
  transition: color 0.3s;
}

.nav-item::after {
  content: '';
  position: absolute;
  bottom: 0; 
  left: 0;
  width: 0%;
  height: 2px;
  background-color: #1abc9c;
  transition: width 0.3s ease;
}

.nav-item:hover, .active-link {
  color: #1abc9c;
}

.nav-item:hover::after, .active-link::after {
  width: 100%;
}

.menu-toggle {
  display: none; 
  background: none;
  border: none;
  cursor: pointer;
  padding: 5px;
  z-index: 1001; 
  margin-left: 15px; 
}

/* ====================================
   RESPONSIVE DESIGN (MOBILE/TABLET)
==================================== */
@media (max-width: 900px) {
    
    .navbar {
        height: 60px; 
    }
    
    /* Ukuran Logo Mobile */
    .custom-logo {
        width: 80px; 
        height: 80px; 
    }
    
    /* Search Box Tengah Mobile (Mengatur ulang setting desktop) */
    .search-container-center {
        display: flex; 
        max-width: 60%; 
        /* Reset margin dari desktop agar bisa berada di tengah */
        margin-left: 10px; 
        margin-right: 10px;
        /* Mengaktifkan pertumbuhan untuk menengahkan */
        flex-grow: 1; 
        justify-content: center;
    }
    
    .search-box {
        max-width: 100%;
    }
    
    /* Hamburger/Exit Button (Tampil di Kanan) */
    .menu-toggle {
        display: block; 
        z-index: 1002; 
        position: relative;
    }
    .menu-toggle svg {
        width: 28px;
        height: 28px;
        fill: white; 
    }
    
    .nav-tools {
        position: relative;
        display: flex; 
        align-items: center; 
        z-index: 1001;
        width: auto; 
    }

    /* Side-Drawer Configuration */
    .nav-links {
        position: fixed; 
        top: 0; 
        right: 0; 
        height: 100vh; 
        width: 250px; 
        max-width: none; 
        flex-direction: column;
        gap: 0;
        background-color: #0a2138; 
        
        transform: translateX(100%); 
        transition: transform 0.3s ease-in-out, box-shadow 0.3s;
        box-shadow: none; 
        z-index: 1000; 
        padding-top: 60px; 
        align-items: flex-start;
    }

    .nav-links.active {
        transform: translateX(0); 
        box-shadow: -5px 0 15px rgba(0,0,0,0.3); 
        overflow-y: auto; 
    }
    
    /* Item List di Side-Drawer */
    .nav-links li {
        width: 100%;
    }
    
    .nav-links li:first-child {
        margin-top: 0; 
    }
    
    .nav-item {
        display: block;
        width: 100%;
        padding: 15px 20px; 
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .nav-item::after {
        display: none;
    }

    .nav-item:hover, .active-link {
        background-color: #1abc9c;
        color: white;
    }
}
</style>