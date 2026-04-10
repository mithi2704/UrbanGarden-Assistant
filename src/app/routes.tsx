import { createBrowserRouter } from 'react-router';
import { DashboardLayout } from './components/layouts/DashboardLayout';
import Landing from './pages/Landing';
import Recommendations from './pages/Recommendations';
import Dashboard from './pages/Dashboard';
import PlantDetails from './pages/PlantDetails';
import AddPlant from './pages/AddPlant';
import MyPlants from './pages/MyPlants';
import Settings from './pages/Settings';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Landing,
  },
  {
    path: '/recommendations',
    Component: Recommendations,
  },
  {
    path: '/dashboard',
    Component: DashboardLayout,
    children: [
      {
        index: true,
        Component: Dashboard,
      },
      {
        path: 'plants/:id',
        Component: PlantDetails,
      },
      {
        path: 'add-plant',
        Component: AddPlant,
      },
      {
        path: 'my-plants',
        Component: MyPlants,
      },
      {
        path: 'settings',
        Component: Settings,
      },
    ],
  },
]);
