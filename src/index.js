import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './APP';
// import {BrowserRouter} from 'react-router-dom';
import ShopContextProvider from './context/ShopContext';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<div>
    <ShopContextProvider>
    <App/>
    </ShopContextProvider>
   
    {/* <BrowserRouter>
 
 </BrowserRouter>
  */}
 
</div>
);
// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
