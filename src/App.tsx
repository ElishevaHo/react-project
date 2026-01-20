


// import React, { useState } from "react";
// import Login from "./Login";
// import Home from "./Home";

// interface User {
//   id: number;
//   name: string;
//   email: string;
//   password: string;
//   role: "user" | "admin";
// }

// const App: React.FC = () => {
//   const [user, setUser] = useState<User | null>(null);

//   if (!user) {
//     return <Login onLoginSuccess={setUser} />;
//   }

//   return <Home />;
// };

// export default App;



import React, { useState } from "react";
import Login from "./Login";
import Home from "./Home";
import Register from "./Register";  

interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: "user" | "admin";
}

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  if (!user) return <Login onLoginSuccess={setUser} />;

  return <Home />;
};

export default App;
