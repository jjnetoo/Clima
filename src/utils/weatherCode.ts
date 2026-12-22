export function getWeatherDescription(weatherCode: number): string {
  if (!Number.isFinite(weatherCode)) {
    return 'Condição desconhecida'
  }

  if (weatherCode === 0) return 'Céu limpo'
  if ([1, 2, 3].includes(weatherCode)) return 'Predominantemente limpo, parcialmente nublado e nublado'
  if ([45, 48].includes(weatherCode)) return 'Neblina e neblina com geada'
  if ([51, 53, 55].includes(weatherCode)) return 'Garoa: leve, moderada e intensa'
  if ([56, 57].includes(weatherCode)) return 'Garoa congelante: leve e intensa'
  if ([61, 63, 65].includes(weatherCode)) return 'Chuva: leve, moderada e forte'
  if ([66, 67].includes(weatherCode)) return 'Chuva congelante: leve e forte'
  if ([71, 73, 75].includes(weatherCode)) return 'Neve: leve, moderada e forte'
  if (weatherCode === 77) return 'Grãos de neve'
  if ([80, 81, 82].includes(weatherCode)) return 'Pancadas de chuva: leve, moderada e violenta'
  if ([85, 86].includes(weatherCode)) return 'Pancadas de neve: leve e forte'
  if (weatherCode === 95) return 'Tempestade: leve ou moderada'
  if ([96, 99].includes(weatherCode)) return 'Tempestade com granizo leve e forte'

  return 'Condição desconhecida'
}
