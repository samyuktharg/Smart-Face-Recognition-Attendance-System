import './App.css';
import { RouterProvider,createBrowserRouter } from 'react-router-dom';

import Signup from './pages/signup/Signup';
import Login from './pages/login/Login';

import MentorDashboard from "./pages/mentor/MentorDashboard";
import MentorViewAttendance from './pages/mentor/MentorViewAttendance';
import CreateSchedule from "./pages/mentor/CreateSchedule";
import MentorViewSchedule from "./pages/mentor/MentorViewSchedule";
import AddStudent from './pages/mentor/AddStudent';
import ViewStudents from './pages/mentor/ViewStudents';

import StudentDashboard from './pages/student/StudentDashboard';
import StudentViewAttendance from './pages/student/StudentViewAttendance';
import StudentViewSchedule from './pages/student/StudentViewSchedule';

import Layout from './pages/help/Layout';
import Help from './pages/help/Help';
import FloatingHelp from "./pages/help/FloatingHelp";

function App() {
  const route = createBrowserRouter([
    {
      element: <Layout />,

      children: [
      {
        path:"/",
        element:<Signup />
      },
      {
        path:"/login",
        element:<Login />
      },
      {
        path:"/student",
        element:<StudentDashboard />
      },
      {
        path:"/mentor",
        element:<MentorDashboard />
      },
      {
        path:"/mentor/view-attendance",
        element:<MentorViewAttendance />
      },
      {
        path:"/mentor/create-schedule",
        element:<CreateSchedule />
      },
      {
        path:"/mentor/view-schedule",
        element:<MentorViewSchedule />
      },
      {
        path:"/mentor/course/:scheduleId/add-student",
        element:<AddStudent />
      },
      {
        path:"/mentor/course/:scheduleId/students",
        element:<ViewStudents />
      },
      {
        path:"/student/view-attendance",
        element:<StudentViewAttendance />
      },
      {
        path:"/student/view-schedule",
        element:<StudentViewSchedule />
      },
      {
        path: "/help",
        element: <Help />
      }]
    }    
  ])
  return (
    <div className="App">
      <RouterProvider router={route}>
      </RouterProvider>
    </div>
  );
}

export default App;
