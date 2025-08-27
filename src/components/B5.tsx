import React , {useState} from 'react'

export default function B5() {
    const [input , setInput ] = useState<string>("");
    const onChange = (event : React.ChangeEvent<HTMLInputElement>) => {
        setInput(event.target.value);
    } 
  return (
    <div>
      <input type="text" placeholder =" nhập nội dung đi anh đức đẹp trai " onChange = {onChange}  value = {input}/>
      <p>{input}</p>
    </div>
  )
}
