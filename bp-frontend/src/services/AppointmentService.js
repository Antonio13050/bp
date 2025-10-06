import axios from "axios";

const API_BASE_URL = "http://localhost:8082/api/appointments";

export const fetchAppointments = async () => {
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
        console.error("Erro ao buscar agendamentos:", error.response || error);
        return null;
    }
};

export const createAppointment = async (appointment) => {
    const token = localStorage.getItem("token");
    try {
        const response = await axios.post(API_BASE_URL, appointment, {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        });
        return response.data;
    } catch (error) {
        console.error("Erro ao criar agendamento:", error.response || error);
        throw error;
    }
};

export const updateAppointment = async (appointment) => {
    console.log("Updating appointment:", appointment);
    const token = localStorage.getItem("token");
    try {
        const response = await axios.put(
            `${API_BASE_URL}/${appointment.id}`,
            appointment,
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        return response.data;
    } catch (error) {
        console.error(
            "Erro ao atualizar agendamento:",
            error.response || error
        );
        throw error;
    }
};

export const updateStatusAppointment = async (appointmentId, newStatus) => {
    console.log("Updating status appointment:", appointmentId, newStatus);
    const token = localStorage.getItem("token");
    try {
        const response = await axios.patch(
            `${API_BASE_URL}/${appointmentId}/status`,
            newStatus,
            {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        return response.data;
    } catch (error) {
        console.error(
            "Erro ao atualizar agendamento:",
            error.response || error
        );
        throw error;
    }
};

export const deleteAppointment = async (id) => {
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
        console.error("Erro ao deletar agendamento:", error.response || error);
        throw error;
    }
};
