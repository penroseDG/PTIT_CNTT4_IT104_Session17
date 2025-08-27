import React ,{useState} from 'react'

export default function B3() {
    const [color , setColor ] = useState("black") ;
    const changeColor = () => {
        setColor(color == "black" ? "blue" : "black")
    } 
  return (
    <div>
        <p style = {{color : color }}> Đức đẹp trai vcl </p>
        <button onClick = {changeColor}>Thay dổi màu </button>
    </div>
  )
}
