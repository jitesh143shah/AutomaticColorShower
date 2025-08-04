import { useState, type ChangeEvent } from "react";

//props pass for the validation of the type you are passing
// interface CallbackProps {
//   getColor: (color: string) => void;
// }
//chid
const Callback = ({ getColor }: { getColor: (color: string) => void }) => {
  const [activeColor, setActiveColor] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setActiveColor(value);
    getColor(value);
  };
  return (
    <div className="mt-2.5">
      <input
        className="mx-auto outline-none py-2 px-2 rounded-md
            border-2 w-full border-red-300 focus:
                   focus:outline-none focus:ring-2 focus:ring-amber-400
          "
        type="text"
        id="input"
        aria-label="Color input"
        onChange={handleChange}
        value={activeColor}
        placeholder="Enter a color"
      />
    </div>
  );
};

export default Callback;
