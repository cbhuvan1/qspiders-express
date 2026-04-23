import { useState, useEffect } from "react";

function App() {
  const [data, setData] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/message", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => setData(data.message))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h1>This is Frontend:</h1>
      <p>{data}</p>
    </div>
  );
}

export default App;