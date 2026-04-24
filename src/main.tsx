import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router";
import Layout from './components/Layout'
import Home from './pages/Home'
import Introduction from './pages/Introduction'  
import Page2 from './pages/Page2'
import Page3 from './pages/Page3'
import './style.css'

createRoot(document.getElementById('app')!).render(
  <BrowserRouter>
    <Routes>
        <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="introduction" element={<Introduction />} />
            <Route path="page2" element={<Page2 />} />
            <Route path="page3" element={<Page3 />} />
        </Route>
    </Routes>
  </BrowserRouter>
)

