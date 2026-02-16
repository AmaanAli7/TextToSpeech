import { useState, useEffect } from "react";

function App() {
  const [text, setText] = useState("");
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [rate, setRate] = useState(1);

  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = speechSynthesis.getVoices();
      setVoices(availableVoices);
      if (availableVoices.length > 0) {
        setSelectedVoice(availableVoices[0]);
      }
    };

    loadVoices();
    speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  const speak = () => {
    if (!text) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = selectedVoice;
    utterance.rate = rate;

    speechSynthesis.speak(utterance);
  };

  const stop = () => {
    speechSynthesis.cancel();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-xl">
        <h1 className="text-2xl font-bold mb-4">🗣️ Text to Speech</h1>

        <textarea
          className="w-full border rounded-lg p-3 mb-4"
          rows="4"
          placeholder="Type something..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        {/* Voice Selection */}
        <select
          className="w-full border rounded-lg p-2 mb-4"
          onChange={(e) =>
            setSelectedVoice(voices[e.target.value])
          }
        >
          {voices.map((voice, index) => (
            <option key={index} value={index}>
              {voice.name} ({voice.lang})
            </option>
          ))}
        </select>

        {/* Speed Control */}
        <div className="mb-4">
          <label className="block mb-1">Speed: {rate}</label>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            className="w-full"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={speak}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg"
          >
            Speak
          </button>

          <button
            onClick={stop}
            className="bg-red-500 text-white px-4 py-2 rounded-lg"
          >
            Stop
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
