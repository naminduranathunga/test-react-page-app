function About() {
  return (
    <div className="page">
      <h1>About Cupcake Delights</h1>
      
      <div className="content-section">
        <h2>Our Story</h2>
        <p>
          Cupcake Delights was founded in 2015 with a simple mission: to create 
          the most delicious and beautiful cupcakes that bring joy to every celebration. 
          What started as a small home bakery has grown into a beloved local bakery 
          known for our creativity and commitment to quality.
        </p>
        
        <h2>Our Philosophy</h2>
        <p>
          We believe that every cupcake should be a work of art. Our bakers combine 
          traditional techniques with innovative flavors to create unique treats that 
          delight both the eyes and the taste buds. We use only premium ingredients 
          and never compromise on quality.
        </p>
        
        <h2>Meet the Team</h2>
        <div className="team-grid">
          <div className="team-member">
            <h3>Sarah Johnson</h3>
            <p className="role">Head Baker & Founder</p>
            <p>With over 15 years of baking experience, Sarah brings passion and expertise to every creation.</p>
          </div>
          <div className="team-member">
            <h3>Mike Chen</h3>
            <p className="role">Pastry Chef</p>
            <p>Mike specializes in intricate designs and flavor combinations that surprise and delight.</p>
          </div>
          <div className="team-member">
            <h3>Emma Davis</h3>
            <p className="role">Decorator</p>
            <p>Emma's artistic vision transforms our cupcakes into edible masterpieces.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
