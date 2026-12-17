import { useState } from 'react'
import ThumbnailGallery from "./components/ThumbnailGallery"
import UploadForm from "./components/UploadForm"
import './App.css'
import {uploadHeadshot, createjob, subscribeToJob} from "./api.js"

function App() {

  const [status, setStatus] = useState("idle");
  const [thumbnails, setThumbnails] = useState([]);

  async function handleSubmit(prompt, numThumbnails, headshotFile)
  {
    let headshotUrl = null;
    setThumbnails([]);
    if (!headshotFile || !prompt){
      alert("Please upload a headshot file or enter a prompt before submitting.");
      return;
    }

    try{
      const uploadResponse = await uploadHeadshot(headshotFile);
      headshotUrl = uploadResponse.url;
      setStatus("headshot_uploaded");
    }
    catch(e){
      console.error("Error uploading headshot:", e);
      setStatus("upload_failed");
      return;
    }
    
    let jobResponse;
    try{
      jobResponse = await createjob({prompt, numThumbnails, headshotUrl});
      setStatus("generating thumnnails");
    }
    catch(e){
      console.error("Error creating job:", e);
      setStatus("job_creation_failed");
      return;
    }

    const jobId = jobResponse.job_id;
    console.log("Job created with ID:", jobId);
    
    try {
      await new Promise((resolve, reject) => {
        subscribeToJob(jobId, {
          onThumbnailReady: (data) => {
            setThumbnails((prev) => [
              ...prev,
              { ...data, status: "ready" }
            ]);
          },

          onThumbnailFailed: (data) => {
            setThumbnails((prev) => [
              ...prev,
              { ...data, status: "failed" }
            ]);
          },

          onJobComplete: () => {
            setStatus("Done");
            resolve();
          },

          onError: (error) => {
            setStatus("Error Occurred");
            reject(error);
          }
        });
      });
    } 
    catch (error) {
      console.error("SSE error:", error);
      setStatus("Error Occurred");
    }
  }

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
