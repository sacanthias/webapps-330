import { useState } from 'react'
import { getData } from './app'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
//import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="header">
        <h1>Animanga Index</h1>
      </section>

      <section id="user-content">
        {/* widget holder for user interactions */}
        <div id="widget-holder">
          <div class="widget"><input id="searchterm" type="text" size="20" maxlength="20" autofocus value="haikyuu" /></div>

          <div class="widget">
              Display Number
              <select id="limit">
                  <option value="5">5</option>
                  <option value="10" selected>10</option>
                  <option value="15">15</option>
                  <option value="20">20</option>
                  <option value="25">25</option>
              </select>
          </div>

          <div class="widget">
              <p><input type="radio" name="media-group" id="media-anime" value="true" /> Anime only</p>
              <p><input type="radio" name="media-group" id="media-manga" value="true" /> Manga only</p>
              <p><input type="checkbox" name="media-group" id="media-sfw" value="SFW" /> Filter out NSFW</p>
          </div>

          <div class="widget">
              <button type="button" id="search">GO!</button>
              <p id="resultText"></p>
              <button type="button" id="view-list">View List</button>
          </div>
        </div>
      </section>

      <section id="generated">
        <div class="user load-home">
            <h2>My List</h2>
            <div id="show-list"></div>
        </div>

        {/* current seasonal anime */}
        <div class="load-home">
            <h2>Currently Airing</h2>
            <div id="seasonal"></div>
        </div>

        {/* top anime */}
        <div class="load-home">
            <h2>Top Ranked Anime</h2>
            <div id="top-anime"></div>
        </div>

        {/* top manga */}
        <div class="load-home">
            <h2>Top Ranked Manga</h2>
            <div id="top-manga"></div>
        </div>
        
        
        <div id="search-results">
            <h2 id="result-title"></h2>
            <div class="fixed-grid" id="search-grid"></div>
        </div>
      </section>
    </>
  )
}

export default App
