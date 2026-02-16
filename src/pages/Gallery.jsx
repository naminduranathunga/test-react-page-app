function Gallery() {
  const galleryItems = [
    { title: "Birthday Celebration", description: "Colorful cupcakes for a special birthday party" },
    { title: "Wedding Elegance", description: "Elegant white and gold cupcakes for weddings" },
    { title: "Holiday Specials", description: "Festive cupcakes for Christmas and holidays" },
    { title: "Custom Designs", description: "Personalized cupcakes with custom decorations" },
    { title: "Seasonal Flavors", description: "Limited edition seasonal cupcake collections" },
    { title: "Mini Cupcakes", description: "Bite-sized treats perfect for parties" }
  ]

  return (
    <div className="page">
      <h1>Gallery</h1>
      
      <div className="content-section">
        <p className="intro-text">
          Take a look at some of our beautiful cupcake creations. Each one is 
          carefully crafted with attention to detail and artistic flair.
        </p>
        
        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <div key={index} className="gallery-item">
              <div className="gallery-placeholder">
                <span className="gallery-icon">🧁</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
        
        <div className="gallery-note">
          <p>
            <strong>Note:</strong> All images shown are examples of our work. 
            We can create custom designs based on your preferences and event theme.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Gallery
