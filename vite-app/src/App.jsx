import './App.css'
import React, { useEffect, useState } from "react";
import Counter from './Components/Counter'
import StaticList from './Components/StaticList'
import DynamicList from './Components/Dynamic';
import ControllComp from './Components/ControlledComp';
import UnControlledComp from './Components/UnControllComp';
import ValidationComp from './Components/ValidationComp';
import HOC from './Components/HOC';
import { Accordion, Container } from 'react-bootstrap';
import { Link, Route, Routes, useNavigate } from 'react-router';
import NotFound from './Components/NotFound';
import HomePage from './Pages/Home';

const HocComp = HOC(ValidationComp)
const HocComp1 = HOC(StaticList)


function App() {
  const [item, setItem] = useState(["Home","ABC", "About", "Product", "Blog", "Contact"])
  const [isLoading, setIsLoading] = useState(true);
  const [isLoader, setIsLoader] = useState(true);
  const navigate = useNavigate();

  const handleClick = (data) => {
    navigate(`/controlled/${data}`)
  }

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false)
    }, 3000);
    
    setTimeout(() => {
      setIsLoader(false)
    }, 5000);
  }, []);
  return (
    <React.Fragment>
      <Link to={"/"}  >Home</Link>&nbsp;&nbsp;&nbsp;
      <Link to={"/staticlist"}  >staticlist</Link>&nbsp;&nbsp;&nbsp;
      <Link to={"/dynamiclist"}  >dynamiclist</Link>

      <button onClick={() => handleClick(1234)}>Controlled</button>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/staticlist' element={<StaticList item={item} />} />
        <Route path='/dynamiclist' element={<DynamicList item={item} />} />
        <Route path='/controlled/:id' element={<ControllComp />} />
        <Route path='/*' element={<NotFound />} />
      </Routes>

      {/* <Counter /> */}
      {/* <StaticList item={item} />
      <DynamicList item={item} /> */}
      {/* <ControllComp />
      <UnControlledComp /> */}
      {/* <ValidationComp /> */}
      {/* <HocComp isLoading={isLoading} />
      <HocComp1 isLoading={isLoader} item={item} /> */}

      {/*  */}
    </React.Fragment>
  )
}

export default App
