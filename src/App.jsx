import { useCallback, useEffect, useRef, useState } from 'react'

function App() {
  
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(true);
  const [password, setPassword] = useState("");
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if(numberAllowed){
      str += "0123456789";
    }
    if(charAllowed){
      str += "~!@#$%^&*()_+";
    }

    for(let i = 0; i <= length; i++){
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass);
  },
  [length, numberAllowed, charAllowed, setPassword]);

  const copyPasswordToClipBoard = useCallback(() => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
  }, [password]);
  // passwordGenerator();
  
  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  return (
    <>
     <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-700'>
      <h3 className='text-white text-center my-3'>Password Generator</h3>
      <div className='flex rounded-lg shadow overflow-hidden mb-4'> 
        <input type="text" value={password} ref={passwordRef} className='outline-none w-full px-3 py-1' placeholder='password' readOnly />
        <button onClick={copyPasswordToClipBoard} className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>Copy</button>
      </div>
      
      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input type="range" onChange={(e) => {setLength(e.target.value)}} min={8} max={100} value={length} className='cursor-pointer' />
          <label>Length: {length}</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input type="checkbox" onChange={() => {setNumberAllowed((prev) => !prev)}} defaultChecked={numberAllowed} id='numberInput' />
          <label htmlFor="numberInput">Numbers</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input type="checkbox" onChange={() => {setCharAllowed((prev) => !prev)}} defaultChecked={charAllowed} id='charInput' />
          <label htmlFor="charInput">Special Characters</label>
        </div>
      </div>
     </div>
    </>
  )
}

export default App
