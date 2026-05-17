import { useAuth } from "../../store/auth";
import "./header.css";
import { NavLink } from "react-router-dom"

export const Header=()=>{
const {isLoggedIn}=useAuth();
    return(
        <>
        <header>
            <div className="container">
            <div className="logo-brand">
                <NavLink href="/" className="nav-link">AdishTech</NavLink>
            </div>

            <nav>
                <ul className="myRoutes">
                    <li><NavLink to="/" className="nav-link">Home</NavLink></li>
                    <li><NavLink  to="/about" className="nav-link">About</NavLink></li>
                    <li><NavLink  to="/contact" className="nav-link">Contact</NavLink></li>
                    <li><NavLink  to="/services" className="nav-link">Services</NavLink></li>
                    {isLoggedIn?(
   <li><NavLink  to="/logout" className="nav-link">Logout</NavLink></li>
                        ):(
                            <>
                    <li><NavLink   to="/login" className="nav-link">Login</NavLink></li>
                     <li><NavLink   to="/signup" className="nav-link">Register</NavLink></li>
                            </>
                        )
                    }
                </ul>
            </nav>
            </div>
        </header>
        </>
    )
}