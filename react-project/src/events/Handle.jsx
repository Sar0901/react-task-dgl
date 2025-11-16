import React from "react";

const Handle = () => {
//   function handleShowFirst() {
//     alert("1 is clicked");
//   }
//   function handleShowSecond() {
//     alert("2 is clicked");
//   }
     
    function handleChange(event){
        if(event.target.value==="if"){
            console.log("if printed");
            
        }
        else if(event.target.value==="elseif"){
            console.log("elseif printed");
            
        }
        else{

            console.log("")
        }
    }

  return (
    <>
    {/* onClick event */}
    {/* <div style={{textAlign:"center", padding:"20px"}}>
      <button
        onClick={handleShowFirst}
        style={{
          backgroundColor: "green",
          color: "white",
          textAlign: "center",
          borderRadius: "5px",
          border: "none",
          padding:"10px"
        }}
      >
        show 1
      </button>
      <button
        onClick={handleShowSecond}
        style={{
          backgroundColor: "green",
          color: "white",
          textAlign: "center",
          borderRadius: "5px",
          border: "none",
          padding:"10px",
          marginLeft:"2px"
        }}
      >
        show 2
      </button>
    </div> */}

    {/* Onchange event */}

    <h1>enter your name</h1>
    <input type="text" onChange={handleChange}/>
    </>
  );
};

export default Handle;
