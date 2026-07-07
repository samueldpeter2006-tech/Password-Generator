import { useState, useCallback, useEffect } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [numall, setNum] = useState(false);
  const [charall, setChar] = useState(false);
  const [password, setPass] = useState("");

  // Generate Password
  const passGen = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numall) str += "0123456789";
    if (charall) str += "!@#$%^&*(){}[]<>?/|";

    for (let i = 0; i < length; i++) {
      const char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPass(pass);
  }, [length, numall, charall]);

  // Generate password whenever options change
  useEffect(() => {
    passGen();
  }, [passGen]);

  // Copy password
  const copyPassword = () => {
    window.navigator.clipboard.writeText(password);
    alert("Password copied!");
  };

  return (
    <>
      <div className="w-full max-w-md text-center mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-400 pt-4">
        <h1 className="text-xl font-bold mb-4">Password Generator</h1>

        {/* Password Input */}
        <div className="flex shadow rounded-lg overflow-hidden m-3 p-2 bg-white">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3 text-black"
            placeholder="Password"
            readOnly
          />

          <button
            onClick={copyPassword}
            className="outline-none bg-orange-500 text-white px-3 py-1 shrink-0 rounded-lg"
          >
            Copy
          </button>
        </div>

        {/* Length Slider */}
        <div className="flex items-center gap-x-2 mb-4">
          <input
            type="range"
            min={6}
            max={100}
            value={length}
            className="cursor-pointer"
            onChange={(e) => setLength(Number(e.target.value))}
          />
          <label>Length: {length}</label>
        </div>

        {/* Checkboxes */}
        <div className="flex items-center gap-x-4">
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              checked={numall}
              id="numberInput"
              onChange={() => setNum((prev) => !prev)}
            />
            <label htmlFor="numberInput">Numbers</label>
          </div>

          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              checked={charall}
              id="charInput"
              onChange={() => setChar((prev) => !prev)}
            />
            <label htmlFor="charInput">Characters</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;