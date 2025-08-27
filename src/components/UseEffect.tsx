import React ,{useState , useEffect} from 'react'

export default function UseEffect() {
    const [seconds , setSeconds ] = useState<number>(0) ;
    useEffect(() => {
        // code
        const intervalID = setInterval(() => {
            setSeconds((preState) => preState + 10);
            console.log("ĐỨC Đẹp Trai ");
        }, 100); 
        return () => {
            clearInterval(intervalID) ; // dọn dẹp timer 
            console.log("Đức đẹp trai ");
            
        }
    },[])  
  return (
    <div>
        Đã trôi qua {seconds} ;
    </div>
  )
}
