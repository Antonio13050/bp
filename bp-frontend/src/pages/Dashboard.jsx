import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Calendar,
    DollarSign,
    Users,
    Scissors,
    TrendingUp,
    Clock,
} from "lucide-react";
import {
    format,
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
} from "date-fns";
import { ptBR } from "date-fns/locale";

import { useAuth } from "@/contexts/AuthContext";
import useDashboardData from "@/hooks/useDashboardData";

import StatsCard from "../components/dashboard/StatsCard";
import RecentAppointments from "../components/dashboard/RecentAppointments";
import BarberPerformance from "../components/dashboard/BarberPerformance";
import RevenueChart from "../components/dashboard/RevenueChart";

export default function Dashboard() {
    const { user } = useAuth();
    const { transactions, appointments, barbers, customers, isLoading } =
        useDashboardData(user);

    const todayAppointments = appointments.filter(
        (apt) => apt.date === format(new Date(), "yyyy-MM-dd")
    );

    const thisMonthRevenue = transactions
        .filter((t) => {
            const transDate = new Date(t.date);
            const now = new Date();
            return (
                transDate.getMonth() === now.getMonth() &&
                transDate.getFullYear() === now.getFullYear()
            );
        })
        .reduce((sum, t) => sum + (t.totalAmount || 0), 0);

    const thisWeekAppointments = appointments.filter((apt) => {
        const aptDate = new Date(apt.date);
        const weekStart = startOfWeek(new Date(), { locale: ptBR });
        const weekEnd = endOfWeek(new Date(), { locale: ptBR });
        return aptDate >= weekStart && aptDate <= weekEnd;
    });

    return (
        <div className="p-4 md:p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
            <div className="max-w-7xl mx-auto space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Dashboard
                        </h1>
                        <p className="text-gray-500 mt-1">
                            Visão geral do seu negócio
                        </p>
                    </div>
                    <div className="text-sm text-gray-600">
                        {format(new Date(), "EEEE, dd 'de' MMMM", {
                            locale: ptBR,
                        })}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatsCard
                        title="Agendamentos Hoje"
                        value={todayAppointments.length}
                        icon={Calendar}
                        bgColor="bg-blue-500"
                        loading={isLoading}
                    />
                    <StatsCard
                        title="Receita do Mês"
                        value={`R$ ${thisMonthRevenue.toFixed(2)}`}
                        icon={DollarSign}
                        bgColor="bg-green-500"
                        loading={isLoading}
                    />
                    <StatsCard
                        title="Total de Clientes"
                        value={customers.length}
                        icon={Users}
                        bgColor="bg-purple-500"
                        loading={isLoading}
                    />
                    <StatsCard
                        title="Barbeiros Ativos"
                        value={barbers.filter((b) => b.isActive).length}
                        icon={Scissors}
                        bgColor="bg-orange-500"
                        loading={isLoading}
                    />
                </div>

                <div className="grid lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                        <RecentAppointments
                            appointments={todayAppointments}
                            loading={isLoading}
                        />
                    </div>
                    <div>
                        <BarberPerformance
                            transactions={transactions}
                            loading={isLoading}
                        />
                    </div>
                </div>

                <RevenueChart transactions={transactions} loading={isLoading} />
            </div>
        </div>
    );
}
