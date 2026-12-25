import { Route, Routes } from "react-router";
import Navigation from "./Component/Navigation";
import Home from "./pages/Home";
import About from "./pages/About";
import User from "./pages/User";
import ErrorPage from "./pages/ErrorPage";
import Account from "./pages/Account";
import Settings from "./pages/Settings";
import Dashboard from "./pages/Dashboard";
import PrivateRoute from "./pages/PrivateRoute";
import Login from "./pages/Login";

const App = () => {
  const isAuth = false;
  return (
    <div>
      <Navigation isAuth={isAuth} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/user" element={<User />}>
          <Route path="account" element={<Account />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="/*" element={<ErrorPage />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute isAuth={isAuth}>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/login"
          element={
            <PrivateRoute isAuth={!isAuth}>
              <Login />
            </PrivateRoute>
          }
        />
      </Routes>
    </div>
  );
};

export default App;
