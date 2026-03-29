import React, { useState } from 'react'
import { colorCheck } from './listApi'
import UsingObject from './UsingObject'

const App = () => {
  const[colorValue,setColorValue]=useState(colorCheck[0].colors)
  return (
    <>
      <h1>colorcheck</h1>
    {
      colorCheck.map((item) => {
        return (
          <div key={item.id}>
            <h2>{item.name}</h2>
            color: 
            {
              item.colors.map((color) => {
                return (
                  <button className='colorsButton' onClick={() => setColorValue(color)} key={color} style={{background: color}}>
                    {colorValue===color ? '✓' : null}
                  </button>
                )
              })
            }
          </div>
        )
      })
    }

    <UsingObject/>
    <style jsx>{`
      .colorsButton{
        width: 50px;
        height: 50px;
        border-radius: 50%;
        border: 1px solid var(--border);
        margin: 5px;
      }
    `}</style>
    </>
  )
}

export default App