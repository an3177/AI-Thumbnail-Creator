import {useState} from "react";

function UploadForm() {
    const [prompt, setPrompt] = useState("");

    return(
        <div className="upload-form">
            <h1>Upload Form</h1>
            <textarea rows="4" cols="50" value={prompt} 
            onChange={(e)=>setPrompt(e.target.value)} placeholder="Enter prompt here..."/>
            <p>Prompt: {prompt}</p>

        </div>
    )
}