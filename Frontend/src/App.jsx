import { useState } from "react";
import heroImg from "./assets/hero.jpg";


function App() {
  const [count, setCount] = useState(0);

  return (
    <>
     <center> <img src={heroImg} alt="" height={200} width={200}/></center>
    </>
  );
}

export default App;
