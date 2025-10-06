import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Pencil, Trash2, Clock, Phone } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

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

export default function AppointmentsList({
    appointments,
    onEdit,
    onDelete,
    loading,
}) {
    return (
        <div className="bg-white rounded-xl shadow-sm border">
            {loading ? (
                <div className="p-6 space-y-4">
                    {[1, 2, 3, 4].map((i) => (
                        <Skeleton key={i} className="h-16 w-full" />
                    ))}
                </div>
            ) : appointments.length === 0 ? (
                <div className="text-center py-12">
                    <Clock className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500">
                        Nenhum agendamento encontrado
                    </p>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Cliente</TableHead>
                                <TableHead>Telefone</TableHead>
                                <TableHead>Data/Hora</TableHead>
                                <TableHead>Barbeiro</TableHead>
                                <TableHead>Serviços</TableHead>
                                <TableHead>Valor</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-center">
                                    Ações
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {appointments.map((apt) => (
                                <TableRow
                                    key={apt.id}
                                    className="hover:bg-gray-50"
                                >
                                    <TableCell className="font-medium">
                                        {apt.customerName}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-1 text-sm text-gray-600">
                                            <Phone className="w-3 h-3" />
                                            {apt.customerPhone}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-1">
                                            <Clock className="w-4 h-4 text-gray-400" />
                                            <div>
                                                <div className="font-medium">
                                                    {/* {format(
                                                            new Date(apt.date),
                                                            "dd/MM/yyyy",
                                                            { locale: ptBR }
                                                        )} */}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {apt.time}
                                                </div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>{apt.barberName}</TableCell>
                                    <TableCell>
                                        <div className="text-sm">
                                            {apt.services?.map((s, i) => (
                                                <div key={i}>
                                                    {s.serviceName}
                                                </div>
                                            ))}
                                        </div>
                                    </TableCell>
                                    <TableCell className="font-semibold">
                                        R$ {apt.totalPrice?.toFixed(2)}
                                    </TableCell>
                                    <TableCell>
                                        <Badge
                                            className={statusColors[apt.status]}
                                        >
                                            {statusLabels[apt.status]}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-center gap-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => onEdit(apt)}
                                            >
                                                <Pencil className="w-4 h-4" />
                                            </Button>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => onDelete(apt.id)}
                                                className="text-red-600 hover:text-red-700"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            )}
        </div>
    );
}
