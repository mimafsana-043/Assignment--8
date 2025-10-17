// Routes/Routes.jsx
import { createBrowserRouter } from 'react-router-dom';
import AppDetails from '../Pages/AppDetails/AppDetails';
import DisplayAllApp from '../Pages/DisplayAllApp/DisplayAllApp';
import Error from '../Pages/Error/Error';
import Home from '../Pages/Home/Home';
import ReadList from '../Pages/ReadList/Readlist';
import Root from '../Pages/Root/Root';

export const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        errorElement: <Error></Error>,
        children: [
            {
                index: true,
                loader: ()=>fetch('/EightApp.json'),
                path: '/',
                element: <Home></Home>
            },
            {
                path : '/apps',
                loader: ()=>fetch('/AppData.json'),
                element:<DisplayAllApp></DisplayAllApp>
            },
            {
                path: '/readlist',
               
                element: <ReadList></ReadList>
            },
            {
                path : '/appDetails/:id',
                loader: ()=>fetch('/AppData.json'),
                element: <AppDetails></AppDetails>
            }
        ]
    },
]);
