import { Routes ,Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Signup from "./pages/Signup";
import Login from "./pages/Login"
function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">

      <Header />

      <main className="flex-1">
     <Routes>
      <Route  path='/' element={<Home/>}/>
       <Route path="/signup" element={<Signup/>}/>
        <Route path="/login" element={<Login/>}/>
       <Route  path="/dashboard"  element={<Dashboard/>}/>
      
     </Routes>
   
      </main>

      <Footer />

    </div>
  );
}

export default App;