import React ,{useState} from 'react'

interface IUserDetails {
    name : string ; 
    age : number ; 
}

export default function UseState() { 
    const [user , setUser ] = useState<IUserDetails>({name : "ducvip" , age : 20}); 
    const handleClick = () => {
        setUser({ name : "Trangancut", age : 21 })
    }
  return (
    <div>
       <p>Hello : {user.name} ,{user.age} </p>
       <button onClick={handleClick}>Change Name </button>
    </div>
  )
}
