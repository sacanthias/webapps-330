import { useRef } from "react";

export const Nav = () =>{
  const navbarMenu = useRef(null);
  return(
    <>
    <nav class="navbar has-shadow is-white">
      <div class="navbar-brand">
        <a class="navbar-item">
          <i class="fa fa-solid fa-camera-retro"></i>
        </a>
        
        <a class="navbar-burger" id="burger" onClick={()=>{
          navbarMenu.classList.toggle('is-active');
        }}>
          <span></span>
          <span></span>
          <span></span>
        </a>
      </div>
    
      <div class="navbar-menu" id="nav-links" ref={navbarMenu}>
        <div class="navbar-start">
          <a class="navbar-item" href="index.html">
            App
          </a>

          <a class="navbar-item is-hoverable" href="about.html">
            About
          </a>
        </div>
      </div>
    </nav>
    </>
  )
}