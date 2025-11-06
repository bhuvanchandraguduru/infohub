import { useState } from "react";
import axios from "axios";

function Quotes() {
  const [quote, setQuote] = useState("");
  const [author,setAuthor] = useState("");

  const getQuote = async () => {
    const res = await axios.get("https://infohub-backend-b8gz3veiy-bhuvan-chandra-gudurus-projects.vercel.app/api/quote");
    setQuote(res.data.data.text);
    setAuthor(res.data.data.author);
  };

  return (
    <div className="card">
      <h2>💬 Motivational Quote</h2>
      <button onClick={getQuote}>Get Quote</button>

      {quote != "" && (
        <blockquote className="quote">
          “{quote}”
          <footer>— {author}</footer>
        </blockquote>
      )}
    </div>
  );
}

export default Quotes;
