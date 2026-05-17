import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import { useLocalStorage } from './hooks/useLocalStorage'
import About from './pages/About'
import Dashboard from './pages/Dashboard'
import Planner from './pages/Planner'

function App() {
  const [posts, setPosts] = useLocalStorage('postpilot-posts', [])

  function createPost(postData) {
    const newPost = {
      id: crypto.randomUUID(),
      ...postData,
    }

    setPosts((currentPosts) => [newPost, ...currentPosts])
  }

  function updatePost(postId, updatedData) {
    setPosts((currentPosts) =>
      currentPosts.map((post) =>
        post.id === postId ? { ...post, ...updatedData } : post,
      ),
    )
  }

  function deletePost(postId) {
    setPosts((currentPosts) => currentPosts.filter((post) => post.id !== postId))
  }

  return (
    <div className="app-shell">
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard posts={posts} />} />
        <Route
          path="/planner"
          element={
            <Planner
              posts={posts}
              onCreatePost={createPost}
              onUpdatePost={updatePost}
              onDeletePost={deletePost}
            />
          }
        />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  )
}

export default App
