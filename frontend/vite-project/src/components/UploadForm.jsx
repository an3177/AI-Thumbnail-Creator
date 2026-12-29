import {useState} from "react";
import './UploadForm.css'
import creatingImage from '../assets/image-creating.jpg';

function UploadForm({onSubmit}) {
    const [prompt, setPrompt] = useState("");
    const [numThumbnails, setNumThumbnails] = useState(1);
    const [headshotFile, setHeadshotFile] = useState(null);

    function handleSubmit(e){
        e.preventDefault();
        onSubmit(prompt, numThumbnails, headshotFile);
    }

    return(
        <form onSubmit={handleSubmit} className="upload-form">
            <div class="container">
                <header>
                    <div class="header-container">
                        <h1>AI Thumbnail Creator</h1>
                        <p>Create Your AI-powered Thumbnails in Seconds</p>
                    </div>
                    <textarea rows="10" cols="60" value={prompt} 
                    onChange={(e)=>setPrompt(e.target.value)} placeholder="Enter prompt here..."/>
                    <div class="other-inputs">
                        <select class="input-change" value={numThumbnails} 
                        onChange={(e)=>setNumThumbnails(Number(e.target.value))}>
                            <option value={1}>Minimalist</option>
                            <option value={2}>Cinematic</option>
                            <option value={3}>Vibrant</option>
                        </select>
                        <input type="file" class="input-change" accept="image/*" onChange={(e)=>setHeadshotFile(e.target.files[0])}/>
                    </div>
                </header>
                <img src={creatingImage} alt="Creating a thumbnail" />
            </div>
            <button class="submit-button input-change" type="submit">Generate Thumbnails</button>
        </form>
    )
}

export default UploadForm;