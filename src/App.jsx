

import React from 'react'

import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Vanslist from './pages/Vans/VansList.jsx'
import Vandetails from './pages/Vans/Vandetails.jsx'
import Headers from './Components/Headers.jsx'
import Dashboard from './pages/Host/Dashboard.jsx'
import Income from './pages/Host/Income.jsx'
import Reviews from './pages/Host/Reviews.jsx'
import HostLayout from './pages/Host/HostLayout.jsx'
import Vans from './pages/Host/Vans/Vans.jsx'
import HostVanLayout from './pages/Host/Vans/HostVanLayout.jsx'
import HostVanPhotos from './pages/Host/Vans/HostVanPhotos.jsx'
import HostVanDetail from './pages/Host/Vans/HostVanDetail.jsx'
import HostVanPricing from './pages/Host/Vans/HostVanPricing.jsx'
import "./server.js"

function App() {
  const date = new Date().getFullYear()

  return (
    <>
      <BrowserRouter>


        <Routes>

          <Route element={<Headers />}>

            <Route path='/' element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="vans" element={<Vanslist />} />
            <Route path='vans/:id' element={<Vandetails />} />



            <Route path='host' element={<HostLayout />} >


              <Route index element={<Dashboard />}/>
              <Route path='reviews' element={<Reviews />} />
              <Route path='income' element={<Income />} />
              <Route path='vans' element={<Vans />}/>
              <Route path='vans/:id' element={<HostVanLayout />}>
                <Route index element={<HostVanDetail/>} />
                <Route path='pricing' element={<HostVanPricing />} />
                <Route path='photos' element={<HostVanPhotos/>} />
              </Route>

            </Route>

          </Route>

</Routes>





      </BrowserRouter>
    </>
  )
}

export default App
