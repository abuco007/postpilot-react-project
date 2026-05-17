export async function fetchRandomCaption() {
  const response = await fetch('https://dummyjson.com/quotes/random')

  if (!response.ok) {
    throw new Error('Could not load a caption idea. Please try again.')
  }

  const data = await response.json()
  return `"${data.quote}" - ${data.author}`
}
