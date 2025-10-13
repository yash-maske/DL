import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import SignUp from './components/Signup';
import SignIn from './components/Signin';
import Home from './components/Home'
import Dashboard from './components/Dashboard';
import ComplaintForm from './components/ComplaintForm'


function App() {
  return (
    <>
    <Toaster position="top-right" reverseOrder={false} />
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<SignIn />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/complaint-form" element={<ComplaintForm />} />
       

       
      </Routes>
    </Router>
    </>
  );
}

export default App;
