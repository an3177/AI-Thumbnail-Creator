

function ThumbnailCard ({ thumbnailUrl, thumbstatus }) {

    return (
        <div className="thumbnail-card">
            <img src={thumbnailUrl} alt="Thumbnail Preview" />
            <p>{thumbstatus}</p>
        </div>
    )
}
export default ThumbnailCard;