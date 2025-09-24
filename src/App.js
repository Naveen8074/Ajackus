import UserList from './components/UserList'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserForm from './components/UserForm'
import './App.css';


function App() {
  return (
    <div className='App'>
    <Router>
      <Routes>
        <Route path="/" element={<UserList/>} />
        <Route path="/add" element={<UserForm />} />
      </Routes>
    </Router>
    </div>
  )
}

export default App;