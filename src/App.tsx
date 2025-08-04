import { useState } from "react";
import "./App.css";
import Callback from "./callback";

function App() {
  const [UIcolor, setUIcolor] = useState("");

  //our callback function
  const getColor = (color: string) => {
    setUIcolor(color);
  };

  return (
    <>
      <div className="flex ">
        <div className="App mx-auto flex justify-center items-center flex-col mt-10 py-10">
          <div
            className="App_color_container  rounded-3xl
                      h-65 w-full border-4
             border-green-800 shadow-2xl mb-10"
            style={{ background: `${UIcolor}` }}
          ></div>
          <div>
            <div className="font-bold text-blue-600">
              You can write input any types of color
              <br />
              By Color-name like: "red" ;
              <br />
              By Hexadecimal-number like; "#231454";
              <br />
              By rgb namge like: "rgb(21,3,3)";
            </div>
            <Callback getColor={getColor} />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
