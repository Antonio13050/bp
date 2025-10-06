import axios from "axios";

const API_BASE_URL = "http://localhost:8082/api/transactions";

export const fetchTransactions = async () => {
    const token = localStorage.getItem("token");
    try {
        if (!token) {
            throw new Error("Nenhum token encontrado no localStorage");
        }
        const response = await axios.get(API_BASE_URL, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (response.status >= 200 && response.status < 300) {
            return response.data;
        } else {
            return null;
        }
    } catch (error) {
        console.error("Erro ao buscar transações:", error.response || error);
        return null;
    }
};

export const createTransaction = async (transaction) => {
    const token = localStorage.getItem("token");
    try {
        const response = await axios.post(API_BASE_URL, transaction, {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        });
        return response.data;
    } catch (error) {
        console.error("Erro ao criar transação:", error.response || error);
        throw error;
    }
};

export const updateTransaction = async (transaction) => {
    console.log("Updating transaction:", transaction);
    const token = localStorage.getItem("token");
    try {
        const response = await axios.put(
            `${API_BASE_URL}/${transaction.id}`,
            transaction,
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        return response.data;
    } catch (error) {
        console.error("Erro ao atualizar transação:", error.response || error);
        throw error;
    }
};

export const deleteTransaction = async (id) => {
    const token = localStorage.getItem("token");
    try {
        const response = await axios.delete(`${API_BASE_URL}/${id}`, {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        });
        return response.data;
    } catch (error) {
        console.error("Erro ao deletar transação:", error.response || error);
        throw error;
    }
};
