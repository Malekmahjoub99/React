import { Route, Routes } from "react-router"
import Home from "./pages/Home"
import UserDescription from "./pages/UserDescription"
import ErrorPage from "./pages/ErrorPage"

const App = () => {
  return (
    <div>
      <h1 className="container py-3 bg-dark rounded my-3 text-white text-center">User from JSONplaceholder</h1>
      <Routes>
        <Route path="/" element={ <Home /> } />
        <Route path="/description/:id" element={ <UserDescription /> } />
        <Route path="/*" element={ <ErrorPage /> } />
      </Routes>
    </div>
  )
}

export default App