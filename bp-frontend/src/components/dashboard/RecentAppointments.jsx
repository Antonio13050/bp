import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, User, Scissors } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const statusColors = {
    SCHEDULED: "bg-blue-100 text-blue-800 border-blue-200",
    CONFIRMED: "bg-green-100 text-green-800 border-green-200",
    COMPLETED: "bg-gray-100 text-gray-800 border-gray-200",
    CANCELLED: "bg-red-100 text-red-800 border-red-200",
    NO_SHOW: "bg-orange-100 text-orange-800 border-orange-200",
};

const statusLabels = {
    SCHEDULED: "Agendado",
    CONFIRMED: "Confirmado",
    COMPLETED: "Concluído",
    CANCELLED: "Cancelado",
    NO_SHOW: "Não Compareceu",
};

export default function RecentAppointments({ appointments, loading }) {
    return (
        <Card className="shadow-lg border-none">
            <CardHeader className="border-b bg-gradient-to-r from-gray-50 to-white">
                <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-blue-600" />
                    Agendamentos de Hoje
                </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
                {loading ? (
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div
                                key={i}
                                className="flex items-center gap-4 p-4 border rounded-lg"
                            >
                                <Skeleton className="w-12 h-12 rounded-full" />
                                <div className="flex-1">
                                    <Skeleton className="h-4 w-32 mb-2" />
                                    <Skeleton className="h-3 w-48" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : appointments.length === 0 ? (
                    <div className="text-center py-12">
                        <Clock className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-gray-500">
                            Nenhum agendamento para hoje
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {appointments.map((apt) => (
                            <div
                                key={apt.id}
                                className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-[#d4af37] to-[#f4e4a6] rounded-full flex items-center justify-center">
                                        <User className="w-6 h-6 text-gray-900" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">
                                            {apt.customerName}
                                        </p>
                                        <div className="flex items-center gap-3 mt-1 text-sm text-gray-600">
                                            <span className="flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                {apt.time}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Scissors className="w-3 h-3" />
                                                {apt.barberName}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <Badge
                                        className={`${
                                            statusColors[apt.status]
                                        } border mb-1`}
                                    >
                                        {statusLabels[apt.status]}
                                    </Badge>
                                    <p className="text-sm font-medium text-gray-900">
                                        R$ {apt.price?.toFixed(2)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
