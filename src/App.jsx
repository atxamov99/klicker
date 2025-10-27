import { createContext, useContext, useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './index.css';

// Contexts for theme and project
const ThemeContext = createContext();
const ProjectContext = createContext();

const projects = [
  { id: 'video', name: 'Video Player' },
  { id: 'audio', name: 'Audio Player' },
  { id: 'canvas', name: 'Canvas Studio' },
  { id: 'scroll', name: 'Chat List' },
  { id: 'text', name: 'Text Animation' },
  { id: 'game', name: 'Target Hunt' },
  { id: 'slider', name: 'Image Carousel' },
  { id: 'drag', name: 'Task Organizer' },
];

// Enhanced Video Player Component
function VideoPlayer() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const updateProgress = () => {
      setProgress((video.currentTime / video.duration) * 100);
    };
    const updateDuration = () => {
      setDuration(video.duration);
    };
    video.addEventListener('timeupdate', updateProgress);
    video.addEventListener('loadedmetadata', updateDuration);
    return () => {
      video.removeEventListener('timeupdate', updateProgress);
      video.removeEventListener('loadedmetadata', updateDuration);
    };
  }, []);

  const handlePlayPause = () => {
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleRewind = () => (videoRef.current.currentTime -= 10);
  const handleForward = () => (videoRef.current.currentTime += 10);

  const handleVolume = (e) => {
    const newVolume = e.target.value;
    setVolume(newVolume);
    videoRef.current.volume = newVolume;
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    if (isMuted) {
      videoRef.current.volume = volume;
      setIsMuted(false);
    } else {
      videoRef.current.volume = 0;
      setIsMuted(true);
    }
  };

  const handleSpeed = (e) => {
    const newSpeed = parseFloat(e.target.value);
    setSpeed(newSpeed);
    videoRef.current.playbackRate = newSpeed;
  };

  const handleSeek = (e) => {
    const newTime = (e.target.value / 100) * duration;
    videoRef.current.currentTime = newTime;
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      videoRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-2xl mx-auto p-6 rounded-lg bg-white dark:bg-gray-800 shadow-lg"
    >
      <h2 className="text-2xl font-bold mb-4 text-blue-600 dark:text-blue-400">Video Player</h2>
      <video
        ref={videoRef}
        src="https://www.w3schools.com/html/mov_bbb.mp4"
        className="w-full rounded-lg border-2 border-blue-500"
      />
      <div className="flex flex-col space-y-4 mt-4">
        <div className="flex space-x-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handlePlayPause}
            className="px-4 py-2 bg-green-500 text-white rounded-lg"
          >
            {isPlaying ? 'Pause' : 'Play'}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleRewind}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg"
          >
            -10s
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleForward}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg"
          >
            +10s
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleMute}
            className="px-4 py-2 bg-yellow-500 text-white rounded-lg"
          >
            {isMuted ? 'Unmute' : 'Mute'}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleFullscreen}
            className="px-4 py-2 bg-purple-500 text-white rounded-lg"
          >
            {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          </motion.button>
        </div>
        <div>
          <label className="block text-blue-600 dark:text-blue-400">Progress:</label>
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleSeek}
            className="w-full accent-blue-500"
          />
        </div>
        <div>
          <label className="block text-blue-600 dark:text-blue-400">Volume:</label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={handleVolume}
            className="w-full accent-blue-500"
          />
        </div>
        <div>
          <label className="block text-blue-600 dark:text-blue-400">Playback Speed:</label>
          <select
            value={speed}
            onChange={handleSpeed}
            className="w-full p-2 bg-gray-100 dark:bg-gray-700 text-blue-600 dark:text-blue-400 rounded-lg"
          >
            <option value="0.5">0.5x</option>
            <option value="1">1x</option>
            <option value="1.5">1.5x</option>
            <option value="2">2x</option>
          </select>
        </div>
      </div>
    </motion.div>
  );
}

// Enhanced Audio Player Component
function AudioPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTrack, setCurrentTrack] = useState(0);
  const tracks = [
    { src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', title: 'Song 1' },
    { src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', title: 'Song 2' },
    { src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', title: 'Song 3' },
  ];

  useEffect(() => {
    const audio = audioRef.current;
    const updateProgress = () => {
      setProgress((audio.currentTime / audio.duration) * 100);
    };
    const updateDuration = () => {
      setDuration(audio.duration);
    };
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleNextTrack);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleNextTrack);
    };
  }, [currentTrack]);

  const handlePlayPause = () => {
    if (audioRef.current.paused) {
      audioRef.current.play();
      setIsPlaying(true);
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = e.target.value;
    setVolume(newVolume);
    audioRef.current.volume = newVolume;
  };

  const handleSeek = (e) => {
    const newTime = (e.target.value / 100) * duration;
    audioRef.current.currentTime = newTime;
  };

  const handleNextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % tracks.length);
  };

  const handlePrevTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + tracks.length) % tracks.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-2xl mx-auto p-6 rounded-lg bg-white dark:bg-gray-800 shadow-lg"
    >
      <h2 className="text-2xl font-bold mb-4 text-blue-600 dark:text-blue-400">Audio Player</h2>
      <audio ref={audioRef} src={tracks[currentTrack].src} />
      <p className="text-center text-green-600 dark:text-green-400 mb-4">Playing: {tracks[currentTrack].title}</p>
      <div className="flex flex-col space-y-4">
        <div className="flex space-x-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handlePrevTrack}
            className="px-4 py-2 bg-purple-500 text-white rounded-lg"
          >
            Prev
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handlePlayPause}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg"
          >
            {isPlaying ? 'Pause' : 'Play'}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleNextTrack}
            className="px-4 py-2 bg-purple-500 text-white rounded-lg"
          >
            Next
          </motion.button>
        </div>
        <div>
          <label className="block text-blue-600 dark:text-blue-400">Progress:</label>
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleSeek}
            className="w-full accent-blue-500"
          />
        </div>
        <div>
          <label className="block text-blue-600 dark:text-blue-400">Volume:</label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={handleVolumeChange}
            className="w-full accent-blue-500"
          />
        </div>
        <div className="mt-4">
          <h3 className="text-blue-600 dark:text-blue-400">Playlist:</h3>
          <ul className="space-y-2">
            {tracks.map((track, index) => (
              <li
                key={index}
                className={`cursor-pointer p-2 rounded-lg ${index === currentTrack ? 'bg-blue-100 dark:bg-blue-700' : 'bg-gray-100 dark:bg-gray-700'}`}
                onClick={() => setCurrentTrack(index)}
              >
                {track.title}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

// Enhanced Canvas Studio Component
function CanvasStudio() {
  const canvasRef = useRef(null);
  const contextRef = useRef(null);
  const isDrawing = useRef(false);
  const [color, setColor] = useState('#000000');
  const [brushSize, setBrushSize] = useState(5);
  const [tool, setTool] = useState('brush');
  const [history, setHistory] = useState([]);
  const [redoHistory, setRedoHistory] = useState([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    canvas.width = 600;
    canvas.height = 400;
    const ctx = canvas.getContext('2d');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    contextRef.current = ctx;
    saveToHistory();
  }, []);

  const saveToHistory = () => {
    const data = canvasRef.current.toDataURL();
    setHistory((prev) => [...prev, data]);
    setRedoHistory([]);
  };

  const startDrawing = ({ nativeEvent }) => {
    const { offsetX, offsetY } = nativeEvent;
    contextRef.current.beginPath();
    contextRef.current.moveTo(offsetX, offsetY);
    if (tool === 'eraser') {
      contextRef.current.strokeStyle = '#ffffff';
    } else {
      contextRef.current.strokeStyle = color;
    }
    contextRef.current.lineWidth = brushSize;
    isDrawing.current = true;
  };

  const draw = ({ nativeEvent }) => {
    if (!isDrawing.current) return;
    const { offsetX, offsetY } = nativeEvent;
    contextRef.current.lineTo(offsetX, offsetY);
    contextRef.current.stroke();
  };

  const stopDrawing = () => {
    contextRef.current.closePath();
    isDrawing.current = false;
    saveToHistory();
  };

  const clearCanvas = () => {
    contextRef.current.fillStyle = '#ffffff';
    contextRef.current.fillRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    saveToHistory();
  };

  const saveCanvas = () => {
    const link = document.createElement('a');
    link.download = 'drawing.png';
    link.href = canvasRef.current.toDataURL();
    link.click();
  };

  const undo = () => {
    if (history.length > 1) {
      const last = history.pop();
      setRedoHistory((prev) => [...prev, last]);
      const img = new Image();
      img.src = history[history.length - 1];
      img.onload = () => {
        contextRef.current.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
        contextRef.current.drawImage(img, 0, 0);
      };
    }
  };

  const redo = () => {
    if (redoHistory.length > 0) {
      const next = redoHistory.pop();
      setHistory((prev) => [...prev, next]);
      const img = new Image();
      img.src = next;
      img.onload = () => {
        contextRef.current.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
        contextRef.current.drawImage(img, 0, 0);
      };
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-2xl mx-auto p-6 rounded-lg bg-white dark:bg-gray-800 shadow-lg"
    >
      <h2 className="text-2xl font-bold mb-4 text-blue-600 dark:text-blue-400">Canvas Studio</h2>
      <div className="flex flex-col space-y-4 mb-4">
        <div className="flex space-x-4">
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="w-12 h-12 rounded-lg"
          />
          <div>
            <label className="block text-blue-600 dark:text-blue-400">Brush Size:</label>
            <input
              type="range"
              min="1"
              max="20"
              value={brushSize}
              onChange={(e) => setBrushSize(e.target.value)}
              className="w-full accent-blue-500"
            />
          </div>
        </div>
        <div className="flex space-x-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setTool('brush')}
            className={`px-4 py-2 rounded-lg ${tool === 'brush' ? 'bg-blue-500 text-white' : 'bg-gray-300 dark:bg-gray-600'}`}
          >
            Brush
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setTool('eraser')}
            className={`px-4 py-2 rounded-lg ${tool === 'eraser' ? 'bg-blue-500 text-white' : 'bg-gray-300 dark:bg-gray-600'}`}
          >
            Eraser
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={undo}
            className="px-4 py-2 bg-yellow-500 text-white rounded-lg"
          >
            Undo
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={redo}
            className="px-4 py-2 bg-yellow-500 text-white rounded-lg"
          >
            Redo
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={clearCanvas}
            className="px-4 py-2 bg-red-500 text-white rounded-lg"
          >
            Clear
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={saveCanvas}
            className="px-4 py-2 bg-green-500 text-white rounded-lg"
          >
            Save
          </motion.button>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        className="border-2 border-blue-500 rounded-lg"
      />
    </motion.div>
  );
}

// Enhanced Chat List Component
function ChatList() {
  const listRef = useRef(null);
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hello!', user: 'User1', timestamp: new Date().toLocaleTimeString() },
    { id: 2, text: 'Hi there!', user: 'User2', timestamp: new Date().toLocaleTimeString() },
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [username, setUsername] = useState('You');

  const addMessage = () => {
    if (newMessage.trim()) {
      setMessages([...messages, { id: messages.length + 1, text: newMessage, user: username, timestamp: new Date().toLocaleTimeString() }]);
      setNewMessage('');
      setTimeout(() => {
        listRef.current.scrollTop = listRef.current.scrollHeight;
      }, 0);
      // Simulate response after 1 second
      setTimeout(() => {
        setMessages((prev) => [...prev, { id: prev.length + 1, text: 'Received!', user: 'Bot', timestamp: new Date().toLocaleTimeString() }]);
        listRef.current.scrollTop = listRef.current.scrollHeight;
      }, 1000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-2xl mx-auto p-6 rounded-lg bg-white dark:bg-gray-800 shadow-lg"
    >
      <h2 className="text-2xl font-bold mb-4 text-blue-600 dark:text-blue-400">Chat List</h2>
      <div className="mb-4">
        <label className="block text-blue-600 dark:text-blue-400">Your Username:</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-2 bg-gray-100 dark:bg-gray-700 text-blue-600 dark:text-blue-400 rounded-lg"
        />
      </div>
      <div
        ref={listRef}
        className="h-64 overflow-y-auto border-2 border-blue-500 rounded-lg p-4 bg-gray-100 dark:bg-gray-700"
      >
        {messages.map((msg) => (
          <div key={msg.id} className="p-2 border-b border-blue-200 dark:border-blue-600 text-blue-600 dark:text-blue-400">
            <strong>{msg.user} ({msg.timestamp}): </strong>{msg.text}
          </div>
        ))}
      </div>
      <div className="flex space-x-4 mt-4">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          className="flex-1 p-2 bg-gray-100 dark:bg-gray-700 text-blue-600 dark:text-blue-400 rounded-lg"
          placeholder="Type a message..."
        />
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={addMessage}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          Send
        </motion.button>
      </div>
    </motion.div>
  );
}

// Enhanced Text Animation Component
function TextAnimation() {
  const textRef = useRef(null);
  const [effect, setEffect] = useState('typewriter');
  const [customText, setCustomText] = useState('Welcome to the World!');
  const [texts, setTexts] = useState(['Welcome to the World!', 'Create amazing things!', 'Explore and have fun!']);

  useEffect(() => {
    let interval;
    const animate = () => {
      const text = texts[0]; // For simplicity, animate first text; can cycle if needed
      let index = 0;
      textRef.current.textContent = '';
      if (effect === 'typewriter') {
        interval = setInterval(() => {
          if (index < text.length) {
            textRef.current.textContent += text[index];
            index++;
          } else {
            clearInterval(interval);
          }
        }, 100);
      } else if (effect === 'fade') {
        textRef.current.textContent = text;
        textRef.current.style.opacity = 0;
        let opacity = 0;
        interval = setInterval(() => {
          if (opacity < 1) {
            opacity += 0.05;
            textRef.current.style.opacity = opacity;
          } else {
            clearInterval(interval);
          }
        }, 50);
      } else if (effect === 'bounce') {
        textRef.current.textContent = text;
        textRef.current.style.transform = 'scale(0)';
        let scale = 0;
        interval = setInterval(() => {
          if (scale < 1) {
            scale += 0.05;
            textRef.current.style.transform = `scale(${scale})`;
          } else {
            clearInterval(interval);
          }
        }, 50);
      }
    };
    animate();
    return () => clearInterval(interval);
  }, [effect, texts]);

  const addCustomText = () => {
    if (customText.trim()) {
      setTexts([customText, ...texts]);
      setCustomText('');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-2xl mx-auto p-6 rounded-lg bg-white dark:bg-gray-800 shadow-lg"
    >
      <h2 className="text-2xl font-bold mb-4 text-blue-600 dark:text-blue-400">Text Animation</h2>
      <div className="flex space-x-4 mb-4">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setEffect('typewriter')}
          className={`px-4 py-2 rounded-lg ${effect === 'typewriter' ? 'bg-blue-500 text-white' : 'bg-gray-300 dark:bg-gray-600'}`}
        >
          Typewriter
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setEffect('fade')}
          className={`px-4 py-2 rounded-lg ${effect === 'fade' ? 'bg-blue-500 text-white' : 'bg-gray-300 dark:bg-gray-600'}`}
        >
          Fade
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setEffect('bounce')}
          className={`px-4 py-2 rounded-lg ${effect === 'bounce' ? 'bg-blue-500 text-white' : 'bg-gray-300 dark:bg-gray-600'}`}
        >
          Bounce
        </motion.button>
      </div>
      <div className="mb-4">
        <input
          type="text"
          value={customText}
          onChange={(e) => setCustomText(e.target.value)}
          className="w-full p-2 bg-gray-100 dark:bg-gray-700 text-blue-600 dark:text-blue-400 rounded-lg"
          placeholder="Enter custom text..."
        />
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={addCustomText}
          className="mt-2 px-4 py-2 bg-green-500 text-white rounded-lg"
        >
          Add Text
        </motion.button>
      </div>
      <p ref={textRef} className="text-xl font-mono text-green-600 dark:text-green-400 transition-all duration-300"></p>
    </motion.div>
  );
}

// Enhanced Target Hunt Game Component
function TargetHunt() {
  const timerRef = useRef(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [targets, setTargets] = useState([]);
  const [level, setLevel] = useState(1);
  const [highScores, setHighScores] = useState(() => JSON.parse(localStorage.getItem('highScores')) || []);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || timeLeft <= 0) return;
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    const spawnTarget = () => {
      setTargets((prev) => [
        ...prev,
        {
          id: Date.now(),
          x: Math.random() * (600 - 50),
          y: Math.random() * (400 - 50),
          size: Math.max(20, 40 - level * 5),
          color: `hsl(${Math.random() * 360}, 100%, 50%)`,
        },
      ]);
    };

    const spawnInterval = setInterval(spawnTarget, 1000 / level);

    if (timeLeft <= 0) {
      clearInterval(timerRef.current);
      clearInterval(spawnInterval);
      if (score > 0) {
        const newHighScores = [...highScores, { score, level }].sort((a, b) => b.score - a.score).slice(0, 5);
        setHighScores(newHighScores);
        localStorage.setItem('highScores', JSON.stringify(newHighScores));
      }
    }

    return () => {
      clearInterval(timerRef.current);
      clearInterval(spawnInterval);
    };
  }, [timeLeft, level, isPaused]);

  const handleTargetClick = (id) => {
    if (timeLeft > 0 && !isPaused) {
      setScore((prev) => prev + 10 * level);
      setTargets((prev) => prev.filter((target) => target.id !== id));
      if (score >= level * 100) setLevel((prev) => prev + 1);
    }
  };

  const resetGame = () => {
    setScore(0);
    setTimeLeft(30);
    setLevel(1);
    setTargets([]);
    setIsPaused(false);
  };

  const togglePause = () => {
    setIsPaused((prev) => !prev);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-2xl mx-auto p-6 rounded-lg bg-white dark:bg-gray-800 shadow-lg relative"
    >
      <h2 className="text-2xl font-bold mb-4 text-blue-600 dark:text-blue-400">Target Hunt (Level {level})</h2>
      <p className="text-green-600 dark:text-green-400">Score: {score}</p>
      <p className="text-red-600 dark:text-red-400">Time Left: {timeLeft}s</p>
      <div className="mb-4">
        <h3 className="text-blue-600 dark:text-blue-400">High Scores:</h3>
        <ul>
          {highScores.map((hs, index) => (
            <li key={index} className="text-blue-600 dark:text-blue-400">Score: {hs.score}, Level: {hs.level}</li>
          ))}
        </ul>
      </div>
      <div className="flex space-x-4 mb-4">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={resetGame}
          className="px-4 py-2 bg-red-500 text-white rounded-lg"
        >
          Reset Game
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={togglePause}
          className="px-4 py-2 bg-yellow-500 text-white rounded-lg"
        >
          {isPaused ? 'Resume' : 'Pause'}
        </motion.button>
      </div>
      <div className="relative w-[600px] h-[400px] border-2 border-blue-500 rounded-lg overflow-hidden">
        {targets.map((target) => (
          <motion.div
            key={target.id}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="absolute rounded-full cursor-pointer"
            style={{
              top: target.y,
              left: target.x,
              width: target.size,
              height: target.size,
              backgroundColor: target.color,
            }}
            onClick={() => handleTargetClick(target.id)}
          />
        ))}
      </div>
    </motion.div>
  );
}

// Enhanced Image Carousel Component
function ImageCarousel() {
  const sliderRef = useRef(null);
  const [autoScroll, setAutoScroll] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = [
    'https://via.placeholder.com/600x400?text=Image+1',
    'https://via.placeholder.com/600x400?text=Image+2',
    'https://via.placeholder.com/600x400?text=Image+3',
    'https://via.placeholder.com/600x400?text=Image+4',
    'https://via.placeholder.com/600x400?text=Image+5',
  ];

  useEffect(() => {
    if (!autoScroll) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [autoScroll, images.length]);

  useEffect(() => {
    sliderRef.current.scrollTo({ left: currentIndex * sliderRef.current.clientWidth, behavior: 'smooth' });
  }, [currentIndex]);

  const scrollLeft = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const scrollRight = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-2xl mx-auto p-6 rounded-lg bg-white dark:bg-gray-800 shadow-lg"
    >
      <h2 className="text-2xl font-bold mb-4 text-blue-600 dark:text-blue-400">Image Carousel</h2>
      <div className="flex space-x-4 mb-4 justify-center">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollLeft}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          Left
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollRight}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          Right
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setAutoScroll(!autoScroll)}
          className={`px-4 py-2 rounded-lg ${autoScroll ? 'bg-green-500' : 'bg-red-500'} text-white`}
        >
          {autoScroll ? 'Pause Auto' : 'Start Auto'}
        </motion.button>
      </div>
      <div
        ref={sliderRef}
        className="flex overflow-x-hidden space-x-4 p-4 border-2 border-blue-500 rounded-lg snap-x snap-mandatory"
        style={{ width: '600px' }}
      >
        {images.map((src, index) => (
          <motion.img
            key={index}
            src={src}
            alt={`Slide ${index}`}
            className="w-[600px] h-40 object-cover rounded-lg border-2 border-blue-500 snap-center flex-shrink-0"
            whileHover={{ scale: 1.05 }}
          />
        ))}
      </div>
      <div className="flex justify-center mt-4 space-x-2">
        {images.map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full cursor-pointer ${index === currentIndex ? 'bg-blue-500' : 'bg-gray-300 dark:bg-gray-600'}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </motion.div>
  );
}

// Enhanced Task Organizer Component
function TaskOrganizer() {
  const dragItem = useRef(null);
  const dragOverItem = useRef(null);
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Task 1', category: 'todo' },
    { id: 2, text: 'Task 2', category: 'inprogress' },
    { id: 3, text: 'Task 3', category: 'done' },
  ]);
  const [newTask, setNewTask] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  const handleDragStart = (index) => {
    dragItem.current = index;
  };

  const handleDragEnter = (index) => {
    dragOverItem.current = index;
  };

  const handleDrop = () => {
    const draggedIndex = dragItem.current;
    const droppedIndex = dragOverItem.current;
    if (draggedIndex === droppedIndex) return;
    const newTasks = [...tasks];
    const [dragged] = newTasks.splice(draggedIndex, 1);
    newTasks.splice(droppedIndex, 0, dragged);
    setTasks(newTasks);
  };

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, { id: tasks.length + 1, text: newTask, category: 'todo' }]);
      setNewTask('');
    }
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const startEdit = (id, text) => {
    setEditingId(id);
    setEditingText(text);
  };

  const saveEdit = (id) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, text: editingText } : task)));
    setEditingId(null);
  };

  const changeCategory = (id, newCategory) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, category: newCategory } : task)));
  };

  const categories = ['todo', 'inprogress', 'done'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-2xl mx-auto p-6 rounded-lg bg-white dark:bg-gray-800 shadow-lg"
    >
      <h2 className="text-2xl font-bold mb-4 text-blue-600 dark:text-blue-400">Task Organizer</h2>
      <div className="flex space-x-4 mb-4">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="flex-1 p-2 bg-gray-100 dark:bg-gray-700 text-blue-600 dark:text-blue-400 rounded-lg"
          placeholder="Add a new task..."
        />
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={addTask}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          Add Task
        </motion.button>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {categories.map((cat) => (
          <div key={cat} className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
            <h3 className="text-lg font-semibold mb-2 capitalize text-green-600 dark:text-green-400">{cat}</h3>
            <div className="space-y-2">
              {tasks.filter((task) => task.category === cat).map((task, index) => (
                <motion.div
                  key={task.id}
                  draggable
                  onDragStart={() => handleDragStart(tasks.indexOf(task))}
                  onDragEnter={() => handleDragEnter(tasks.indexOf(task))}
                  onDragOver={(e) => e.preventDefault()}
                  onDragEnd={handleDrop}
                  className="p-4 bg-white dark:bg-gray-600 rounded-lg cursor-move hover:bg-gray-200 dark:hover:bg-gray-500"
                  whileHover={{ scale: 1.05 }}
                >
                  {editingId === task.id ? (
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        className="flex-1 p-1 bg-gray-100 dark:bg-gray-700 rounded"
                      />
                      <button onClick={() => saveEdit(task.id)} className="text-green-500">Save</button>
                    </div>
                  ) : (
                    <div className="flex justify-between items-center">
                      <span>{task.text}</span>
                      <div className="space-x-2">
                        <button onClick={() => startEdit(task.id, task.text)} className="text-blue-500">Edit</button>
                        <button onClick={() => deleteTask(task.id)} className="text-red-500">Delete</button>
                        <select
                          value={task.category}
                          onChange={(e) => changeCategory(task.id, e.target.value)}
                          className="bg-transparent"
                        >
                          {categories.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// Main App Component
function App() {
  const [currentProject, setCurrentProject] = useState(projects[0].id);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const projectComponents = {
    video: VideoPlayer,
    audio: AudioPlayer,
    canvas: CanvasStudio,
    scroll: ChatList,
    text: TextAnimation,
    game: TargetHunt,
    slider: ImageCarousel,
    drag: TaskOrganizer,
  };

  const CurrentProjectComponent = projectComponents[currentProject];

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <ProjectContext.Provider value={{ currentProject, setCurrentProject }}>
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300 flex">
          <div className="w-64 bg-blue-100 dark:bg-blue-900 p-4 shadow-lg flex flex-col">
            <h1 className="text-2xl font-bold mb-6 text-blue-600 dark:text-blue-400">Projects</h1>
            <ul className="space-y-4 flex-1">
              {projects.map((project) => (
                <li key={project.id}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setCurrentProject(project.id)}
                    className={`w-full px-4 py-2 rounded-lg font-semibold text-left ${
                      currentProject === project.id
                        ? 'bg-blue-500 text-white'
                        : 'bg-blue-200 dark:bg-blue-800 hover:bg-blue-300 dark:hover:bg-blue-700'
                    }`}
                  >
                    {project.name}
                  </motion.button>
                </li>
              ))}
            </ul>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className="mt-4 px-4 py-2 bg-purple-500 text-white rounded-lg"
            >
              {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            </motion.button>
          </div>
          <div className="flex-1 p-6 overflow-auto">
            <AnimatePresence mode="wait">
              <CurrentProjectComponent key={currentProject} />
            </AnimatePresence>
          </div>
        </div>
      </ProjectContext.Provider>
    </ThemeContext.Provider>
  );
}

export default App;