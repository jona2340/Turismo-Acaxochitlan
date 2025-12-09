import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home'
import Activities from './features/activities/components/Activities';
import ActivityDetail from './features/activities/components/ActivityDetail';
import Events from './pages/Events';
import MapPage from './pages/MapPage';
import Blog from './features/blog/components/Blog';
import Guides from './features/auth/components/Guides';
import Login from './features/auth/components/Login';
import Register from './features/auth/components/Register';
import SearchResults from './pages/SearchResults';
import VirtualTour from './pages/VirtualTour';
import BlogPost from './features/blog/components/BlogPost'
import MyActivities from './features/activities/components/MyActivities';
import ManageActivities from './features/activities/components/ManageActivities';
import EditProfile from './features/auth/components/EditProfile';
import GuideProfile from './features/auth/components/GuideProfile';
import CreateBlog from './features/blog/components/CreateBlog';
import ManageBlog from './features/blog/components/ManageBlog';
import EditTouristProfile from './features/auth/components/EditTouristProfile';
import TouristDashboard from './features/auth/components/TouristDashboard';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/registro" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/resultados" element={<SearchResults />} />
        <Route path="/actividades" element={<Activities />} />
        <Route path="/eventos" element={<Events />} />
        <Route path="/blog" element={< Blog />} />
        <Route path="/blog/:id" element={<BlogPost />} />
        <Route path="/blog/post/:id" element={<BlogPost />} />
        <Route path="/guias" element={< Guides />} />
        <Route path="/actividad/:id" element={<ActivityDetail />} />
        <Route path="/mapa" element={<MapPage />} />
        <Route path="/recorrido-virtual" element={<VirtualTour />} />
        <Route path="/mis-actividades/:id" element={<MyActivities />} />
        <Route path="/mis-actividades" element={<MyActivities />} />
        <Route path="/administar-actividades" element={<ManageActivities />} />
        <Route path='/perfil' element={<EditProfile />} />
        <Route path='/guia/:id' element={<GuideProfile />} />
        <Route path="/escribir-blog" element={<CreateBlog />} />
        <Route path="/escribir-blog/:id" element={<CreateBlog />} />
        <Route path="/administar-blogs" element={<ManageBlog />} />
        <Route path="/perfil-turista" element={<EditTouristProfile />} />
        <Route path="/mi-panel" element={<TouristDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;