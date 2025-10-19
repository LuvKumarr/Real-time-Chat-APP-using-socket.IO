import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Toaster} from 'react-hot-toast'
import {Provider} from "react-redux"
import store from './redux/store.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>    {/* //kya provide krna hai "Store" //redux ke ander jo store tha */}       
    <App />
    <Toaster/> 
    </Provider>                                                              
  </StrictMode>,
)


