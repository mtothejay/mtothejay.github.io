import { useState, useCallback, useEffect } from 'react'
import { loadState, saveState } from '../store/gardenStore'

export default function useGardenState() {
  const [state, setState] = useState(loadState)

  useEffect(() => {
    saveState(state)
  }, [state])

  const updateTrayCell = useCallback((cellId, updates) => {
    setState(prev => ({
      ...prev,
      trays: {
        ...prev.trays,
        [cellId]: { ...prev.trays[cellId], ...updates },
      },
    }))
  }, [])

  const updateContainer = useCallback((containerId, updates) => {
    setState(prev => ({
      ...prev,
      containers: {
        ...prev.containers,
        [containerId]: { ...prev.containers[containerId], ...updates },
      },
    }))
  }, [])

  const waterContainer = useCallback((containerId) => {
    const today = new Date().toISOString().split('T')[0]
    setState(prev => {
      const existing = prev.containers[containerId] || {}
      const wateredDates = existing.wateredDates || []
      if (wateredDates[wateredDates.length - 1] === today) return prev
      return {
        ...prev,
        containers: {
          ...prev.containers,
          [containerId]: { ...existing, wateredDates: [...wateredDates, today] },
        },
      }
    })
  }, [])

  const toggleChecklistItem = useCallback((taskId) => {
    setState(prev => {
      const existing = prev.checklist[taskId]
      const completed = !existing?.completed
      return {
        ...prev,
        checklist: {
          ...prev.checklist,
          [taskId]: {
            completed,
            completedDate: completed ? new Date().toISOString().split('T')[0] : null,
          },
        },
      }
    })
  }, [])

  const setWeatherMode = useCallback((mode) => {
    setState(prev => ({ ...prev, weatherMode: mode }))
  }, [])

  const setWeatherCache = useCallback((data) => {
    setState(prev => ({
      ...prev,
      weatherCache: { data, fetchedAt: Date.now() },
    }))
  }, [])

  return {
    state,
    updateTrayCell,
    updateContainer,
    waterContainer,
    toggleChecklistItem,
    setWeatherMode,
    setWeatherCache,
  }
}
