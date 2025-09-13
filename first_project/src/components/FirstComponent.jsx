import React, { useState } from "react";
import "./FirstComponent.css";

const FirstComponent = ({ count, increment }) => {
  //   console.log(props);
  let [countState, setCount] = useState(0);

  console.log(countState);

  const value = 50;
  const onClickHandeler = () => {
    alert("hello");
  };
  return (
    <>
      <></>
      <div className="first_component_div">
        FirstComponent {value}
        <button onClick={() => setCount((countState += 1))}>
          On click
        </button>
      </div>
      <div>{countState}</div>
    </>
  );
};

export default FirstComponent;
