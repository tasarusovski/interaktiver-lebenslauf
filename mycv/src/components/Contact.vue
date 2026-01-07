<script setup lang="ts">
import { ref } from 'vue'

// TypeScript definicija za formu (Uslov za ispit)
interface ContactForm {
  name: string;
  email: string;
  message: string;
}

const formData = ref<ContactForm>({
  name: '',
  email: '',
  message: ''
})

const handleSubmit = () => {
  // Simulacija slanja
  alert(`Danke ${formData.value.name}, Ihre Nachricht wurde gesendet!`)
  // Reset polja
  formData.value = { name: '', email: '', message: '' }
}
</script>

<template>
  <section id="contact" class="section">
    <div class="container">
      <h2 class="section-title">Kontakt</h2>
      <div class="contact-grid">
        
        <div class="glass-card contact-card">
          <h3>Kontaktinformationen</h3>
          <div class="contact-items">
            <div class="contact-item">
              <p class="contact-label">EMAIL</p>
              <div class="fake-input">tasarusovski@gmail.com</div>
            </div>
            <div class="contact-item">
              <p class="contact-label">TELEFON</p>
              <div class="fake-input">0172 8595711</div>
            </div>
            <div class="contact-item">
              <p class="contact-label">ADRESSE</p>
              <div class="fake-input">Mettingerstrasse 117, 73072 Esslingen</div>
            </div>
          </div>
        </div>

        <div class="glass-card contact-card">
          <h3>Nachricht senden</h3>
          <form class="contact-form" @submit.prevent="handleSubmit">
            <div class="form-group">
              <label for="name">NAME</label>
              <input v-model="formData.name" type="text" id="name" placeholder="Ihr Name" required>
            </div>
            <div class="form-group">
              <label for="email">EMAIL</label>
              <input v-model="formData.email" type="email" id="email" placeholder="ihre.email@beispiel.de" required>
            </div>
            <div class="form-group">
              <label for="message">NACHRICHT</label>
              <textarea v-model="formData.message" id="message" rows="5" placeholder="Ihre Nachricht..." required></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-full">Nachricht senden</button>
          </form>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
/* Grid sistem iz tvog CSS-a */
.contact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 3rem;
}

/* Glassmorphism stil iz tvog CSS-a */
.glass-card {
  backdrop-filter: blur(24px);
  background-color: rgba(255, 255, 255, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 1.5rem;
  padding: 2.5rem;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  text-align: left;
}

h3 {
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  color: #111827;
}

/* Tamno sivi labeli kao na slici */
.contact-label, label {
  font-size: 0.875rem;
  color: #6b7280; /* Tamno siva */
  font-weight: 600;
  text-transform: uppercase;
  display: block;
  margin-bottom: 0.5rem;
}

/* Stil za sva polja (i prava i lažna) */
.fake-input, input, textarea {
  width: 100%;
  padding: 0.75rem 1rem;
  backdrop-filter: blur(12px);
  background-color: rgba(255, 255, 255, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 0.75rem;
  font-size: 1rem;
  color: #374151; /* Sivkasta boja teksta u poljima */
  outline: none;
  font-family: inherit;
}

/* Placeholder boja */
input::placeholder, textarea::placeholder {
  color: #9ca3af;
}

/* Specifični razmaci za formu */
.form-group, .contact-item {
  margin-bottom: 1.5rem;
}

/* Dugme stil iz tvog CSS-a */
.btn-primary {
  backdrop-filter: blur(12px);
  background-color: rgba(255, 255, 255, 0.4);
  color: #111827;
  border: 1px solid rgba(255, 255, 255, 0.5);
  padding: 0.75rem 1.5rem;
  border-radius: 0.75rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  background-color: rgba(255, 255, 255, 0.6);
  transform: translateY(-2px);
}

.btn-full {
  width: 100%;
}

textarea {
  resize: vertical;
  min-height: 120px;
}
</style>