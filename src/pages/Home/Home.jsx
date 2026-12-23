import { useEffect, useState } from 'react'
import './Home.css'
import Navbar from '../../components/Navbar/Navbar'
import hero_banner from '../../assets/hero_banner.jpg'
import play_icon from '../../assets/play_icon.png'
import info_icon from '../../assets/info_icon.png'
import TitleCards from '../../components/TitleCards/TitleCards'
import Footer from '../../components/Footer/Footer'
import { toast } from 'react-toastify'

// each row is [title, TMDB path]
const ROWS = {
  "Home": [
    ["Blockbuster Movies", "movie/top_rated"],
    ["Trending Picks", "movie/popular"],
    ["Upcoming", "movie/upcoming"],
    ["Top Picks for You", "movie/now_playing"],
  ],
  "TV Shows": [
    ["Popular Shows", "tv/popular"],
    ["Top Rated Shows", "tv/top_rated"],
    ["On Air This Week", "tv/on_the_air"],
  ],
  "Movies": [
    ["Popular Movies", "movie/popular"],
    ["Top Rated Movies", "movie/top_rated"],
    ["In Theatres", "movie/now_playing"],
  ],
  "New & Popular": [
    ["Trending This Week", "trending/all/week"],
    ["Coming Soon", "movie/upcoming"],
    ["TV Airing Today", "tv/airing_today"],
  ],
  "Children": [
    ["Family Movies", "discover/movie?with_genres=10751&certification_country=US&certification.lte=PG&sort_by=popularity.desc"],
    ["Animated Movies", "discover/movie?with_genres=16,10751&certification_country=US&certification.lte=PG&sort_by=popularity.desc"],
    ["Kids' TV Shows", "discover/tv?with_genres=10762&sort_by=popularity.desc"],
  ],
}

const LANGUAGES = [
  ["en", "English"], ["hi", "Hindi"], ["ne", "Nepali"], ["ko", "Korean"],
  ["ja", "Japanese"], ["es", "Spanish"], ["fr", "French"],
]

// same toastId so repeated clicks don't stack popups
const showSelectMessage = () => toast.info('Select Movies to Play.', { toastId: 'select-movie' })

const Home = () => {

  const [view, setView] = useState("Home")
  const [search, setSearch] = useState("")
  const [query, setQuery] = useState("")
  const [language, setLanguage] = useState("en")
  const [myList, setMyList] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("myList")) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem("myList", JSON.stringify(myList))
  }, [myList])

  // wait until typing pauses before searching
  useEffect(() => {
    const timer = setTimeout(() => setQuery(search.trim()), 400)
    return () => clearTimeout(timer)
  }, [search])

  const toggleList = (card) => {
    setMyList((list) =>
      list.some((m) => m.id === card.id && m.media_type === card.media_type)
        ? list.filter((m) => !(m.id === card.id && m.media_type === card.media_type))
        : [...list, card]
    )
  }

  const changeView = (name) => {
    setView(name)
    setSearch("")
    setQuery("")
    window.scrollTo(0, 0)
  }

  const listProps = { myList, onToggle: toggleList }
  const isHome = view === "Home" && !query

  const renderContent = () => {
    if (query) {
      return <TitleCards key={query} grid title={`Results for "${query}"`} path={`search/multi?query=${encodeURIComponent(query)}`} {...listProps} />
    }
    if (view === "My List") {
      return <TitleCards grid title="My List" items={myList} {...listProps} />
    }
    if (view === "Browse by Languages") {
      return (
        <>
          <select className="language-select" value={language} onChange={(e) => setLanguage(e.target.value)} aria-label="Language">
            {LANGUAGES.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
          </select>
          <TitleCards key={language} grid title="Movies" path={`discover/movie?with_original_language=${language}&sort_by=popularity.desc`} {...listProps} />
        </>
      )
    }
    return ROWS[view].map(([title, path]) => (
      <TitleCards key={path} title={title} path={path} {...listProps} />
    ))
  }

  return (
    <div className='home'>
      <Navbar view={view} onView={changeView} search={search} onSearch={setSearch} />
      {isHome && (
        <div className="hero">
          <img src={hero_banner} alt="hero_banner" className='banner-img'/>
          <div className="hero-caption">
            <h1 className='caption-title'>Find your next movie</h1>
            <p>Browse popular and upcoming films and watch their trailers.</p>
            <div className="hero-btns">
              <button type='button' className='btn' onClick={showSelectMessage}><img src={play_icon} alt="play_icon"/>Play</button>
              <button type='button' className='btn dark-btn' onClick={showSelectMessage}><img src={info_icon} alt="info_icon"/>More Info</button>
            </div>
            <TitleCards {...listProps} />
          </div>
        </div>
      )}
      <div className={isHome ? "more-cards" : "more-cards page"}>
        {renderContent()}
      </div>
      <Footer/>
    </div>
  )
}

export default Home
