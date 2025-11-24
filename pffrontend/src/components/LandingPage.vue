<template>
  <div class="landing-page-hero" id="landing-section">
    <div class="hero-container">
      <div class="hero-content">
        <h1 class="hero-title">Weathering U</h1>
        <p class="hero-description">
          Layanan Weathering U adalah web service tepercaya yang menyediakan ramalan cuaca akurat dan terkini untuk seluruh wilayah Indonesia. Kami menawarkan data cuaca yang komprehensif serta API yang fleksibel dan mudah diintegrasikan untuk mendukung kebutuhan aplikasi, penelitian, atau bisnis Anda.
        </p>
        <button class="cta-button">Lihat API Documentation</button>
      </div>
      <div class="hero-image-container">
        <img :src="heroImageSrc" alt="Ilustrasi Ramalan Cuaca" class="hero-image">
      </div>
    </div>
  </div>
</template>

<script>
import PlaceholderImage from '@/assets/haha.png'; 

export default {
  name: 'LandingPage',
  data() {
    return {
      heroImageSrc: PlaceholderImage
    };
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700&display=swap');

.landing-page-hero {
  background-color: #0d2c4b;
  color: white;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding-top: 140px;
  padding-bottom: 50px;
  font-family: 'Inter', sans-serif;
}

.hero-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 0 40px;
}

/* ===== HERO CONTENT ===== */
.hero-content {
  flex: 1;
  max-width: 550px;
  padding-right: 40px;
}

.hero-title {
  font-family: 'Poppins', sans-serif;
  font-weight: 700;
  font-size: 3.5rem;
  line-height: 1.1;
  margin-bottom: 15px;
  color: #1abc9c;
  letter-spacing: -1px;
}

.hero-description {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 1.15rem;
  line-height: 1.8;
  margin-bottom: 30px;
  color: #f0f0f0;
}

/* ===== CTA BUTTON ===== */
.cta-button {
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  font-size: 1rem;
  padding: 12px 28px;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  background-color: #1abc9c;
  color: white;
  transition: background-color 0.3s, transform 0.2s;
}

.cta-button:hover {
  background-color: #16a085;
  transform: translateY(-2px);
}

/* ===== HERO IMAGE ===== */
.hero-image-container {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  background: transparent; /* container transparan */
}

.hero-image {
  max-width: 100%;
  width: 500px;
  height: auto;
  border-radius: 10px;
  background: transparent; /* memastikan gambar transparan */
  display: block;
  filter: drop-shadow(0 10px 30px rgba(0,0,0,0.2)); /* shadow mengikuti bentuk gambar */
}

/* ======================
   RESPONSIVE DESIGN
====================== */
@media (max-width: 900px) {
  .landing-page-hero {
    padding-top: 100px;
  }
  .hero-container {
    flex-direction: column;
    padding: 20px;
  }
  .hero-image-container {
    order: 1;
    margin-bottom: 30px;
  }
  .hero-content {
    order: 2;
    padding-right: 0;
    text-align: center;
    max-width: 100%;
  }
  .hero-title {
    font-size: 2.5rem;
    letter-spacing: -0.5px;
  }
  .hero-description {
    font-size: 1rem;
    line-height: 1.6;
  }
  .cta-button {
    padding: 10px 20px;
    font-size: 0.95rem;
  }
  .hero-image {
    width: 90%;
    max-width: 350px;
  }
}
</style>
