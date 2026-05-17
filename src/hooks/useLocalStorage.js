import { useEffect, useState } from 'react'

function getStoredValue(key, initialValue) {
  try {
    const savedValue = localStorage.getItem(key)

    if (savedValue) {
      return JSON.parse(savedValue)
    }
  } catch (error) {
    console.error('LocalStorage data could not be read:', error)
  }

  return initialValue
}

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => getStoredValue(key, initialValue))

  // Save the latest React state to LocalStorage every time it changes.
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}
