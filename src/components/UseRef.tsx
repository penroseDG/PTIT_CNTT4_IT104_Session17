import React , {useRef}from 'react'

export default function UseRef() {
    const countRender = useRef<number>(100)
    countRender.current += 100 ; 
  return (
    <div>
        Components render { countRender.current  } lần 
    </div>
  )
}
