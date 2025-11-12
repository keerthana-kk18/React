// import logo from './logo.svg';
// import Demo from './Demo';
// import Mapping from './Mapping';
// import './mapping.css'
// import Parent from './pages/Parent';
// import './pages/parch.css';
// import Tail from './pages/Tail';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
// import Forms from './Forms';
import Usestate from './Usestate';
import User from './User';
import Todolist from './pages/Todolist';
import Api from './pages/Api';
import Datafetch from './images/Datafetch';
import Themeproviderr from './pages/Themeproviderr';
import Bgchange from './pages/Bgchange';


function App() {
  return (
    <>
    <Themeproviderr>
   <BrowserRouter>
    <Routes>
      {/* <Route path='/map'element={<Mapping/>}></Route>
      <Route path='/Demo'element={<Tail/>}></Route>
      <Route path='/'element={<Forms/>}></Route> */}
      {/* <Route path='/'element={<Usestate/>}></Route> */}
       {/* <Route path='/'element={<User/>}></Route> */}
       {/* <Route path='/'element={<Todolist/>}></Route> */}
       {/* <Route path='/'element={<Api/>}></Route> */}
       {/* <Route path='/'element={<Datafetch/>}></Route> */}
       <Route path='/'element={<Bgchange/>}></Route>
    </Routes>
    </BrowserRouter>
    </Themeproviderr>
    </>
  );
}

export default App;
