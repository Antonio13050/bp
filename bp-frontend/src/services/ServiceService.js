import axios from "axios";

const API_BASE_URL = "http://localhost:8082/api/services";

export const fetchServices = async () => {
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
        console.error("Erro ao buscar serviços:", error.response || error);
        return null;
    }
};

export const createService = async (service) => {
    const token = localStorage.getItem("token");
    try {
        const response = await axios.post(API_BASE_URL, service, {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        });
        return response.data;
    } catch (error) {
        console.error("Erro ao criar barbeiro:", error.response || error);
        throw error;
    }
};

export const updateService = async (service) => {
    console.log("Updating service:", service);
    const token = localStorage.getItem("token");
    try {
        const response = await axios.put(
            `${API_BASE_URL}/${service.id}`,
            service,
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        return response.data;
    } catch (error) {
        console.error("Erro ao atualizar barbeiro:", error.response || error);
        throw error;
    }
};

export const deleteService = async (id) => {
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
        console.error("Erro ao deletar barbeiro:", error.response || error);
        throw error;
    }
};
