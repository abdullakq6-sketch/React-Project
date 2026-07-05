// import Button from "./components/Button";
// import products from "./utills/product";


// function App() {
//   return (
//     <div
//       style={{
//         padding: "20px",
//         backgroundColor: "#f3f4f6",
//         minHeight: "100vh",
//       }}
//     >
//       {/* Buttons */}
//       <div
//         style={{
//           display: "flex",
//           gap: "10px",
//           marginBottom: "30px",
//         }}
//       >
//         <Button title="App Button" />
//         <Button title="App Button 2" />
//       </div>

//       {/* Product Cards */}
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "center",
//           gap: "20px",
//           flexWrap: "wrap",
//         }}
//       >
//         {products.map((product) => {
//           return (
//             <div
//               key={product.id}
//               style={{
//                 width: "250px",
//                 backgroundColor: "#ffffff",
//                 borderRadius: "8px",
//                 padding: "12px",
//                 boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
//               }}
//             >
//               {/* Image */}
//               <img
//                 src={product.image}
//                 alt={product.title}
//                 style={{
//                   width: "100%",
//                   height: "150px",
//                   objectFit: "cover",
//                   borderRadius: "6px",
//                 }}
//               />

//               {/* Title */}
//               <h2
//                 style={{
//                   fontSize: "18px",
//                   fontWeight: "bold",
//                   marginTop: "10px",
//                   marginBottom: "5px",
//                 }}
//               >
//                 {product.title}
//               </h2>

//               {/* Description */}
//               <p
//                 style={{
//                   color: "gray",
//                   fontSize: "14px",
//                   marginBottom: "15px",
//                 }}
//               >
//                 {product.description}
//               </p>

//               {/* Button */}
//               <button
//                 style={{
//                   backgroundColor: "#4f46e5",
//                   color: "white",
//                   border: "none",
//                   padding: "10px 18px",
//                   borderRadius: "5px",
//                   cursor: "pointer",
//                   width: "100%",
//                 }}
//               >
//                 Add to Cart
//               </button>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// export default App;

// // -- product card with ui component ---

// import React from 'react'
// import Button from './components/Button'
// import ProductCard from './components/ProductCard'
// import products from './utills/product'
// function App() {
//   return (
//     <div>
//      {/* <Button /> */}
// {
//   products.map((product)=>{
//     return(
//       <div style={{display:"flex",
//         justifyContent:"space-between"
//       }}>
//         <div style={{backgroundColor:"pink",display:"flex",gap:"20px",justifyContent:"space-between", margin:"20px",padding:"20px"}}>
//         <ProductCard 
//         key={product.id}
//         title={product.title}
//         description={product.description} 
//         price={product.price}
//         image={product.image}
//         />
//         </div>
//       </div>
//     )
//   })
// }
//       {/* hard--coded--data-- */}
//       {/* <ProductCard title="shoes" description="Branded shoes" price="2000"/> */}
//     </div>
//   )}
// export default App


// import React from 'react'
// import Navigation from './route/Navigation'
// import { data } from 'react-router-dom'

// function App() {
//   return (
//     <div>
//       <Navigation />
//     </div>
//   )
// }

// export default App

//--- product card with ui component code End---

// ---new code--
// const { Component } = require("react");
// class App extends Component{
// constructor(){
//   super()
// this.state ={
//   name:"ibrahim",
//   age:"20",
// }
// }
//   render(){
//     return(
// <h1>class app{this.state.age}</h1>
//     )
//   }
// }
// export default App;

// import {
//   createContext,
//   useContext,
//   useEffect,
//    useReducer,
//   useState,
// } from "react";
// import {
//     createContext,
//     useContext,
//     useEffect,
//     useReducer,
//     useRef,
//     useState,
//     //  useState
// } from "react";
// import Component1 from "./component/Component1.jsx";
// import Component2 from "./component/Component2.jsx";
// import { ThemeContext } from "./component/ThemeContext.jsx";
// import Navbar from "./component/global/Navbar.jsx";
// import Hero from "./component/Hero.jsx";
// import Hero2 from "./component/Hero2.jsx";
// import Footer from "./component/global/Footer.jsx";
// import Routing from "./route/Routing.jsx";

//  -- withuot usestate function
// function App() {
//   // let myName = "ibrahim"
// function updateValue(){
//   myName = "updated"
//   console.log("updated value",myName)
// }
// console.log("updated value",myName)
// function handleChange(abd){
//   console.log("change",abd.target.value)
//   myName = abd.target.value
//   console.log("myname updated=>",myName)
// }
//   return (
//     <div>
//       <h1>{myName}</h1>
//       <br />
//       <br />
//       <input type="text"  placeholder="enter name" onChange={(abd)=>handleChange(abd)}/>
//       <button onClick={()=>updateValue()}>Update the name </button>
//     </div>
//   );
// }
// export default App;

// create - mount
// update - update ( didmount)
// finish - unmount
// react lifecycle

// class rendering without lifecycle - hooks
// usestate - state update
// usereducer - state (complex logic)

//   -- usestate function

// function App() {
//   const [myName, setMyName] = useState("ibrahim"); //usestate snippet
//   function reducer(action,counter){
//     if(action==="increment"){
//      counter =  counter + 1
//     }
//     if(action==="decrement"){
//      counter =  counter - 1
//     }
//     return counter
//   }

//   const [count, setCount] = useState(0);
//   const [counter, dispatch] = useReducer(reducer,0);

// function handleChange(e){
// setMyName(e.target.value)
// console.log("e",e.target.value)
// }

//   return (
//     <div>
//       <h1>{myName}</h1>
//       <br />
//       <h2>{counter} : {count}</h2>
//       <br />
//       <button
//         onClick={() => setCount(count-1)}
//         style={{ border: "2px solid black" }}
//       >
//         Update
//       </button>
//       <button
//         onClick={() => dispatch("increment")}
//         style={{ border: "2px solid black" }}
//       >
//         increment
//       </button>
//       <button
//         onClick={() => dispatch("decrement")}
//         style={{ border: "2px solid black" }}
//       >
//         decrement
//       </button>
//       <br />

//       <input
//         type="text"
//         placeholder="enter name"
//         onChange={(e) => handleChange(e)}
//       />
//     </div>
//   );
// }
// export default App;

// --useState , useEffect-- 
// import React, { useEffect, useState } from 'react';

// function App() {
//     const [age, setAge] = useState(0);
//     const [doubleage, setDoubleAge] = useState(0);


//     useEffect(() => {
// setTimeout(() => {
//      setDoubleAge((age)=>age * 2)
// }, 1000);
// console.log("useEffect")
//     },[age]);

//     return (
//         <div>
//             <h1>My age is {age} </h1>
//             <br />
//             <h1>double age : {doubleage}</h1>
//             <button onClick={() => setAge(age + 2)}>increment</button>
//         </div>
//     )
// }
// export default App;

// --usecontext--

// const MynameContext = createContext();

// function App() {

//     const [myname, setMyname] = useState("Abdullah");


//     return (
//         <MynameContext.Provider value={myname} >
//             <div>
//                 <h1>my name is : {myname}</h1>
//                 {/* <App2 myname={myname} /> */}
//                 <App3/>
//             </div>
//         </MynameContext.Provider>
//     );
// }


// export function App2({myname}) {
//     return (
//         <div>
//             <App3 myname={myname} />
//         </div>
//     );
// }


// export function App3( mynameContext ) {
//     const myname = useContext(MynameContext)
//     console.log("useContext", myname)

//     return (
//         <div>
//             <h1>my name is {myname}</h1>
//         </div>
//     );
// }


// export default App;





import React from 'react';
import { Provider } from 'react-redux';
import { store } from './reduxstore/store';
import Counter from './reduxstore/Counter';

function App() {
  return (
    <Provider store={store}>
      <Counter />
    </Provider>
  );
}

export default App;