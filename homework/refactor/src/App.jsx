import { useEffect, useState } from 'react'
import { searchClicked, populate } from './api-helpers.js'
import { writeLocal } from './storage.js';
import '../css/main.css'

const App =()=> {
  const searchKey = "nob6010search";

  const [query, setQuery] = useState("haikyuu");

  useEffect(()=>{
    writeLocal("term", query, searchKey);
  }, [query]);

  return (
    <>
      <header className='block' id="header">
        <h1>Animanga Index</h1>
      </header>

      <section className='block' id="user-content">
        {/* widget holder for user interactions */}
        <div className='fixed-grid has-2-cols-desktop has-1-cols' id="widget-holder">
          <div className='grid'>
            
            {/* amount of results to be fetched */}
            <div className="widget column">
                Display Number
                <div className='select is-small is-rounded m-1'>
                  <select id="limit">
                      <option value="5">5</option>
                      <option value="10" selected>10</option>
                      <option value="15">15</option>
                      <option value="20">20</option>
                      <option value="25">25</option>
                  </select>
                </div>
            </div>

            <div className="widget column">
                <p><input type="radio" name="media-group" id="media-anime" defaultChecked="false" /> Anime only</p>
                <p><input type="radio" name="media-group" id="media-manga" defaultChecked="true" /> Manga only</p>
                <p><input type="checkbox" name="media-group" id="media-sfw" defaultChecked="true" /> Filter out NSFW</p>
            </div>

            <div className="widget column">
              <input className='input is-rounded' id="searchterm" type="text" size="20" placeholder='Search!' autoFocus useState onChange={e=>{
              setQuery(e.target.value);
              }} />
            </div>

            <div className="widget column">
                <button className="button is-primary" type="button" id="search" onClick={()=>searchClicked(query)}>GO!</button>
                <p id="resultText"></p>
            </div>
          </div>
        </div>
      </section>

      <section className='block' id="generated" onLoad={populate()}> {/* populates home page on load */}
        <div className="load-home block">
            <h2 className='block'>Currently Airing</h2>
            <div className='grid is-col-min-7' id="seasonal"></div>
        </div>

        <div className="load-home block">
            <h2 className='block'>Top Ranked Anime</h2>
            <div className='grid is-col-min-7' id="top-anime"></div>
        </div>

        <div className="load-home block">
            <h2 className='block'>Top Ranked Manga</h2>
            <div className='grid is-col-min-7' id="top-manga"></div>
        </div>

        <div id="search-results">
            <h2 className='block' id="result-title"></h2>
            <div className='fixed-grid has-5-cols-desktop has-2-cols-mobile has-3-cols-tablet'>
              <div className="grid" id="search-grid"></div>
            </div>
        </div>
      </section>
    </>
  )
}

export default App;