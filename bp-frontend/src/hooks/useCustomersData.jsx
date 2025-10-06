import { useState, useEffect } from "react";
import { fetchCustomers } from "@/services/CustomerService";
import { fetchAppointments } from "@/services/AppointmentService";
import { toast } from "sonner";

export default function useCustomersData(user) {
    const [customers, setCustomers] = useState([]);
    const [appointments, setAppointments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (user) {
            loadData();
        } else {
            setIsLoading(false);
            setCustomers([]);
            setAppointments([]);
        }
    }, [user]);

    const loadData = async () => {
        setIsLoading(true);
        try {
            const [customersData, appointmentsData] = await Promise.all([
                fetchCustomers(),
                fetchAppointments(),
            ]);
            setCustomers(customersData ?? []);
            setAppointments(appointmentsData ?? []);
        } catch (error) {
            console.error("Erro ao carregar dados:", error);
            setCustomers([]);
            setAppointments([]);
            toast.error(`Erro ao carregar dados: ${error.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    return { customers, appointments, isLoading, reload: loadData };
}
