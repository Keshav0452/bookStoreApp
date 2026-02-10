import React from 'react'
import Home from './home/Home.jsx'
import { Navigate, Route, Routes,} from 'react-router-dom';
import Courses from './courses/Courses.jsx';
import Signup from './components/Signup.jsx';
import Contacts from './components/contact/Contacts.jsx';
import { useAuth } from "./context/AuthProvider";

const App = () => {
  const [authUser, setAuthUser] = useAuth();
  console.log(authUser);

  return (
    <><div>
        <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/course'element={authUser ? <Courses /> : <Navigate to="/signup" />} />
      <Route path='/signup' element={<Signup />} />
      <Route path='/contact' element={<Contacts />} />

    </Routes>
    </div>
    
    </>
  )
}

export default App