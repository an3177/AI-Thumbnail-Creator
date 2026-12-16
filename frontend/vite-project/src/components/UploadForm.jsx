import {useState} from "react";

function UploadForm() {
    const [prompt, setPrompt] = useState("");
    const [numThumbnails, setNumThumbnails] = useState(3);

    return(
        <div className="upload-form">
            <h1>Upload Form</h1>
            <textarea rows="4" cols="50" value={prompt} 
            onChange={(e)=>setPrompt(e.target.value)} placeholder="Enter prompt here..."/>
            <p>Prompt: {prompt}</p>

            <select value={numThumbnails} 
            onChange={(e)=>setNumThumbnails(Number(e.target.value))}>
                <option value={1}>1</option>
                <option value={2}>2</option>
                <option value={3}>3</option>
            </select>

        </div>
    )
}