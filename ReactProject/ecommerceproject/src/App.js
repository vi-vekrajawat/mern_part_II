import './App.css';
import Index from './componenet/Index';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ViewMore from './componenet/view-more/ViewMore';
import SignPage from './componenet/sign-in/SignPage';
import SignupPage from './componenet/sign-up/SigupPage';
import BuyNow from './componenet/buy-now/BuyNow';

function App() {
  return <>
  <BrowserRouter>
  <Routes>
    <Route path="/" element={<Index/>}/>
    <Route path="view-more/:id" element={<ViewMore/>} />
    <Route path="sign-in" element={<SignPage/>}/>
    <Route path="sign-up" element={<SignupPage/>}></Route>
    <Route path='buy-now/:id' element={<BuyNow/>}></Route>

  </Routes> 
  </BrowserRouter>
  </>
}

export default App;
