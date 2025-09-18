import {Suspense} from "react"
import User from "./Compunents/User"
import Users from "./Compunents/Users"

const fetchUsers = fetch('https://fake-json-api.mock.beeceptor.com/users')
.then(res=>res.json())
console.log(fetchUsers)

function App () {

  
  // const [count,setCount] = useState(0)
  // const handleCount = ()=>{
  //   setCount(count+5)
  // }

  // const person = {
  //   Name:'supon',
  //   age:18,
  //   study:'diploma',
  //   isStudy:true
  // }
// console.log(person)

// const person2={
//   name:'kabul'
// }

// const handleClick = (num) =>{
//   const number = num
//   console.log(number)
// }

  return <>
  <Suspense fallback={<p>LOading Users..</p>}>
    <Users fetchUsers={fetchUsers}></Users>
  </Suspense>


  {/* <h1>{count}</h1>
  <button onClick={handleCount}>Increse</button> */}
  {/* <h1>Hello world: {person.isStudy?<p>OWww</p>:<p>bad</p>}</h1>
  <Users users={person} users1={
  person2
  }></Users> 
  <User></User> */}
  {/* <button onClick={()=>handleClick(2)}>Clicked</button> */}
  </>
  
}
export default App

/**ternary oparetor
 * condison?true:false
 * 
 */