<script setup lang="ts">
import Education from './components/Education.vue'
import GithubStats from './components/GithubStats.vue'
import Skills from './components/Skills.vue'
import Contact from './components/Contact.vue'
</script>

<template>
  <div class="background"></div>
  <div class="background-overlay"></div>

  <header class="header">
    <nav class="nav container">
      <div class="nav-brand">Tatjana Rusovski</div>
    </nav>
  </header>

  <main class="container">
    <AboutMe />

    <Education />

    <Skills />

    <Contact />
  </main>

  <footer class="footer">
    <div class="container">
      <p>© 2026 Tatjana Rusovski. Alle Rechte vorbehalten.</p>
    </div>
  </footer>
</template>

<style>
/* Ovde možeš držati globalne stilove za container i pozadinu ako već nisu u main.ts */
.container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
}

.section {
  margin-bottom: 4rem;
}

.section-title {
  font-size: 2rem;
  margin-bottom: 2rem;
  text-align: center;
  color: white;
}

.footer {
  text-align: center;
  padding: 2rem;
  color: rgba(255, 255, 255, 0.5);
  font-size: 0.9rem;
}
</style>