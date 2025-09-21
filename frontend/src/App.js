import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

// Contexts
import { AdminAuthProvider, useAdminAuth } from "./Component/Admin/AuthContext";
import {
  AuthProvider as UserAuthProvider,
  useAuth as useUserAuth,
} from "./Component/user/AuthContext";

// User Components
import Crops from "./Component/CropManagement/Crops";
import AddCrop from "./Component/CropManagement/AddCrop";
import UpdateCrop from "./Component/CropManagement/UpdateCrop";
import TaskCalendar from "./Component/TaskManagement/TaskCalendar";
import AddTask from "./Component/TaskManagement/AddTask";
import TaskDayDetails from "./Component/TaskManagement/TaskDayDetails";
import Fertilizers from "./Component/FertilizerManagement/Fertilizer";
import AddFertilizer from "./Component/FertilizerManagement/AddFertilizer";
import WeatherDashboard from "./Component/weather/weather";
import Login from "./Component/user/userLogin";
import UserRegister from "./Component/user/userReg";
import SalesReportForm from "./Component/SalesReport/SalesReportForm";
import VillaManagement from "./Component/VillaManagement/VillaManagement";
import VillaHomePage from "./Component/VillaHomePage/VillaHomePage";
import Layout from "./Component/Layout";

// Admin Components
import AdminPage from "./Component/Admin/AdminPage";
import Nav from "./Component/Nav/Nav";
import CropAdvisor from "./Component/ChatBot/CropAdvisor";

function App() {
  return (
    <UserAuthProvider>
      <AdminAuthProvider>
        <AppRoutes />
      </AdminAuthProvider>
    </UserAuthProvider>
  );
}

function AppRoutes() {
  const { userId } = useUserAuth();
  const { adminId } = useAdminAuth();
  const location = useLocation();

  // Hide Nav for login/register/admin-login pages
  const hideNav = [
    "/login",
    "/register",
    "/admin-login",
    "/admin-page",
    "/villa-home",
  ].includes(location.pathname);

  return (
    <>
      {/* {!hideNav && userId && <Nav />} */}

      <div>
        <div>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<UserRegister />} />

            {userId && (
              <Route element={<Layout />}>
                <Route
                  path="/"
                  element={<WeatherDashboard userId={userId} />}
                />
                <Route path="/cropdetails" element={<Crops />} />
                <Route path="/addcrop" element={<AddCrop />} />
                <Route path="/cropadvisor" element={<CropAdvisor />} />
                <Route path="/updatecrop/:id" element={<UpdateCrop />} />
                <Route path="/taskdetails" element={<TaskCalendar />} />
                <Route path="/add-task/:date" element={<AddTask />} />
                <Route path="/task-day/:date" element={<TaskDayDetails />} />
                <Route path="/fertilizerdetails" element={<Fertilizers />} />
                <Route path="/addfertilizer" element={<AddFertilizer />} />
                <Route path="/salesreport" element={<SalesReportForm />} />
                <Route path="/villas" element={<VillaManagement />} />
                <Route path="/villa-home" element={<VillaHomePage />} />
              </Route>
            )}

            {adminId && (
              <Route element={<Layout />}>
                <Route path="/admin-page" element={<AdminPage />} />
              </Route>
            )}

            {/* <Route
              path="*"
              element={
                userId ? (
                  <Navigate to="/" replace />
                ) : adminId ? (
                  <Navigate to="/admin-page" replace />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            /> */}
          </Routes>
        </div>
      </div>
    </>
  );
}

export default App;
