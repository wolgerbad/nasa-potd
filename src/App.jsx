import { useEffect, useState } from 'react';

const API_KEY = 'coFu9XfPJNOv1CXdzCTbCLO9YbOqzXqCa9u0X62W';

function App() {
  const [picture, setPicture] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const { copyright, date, explanation, hdurl, title, url } = picture;

  console.log(hdurl, url);

  useEffect(function () {
    async function fetchPicture() {
      setIsLoading(true);
      const res = await fetch(
        `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`
      );
      const data = await res.json();
      setIsLoading(false);
      setPicture(data);
    }
    fetchPicture();
  }, []);

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="container">
      <h1>Nasa Picture of The Day</h1>
      <p>{title}</p>
      <img src={hdurl} alt="Space image" />
      <p>{explanation}</p>
    </div>
  );
}

export default App;
