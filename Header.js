import React from "react";
import { Link } from "react-router-dom";


function Header() {
  return (
    <header style={{ textAlign: 'center'}}>
      <h1>CareDuel</h1>
           <nav><Link to="/">Home</Link> | <Link to="/event">Event</Link> | <Link to="/thankyou">ThankYou</Link>
             </nav>
    </header>
  );
}

export default Header;
