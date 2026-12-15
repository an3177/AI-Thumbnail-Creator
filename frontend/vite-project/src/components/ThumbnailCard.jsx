

function ThumbnailCard ({ thumbnailUrl }) {

    return (
        <div className="thumbnail-card">
            <img src={thumbnailUrl} alt="Thumbnail Preview" />
        </div>
    )
}
export default ThumbnailCard;