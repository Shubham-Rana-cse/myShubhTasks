import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  /*<StrictMode>*/  //DEPLOYED ON NETLIFY
    <App />
  /*</StrictMode>*/
)


/* 
Reason it feels like localStorage isn’t working:

🔴 Root cause (very common)

You’re running the app in React StrictMode (default in dev).

➡️ useEffect(() => {}, []) runs TWICE in development
So:

load runs

then save runs immediately with []

overwrites localStorage with empty array


EITHER WE CAN REMOVE <Strictmode> OR WE CAN DO CHANGES IN OUR LOGIC IN Panel.jsx TO MAKE THINGS SOOTHER IN DEV. ALSO
*/