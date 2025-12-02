import { Link, Routes, Route } from "react-router-dom";
import { useContext, useEffect } from "react";
import UserContext from "./context/UserContext";
import "./App.css";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Account from "./pages/Account";
import Register from "./pages/Register";
import Login from "./pages/Login";
import UserList from "./pages/UsersList";
import ExpenseContainer from "./pages/ExpenseContainer";
import Categories from "./pages/Categories";
import { useDispatch } from "react-redux";
import { resetCategory, fetchUserCategories } from "./slices/categorySlice";
import { resetExpense, fetchUserExpenses } from "./slices/expenseSlice";
import PrivateRoute from "./components/PrivateRoute";


//----------------------------------------------------------------------------------------------------------
export default function App() {
  const { isLoggedIn, handleLogout, user } = useContext(UserContext);
  const dispatch = useDispatch();

  useEffect(() => {
    if (localStorage.getItem("token")) {
      dispatch(fetchUserCategories());
      dispatch(fetchUserExpenses());
    }
  }, [dispatch]);
  //--------------------------------------------------------------------------------------------------------
  return (
    <div>
      <h1>Expense App</h1>
      <nav>
        <ul className="list-group">
          {!isLoggedIn ? (
            <>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/register">Register</Link>
              </li>
              <li>
                <Link to="/login">Login</Link>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/account">Account</Link>
              </li>
              <li>
                <Link to="/dashboard">Dashboard</Link>
              </li>
              <li>
                <Link to="/categories">Categories</Link>
              </li>
              <li>
                <Link to="/expense">Expense</Link>
              </li>

              {(user?.role === "admin" || user?.role === "moderator") && (
                <li>
                  <Link to="/users-list">List users</Link>
                </li>
              )}
              <li>
                <button
                  onClick={() => {
                    handleLogout();
                    dispatch(resetCategory());
                    dispatch(resetExpense());
                  }}
                >
                  logout
                </button>
              </li>
            </>
          )}
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/account" element={<PrivateRoute allowedRoles={["admin","moderator","user"]}><Account /></PrivateRoute>} />
        <Route path="/dashboard" element={<PrivateRoute allowedRoles={["admin","user"]}><Dashboard /></PrivateRoute>} />
        <Route path="/users-list" element={<PrivateRoute allowedRoles={["admin","moderator"]}><UserList /></PrivateRoute>} />
        <Route path="/expense" element={<PrivateRoute allowedRoles={["user"]}><ExpenseContainer /></PrivateRoute>} />
        <Route path="/categories" element={<PrivateRoute allowedRoles={["user"]}><Categories /></PrivateRoute>} />
      </Routes>
    </div>
  );
}

/*
ADD
useState+useReduce+useContext
return {...state,data:[...state.data,obj]}
rtk
state.data.push(obj)

Remove
useState+useReduce+useContext
return {...state,data:state.data.filter(ele=>ele._id != obj._id)}

rtk
const idx=state.data.findIndex(ele=>ele._id == obj._id)
state.data.splice(idx.1)

update
useState+useReduce+useContext
return {...state,data:state.data.map(ele=>{
    if(ele._id == obj._id){
      return {...obj}
    }else{
      return {...obj}
    }
})}

rtk
const idx=state.data.findIndex(ele=>ele._id == obj._id)
state.data[idx]=obj

*/
