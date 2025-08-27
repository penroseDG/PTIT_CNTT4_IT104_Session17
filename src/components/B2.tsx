import React , {useState}from 'react'
interface Products {
    id : number ; 
    name : string ; 
    price : string ; 
    quantity : number 
}
export default function B2() {
    const [products] = useState<Products>({
        id : 1 , name : "CocaCola" , price : "1000$" , quantity : 36 
    })
  return (
    <div>
        <h2> Thông tin sản phẩm : </h2>
            <p>id : {products.id}</p>
            <p>tên sản phẩm : {products.name}</p>
            <p> giá sản phẩm : {products.price}</p>
            <p> số lượng sản phẩm : {products.quantity}</p>
    </div>
  )
}
