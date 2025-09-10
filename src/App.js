
import './App.css';
import {AuthProvider} from "./components/AuthContext";
import Login from "./components/Login";
import {BrowserRouter, Route, Routes} from "react-router-dom";

function App() {
  return (
    <div className='App'>
        <AuthProvider>

            <BrowserRouter>
            <Routes>
            <Route path='/login' element={<Login></Login>} />
            </Routes>
            </BrowserRouter>
        </AuthProvider>
    </div>
  );
}

export default App;
