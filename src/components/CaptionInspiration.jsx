import { useEffect, useState } from 'react'
import { fetchRandomCaption } from '../services/captionApi'

function CaptionInspiration({ onUseCaption }) {
  const [captionIdea, setCaptionIdea] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadCaptionIdea() {
    try {
      setIsLoading(true)
      setError('')
      setCaptionIdea('')
      const idea = await fetchRandomCaption()
      setCaptionIdea(idea)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    let isActive = true

    async function loadInitialCaption() {
      try {
        const idea = await fetchRandomCaption()

        if (isActive) {
          setCaptionIdea(idea)
        }
      } catch (err) {
        if (isActive) {
          setError(err.message)
        }
      } finally {
        if (isActive) {
          setIsLoading(false)
        }
      }
    }

    loadInitialCaption()

    return () => {
      isActive = false
    }
  }, [])

  return (
    <aside className="caption-box">
      <div>
        <p className="eyebrow">Caption inspiration</p>
        <h2>Need an idea?</h2>
        <p className="caption-intro">Use a quick quote as a starting point for your caption.</p>
      </div>

      {isLoading && <p className="helper-text">Loading a fresh idea...</p>}
      {error && <p className="error-text">{error}</p>}
      {!isLoading && !error && captionIdea && <p className="quote-text">{captionIdea}</p>}

      <div className="caption-actions">
        <button
          type="button"
          className="secondary-button"
          onClick={loadCaptionIdea}
          disabled={isLoading}
        >
          New idea
        </button>
        <button
          type="button"
          className="primary-button"
          onClick={() => onUseCaption(captionIdea)}
          disabled={!captionIdea || isLoading}
        >
          Use caption
        </button>
      </div>
    </aside>
  )
}

export default CaptionInspiration
