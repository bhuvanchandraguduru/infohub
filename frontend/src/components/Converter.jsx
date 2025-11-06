import { useState } from "react";
import axios from "axios";

function Converter() {
  const [amount, setAmount] = useState(1);
  const [data, setData] = useState(null);

  const convert = async () => {
    const res = await axios.get(`https://infohub-backend-b8gz3veiy-bhuvan-chandra-gudurus-projects.vercel.app/api/currency?amount=${amount}`);
    setData(res.data);
  };

  return (
    <div className="card">
      <h2>💱 Currency Converter (INR → USD / EUR)</h2>
      <div className="input-group">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button onClick={convert}>Convert</button>
      </div>

      {data && (
        <div className="result">
          <p><strong>USD:</strong> {data.usd}$</p>
          <p><strong>EUR:</strong> {data.eur}€</p>
        </div>
      )}
    </div>
  );
}

export default Converter;
