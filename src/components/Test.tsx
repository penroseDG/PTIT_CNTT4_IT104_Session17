import React, {useState} from 'react'

export default function Test() {
    const [count,setCount ] = useState<number>(0) ;
    const handleClick = () => {
        setCount(count + 1)
    }
  return (
    <div>
      <p> 
        Số lần nhấn : {count}
      </p>
      <button onClick={handleClick}> Tăng </button>
    </div>
  )
}
