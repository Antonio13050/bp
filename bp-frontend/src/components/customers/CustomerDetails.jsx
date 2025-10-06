import React from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { User, Phone, Mail, Calendar, Clock, Scissors } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

const statusColors = {
    SCHEDULED: "bg-blue-100 text-blue-800",
    CONFIRMED: "bg-green-100 text-green-800",
    COMPLETED: "bg-gray-100 text-gray-800",
    CANCELLED: "bg-red-100 text-red-800",
    NO_SHOW: "bg-orange-100 text-orange-800",
};

const statusLabels = {
    SCHEDULED: "Agendado",
    CONFIRMED: "Confirmado",
    COMPLETED: "Concluído",
    CANCELLED: "Cancelado",
    NO_SHOW: "Não Compareceu",
};

export default function CustomerDetails({ customer, appointments, onClose }) {
    const completedAppointments = appointments.filter(
        (apt) => apt.status === "COMPLETED"
    );
    const totalSpent = completedAppointments.reduce(
        (sum, apt) => sum + (apt.totalPrice || 0),
        0
    );

    console.log(appointments);

    return (
        <Dialog open={true} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Detalhes do Cliente</DialogTitle>
                </DialogHeader>

                <div className="space-y-6">
                    <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg">
                        <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                            <User className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">
                                {customer.name}
                            </h2>
                            <p className="text-gray-600">
                                {completedAppointments.length} atendimentos
                                realizados
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 border rounded-lg">
                            <p className="text-sm text-gray-500 mb-1">
                                Total Gasto
                            </p>
                            <p className="text-2xl font-bold text-green-600">
                                R$ {totalSpent.toFixed(2)}
                            </p>
                        </div>
                        <div className="p-4 border rounded-lg">
                            <p className="text-sm text-gray-500 mb-1">
                                Ticket Médio
                            </p>
                            <p className="text-2xl font-bold text-blue-600">
                                R${" "}
                                {completedAppointments.length > 0
                                    ? (
                                          totalSpent /
                                          completedAppointments.length
                                      ).toFixed(2)
                                    : "0.00"}
                            </p>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <h3 className="font-semibold text-gray-900">
                            Informações de Contato
                        </h3>
                        <div className="space-y-2">
                            {customer.phone && (
                                <div className="flex items-center gap-2 text-gray-600">
                                    <Phone className="w-4 h-4" />
                                    <span>{customer.phone}</span>
                                </div>
                            )}
                            {customer.email && (
                                <div className="flex items-center gap-2 text-gray-600">
                                    <Mail className="w-4 h-4" />
                                    <span>{customer.email}</span>
                                </div>
                            )}
                            {customer.birthDate && (
                                <div className="flex items-center gap-2 text-gray-600">
                                    <Calendar className="w-4 h-4" />
                                    <span>
                                        {format(
                                            new Date(customer.birthDate),
                                            "dd/MM/yyyy",
                                            { locale: ptBR }
                                        )}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>

                    {customer.notes && (
                        <div className="space-y-2">
                            <h3 className="font-semibold text-gray-900">
                                Observações
                            </h3>
                            <p className="text-gray-600 bg-gray-50 p-3 rounded-lg">
                                {customer.notes}
                            </p>
                        </div>
                    )}

                    <div className="space-y-3">
                        <h3 className="font-semibold text-gray-900">
                            Histórico de Agendamentos
                        </h3>
                        {appointments.length === 0 ? (
                            <p className="text-gray-500 text-center py-4">
                                Nenhum agendamento registrado
                            </p>
                        ) : (
                            <div className="space-y-2 max-h-64 overflow-y-auto">
                                {appointments.map((apt) => (
                                    <div
                                        key={apt.id}
                                        className="flex items-center justify-between p-3 border rounded-lg"
                                    >
                                        <div className="space-y-1">
                                            <p className="font-medium text-gray-900">
                                                {apt.serviceName}
                                            </p>
                                            <div className="flex items-center gap-3 text-sm text-gray-600">
                                                <span className="flex items-center gap-1">
                                                    <Clock className="w-3 h-3" />
                                                    {format(
                                                        new Date(apt.date),
                                                        "dd/MM/yyyy",
                                                        { locale: ptBR }
                                                    )}{" "}
                                                    às {apt.time}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Scissors className="w-3 h-3" />
                                                    {apt.barberName}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <Badge
                                                className={
                                                    statusColors[apt.status]
                                                }
                                            >
                                                {statusLabels[apt.status]}
                                            </Badge>
                                            <p className="text-sm font-medium text-gray-900 mt-1">
                                                R$ {apt.totalPrice?.toFixed(2)}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
