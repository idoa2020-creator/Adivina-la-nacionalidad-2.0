
import {useState} from 'react'
const imgs=Array.from({length:92},(_,i)=>`/images/page${String(i+1).padStart(3,'0')}.webp`);
export default function App(){
 const [img,setImg]=useState(imgs[Math.floor(Math.random()*imgs.length)]);
 return <div style={{maxWidth:900,margin:'20px auto',fontFamily:'Arial',textAlign:'center'}}>
 <h1>Adivina la Nacionalidad</h1>
 <button onClick={()=>setImg(imgs[Math.floor(Math.random()*imgs.length)])}>Nueva imagen</button>
 <div><img src={img} style={{maxWidth:'100%',marginTop:20}}/></div>
 </div>
}
