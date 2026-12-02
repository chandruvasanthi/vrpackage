import './Gallery.css';

const galleryImages = [
  "/images/products/Corrugated Boxes.webp",
  "/images/products/Printed Packaging Boxes.webp",
  "/images/products/Retail Packaging Boxes.webp",
  "/images/products/Multicolor Die Cut Box.webp",
  "/images/products/Custom Carton Boxes.webp",
  "/images/products/Oil Boxes.webp",
  "/images/products/Food Product Export Box.webp",
  "/images/products/Heavy Duty Boxes.webp",
  "/images/products/Export Packaging.webp",
  "/images/products/Corrugated Rolls.webp",
  "/images/products/Corrugated Sheets.webp",
   "/images/products/Inner Partition Divider.webp",
   "/images/products/3-Ply Corrugated Boxes.webp",
    "/images/products/5-Ply Corrugated Boxes.webp",

];

function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="gallery-container">
        <div className="gallery-heading">
          <div className="gallery-eyebrow">
            <span className="gallery-eyebrow-line"></span>
            VR PACKAGE
            <span className="gallery-eyebrow-line"></span>
          </div>

          <h2 className="section-title" id="fc">
            Factory Gallery
          </h2>

          <div className="gallery-title-accent"></div>
        </div>

        <div className="gallery-grid">
          {galleryImages.map((image, index) => (
            <div
              className={`gallery-card gallery-card-${index + 1}`}
              key={image}
            >
              <img
                src={image}
                alt="Industrial Packaging Solutions"
                loading="lazy"
              />

              <div className="gallery-card-overlay"></div>

              <div className="gallery-card-index">
                {String(index + 1).padStart(2, '0')}
              </div>

              <div className="gallery-card-corner"></div>
            </div>
          ))}
        </div>

        <div className="gallery-bottom-line">
          <span></span>
          <p>Industrial Packaging Solutions</p>
          <span></span>
        </div>
      </div>
    </section>
  );
}

export default Gallery;
