import { useState, useEffect } from "react";
import { fetchTransactions } from "@/services/FinancialService";
import { fetchAppointments } from "@/services/AppointmentService";
import { fetchBarbers } from "@/services/BarberService";
import { fetchServices } from "@/services/ServiceService";
import { fetchCustomers } from "@/services/CustomerService";
import { toast } from "sonner";

export default function useDashboardData(user) {
    const [transactions, setTransactions] = useState([]);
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
            setTransactions([]);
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
                transactionsData,
                appointmentsData,
                barbersData,
                AllServicesData,
                customersData,
            ] = await Promise.all([
                fetchTransactions(),
                fetchAppointments(),
                fetchBarbers(),
                fetchServices(),
                fetchCustomers(),
            ]);

            const activeServices =
                AllServicesData?.filter((service) => service.isActive) || [];

            setTransactions(transactionsData ?? []);
            setAppointments(appointmentsData ?? []);
            setBarbers(barbersData ?? []);
            setServices(activeServices ?? []);
            setCustomers(customersData ?? []);
        } catch (error) {
            console.error("Erro ao carregar dados:", error);
            setTransactions([]);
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
        transactions,
        appointments,
        barbers,
        services,
        customers,
        isLoading,
        reload: loadData,
    };
}
