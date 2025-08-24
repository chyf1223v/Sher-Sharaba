import './App.css';
import './index.css';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './Componant/Navbar';
import Home from './Componant/Home/Home';
import FooterSection from './Componant/Footer/FooterSection';
import FooterInfoSection from './Componant/Footer/FooterInfoSection';
import Login from './Loin/Login';
import Login2 from './Loin/Login2';
import Admin450 from './Admin.jsx/Admin450';
import About from './Componant/Aboutus/About';
import Blog from './Componant/Blog/blog';
import Shabd from './Componant/shabd/shabd';
import ContactAll from './Componant/Contact/ContactAll';
import Kavaya from './Componant/Kavya/Kavaya';
import RefreshHandler from './RefreshHandler';
import HindiLiteratureWebsite from './Componant/Kavya/HindiLiteratureWebsite';
import HindiPoetsComponent from './Componant/Sub manu files/HindiPoetsComponent';
import HindiStoriesComponent from './Componant/Sub manu files/HindiStoriesComponent';
import SabhiKavita from './Componant/SabhiKavita';
import SabhiGeet from './Componant/Sub manu files/SabhiGeet';
import SabhiUpanyas from './Componant/Sub manu files/SabhiUpanyas';
import SabhiKahani from './Componant/Sub manu files/SabhiKahani';
import SabhiKavi from './Componant/Sub manu files/SabhiKavi';
import SabhiLekhak from './Componant/Sub manu files/SabhiLekhak';
import SabhiUpanyaskar from './Componant/Sub manu files/SabhiUpanyaskar';
import SabhiGeetkar from './Componant/Sub manu files/SabhiGeetkar';
import Donate from './Componant/donet/donate';
import GeetEditForm from './Admin.jsx/GeetEditForm';
import StoryEditForm from './Admin.jsx/StoryEditForm';
import UpanyasEditForm from './Admin.jsx/UpanyasEditForm';
import UpdateStoryForm from './Admin.jsx/UpdateStoryForm';

function App() {
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("token")) {
      setIsAuth(true);
    }
  }, []);

  const ProtectedRoute = ({ children }) => {
    return isAuth ? children : <Navigate to="/login2" replace />;
  };

  const router = createBrowserRouter([
    {
      path: '/',
      element: (
        <>
          <Navbar />
          <RefreshHandler setIsAuth={setIsAuth} />
        </>
      ),
      children: [
        { index: true, element: <Home /> },
        { path: "login", element: <Login /> },
        { path: "/login2", element: <Login2 /> },
        {
          path: "/admin450",
          element: (
            <ProtectedRoute>
              <Admin450 />
            </ProtectedRoute>
          )
        },
        { path: "/about", element: <About /> },
        { path: "/blog", element: <Blog /> },
        { path: "/shabd", element: <Shabd /> },
        { path: "/contact", element: <ContactAll /> },
        { path: "/kavya", element: <Kavaya /> },
        {path: "/HindiLiteratureWebsite", element: <HindiLiteratureWebsite /> },
        { path:"HindiPoetsComponent", element:<HindiPoetsComponent/> },
        {path:"/HindiStoriesComponent", element:<HindiStoriesComponent/> },
        {path: "/Sabhikavita", element: <SabhiKavita/> },
        {path: "/SabhiGeet", element: <SabhiGeet/> },
        {path: "/SabhiUpanyas", element: <SabhiUpanyas /> },
        { path: "/SabhiKahani", element: <SabhiKahani /> },

        { path: "/SabhiKavi", element: <SabhiKavi/> },
        { path: "/SabhiLekha", element: <SabhiLekhak/> },
        { path: "/SabhiUpanyaskar", element: <SabhiUpanyaskar /> },
        { path: "/SabhiGeetkar", element: <SabhiGeetkar/> },
        {path:"Donate", element:<Donate/>},
        {path:"/admin/edit-geet/:id", element:<GeetEditForm/>},
        {path:"/admin/edit-story/:id",element:<StoryEditForm/>},
       { path: "/upanyas/edit/:id", element: <UpanyasEditForm /> },
       { path: "/update-story/:id", element: <UpdateStoryForm /> },

   
        
        
        
      ]
    }
  ]);

  return (
    <>
      <RouterProvider router={router} />
      <FooterInfoSection />
      <FooterSection />
    </>
  );
}

export default App;
