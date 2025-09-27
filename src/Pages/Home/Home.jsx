import './Home.css'
import heroGirl from '../../Images/Home-1-Banner-Image.png'
export default function Home() {
  return (
    <>
      <div className="flex">
        <div className="heroSection">
          <div className="image">
            <img src={heroGirl} alt="girl-banner-image" />
          </div>
          <div className="heroText">
            <h1>Discover Your Style with Dizy</h1>
            <p>Explore the latest trends in fashion and accessories. Find your perfect look with Dizy's curated collections.</p>
            <div className="heroButtons">
              <button className="shopNow">Shop Now</button>
              <button className="learnMore">Learn More</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
