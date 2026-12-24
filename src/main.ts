import './style.css'
import { searchWeather } from './services/openMeteo'
import type { CombinedWeatherData } from './types/weather'
import { getCardinalDirection } from './utils/windDirection'
import { getWeatherDescription } from './utils/weatherCode'

type AppState = 'empty' | 'loading' | 'result'

const app = document.querySelector<HTMLDivElement>('#app')

if (!app) {
  throw new Error('Elemento raiz da aplicação não encontrado.')
}

app.innerHTML = `
  <button
    class="theme-toggle"
    id="theme-toggle"
    type="button"
    aria-label="Ativar tema claro"
    title="Ativar tema claro"
  >
    <span class="theme-toggle-icon" aria-hidden="true">☾</span>
  </button>
  <main class="weather-app">
    <h1 class="app-title">Breeze</h1>
    <form class="search" id="weather-search" autocomplete="off">
      <label class="sr-only" for="city-input">Nome da cidade</label>
      <input
        id="city-input"
        name="city"
        type="search"
        placeholder="Digite o nome da cidade"
      >
      <button id="search-button" type="submit" aria-label="Buscar clima">
        Buscar
      </button>
    </form>

    <section class="weather-card" id="weather-card" aria-live="polite">
      <div class="empty-state">
        <div class="empty-icon" aria-hidden="true">☁️</div>
        <p>Pesquise uma cidade para ver o clima</p>
      </div>
    </section>
  </main>
`

const form = document.querySelector<HTMLFormElement>('#weather-search')
const input = document.querySelector<HTMLInputElement>('#city-input')
const button = document.querySelector<HTMLButtonElement>('#search-button')
const weatherCard = document.querySelector<HTMLElement>('#weather-card')
const themeToggle = document.querySelector<HTMLButtonElement>('#theme-toggle')

if (!form || !input || !button || !weatherCard || !themeToggle) {
  throw new Error('Estrutura da interface não encontrada.')
}

const weatherForm = form
const cityInput = input
const searchButton = button
const weatherCardElement = weatherCard
const themeToggleButton = themeToggle
const themeToggleIcon = themeToggleButton.querySelector<HTMLElement>('.theme-toggle-icon')

if (!themeToggleIcon) {
  throw new Error('Ícone do botão de tema não encontrado.')
}

const themeToggleIconElement = themeToggleIcon

function setTheme(theme: 'light' | 'dark'): void {
  document.documentElement.dataset.theme = theme
  const nextTheme = theme === 'dark' ? 'light' : 'dark'
  themeToggleButton.setAttribute('aria-label', `Ativar tema ${nextTheme === 'light' ? 'claro' : 'escuro'}`)
  themeToggleButton.title = `Ativar tema ${nextTheme === 'light' ? 'claro' : 'escuro'}`
  themeToggleIconElement.textContent = theme === 'dark' ? '☾' : '☀'
}

setTheme('dark')
themeToggleButton.addEventListener('click', () => {
  const isDark = document.documentElement.dataset.theme !== 'light'
  setTheme(isDark ? 'light' : 'dark')
})

let isSearching = false

function setAppState(state: AppState): void {
  if (state === 'empty') {
    weatherCardElement.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon" aria-hidden="true">☁️</div>
        <p>Pesquise uma cidade para ver o clima</p>
      </div>
    `
  }

  if (state === 'loading') {
    weatherCardElement.innerHTML = `
      <div class="loading-state" role="status">
        <span class="spinner" aria-hidden="true"></span>
        <p>Consultando o clima...</p>
      </div>
    `
  }

  cityInput.disabled = state === 'loading'
  searchButton.disabled = state === 'loading'
  weatherForm.setAttribute('aria-busy', state === 'loading' ? 'true' : 'false')
}

function formatCurrentDate(timezone: string): string {
  try {
    return new Intl.DateTimeFormat('pt-BR', {
      timeZone: timezone,
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date())
  } catch {
    return new Intl.DateTimeFormat('pt-BR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date())
  }
}

function renderResult(data: CombinedWeatherData): void {
  const { city, current, currentUnits } = data
  const isDay = current.is_day === 1
  const cardinal = getCardinalDirection(current.wind_direction_10m)
  const escapeHtml = (value: string): string =>
    value.replace(/[&<>"']/g, (character) => {
      const entities: Record<string, string> = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;',
      }
      return entities[character]
    })

  weatherCardElement.innerHTML = `
    <aside class="weather-sidebar">
      <div class="temperature">
        ${current.temperature_2m}${currentUnits.temperature_2m}
      </div>
      <p class="location">${escapeHtml(city.name)}, ${escapeHtml(city.country_code)}</p>
      <p class="current-date">${formatCurrentDate(city.timezone)}</p>
      <div class="day-period">
        <span class="day-icon" aria-hidden="true">${isDay ? '☀️' : '🌙'}</span>
        <span>${isDay ? 'Dia' : 'Noite'}</span>
      </div>
      <p class="weather-condition">${getWeatherDescription(current.weather_code)}</p>
    </aside>

    <div class="weather-details">
      <article class="weather-detail">
        <span class="detail-label">Umidade</span>
        <strong class="detail-value">${current.relative_humidity_2m}${currentUnits.relative_humidity_2m}</strong>
      </article>

      <article class="weather-detail">
        <span class="detail-label">Sensação térmica</span>
        <strong class="detail-value">${current.apparent_temperature}${currentUnits.apparent_temperature}</strong>
      </article>

      <article class="weather-detail">
        <span class="detail-label">Precipitação</span>
        <strong class="detail-value">${current.precipitation_probability}${currentUnits.precipitation_probability}</strong>
      </article>

      <article class="weather-detail">
        <span class="detail-label">Vento</span>
        <strong class="detail-value">${current.wind_speed_10m} ${currentUnits.wind_speed_10m} · ${current.wind_direction_10m}° (${cardinal})</strong>
      </article>
    </div>
  `

}

async function handleSearch(): Promise<void> {
  if (isSearching) return

  const cityName = cityInput.value.trim()
  if (!cityName) {
    setAppState('empty')
    return
  }

  isSearching = true
  setAppState('loading')

  try {
    const result = await searchWeather(cityName)

    if (result) {
      renderResult(result)
    } else {
      setAppState('empty')
    }
  } catch {
    setAppState('empty')
  } finally {
    isSearching = false
    cityInput.disabled = false
    searchButton.disabled = false
    weatherForm.setAttribute('aria-busy', 'false')
  }
}

weatherForm.addEventListener('submit', (event) => {
  event.preventDefault()
  void handleSearch()
})
