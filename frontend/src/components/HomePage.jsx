import React from 'react'
import Sidebar from './Sidebar'
import MessageContainer from './MessageContainer'

function HomePage() {
  return (
    <div className="flex sm:h-[550px] md:h-[610px] rounded-lg overflow-hidden bg-clip-padding backdrop-filter backdrop-blur-xl bg-opacity-0">   
      <Sidebar/>
      <MessageContainer/>
      
    </div>
  )
}

export default HomePage
