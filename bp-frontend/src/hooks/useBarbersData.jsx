import { useState, useEffect } from "react";
import { fetchBarbers } from "@/services/BarberService";
import { fetchTransactions } from "@/services/FinancialService";
import { toast } from "sonner";

export default function useBarbersData(user) {
    const [barbers, setBarbers] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (user) {
            loadData();
        } else {
            setIsLoading(false);
            setBarbers([]);
            setTransactions([]);
        }
    }, [user]);

    const loadData = async () => {
        setIsLoading(true);
        try {
            const [barbersData, transactionsData] = await Promise.all([
                fetchBarbers(),
                fetchTransactions(),
            ]);
            setBarbers(barbersData ?? []);
            setTransactions(transactionsData ?? []);
        } catch (error) {
            console.error("Erro ao carregar dados:", error);
            setBarbers([]);
            setTransactions([]);
            toast.error(`Erro ao carregar dados: ${error.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    return { barbers, transactions, isLoading, reload: loadData };
}
