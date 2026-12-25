import { Navigate } from "react-router"

const PrivateRoute = ({children, isAuth}) => {
  return (
    isAuth ? children : <Navigate to={"/"} />
  )
}

export default PrivateRoute