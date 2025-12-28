import React from "react";
import './Home.css'
import Navbar from "../../components/Navbar/Navbar.jsx";
import bannerimg from '../../assets/EN-US_MyNameS1_Teaser_Solo_Horizontal_RGB_PRE.jpg'
import playButton from '../../assets/play-button-svgrepo-com (3).svg'
import pauseButton from '../../assets/pause-button-svgrepo-com.svg'
import TitleCards from "../../components/TitileCards/TitleCards.jsx";
import Footer from "../../components/Footer/Footer.jsx";



const Home=({children})=>{


    return(
        <div className="home">
           <Navbar/>
           <div className="hero">
            <img src={bannerimg} alt=""  className="banner-img"/>
            <div className="hero-cap">
                <img src="" alt="" className="cap-img"/>

                <p>
                    Discovering his ties to a secret ancient order , a young 
                    man living in morder Istanbul embarks on quest to save the 
                    city from an immortal enemy.
                </p>

                <div className="hero-btns">
                    <button className="btn"> <img src={playButton} alt=""  className="play-btn"/>
                        Play
                    </button>

                    <button className="btn-dark-btn"  >
                        <img src={pauseButton} alt="" className="pause-btn"/>
                        More info
                    </button>

                </div>
                <TitleCards/>
                
            </div>
           </div>
           <div className="more-cards">
           <TitleCards title={"Blockbuster Movies"} category={"popular"}/>
           <TitleCards  title={"Only on Netflix"}category={"now_playing"}/>
           <TitleCards  title={"Upcoming.."} category={"upcoming"}/>
           <TitleCards  title={"Top Picks for You"} category={"top_rated"}/>
           </div>


           <div>
           <Footer/>
           </div>

    
        </div>
    )
}

export default Home