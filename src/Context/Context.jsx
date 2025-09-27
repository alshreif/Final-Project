// import { createContext, useState } from "react";

// export const CountContext = createContext()

// export default function CountProvider({ children }) {
//   const [count, setCount] = useState(1)

//   const increaseCount = () => {
//     setCount(count + 1)
//   }

//   const decreaseCount = () => {
//     if (count <= 1) {
//       setCount(count)
//     } else {
//       setCount(count - 1)
//     }
//   }
//   return (
//     <>
//       <CountContext.Provider value={{ count, increaseCount, decreaseCount }}>
//         {children}
//       </CountContext.Provider>
//     </>
//   )
// }
