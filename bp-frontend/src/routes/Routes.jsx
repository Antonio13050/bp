import { Routes, Route } from "react-router-dom";
import { PrivateRoutes } from "./PrivateRoutes";
import Login from "@/pages/Login";
import Layout from "@/components/layouts/Layout";
import Dashboard from "@/pages/Dashboard";
import Appointments from "@/pages/Appointments";
import Barbers from "@/pages/Barbers";
import Customers from "@/pages/Customers";
import Services from "@/pages/Services";
import Financial from "@/pages/Financial";

export default function RoutesComponent() {
    return (
        <Routes>
            <Route
                path="/"
                element={
                    <PrivateRoutes>
                        <Layout />
                    </PrivateRoutes>
                }
            >
                <Route index element={<Dashboard />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="appointments" element={<Appointments />} />
                <Route path="barbers" element={<Barbers />} />
                <Route path="custumers" element={<Customers />} />
                <Route path="services" element={<Services />} />
                <Route path="financial" element={<Financial />} />
                <Route path="*" element={<h1>Page not found</h1>} />
            </Route>
            {/* Rota de login sem Layout */}
            <Route path="login" element={<Login />} />
            <Route path="*" element={<h1>Page not found</h1>} />
        </Routes>
    );
}
