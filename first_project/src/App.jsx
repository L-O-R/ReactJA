import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import FirstComponent from "./components/FirstComponent";

function App() {
  let count = 0;
  const increment = () => {
    count += 1;
    console.log(count);
  };
  return (
    <>
      <h1>This is React !</h1>
      <FirstComponent count={count} increment={increment} />
    </>
  );
}

export default App;
