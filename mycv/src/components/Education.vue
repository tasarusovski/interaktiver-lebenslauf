<script setup lang="ts">
import { ref } from 'vue'

// TypeScript definicija za tvoje škole
interface EducationEntry {
  id: string;
  title: string;
  institution: string;
  period: string;
  description: string;
}

// Svi tvoji podaci prebačeni u TypeScript listu
const educationHistory = ref<EducationEntry[]>([
  {
    id: 'edu1',
    title: 'Bachelor - Medien- und Softwareinformatik',
    institution: 'Hochschule Esslingen',
    period: '09.2024 - Heute',
    description: 'Studium mit Schwerpunkt auf Softwareentwicklung, Medientechnologie und digitale Anwendungen. Erwerb fundierter Kenntnisse in Programmierung, Webentwicklung und Mediengestaltung.'
  },
  {
    id: 'edu2',
    title: 'Abitur',
    institution: 'Sozialwissenschaftliches Gymnasium Tübingen',
    period: '09.2020 - 06.2023',
    description: 'Allgemeine Hochschulreife mit sozialwissenschaftlichem Schwerpunkt. Fundierte Ausbildung in gesellschaftlichen und wissenschaftlichen Fächern.'
  },
  {
    id: 'edu3',
    title: 'Mittlere Reife',
    institution: 'Werkrealschule Rottenburg am Neckar',
    period: '09.2019 - 07.2020',
    description: 'Erwerb der mittleren Reife als Grundlage für die weitere schulische Laufbahn.'
  },
  {
    id: 'edu4',
    title: 'Hauptschulabschluss',
    institution: 'Werkrealschule Rottenburg am Neckar',
    period: '09.2017 - 07.2019',
    description: 'Erfolgreicher Abschluss der Hauptschule nach dem Umzug nach Deutschland.'
  },
  {
    id: 'edu5',
    title: 'Grundschule',
    institution: 'Sremska Mitrovica, Serbien',
    period: '2009 - 2017',
    description: 'Grundschulausbildung in Serbien, wo ich meine ersten schulischen Erfahrungen sammelte.'
  }
])

// Reaktivno stanje: pamti koja je kartica otvorena (null znači nijedna)
const activeId = ref<string | null>(null)

// Funkcija za toggle (otvaranje/zatvaranje)
const toggle = (id: string) => {
  activeId.value = activeId.value === id ? null : id
}
</script>

<template>
  <section id="education" class="section">
    <div class="container">
      <h2 class="section-title">Ausbildung</h2>
      
      <div 
        v-for="edu in educationHistory" 
        :key="edu.id" 
        class="education-item glass-card"
        :class="{ 'is-active': activeId === edu.id }"
      >
        <div class="education-header" @click="toggle(edu.id)" style="cursor: pointer;">
          <div class="education-title">
            <h3>{{ edu.title }}</h3>
            <p class="institution">{{ edu.institution }}</p>
          </div>
          <div class="period-container">
            <span class="period">{{ edu.period }}</span>
            <span class="toggle-icon" :class="{ 'rotated': activeId === edu.id }">▼</span>
          </div>
        </div>

        <transition name="slide">
          <div v-if="activeId === edu.id" class="education-details">
            <p>{{ edu.description }}</p>
          </div>
        </transition>
      </div>
    </div>
  </section>
</template>

<style scoped>
.education-item {
  margin-bottom: 1.5rem;
  transition: all 0.3s ease;
}

.education-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.period-container {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: fit-content;
}

.toggle-icon {
  transition: transform 0.3s ease;
  font-size: 0.8rem;
  opacity: 0.7;
}

.rotated {
  transform: rotate(180deg);
}

.education-details {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  line-height: 1.6;
}

/* Stilovi za animaciju */
.slide-enter-active, .slide-leave-active {
  transition: all 0.3s ease-out;
  max-height: 200px;
  overflow: hidden;
}
.slide-enter-from, .slide-leave-to {
  max-height: 0;
  opacity: 0;
}

@media (max-width: 600px) {
  .education-header {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>