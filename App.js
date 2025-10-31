import React from "react";
import {BrowserRouter as Router , Routes , Route}from'react-router-dom';
import Header from "./components/Header";
import Footer from "./components/Footer";
import LandingPage from "./pages/LandingPage";
import EventPage from "./pages/EventPage";
import ThankYouPage from "./pages/ThankYou";
import './App.css';
function App(){
  return(
    <Router>
      <Header/>
      <Routes>
        <Route path="/" element ={<LandingPage/>}/>
        <Route path="/event" element={<EventPage/>}/>
        <Route path="/thankyou" element={<ThankYouPage/>}/>
      </Routes>
      <Footer/>
    </Router>
  );
}

export default App;