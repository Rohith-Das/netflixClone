import React,{useEffect, useRef, useState} from "react";
import './Navbar.css'
import logo from "../../assets/netflix-4.svg"
import bellIcon from "../../assets/bell-icon-silhouette-svgrepo-com.svg"
import searchicon from '../../assets/search-svgrepo-com.svg'
import profile from "../../assets/profile-user-svgrepo-com.svg"
import drowpdownIcon from "../../assets/dropdown-svgrepo-com.svg"
import { logout } from "../../firebase";

const Navbar=()=>{
    const navref=useRef();
    const[isScrolled,setIsScrolled]=useState(false)
    const [showDropdown, setShowDropdown] = useState(false);

    useEffect(()=>{
      
        const handleScroll=()=>{
            if(window.scrollY>=80){
                setIsScrolled(true)
                navref.current.classList.add("nav-dark")
            }else{
                setIsScrolled(false)
                navref.current.classList.remove("nav-dark")
            }
        }
        window.addEventListener('scroll',handleScroll)
        return ()=> window.removeEventListener("scroll",handleScroll)
    },[])

    const handleLogout=async()=>{
        try {
            await logout()
        } catch (error) {
            console.log(error)
        }
    }
    return(

        <div className={`navbar ${isScrolled ? "nav-dark" : ""}`} ref={navref}>
            <div className="navbar-left">
                <img className="Logomain" src={logo} alt="" />
                <ul>
                    <li>Home</li>
                    <li>Tv shows</li>
                    <li>Movies</li>
                    <li>New & Popular</li>
                    <li>Mylist</li>
                    <li>Browser by Language</li>
                </ul>
            </div>

            <div className="navbar-right">
                    <img src={searchicon} alt="search-icon"  className="icons"/>
                    <p>Children</ p>

                    <img src={bellIcon} alt="bell-icon"  className="icons"/>
                    
                    <div className="navbar-profile">
                        <img src={profile} alt="profile" className="profile" />
                        <img src={drowpdownIcon} alt="caret_icon" className="dropdown-icon" />
                        
                    </div>

                    <div className="drowpdown">
                        <p onClick={()=>{logout()}}  >Sign Out</p>

                    </div>
            </div>

        </div>
    )
}

export default Navbar