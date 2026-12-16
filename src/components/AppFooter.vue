<script setup lang="ts"></script>

<template>
  <footer>
    <div class="footer-container">
      <div class="footer-about">
        <h2>Auto<span>Bazar</span></h2>
        <p>
          Miesto, kde jednoducho nájdeš svoje vysnívané auto alebo ponúkneš svoj automobil na
          predaj.
        </p>
      </div>

      <div class="footer-links">
        <h3>Rýchle odkazy</h3>
        <RouterLink to="/">Domov</RouterLink>
        <RouterLink to="/cars">Ponuka áut</RouterLink>
        <RouterLink to="/add-car">Pridať inzerát</RouterLink>
        <RouterLink to="/favorites">Obľúbené</RouterLink>
        <RouterLink to="/contact">Kontakt</RouterLink>
      </div>

      <div class="footer-contact">
        <h3>Kontakt</h3>
        <p>info@autobazar.sk</p>
        <p>+421 900 123 456</p>
        <p>Nitra, Slovensko</p>
      </div>
    </div>

    <div class="footer-bottom">
      <p>© 2026 AutoBazar. Všetky práva vyhradené.</p>
    </div>
  </footer>
</template>

<style scoped>
footer {
  background: #111111;
  color: #ffffff;
  margin-top: 40px;
  padding: 22px 24px 14px;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 30px;
  align-items: start;
}

.footer-about h2 {
  color: #ffffff;
  font-size: 21px;
  margin: 0 0 12px;
}

.footer-about h2 span {
  color: #00e5ff;
}

.footer-about p {
  color: #d1d5db;
  line-height: 1.5;
  font-size: 14px;
  max-width: 320px;
  margin: 0;
}

.footer-links,
.footer-contact {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.footer-links h3,
.footer-contact h3 {
  color: #00e5ff;
  margin: 0 0 6px;
  font-size: 15px;
}

.footer-links a {
  color: #d1d5db;
  text-decoration: none;
  font-size: 14px;
}

.footer-links a:hover {
  color: #00e5ff;
}

.footer-contact p {
  color: #d1d5db;
  font-size: 14px;
  margin: 0;
}

.footer-bottom {
  max-width: 1200px;
  margin: 22px auto 0;
  padding-top: 12px;
  border-top: 1px solid #374151;
  text-align: center;
}

.footer-bottom p {
  color: #9ca3af;
  font-size: 12px;
  margin: 0;
}

@media (max-width: 750px) {
  .footer-container {
    grid-template-columns: 1fr;
    gap: 22px;
  }
}
</style>
