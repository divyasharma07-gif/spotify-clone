function SongList({ songs, setCurrentIndex, currentIndex }) {
  return (
    <div className="container">
      
      <h2 className="heading">Featured Songs 🎵</h2>

      <div className="songGrid">
        {songs.map((song, index) => (
          <div
            key={index}
            className={`songCard ${
              index === currentIndex ? "active" : ""
            }`}
            onClick={() => setCurrentIndex(index)}
          >
            <img src={song.cover} alt={song.name} />
            <p>{song.name}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default SongList;