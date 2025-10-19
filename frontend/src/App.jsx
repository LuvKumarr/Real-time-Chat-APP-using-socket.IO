import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "./components/HomePage";
import Signup from "./components/Signup";
import Login from "./components/Login";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import io from "socket.io-client";
import { setSocket } from "./redux/socketSlice";
import { setOnlineUsers } from "./redux/userSlice";



const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage/>,
  },
  {
    path: "/signup",
    element: <Signup/>,
  },
  {
    path: "/login",
    element: <Login/>,
  },
]);

function App() {
  const { authUser } = useSelector(store=>store.user);//user logged in tbhi toh check krenge ki online hai ya offline 
  const { socket } = useSelector(store=>store.socket);
  const dispatch = useDispatch();

  useEffect(()=>{ 
    if(authUser){ //auth user(logged in user) rhega tabhi toh socket conn create krenge
      const socket = io('http://localhost:8080',{  //backend jispe listen kr rha hai (.env file me hai)  //This means:The moment a user logs in, you connect them to the backend via WebSocket.
        query:{
          userId:authUser?._id
        },
      });
      dispatch(setSocket(socket)); //Redux store me socket object save kar rahi hai.Taaki baaki components bhi is socket ko use kar sake (jaise messages bhejna ya online users dekhna).
      socket.on('getOnlineUsers',(onlineUsers)=>{ //'getOnlineUsers' naam tha jo backend se bhej rhe the
        dispatch(setOnlineUsers(onlineUsers));
      });
      return ()=>socket.close(); //ye disconnect wala fn call krega//clean up fn(Ye memory leak aur unwanted connection avoid karta hai.) //jaise hi suer logout krega
    }
    else { //authUser null hojaye mtlb user logOut
      if(socket){
        socket.close();//Agar socket exist karta hai → close kar do aur Redux me socket ko null set kar do.Taaki purani connection remove ho jaye.
        dispatch(setSocket(null));
      }
    }
  },[authUser]);//Ye dependency array → iska matlab: har baar authUser change ho (login/logout) → ye effect fir se chalega.

  return (
    <div className='App'>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App;
