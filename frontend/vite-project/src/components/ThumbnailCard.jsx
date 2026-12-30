import "./ThumbnailCard.css"

function ThumbnailCard ({ thumbnail }) {

    return (
        <div className="thumbnail-card">
            <h3>{thumbnail.style_name}</h3>
            {thumbnail.status == "ready" && (
                <div className="thumbnail-variants">
                        <div>
                            <h4>Youtube</h4>
                            <img src={thumbnail.variants.youtube} alt="Youtube Thumbnail" />
                        </div>
                        <div>
                            <h4>Shorts</h4>
                            <img src={thumbnail.variants.shorts} alt="Shorts Thumbnail" />
                        </div>
                        <div>
                            <h4>Square</h4>
                            <img src={thumbnail.variants.square} alt="Square Thumbnail" />
                        </div>
                </div>
                    
                )
                
            }
            {thumbnail.status == "failed" && (
            <p>Thumbnail generation failed.</p>
            )}
        </div>
    )
}
export default ThumbnailCard;