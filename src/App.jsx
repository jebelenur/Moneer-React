import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom"
import { Home } from "./components/Home"
import About from "./components/About"
import { Rootlayout } from "./components/layouts/Rootlayout"
import Error from "./components/layouts/Error"
import FaqIndex from "./components/pages/faq/FaqIndex"


function App() {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <>
      <Route path="*" element={<Error/>}/>
      <Route element={<Rootlayout/>}>
        <Route path="/" element={<Home/>}/>
        <Route path="/aboutus" element={<About/>}/>
        <Route path="/faq" element={<FaqIndex/>}/>
      </Route>
      </>
  ))

  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
