import { useState } from "react";
import "./App.css";
import axios from "axios";
import { useEffect } from "react";

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await axios.get("http://localhost:8080/data");
        const data = response.data;
        setData(data);
      } catch (error) {
        console.log(error);
      }
    };
    const interval = setInterval(() => getData(), 2000);
    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Short Polling Demo</h1>
      {data ? (
        <div>
          <p>Message: {data?.message}</p>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default App;
