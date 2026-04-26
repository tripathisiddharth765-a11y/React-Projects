import React , {useState}from 'react'
import "./main.css"

const component_main = () => {
    const [input, setInput] = useState("");
   const handleInput=(value)=>{
     setInput(input+value);
   };

   const handleClear=()=>{
    setInput("");
   };
    const handleCalc=()=>{
       try{
          const ans=eval(input);
          setInput(ans);
       }
       catch{
        setInput("fuckinn dumbass!")
       }

    };

  return (
    <div>
      <input type="text" id='input' value={input}  readOnly placeholder='start calculating!'/>
      <br />
       <button onClick={()=>{handleInput("1")}}>1</button>
       <button onClick={()=>{handleInput("2")}} >2</button>
       <button onClick={()=>{handleInput("3")}}>3</button>
       <button onClick={()=>{handleInput("+")}}>+</button><br />
       <button onClick={()=>{handleInput("4")}}>4</button>
       <button onClick={()=>{handleInput("5")}}>5</button>
       <button onClick={()=>{handleInput("6")}}>6</button>
       <button onClick={()=>{handleInput("-")}}>-</button><br />
       <button onClick={()=>{handleInput("7")}}>7</button>
       <button onClick={()=>{handleInput("8")}}>8</button>
       <button onClick={()=>{handleInput("9")}}>9</button>
       <button onClick={()=>{handleInput("*")}}>*</button><br />
       <button onClick={()=>{handleClear()}} >c</button>
       <button onClick={()=>{handleInput("0")}}>0</button>
       <button onClick={()=>{handleInput("/")}}>/</button>
       <button onClick={()=>{handleInput(".")}}>.</button>
       <button onClick={()=>{handleCalc()}} >=</button>
    </div>
  )
}

export default component_main
