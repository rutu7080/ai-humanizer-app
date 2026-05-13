import { useState } from "react";
import axios from "axios";

function App() {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleHumanize = async () => {
    if (!inputText.trim()) return;

    try {
      setLoading(true);

      const response = await axios.post(
        " https://ai-humanizer-app-2.onrender.com/humanize",
        {
          text: inputText,
        }
      );

      setOutputText(response.data.humanized_text);
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const copyText = () => {
    navigator.clipboard.writeText(outputText);
    alert("Copied!");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-4xl">
        
        <h1 className="text-3xl font-bold text-center mb-6">
          AI Humanizer
        </h1>

        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Paste AI generated text here..."
          className="w-full h-48 border rounded-xl p-4 mb-4"
        />

        <button
          onClick={handleHumanize}
          className="bg-black text-white px-6 py-3 rounded-xl w-full"
        >
          {loading ? "Humanizing..." : "Humanize Text"}
        </button>

        <textarea
          value={outputText}
          readOnly
          placeholder="Humanized text will appear here..."
          className="w-full h-48 border rounded-xl p-4 mt-6"
        />

        <button
          onClick={copyText}
          className="bg-green-600 text-white px-6 py-3 rounded-xl w-full mt-4"
        >
          Copy Text
        </button>

      </div>
    </div>
  );
}

export default App;