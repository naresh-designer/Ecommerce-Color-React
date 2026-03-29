import React, { useState } from 'react'
import { listApi } from './listApi'

const UsingObject = () => {
    const[colorValue,setColorValue]=useState(listApi[0].colors)
  return (
    <>
        <h1>Using Object</h1>

        {
            listApi.map((item) => {
                return (
                    <div key={item.id}>
                        <h2>{item.name}</h2>
                        color: 
                        {
                            Object.values(item.colors).map((color) => {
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
    </>
  )
}

export default UsingObject