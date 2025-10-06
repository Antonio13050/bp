import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
    format,
    startOfMonth,
    endOfMonth,
    eachDayOfInterval,
    isSameDay,
    addMonths,
    subMonths,
    isSameMonth,
    startOfWeek,
    endOfWeek,
} from "date-fns";
import { ptBR } from "date-fns/locale";
import { Skeleton } from "@/components/ui/skeleton";

export default function AppointmentCalendar({
    appointments,
    currentMonth,
    onMonthChange,
    onAppointmentClick,
    loading,
}) {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const calendarStart = startOfWeek(monthStart, { locale: ptBR });
    const calendarEnd = endOfWeek(monthEnd, { locale: ptBR });

    const calendarDays = eachDayOfInterval({
        start: calendarStart,
        end: calendarEnd,
    });

    const getAppointmentsForDay = (day) => {
        return appointments.filter((apt) => isSameDay(new Date(apt.date), day));
    };

    return (
        <Card className="shadow-lg border-none">
            <CardHeader className="border-b bg-gradient-to-r from-gray-50 to-white p-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-900">
                        {format(currentMonth, "MMMM 'de' yyyy", {
                            locale: ptBR,
                        })}
                    </h2>
                    <div className="flex gap-2">
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() =>
                                onMonthChange(subMonths(currentMonth, 1))
                            }
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => onMonthChange(new Date())}
                        >
                            Hoje
                        </Button>
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() =>
                                onMonthChange(addMonths(currentMonth, 1))
                            }
                        >
                            <ChevronRight className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="p-6">
                {loading ? (
                    <Skeleton className="w-full h-96" />
                ) : (
                    <div className="grid grid-cols-7 gap-2">
                        {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map(
                            (day) => (
                                <div
                                    key={day}
                                    className="text-center font-semibold text-gray-600 py-2"
                                >
                                    {day}
                                </div>
                            )
                        )}
                        {calendarDays.map((day, index) => {
                            const dayAppointments = getAppointmentsForDay(day);
                            const isCurrentMonth = isSameMonth(
                                day,
                                currentMonth
                            );
                            const isToday = isSameDay(day, new Date());

                            return (
                                <div
                                    key={index}
                                    className={`min-h-24 border rounded-lg p-2 ${
                                        isCurrentMonth
                                            ? "bg-white"
                                            : "bg-gray-50"
                                    } ${isToday ? "ring-2 ring-blue-500" : ""}`}
                                >
                                    <div
                                        className={`text-sm font-medium mb-1 ${
                                            isCurrentMonth
                                                ? "text-gray-900"
                                                : "text-gray-400"
                                        }`}
                                    >
                                        {format(day, "d")}
                                    </div>
                                    <div className="space-y-1">
                                        {dayAppointments
                                            .slice(0, 3)
                                            .map((apt) => (
                                                <div
                                                    key={apt.id}
                                                    onClick={() =>
                                                        onAppointmentClick(apt)
                                                    }
                                                    className="text-xs p-1 bg-blue-100 text-blue-800 rounded cursor-pointer hover:bg-blue-200 transition-colors truncate"
                                                >
                                                    {apt.time} -{" "}
                                                    {apt.customerName}
                                                </div>
                                            ))}
                                        {dayAppointments.length > 3 && (
                                            <div className="text-xs text-gray-500 text-center">
                                                +{dayAppointments.length - 3}{" "}
                                                mais
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
