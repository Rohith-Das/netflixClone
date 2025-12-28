import React from "react";
import './Footer.css'
import fb from '../../assets/icons8-facebook.svg'
import insta from '../../assets/icons8-instagram.svg'
import ytb from '../../assets/icons8-youtube.svg'

const Footer=()=>{


    return(
        <div className="footer">
            <div className="footer-icon">
                <img src={fb} alt="" />
                <img src={insta} alt="" />
                <img src={ytb} alt="" />
            </div>
            <ul>
                <li>Audio Description </li>
                <li>Help Center</li>
                <li>Gift & Cards</li>
                <li>Media Center</li>
                <li>Invester Relations</li>
                <li>Jobs</li>
                <li>Privacy</li>
                <li>Legal Notices</li>
                <li>Cookie Performances</li>
                <li>Contact us</li>
            </ul>
           
        </div>
    )
}
export default Footer
