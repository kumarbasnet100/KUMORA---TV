import { useEffect, useState } from "react";
import "./Titlecards.css";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";

const TitleCards = ({ title, path = "movie/now_playing", items, grid, myList, onToggle }) => {
  const [apiData, setApiData] = useState([]);
  const [loading, setLoading] = useState(!items);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (items) return; // My List already has its data
    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const separator = path.includes("?") ? "&" : "?";
        const response = await fetch(
          `https://api.themoviedb.org/3/${path}${separator}language=en-US&page=1`,
          {
            headers: {
              accept: "application/json",
              Authorization: `Bearer ${import.meta.env.VITE_TMDB_AUTH_TOKEN}`,
            },
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        const type = path.includes("tv") ? "tv" : "movie";
        setApiData(
          data.results
            .map((item) => ({ ...item, media_type: item.media_type || type }))
            .filter((item) => item.media_type !== "person" && item.backdrop_path)
        );
        setLoading(false);
      } catch (error) {
        if (error.name === "AbortError") return;
        setError(error.message);
        setLoading(false);
      }
    };

    fetchData();
    return () => controller.abort();
  }, [path, items]);

  const cards = items || apiData;

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="title-cards">
      <h2>{title || "Popular Now"}</h2>
      {cards.length === 0 && <p>Nothing here yet.</p>}
      <div className={grid ? "card-list grid" : "card-list"}>
        {cards.map((card) => {
          const name = card.title || card.name;
          const saved = myList.some(
            (m) => m.id === card.id && m.media_type === card.media_type
          );
          return (
            <Link
              to={`/player/${card.id}?type=${card.media_type}`}
              className="card"
              key={`${card.media_type}-${card.id}`}
            >
              <img
                src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`}
                alt={name}
                loading="lazy"
              />
              <button
                type="button"
                className="list-btn"
                aria-label={saved ? `Remove ${name} from My List` : `Add ${name} to My List`}
                onClick={(e) => {
                  e.preventDefault(); // don't open the player
                  onToggle(card);
                }}
              >
                {saved ? "✓" : "+"}
              </button>
              <p>{name}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

TitleCards.propTypes = {
  title: PropTypes.string,
  path: PropTypes.string,
  items: PropTypes.array,
  grid: PropTypes.bool,
  myList: PropTypes.array.isRequired,
  onToggle: PropTypes.func.isRequired,
};

export default TitleCards;
