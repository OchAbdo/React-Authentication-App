import "./App.css";
import Login from "./features/auth/pages/login";
import Signup from "./features/auth/pages/signup";
import { Route, Routes } from "react-router-dom";

function App() {
  return (
    <div className="App">
      {/* <Login></Login> */}
      <Routes>
        <Route path="/login" element={<Login/>}></Route>
        <Route path="/signup" element={<Signup/>}></Route>
      </Routes>
      <Signup/>
    </div>
  );
}

export default App;
