import React from 'react'
import {useState} from 'react';
import Temp from './Temp';
const toFahrenhit=(celcius)=>(celcius*9)/5+32;
const toCelsius=(farenhit)=>((farenhit-32)*5)/9;

const TempInput = () => {
    const [temperature, setTemperature] = useState("");
  const [scale, setScale] = useState("c");

  const handleCelsiusChange = (value) => {
    setScale("c");
    setTemperature(value);
  };

  const handleFahrenheitChange = (value) => {
    setScale("f");
    setTemperature(value);
  };

  const celsius =
    scale === "f"
      ? temperature === "" ? "" : toCelsius(Number(temperature))
      : temperature;

  const fahrenheit =
    scale === "c"
      ? temperature === "" ? "" : toFahrenhit(Number(temperature))
      : temperature;

  const isBoiling = celsius !== "" && Number(celsius) >= 100;
  
  return (
    <div>
      <h2>Temperature Converter</h2>

      <Temp
        scale="c"
        temperature={celsius}
        onTemperatureChange={handleCelsiusChange}
      />

      <Temp
        scale="f"
        temperature={fahrenheit}
        onTemperatureChange={handleFahrenheitChange}
      />

      <h3>{isBoiling ? "Water would boil" : ""}</h3>
    </div>
  );
};



export default TempInput