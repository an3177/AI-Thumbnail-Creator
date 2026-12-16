import { useState } from 'react'
import ThumbnailCard from "./components/ThumbnailCard"
import ThumbnailGallery from "./components/ThumbnailGallery"
import './App.css'

function App() {
  return (
    <div className="homescreen">
      <header>
        <h1>AI Thumbnail Creator</h1>
        <p>Create AI-powered Thumbnails in Seconds</p>
        <p>Can be used for Youtube, Instagram, etc</p>
      </header>

      <main>
        <div>
          <ThumbnailGallery thumbnails={[]} />
        </div>
      </main>
    </div>
  )
}
export default App
