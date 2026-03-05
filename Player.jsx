import { useState, useRef, useEffect } from "react";

function Player({ songs, currentIndex, setCurrentIndex }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const audioRef = useRef(new Audio());

  // Song change
  useEffect(() => {
    if (songs[currentIndex]) {
      audioRef.current.src = songs[currentIndex].file;

      if (isPlaying) {
        audioRef.current.play().catch(() => {});
      }
    }
  }, [currentIndex]);

  // Progress bar update
  useEffect(() => {
    const updateProgress = () => {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration || 1;
      setProgress((current / duration) * 100);
    };

    audioRef.current.addEventListener("timeupdate", updateProgress);

    return () => {
      audioRef.current.removeEventListener("timeupdate", updateProgress);
    };
  }, []);

  const handlePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const nextSong = () => {
    setCurrentIndex((prev) => (prev + 1) % songs.length);
  };

  const prevSong = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? songs.length - 1 : prev - 1
    );
  };

  const handleSeek = (e) => {
    const value = e.target.value;
    const duration = audioRef.current.duration;
    audioRef.current.currentTime = (value / 100) * duration;
    setProgress(value);
  };

  return (
    <div className="bottom">
      <h3>{songs[currentIndex]?.name}</h3>

      <input
        type="range"
        value={progress}
        onChange={handleSeek}
      />

      <div className="icons">
        <button onClick={prevSong}>⏮</button>
        <button onClick={handlePlay}>
          {isPlaying ? "⏸" : "▶"}
        </button>
        <button onClick={nextSong}>⏭</button>
      </div>
    </div>
  );
}

export default Player;