import { useState } from 'react'
import ThumbnailCard from "./components/ThumbnailCard"
import ThumbnailGallery from "./components/ThumbnailGallery"
import UploadForm from "./components/UploadForm"
import './App.css'
import {uploadHeadshot, createjob, subscribeToJob} from "./api.js"

function App() {

  async function handleSubmit(prompt, numThumbnails, headshotFile)
  {
    let headshotUrl = null;
    if (!headshotFile){
      alert("Please upload a headshot file");
      return;
    }

    try{
      const uploadResponse = await uploadHeadshot(headshotFile);
      headshotUrl = uploadResponse.url;
    }
    catch(e){
      console.error("Error uploading headshot:", e);
      return;
    }
    
    let jobResponse;
    try{
      jobResponse = await createjob({prompt, numThumbnails, headshotUrl});
    }
    catch(e){
      console.error("Error creating job:", e);
      return;
    }

    const jobId = jobResponse.job_id;
    console.log("Job created with ID:", jobId);
    
    subscribeToJob(jobId, {
      onThumbnailReady: (data)=>{
        console.log("Thumbnail ready:", data);
        setThumbnails((prevThumbnails)=>[...prevThumbnails, ...data]);
      },
      onThumbnailFailed: (data)=>{
        setThumbnails((prevThumbnails)=>[...prevThumbnails, ...data]);
      },
      onJobComplete: (data)=>{
        console.log("Job completed:", data);
      },
      onError: (event)=>{
        console.error("Error in job subscription:", event);
      }
    })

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
export default App;
