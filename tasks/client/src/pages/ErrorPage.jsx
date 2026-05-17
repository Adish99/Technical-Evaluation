import "../components/UI/error.css";
import { NavLink, useRouteError } from "react-router-dom"

export const ErrorPage=()=>{
const error=useRouteError();
console.log(error);

if(error.status===404){
 return(
       <div className="not-found-container">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>Sorry, the page you're looking for does not exist.</p>

      <div className="button-group">
        {/* 'to="/"' navigates to the home page */}
        <NavLink to="/" className="btn btn-home">
          Back to Home
        </NavLink>
        
        {/* Opens the default email client with a pre-filled subject */}
        <NavLink to="/contact" className="btn btn-report">
          Report Problem
        </NavLink>
      </div>
    </div>
    )
}
return <h1>Something went Wrong! {error.statusText}</h1>
}