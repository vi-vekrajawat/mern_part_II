import logo from './logo.svg';
import './App.css';
import AddStudent from './component/AddStudent';
import StudentData from './component/StudentData';
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom';
import EditData from './component/EditData';
import UserSign from './component/UserSign';
import UserSignup from './component/UserSignup';
import ProtectedRoute from './component/Auth';

function App() {
  return<>
  <BrowserRouter>
  <Routes>
    <Route path='/addStudent' element={<AddStudent></AddStudent>} ></Route>
    <Route path='/' element={<UserSignup></UserSignup>}></Route>
    <Route path='/student-portal' element={<StudentData></StudentData>}></Route>
    <Route path='/sign-in' element={<UserSign></UserSign>}></Route>
    <Route path='/edit-student/:id' element={<EditData></EditData>}></Route>
    {/* <StudentData/> */}
    </Routes>
  </BrowserRouter>
  </>
}

export default App;
