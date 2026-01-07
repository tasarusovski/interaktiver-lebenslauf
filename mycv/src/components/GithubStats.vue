<script setup lang="ts">
import { ref, onMounted } from 'vue'

// TypeScript Interface (uslov za ispit)
interface GithubData {
  login: string;
  public_repos: number;
  followers: number;
  avatar_url: string;
}

const userData = ref<GithubData | null>(null)
const loading = ref(true)
const error = ref(false)

// Funkcija za povlačenje podataka (Teilaufgabe B)
const fetchGithubData = async () => {
  try {
    const response = await fetch('https://api.github.com/users/tasarusovski')
    if (!response.ok) throw new Error('API Error')
    userData.value = await response.json()
  } catch (err) {
    error.value = true
  } finally {
    loading.value = false
  }
}

onMounted(fetchGithubData)
</script>

<template>
  <section id="github" class="section">
    <div class="container">
      <h2 class="section-title">GitHub Status</h2>
      <div class="glass-card github-card">
        
        <div v-if="loading" class="status-text">Daten werden geladen...</div>
        <div v-else-if="error" class="status-text error">Fehler beim Laden der Daten.</div>
        
        <div v-else-if="userData" class="github-content">
          <img :src="userData.avatar_url" alt="Avatar" class="github-avatar" />
          <div class="github-info">
            <h3>@{{ userData.login }}</h3>
            <div class="stats-row">
              <div class="stat">
                <span class="stat-label">REPOSITORIES</span>
                <div class="fake-input-small">{{ userData.public_repos }}</div>
              </div>
              <div class="stat">
                <span class="stat-label">FOLLOWERS</span>
                <div class="fake-input-small">{{ userData.followers }}</div>
              </div>
            </div>
            <a href="https://github.com/tasarusovski" target="_blank" class="btn btn-primary">
              Profil auf GitHub ansehen
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.github-card {
  max-width: 600px;
  margin: 0 auto;
}

.github-content {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.github-avatar {
  width: 120px;
  height: 120px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.5);
}

.github-info {
  flex: 1;
  text-align: left;
}

.stats-row {
  display: flex;
  gap: 1.5rem;
  margin: 1rem 0 1.5rem 0;
}

.stat {
  flex: 1;
}

.stat-label {
  font-size: 0.75rem;
  color: #6b7280;
  font-weight: 800;
  text-transform: uppercase;
  margin-bottom: 5px;
  display: block;
}

.fake-input-small {
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.4);
  padding: 0.5rem;
  border-radius: 8px;
  text-align: center;
  font-weight: bold;
  color: #111827;
}

.status-text {
  color: #6b7280;
  font-weight: bold;
}

@media (max-width: 600px) {
  .github-content {
    flex-direction: column;
    text-align: center;
  }
  .github-info { text-align: center; }
}
</style>