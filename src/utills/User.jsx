import React from 'react'
import Navbar from '../components/Navbar'

function User(props) {
  console.log("props=>", props)
  return (
    <div>
      user
      <h1>{props.name}</h1>
      <h2>{props.age}</h2>
      <h3>{props.id}</h3>
      <Navbar name={props.name} />
    </div>
  )
}
export default User

// export function Component1(props) {
//   return (
//     <div>
//        Component1
//        <Component3 name="ali"/>
//     </div>
//   )
// }

// export function Component2(props) {
//   return (
//     <div>
//        Component2
//        <Component1 name="component 1" age="16"/>
//        <Component3 name={props.name}/>
//     </div>
    
//   )
// }

// export function Component3(props) {
//   return (
//     <div>
//        Component3
//     </div>
//   )
// }

// function App() {
//   return (
//     <div>
//       <Component2 />
//     </div>
//   )
// }
// export default App;
