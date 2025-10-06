import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, Calendar as CalendarIcon } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { toast } from "sonner";

import { useAuth } from "@/contexts/AuthContext";
import useAppointmentsData from "@/hooks/useAppointmentsData";
import {
    createAppointment,
    updateAppointment,
    deleteAppointment,
} from "@/services/AppointmentService";

import AppointmentCalendar from "../components/appointments/AppointmentCalendar";
import AppointmentModal from "../components/appointments/AppointmentModal";
import AppointmentsList from "../components/appointments/AppointmentsList";

export default function Appointments() {
    const { user } = useAuth();
    const { appointments, barbers, services, customers, isLoading, reload } =
        useAppointmentsData(user);

    const [showModal, setShowModal] = useState(false);
    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [viewMode, setViewMode] = useState("calendar");
    const [selectedBarberId, setSelectedBarberId] = useState("all");

    const handleCreateAppointment = () => {
        setSelectedAppointment(null);
        setShowModal(true);
    };

    const handleEditAppointment = (appointment) => {
        setSelectedAppointment(appointment);
        setShowModal(true);
    };

    const handleSaveAppointment = async (data) => {
        try {
            if (selectedAppointment) {
                await updateAppointment(data);
                toast.success("Agendamento atualizado com sucesso!");
            } else {
                await createAppointment(data);
                toast.success("Agendamento criado com sucesso!");
            }
            setShowModal(false);
            setSelectedAppointment(null);
            reload();
        } catch (error) {
            toast.error(`Erro ao salvar agendamento: ${error.message}`);
            console.error("Erro ao salvar agendamento:", error);
        }
    };

    const handleDeleteAppointment = async (id) => {
        try {
            if (confirm("Tem certeza que deseja excluir este agendamento?")) {
                await deleteAppointment(id);
                reload();
            }
        } catch (error) {
            toast.error("Erro ao excluir agendamento");
            console.error("Erro ao excluir agendamento:", error);
        }
    };

    const handleBarberFilter = (barberId) => {
        setSelectedBarberId(barberId);
    };

    const filteredAppointments =
        selectedBarberId === "all"
            ? appointments
            : appointments.filter((apt) => apt.barberId === selectedBarberId);

    return (
        <div className="p-4 md:p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            Agendamentos
                        </h1>
                        <p className="text-gray-500 mt-1">
                            Gerencie todos os agendamentos
                        </p>
                    </div>
                    <div className="flex gap-3 flex-wrap">
                        <Select
                            value={selectedBarberId}
                            onValueChange={handleBarberFilter}
                        >
                            <SelectTrigger className="w-48">
                                <SelectValue placeholder="Filtrar por barbeiro" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">
                                    Todos os Barbeiros
                                </SelectItem>
                                {barbers.map((barber) => (
                                    <SelectItem
                                        key={barber.id}
                                        value={barber.id}
                                    >
                                        {barber.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Button
                            variant={
                                viewMode === "calendar" ? "default" : "outline"
                            }
                            onClick={() => setViewMode("calendar")}
                        >
                            <CalendarIcon className="w-4 h-4 mr-2" />
                            Calendário
                        </Button>
                        <Button
                            variant={
                                viewMode === "list" ? "default" : "outline"
                            }
                            onClick={() => setViewMode("list")}
                        >
                            Lista
                        </Button>
                        <Button
                            onClick={handleCreateAppointment}
                            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Novo Agendamento
                        </Button>
                    </div>
                </div>

                {viewMode === "calendar" ? (
                    <AppointmentCalendar
                        appointments={filteredAppointments}
                        currentMonth={currentMonth}
                        onMonthChange={setCurrentMonth}
                        onAppointmentClick={handleEditAppointment}
                        loading={isLoading}
                    />
                ) : (
                    <AppointmentsList
                        appointments={filteredAppointments}
                        onEdit={handleEditAppointment}
                        onDelete={handleDeleteAppointment}
                        loading={isLoading}
                    />
                )}

                {showModal && (
                    <AppointmentModal
                        appointment={selectedAppointment}
                        barbers={barbers}
                        services={services}
                        customers={customers}
                        onSave={handleSaveAppointment}
                        onClose={() => {
                            setShowModal(false);
                            setSelectedAppointment(null);
                        }}
                    />
                )}
            </div>
        </div>
    );
}
