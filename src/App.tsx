import React, { useState, useEffect } from 'react';

const PhotoGallery = () => {
  const [photos, setPhotos] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  

  useEffect(() => {
    async function getPikachuImages () {
      const promises = [];
      for (let i = 1; i <= 20; i++) {
          const url = `https://pokeapi.co/api/v2/pokemon/${i}`;
          promises.push(fetch(url).then((res) => res.json()));
      }
      Promise.all(promises).then((results) => {
          const pokemon = results.map((result) => ({
              name: result.name,
              image: result.sprites['front_default'],
              type: result.types.map((type) => type.type.name).join(', '),
              id: result.id
          }));
          setPhotos(pokemon)
    })
  }

      getPikachuImages()
  }, []);


  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredPhotos = photos.filter(photo =>
    photo.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <h1>Photo Gallery</h1>
      <input
        type="text"
        placeholder="Search by title"
        value={searchTerm}
        onChange={handleSearch}
      />
      <div className="photo-grid">
        {filteredPhotos.map(photo => (
          <div key={photo.name} className="photo-item">
            <img src={photo.image} alt={photo.name} />
            <p>{photo.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PhotoGallery;
