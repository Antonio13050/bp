import { useState, useEffect } from "react";
import { fetchAppointments } from "@/services/AppointmentService";
import { fetchBarbers } from "@/services/BarberService";
import { fetchServices } from "@/services/ServiceService";
import { fetchCustomers } from "@/services/CustomerService";
import { toast } from "sonner";

export default function useAppointmentsData(user) {
    const [appointments, setAppointments] = useState([]);
    const [barbers, setBarbers] = useState([]);
    const [services, setServices] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (user) {
            loadData();
        } else {
            setIsLoading(false);
            setAppointments([]);
            setBarbers([]);
            setServices([]);
            setCustomers([]);
        }
    }, [user]);

    const loadData = async () => {
        setIsLoading(true);
        try {
            const [
                appointmentsData,
                AllBarbersData,
                AllServicesData,
                customersData,
            ] = await Promise.all([
                fetchAppointments(),
                fetchBarbers(),
                fetchServices(),
                fetchCustomers(),
            ]);

            const activeBarbers =
                AllBarbersData?.filter((barber) => barber.isActive) || [];
            const activeServices =
                AllServicesData?.filter((service) => service.isActive) || [];

            setAppointments(appointmentsData ?? []);
            setBarbers(activeBarbers ?? []);
            setServices(activeServices ?? []);
            setCustomers(customersData ?? []);
        } catch (error) {
            console.error("Erro ao carregar dados:", error);
            setAppointments([]);
            setBarbers([]);
            setServices([]);
            setCustomers([]);
            toast.error(`Erro ao carregar dados: ${error.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    return {
        appointments,
        barbers,
        services,
        customers,
        isLoading,
        reload: loadData,
    };
}
