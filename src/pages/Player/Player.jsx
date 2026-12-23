import { useEffect, useState } from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'

const Player = () => {

  const {id} = useParams();
  const [searchParams] = useSearchParams();
  const type = searchParams.get('type') === 'tv' ? 'tv' : 'movie';

  const navigate = useNavigate();

  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    type: ""
  });

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_AUTH_TOKEN}`
    }
  };
  
  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/${type}/${id}/videos?language=en-US`, options)
    .then(res => res.json())
    .then(res => {
      const videos = res.results || [];
      const video = videos.find(v => v.site === 'YouTube' && v.type === 'Trailer') || videos.find(v => v.site === 'YouTube');
      if (video) setApiData(video);
      else setApiData(data => ({ ...data, name: 'No trailer available' }));
    })
    .catch(err => console.error(err));
  }, []);

  return (
    <div className='player'>
      <img src={back_arrow_icon} alt="back_arrow" onClick={()=>{navigate("/")}} />
      {apiData.key && <iframe width='90%' height='90%' src={`https://www.youtube.com/embed/${apiData.key}`} title='trailer' frameBorder='0' allowFullScreen></iframe>}
      <div className="player-info">
        <p>{apiData.published_at.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  )
}

export default Player
