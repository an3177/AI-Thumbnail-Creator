

function ThumbnailCard ({ thumbnailUrl }) {

    return (
        <div className="thumbnail-card">
            <img src={thumbnailUrl} alt="Thumbnail Preview" />
            <p>{thumbnailUrl.status}</p>
        </div>
    )
}
export default ThumbnailCard;