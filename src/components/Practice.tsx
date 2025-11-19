import React, {useRef, useState, createContext, useContext } from "react";
const Practice = () => {
  const [count, setCount] = useState(0)
  const btnRef = useRef<HTMLButtonElement | null> (null);
  
  const ThemeContext = createContext("light");
  function abcd(){
    return(
    <ThemeContext.Provider value = "dark">
      console.log("hello");
      {child()}
      console.log("hello");
    </ThemeContext.Provider>
    )
  }
  abcd();

  function child(){
    const theme = useContext(ThemeContext);
    return  <p>Current theme: {theme}</p>
  }
  child()


  return (
    <div>
  
      <button ref={btnRef} onClick={()=>{
          btnRef.current.style.background = "#b4f374ff";
          console.log("useReference")
        }}
      >
        Change My Color ! 
      </button>


      <button ref={btnRef} onClick={()=>{
        setCount((count)=>count+1);
        btnRef.current.style.background = "#66834aff";
        console.log(count)
        }}>
        Count is {count}
      </button>
    </div>
  );
};

export default Practice;
