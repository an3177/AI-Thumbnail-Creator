import {useState} from "react";
import './UploadForm.css'
import creatingImage from '../assets/image-creating.jpg';

function UploadForm({onSubmit}) {
    const [prompt, setPrompt] = useState("");
    const [numThumbnails, setNumThumbnails] = useState(3);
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
                    <select value={numThumbnails} 
                        onChange={(e)=>setNumThumbnails(Number(e.target.value))}>
                            <option value={1}>1</option>
                            <option value={2}>2</option>
                            <option value={3}>3</option>
                    </select>
                    <input type="file" accept="image/*" onChange={(e)=>setHeadshotFile(e.target.files[0])}/>
                </header>
                <img src={creatingImage} alt="Creating a thumbnail" />
            </div>
            <button class="submit-button" type="submit">Generate Thumbnails</button>
        </form>
    )
}

export default UploadForm;