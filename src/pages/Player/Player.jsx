import React, { useEffect,useState } from "react";
import "./Player.css"
import backArrow from '../../assets/back-arrow-svgrepo-com.svg'
import { useNavigate, useParams } from "react-router-dom";
const Player=()=>{

    const {id}=useParams()
    const navigate=useNavigate()
const[apiData,setApiData]=useState({
    name:"",
    key:"",
    published_at:"",
    type:""

})
const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3MDQzMmU2OGE3NGUyZDA3NDhjMWE3MTI5YjlhZWMwMSIsIm5iZiI6MTc0Mjc5MjQ4OC43NDMsInN1YiI6IjY3ZTBlNzI4Y2U2MDVhMWVkMWM3NDRiYSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.DviKFQyIk9WaGCBTBiwMQDHsbqKzpWP24urwmmZJIuo'
    }
  };
      
   useEffect(()=>{
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
    .then(res => res.json())
    .then(res => setApiData(res.results[0]))
    .catch(err => console.error(err));

   },[])

    return(
        <div className="player">
            <img src={backArrow} alt="" className="player-img" onClick={()=>navigate('/')}/>
            <iframe width="90%" height="90%"
           src={`https://www.youtube.com/embed/${apiData.key}`}
            title="Trailer" frameBorder="0" allowFullScreen
            >

            </iframe>
            <div className="player-info">
                <p>{apiData.published_at.slice(0,10)}</p>
                <p>{apiData.name}</p>
                <p>{apiData.type}</p>
            </div>

        </div>
    )
}

export default Player