import { useState } from 'react'
import ThumbnailCard from "./components/ThumbnailCard"
import ThumbnailGallery from "./components/ThumbnailGallery"
import UploadForm from "./components/UploadForm"
import './App.css'

function App() {

  function handleSubmit(formData)
  {
    console.log(formData);
  }

  const [thumbnails, setThumbnails] = useState([]);

  return (
    <div className="homescreen">
      <header>
        <h1>AI Thumbnail Creator</h1>
        <p>Create AI-powered Thumbnails in Seconds</p>
        <p>Can be used for Youtube, Instagram, etc</p>
      </header>

      <main>
        <div>
          <UploadForm onSubmit={handleSubmit} />
          <ThumbnailGallery thumbnails={thumbnails} />
        </div>
      </main>
    </div>
  )
}
export default App
