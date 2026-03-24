import React from "react";
 import Student from "./Student";
function App() {

  return (
      <div style={{textAlign:"centre"}}>
         <h1>Props Example</h1>
         <Student name="Rahul" age="21"/>
         <Student name="Amit" age="23"/>
      </div>
       );
      }
export default App ;