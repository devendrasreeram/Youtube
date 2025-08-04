import './App.css';
import Header from './components/Header';
import Body from './components/Body';
import { Provider } from 'react-redux';
import store from 'components/store';
import { createBrowserRouter } from 'react-router-dom';
import { RouterProvider } from 'react-router';
import Maincontainer from 'components/Maincontainer';
import Watchpage from 'components/Watchpage';



function App() {

       const appRouter = createBrowserRouter([{
        path:"/",
        element:<Body/>,
        children:[
          {
            path:"/",
            element:<Maincontainer/>,         
           },
             {
            path:"watch",
            element:<Watchpage/>,       
           },
        ]
       }])
  return (
    <Provider store={store}>
    <div>
      <Header/>
      <RouterProvider router={appRouter}/>
    </div> 
      </Provider>
  );

}

export default App;
