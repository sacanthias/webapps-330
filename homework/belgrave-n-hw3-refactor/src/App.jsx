import { useEffect, useState } from 'react'
import { searchClicked } from './api-helpers.js'
import { Header } from './Header.jsx';
import { readLocal, writeLocal } from './storage.js';
import '../css/main.css'



function App() {
  const listKey = "nob6010list";
  const searchKey = "nob6010search";

  const [query, setQuery] = useState("haikyuu");
  useEffect(()=>{
    writeLocal("term", query, searchKey);
  }, [query]);

  return (
    <>
      <header id="header">
        <h1>Animanga Index</h1>
      </header>

      <section id="user-content">
        {/* widget holder for user interactions */}
        <div id="widget-holder">
          <div className="widget"><input id="searchterm" type="text" size="20" onChange={e=>{
            setQuery(e.target.value);
          }} /></div>

          {/* amount of results to be fetched */}
          <div className="widget">
              Display Number
              <select id="limit">
                  <option value="5">5</option>
                  <option value="10" selected>10</option>
                  <option value="15">15</option>
                  <option value="20">20</option>
                  <option value="25">25</option>
              </select>
          </div>

          <div className="widget">
              <p><input type="radio" name="media-group" id="media-anime" defaultChecked="false" /> Anime only</p>
              <p><input type="radio" name="media-group" id="media-manga" defaultChecked="true" /> Manga only</p>
              <p><input type="checkbox" name="media-group" id="media-sfw" defaultChecked="true" /> Filter out NSFW</p>
          </div>

          <div className="widget">
              <button className="button" type="button" id="search" onClick={()=>searchClicked(query)}>GO!</button>
              <p id="resultText"></p>
              <button type="button" id="view-list">View List</button>
          </div>
        </div>
      </section>

      <section id="generated"> {/* populates home page on load */}
        <div id="search-results">
            <h2 id="result-title"></h2>
            <div className="fixed-grid" id="search-grid"></div>
        </div>
      </section>
    </>
  )
}

export default App;