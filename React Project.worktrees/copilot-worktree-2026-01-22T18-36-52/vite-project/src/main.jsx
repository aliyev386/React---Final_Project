import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import App from './App';
import Body from './components/Body';
import PlaceDetails from './components/PlaceDetails';
import Login from './components/Login';
import SignUp from './components/Signup';
import Profile from './components/Profile';
import Review from './components/Review';
import Filter from './components/Filter';
import AdminPanel from './components/AdminPanel';
import AdminEdit from './components/AdminEdit';
import AddPlace from './components/AddPlace';
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Body />
      },
      {
        path: "/place/:id",
        element: <PlaceDetails />
      },
      {
        path: "/place/:id/review",
        element: <Review />
      },
      {
        path: "/filter",
        element: <Filter />
      },
      {
        path: "/login",
        element: <Login/>
      },
      {
        path: "/signup",
        element: <SignUp/>
      },
      {
        path: '/profile',
        element: <Profile/>
      },
      {
        path: '/admin',
        element: <AdminPanel/>
      },
      {
        path: '/admin/create',
        element: <AddPlace/>
      },
      {
        path: '/admin/edit/:id',
        element: <AdminEdit/>
      }
      
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
)