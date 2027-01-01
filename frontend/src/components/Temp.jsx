import React from 'react'

const Temp = ({scale,temperature,onTemperatureChange}) => {
 const name =scale==='c'?'celcius':'farenheit';
 const handleChange=(e)=>{
    onTemperatureChange(e.target.value);
 }

  return (
    <div>
      <label>{name}: </label>
      <input
        type="number"
        value={temperature}
        onChange={handleChange}
      />
    </div>
  );
};

export default Temp