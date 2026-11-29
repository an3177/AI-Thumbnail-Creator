const API_BASE = "/api";

export async function uploadHeadshot(file){
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch(`${API_BASE}/upload-headshot`, {
        method: "POST",
        body: formData,
    });
    if (!res.ok){
        throw new Error("Failed to upload headshot");
    }
    return res.json();
}