import { useState } from "react";
import './App.css';
import JuventusNavbar from './components/JuventusNavbar';
import Formazione from './components/Formazione';

function App() {
  const [search, setSearch] = useState("");
  const [nationality, setNationality] = useState("Tutte");

  return (
    <div className="App bg">
      <JuventusNavbar search={search} setSearch={setSearch} nationality={nationality} setNationality={setNationality} />
      <Formazione search={search} nationality={nationality} />
    </div>
  );
}

export default App;
