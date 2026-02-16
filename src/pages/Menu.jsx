function Menu() {
  const cupcakes = [
    { name: "Classic Vanilla", price: "$3.50", description: "A timeless favorite with vanilla buttercream frosting" },
    { name: "Chocolate Fudge", price: "$3.75", description: "Rich chocolate cake with decadent fudge frosting" },
    { name: "Red Velvet", price: "$4.00", description: "Velvety smooth with cream cheese frosting" },
    { name: "Strawberry Delight", price: "$3.75", description: "Fresh strawberry cake with strawberry buttercream" },
    { name: "Lemon Zest", price: "$3.50", description: "Tangy lemon cake with lemon cream frosting" },
    { name: "Cookies & Cream", price: "$4.00", description: "Chocolate cake with cookie crumbles and vanilla frosting" },
    { name: "Carrot Cake", price: "$3.75", description: "Spiced carrot cake with cream cheese frosting" },
    { name: "Salted Caramel", price: "$4.25", description: "Vanilla cake with salted caramel buttercream" },
    { name: "Raspberry Swirl", price: "$4.00", description: "Vanilla cake with raspberry swirl frosting" },
    { name: "Triple Chocolate", price: "$4.50", description: "Chocolate cake, chocolate chips, and chocolate ganache" }
  ]

  return (
    <div className="page">
      <h1>Our Menu</h1>
      
      <div className="content-section">
        <p className="intro-text">
          Browse our selection of handcrafted cupcakes. All cupcakes are available 
          for individual purchase or in boxes of 6 or 12.
        </p>
        
        <div className="menu-grid">
          {cupcakes.map((cupcake, index) => (
            <div key={index} className="menu-item">
              <h3>{cupcake.name}</h3>
              <p className="price">{cupcake.price}</p>
              <p className="description">{cupcake.description}</p>
            </div>
          ))}
        </div>
        
        <div className="special-offers">
          <h2>Special Offers</h2>
          <ul>
            <li>Box of 6: Save 10%</li>
            <li>Box of 12: Save 15%</li>
            <li>Custom orders available for events and parties</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Menu
