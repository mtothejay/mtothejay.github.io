import { useState, useEffect, useCallback } from 'react'

const API_URL = 'https://api.open-meteo.com/v1/forecast?latitude=45.5017&longitude=-73.5673&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,weather_code&current_weather=true&timezone=America%2FToronto'

const CACHE_DURATION = 3 * 60 * 60 * 1000 // 3 hours

const weatherDescriptions = {
  0: 'clear sky',
  1: 'mainly clear',
  2: 'partly cloudy',
  3: 'overcast',
  45: 'foggy',
  48: 'depositing rime fog',
  51: 'light drizzle',
  53: 'moderate drizzle',
  55: 'dense drizzle',
  61: 'slight rain',
  63: 'moderate rain',
  65: 'heavy rain',
  71: 'slight snow',
  73: 'moderate snow',
  75: 'heavy snow',
  80: 'rain showers',
  81: 'moderate rain showers',
  82: 'violent rain showers',
  95: 'thunderstorm',
}

function getWeatherDescription(code) {
  return weatherDescriptions[code] || 'mixed conditions'
}

function getEditorialLine(current, daily) {
  const temp = current?.temperature
  const code = current?.weathercode

  if (code >= 95) return 'thunderstorms today — the garden will handle it, stay inside with tea'
  if (code >= 71) return 'snow in the forecast — montréal spring at its finest'
  if (code >= 61) return 'a rainy day — the containers will be grateful'
  if (code >= 51) return 'drizzly out there — no watering needed today'
  if (temp >= 28) return 'hot day ahead — water in the evening, not the morning'
  if (temp >= 22) return 'warm and lovely — perfect growing weather'
  if (temp <= 5) return 'chilly — the basil will want to stay inside today'
  if (temp <= 0) return 'below freezing — everything stays indoors'
  if (code <= 1) return 'beautiful clear day — the garden is soaking it up'
  return 'a good day to check on things'
}

function deriveNudges(daily) {
  if (!daily) return []
  const nudges = []
  const today = 0

  // Tonight cold
  if (daily.temperature_2m_min?.[today] < 5) {
    nudges.push('cold night ahead — basil and tomatoes will be happier inside')
  }

  // Rain tomorrow
  if (daily.precipitation_probability_max?.[today + 1] > 60) {
    nudges.push('rain coming tomorrow — skip watering today, the balcony will manage')
  }

  // Dry stretch
  const dryDays = daily.precipitation_probability_max?.slice(0, 5).filter(p => p < 20).length || 0
  if (dryDays >= 3) {
    nudges.push('dry stretch ahead — the greens box will need checking every morning')
  }

  // Hot tomorrow
  if (daily.temperature_2m_max?.[today + 1] > 28) {
    nudges.push('hot day tomorrow — water in the evening, not the morning')
  }

  // Windy
  if (daily.wind_speed_10m_max?.[today] > 40) {
    nudges.push("windy forecast — check that the delphinium isn't leaning too far")
  }

  return nudges.slice(0, 3)
}

export default function useWeather(cachedWeather, setCacheCallback) {
  const [weather, setWeather] = useState(cachedWeather?.data || null)
  const [loading, setLoading] = useState(!cachedWeather?.data)
  const [error, setError] = useState(null)
  const [lastFetched, setLastFetched] = useState(cachedWeather?.fetchedAt || null)

  const fetchWeather = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch(API_URL)
      if (!res.ok) throw new Error('Weather fetch failed')
      const data = await res.json()
      setWeather(data)
      setLastFetched(Date.now())
      setCacheCallback?.(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [setCacheCallback])

  useEffect(() => {
    const isCacheStale = !lastFetched || (Date.now() - lastFetched > CACHE_DURATION)
    if (isCacheStale) {
      fetchWeather()
    }
  }, [fetchWeather, lastFetched])

  const current = weather?.current_weather
  const daily = weather?.daily

  return {
    current,
    daily,
    loading,
    error,
    lastFetched,
    refresh: fetchWeather,
    description: current ? getWeatherDescription(current.weathercode) : null,
    editorialLine: current && daily ? getEditorialLine(current, daily) : null,
    nudges: deriveNudges(daily),
  }
}
