function ThumbnailGallery({thumbnails}){
    //thumbnails will look like this: [{id: 1, url: "https://example.com/thumbnail1.jpg"}, {id: 2, url: "https://example.com/thumbnail2.jpg"}]
    return(
        <div className="thumbnail-gallery">
            <h1>Thumbnail Gallery</h1>
            {thumbnails.map((thumbnail)=>(
                <ThumbnailCard key={thumbnail.id} thumbnailUrl={thumbnail.url}/>
            ))}
        </div>
    )
}

export default ThumbnailGallery;