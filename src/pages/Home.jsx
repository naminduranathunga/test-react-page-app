function Home() {
  return (
    <div className="page">
      <div className="hero">
        <h1>Welcome to Cupcake Delights</h1>
        <p className="subtitle">Sweet treats for every occasion</p>
      </div>
      
      <div className="content-section">
        <h2>Our Delicious Cupcakes</h2>
        <p>
          Indulge in our handcrafted cupcakes made with the finest ingredients. 
          Each cupcake is baked fresh daily with love and care. From classic vanilla 
          to exotic flavors, we have something to satisfy every sweet tooth.
        </p>
        
        <div className="feature-grid">
          <div className="feature-card">
            <h3>🍰 Fresh Daily</h3>
            <p>All our cupcakes are baked fresh every morning</p>
          </div>
          <div className="feature-card">
            <h3>🎨 Custom Designs</h3>
            <p>We create beautiful custom designs for special occasions</p>
          </div>
          <div className="feature-card">
            <h3>🌱 Quality Ingredients</h3>
            <p>Only the finest, locally sourced ingredients</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
