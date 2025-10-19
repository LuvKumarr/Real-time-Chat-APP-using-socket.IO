import React from "react";
import OtherUser from "./OtherUser";
import useGetOtherUsers from "../hooks/useGetOtherUsers";
import { useSelector } from "react-redux";

function  OtherUsers() {
  //my custom hooks
  useGetOtherUsers();
  const {otherUsers,authUser} = useSelector(store=>store.user)  //userSlice(~store) uske ander otherUsers ko yaha use kr rhe hai  (initialization me tha otherUsers : null)
  if(!otherUsers) return; //early return in react (jab koi otherUsers hi nhi hai)
  

  if (authUser){
    return (
      
      <div className= 'overflow-auto flex-1'>
        {
          otherUsers?.map((user) => {
            return (
              <OtherUser key={user._id} user={user} />  //user ko as a prop bheja hai (3rd user of this line)
            )
          })
        }
      </div>
    );
  }
}

export default OtherUsers;
