import {useState} from "react";

function UploadForm({onSubmit}) {
    const [prompt, setPrompt] = useState("");
    const [numThumbnails, setNumThumbnails] = useState(3);
    const [headshotFile, setHeadshotFile] = useState(null);

    function handleSubmit(e){
        e.preventDefault();
        onSubmit({prompt, numThumbnails, headshotFile});
    }

    return(
        <form onSubmit={handleSubmit} className="upload-form">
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

            <input type="file" accept="image/*" onChange={(e)=>setHeadshotFile(e.target.files[0])}/>
            <button type="submit">Generate Thumbnails</button>
        </form>
    )
}

export default UploadForm;