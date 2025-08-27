import { useState } from "react";
import Header from "./components/Header";

function App() {
  // const [counts, setTambah] = useState(0);

  const [likes, setLikes] = useState(0);

  function HandleClick() {
    setLikes(likes + 1);
  }
  return (
    <>
      <Header author="Fajar" />
      <button onClick={HandleClick}> Like({likes}) </button>{" "}
    </>
  );
}

export default App;
