import axios from "axios";

const API_BASE_URL = "http://localhost:8082/api/customers";

export const fetchCustomers = async () => {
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
        console.error("Erro ao buscar clientes:", error.response || error);
        return null;
    }
};

export const createCustomer = async (customer) => {
    const token = localStorage.getItem("token");
    try {
        const response = await axios.post(API_BASE_URL, customer, {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        });
        return response.data;
    } catch (error) {
        console.error("Erro ao criar cliente:", error.response || error);
        throw error;
    }
};

export const updateCustomer = async (customer) => {
    console.log("Updating custumer:", customer);
    const token = localStorage.getItem("token");
    try {
        const response = await axios.put(
            `${API_BASE_URL}/${customer.id}`,
            customer,
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        return response.data;
    } catch (error) {
        console.error("Erro ao atualizar cliente:", error.response || error);
        throw error;
    }
};

export const deleteCustomer = async (id) => {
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
        console.error("Erro ao deletar cliente:", error.response || error);
        throw error;
    }
};
