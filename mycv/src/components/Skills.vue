<script setup lang="ts">
import { ref } from 'vue'

// TypeScript definicija za kategoriju veština
interface SkillCategory {
  title: string;
  skills: string[];
}

// Tvoji originalni podaci organizovani u niz (Array)
const skillGroups = ref<SkillCategory[]>([
  {
    title: "Sprachkenntnisse",
    skills: ["Serbisch (Muttersprache)", "Deutsch (fließend)", "Englisch (fließend)", "Spanisch (Grundkenntnisse)"]
  },
  {
    title: "EDV-Kenntnisse",
    skills: ["Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint", "Office-Anwendungen"]
  },
  {
    title: "Soziale Kompetenzen",
    skills: ["Teamarbeit", "Kundenberatung", "Kommunikation", "Organisationsfähigkeit", "Führungskompetenz", "Event-Management"]
  },
  {
    title: "Interessen & Hobbys",
    skills: ["Nageldesign", "Content Creation", "Reisen & Kulturen", "Fitnessstudio", "Führerschein Klasse B"]
  }
])
</script>

<template>
  <section id="skills" class="section">
    <div class="container">
      <h2 class="section-title">Fähigkeiten & Kenntnisse</h2>
      
      <div class="skills-grid">
        <div v-for="group in skillGroups" :key="group.title" class="glass-card skill-card">
          <h3>{{ group.title }}</h3>
          <div class="skill-tags">
            <span v-for="skill in group.skills" :key="skill" class="skill-tag">
              {{ skill }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
}

.skill-card {
  padding: 1.5rem;
  text-align: left;
}

h3 {
  margin-bottom: 1.2rem;
  font-size: 1.2rem;
  color: #000000ff; /* Ili tvoja primarna boja */
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding-bottom: 0.5rem;
}

.skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
}

.skill-tag {
  background: rgba(255, 255, 255, 0.1);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
}

.skill-tag:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
  border-color: #000000ff;
}

@media (max-width: 768px) {
  .skills-grid {
    grid-template-columns: 1fr;
  }
}
</style>