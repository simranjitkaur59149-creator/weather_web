import "./App.css";
import "./index.css"
import Weather from "./Weather";

function App() {
  return (
    <>
    <div className="outer">
      <h1 style={{ textAlign: "center" }}> Live Weather App</h1>
      <Weather />
      </div>
    </>
  )
}

export default App;
