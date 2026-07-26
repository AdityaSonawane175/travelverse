import "./Gallery.css";
import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";

const images = [
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
  "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200",
  "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=1200",
  "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200",
];

function Gallery() {
  return (
    <section className="gallery" data-aos="fade-up">
      <h2>Travel Gallery</h2>
      <p>Explore beautiful moments from our travelers.</p>

      <PhotoProvider>
        <div className="gallery-grid">
          {images.map((img, index) => (
            <PhotoView key={index} src={img}>
              <img
                src={img}
                alt={`Travel ${index + 1}`}
                className="gallery-img"
              />
            </PhotoView>
          ))}
        </div>
      </PhotoProvider>
    </section>
  );
}

export default Gallery;