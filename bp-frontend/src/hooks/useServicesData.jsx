import { useState, useEffect } from "react";
import { fetchServices } from "@/services/ServiceService";
import { toast } from "sonner";

export default function useServicesData(user) {
    const [services, setServices] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (user) {
            loadData();
        } else {
            setIsLoading(false);
            setServices([]);
        }
    }, [user]);

    const loadData = async () => {
        setIsLoading(true);
        try {
            const [servicesData] = await Promise.all([fetchServices()]);
            setServices(servicesData ?? []);
        } catch (error) {
            console.error("Erro ao carregar dados:", error);
            setServices([]);
            toast.error(`Erro ao carregar dados: ${error.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    return { services, isLoading, reload: loadData };
}
