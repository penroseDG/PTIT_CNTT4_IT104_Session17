import React ,{useState} from 'react'

export default function B4() {
    const [hide , setHide ] = useState<boolean>(true) ;
    const changeToggle = () => {
        setHide(hide == true ? false : true )
    } 
  return (
    <div>
        <p> { hide ? "" : "Đức đẹp trai vcl "}</p>
        <button onClick = {changeToggle}>{hide ? "Hiện " : "Ẩn "}</button>
    </div>
  )
}
