import ThumbnailCard from "./ThumbnailCard";

function ThumbnailGallery({thumbnails}){
    //thumbnails will look like this: [{id: 1, url: "https://example.com/thumbnail1.jpg"}, {id: 2, url: "https://example.com/thumbnail2.jpg"}]
    return(
        <div className="thumbnail-gallery">
            <h1>Thumbnail Gallery</h1>
            {thumbnails.map((thumbnail)=>(
                <ThumbnailCard key={thumbnail.thumbnail_id} thumbnailUrl={thumbnail.imagekit_url} thumbstatus={status}/>
            ))}
        </div>
    )
}

export default ThumbnailGallery;
