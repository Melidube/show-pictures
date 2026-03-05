import "../css/main.css";

export default function ImageShow({ image }) {
     return (
          <>
              <div className="image-show">
                    <img src={image.urls.small} alt={image.alt_description} width="150" height="100" />
              </div>
          </>
     );
}