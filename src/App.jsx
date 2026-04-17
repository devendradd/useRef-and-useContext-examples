import { useState, useRef } from 'react'
import './App.css'

//useRef Code
function App() {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);

  const handleIncrement = () => {
    setCount(count + 1);
    countRef.current++;

    console.log("State:", count);
    console.log("Ref:", countRef.current);
  };

  return (
    <div className="tutorial">
      Count: {count}
      <button onClick={handleIncrement}>Increment</button>
    </div>
  );
}

export default App


//useContext Code
// import { useState, useRef } from 'react'
// import './App.css'
// import { UserProvider } from './components/context/UserContext'
// import UserName from './components/UserName'
// import UserEmail from './components/UserEmail'
// import SwitchUser from './components/SwitchUser'

// function App() {
//   const [count, setCount] = useState(0);
//   const countRef = useRef(0);

//   const handleIncrement = () => {
//     setCount(count + 1);
//     countRef.current++;

//     console.log("State:", count);
//     console.log("Ref:", countRef.current);
//   };

//   return (
//     <UserProvider>
//       <div className="tutorial">
//         <h2>useContext user example</h2>
//         <hr />
//         UserName Component : <UserName />
//         <hr />
//         UserEmail Component : <UserEmail />
//         <hr />
//         SwitchUser Component : <SwitchUser />
//         <hr />

//         {/* <hr />

//         Count: {count}
//         <button onClick={handleIncrement}>Increment</button> */}
//       </div>
//     </UserProvider>
//   );
// }

// export default App