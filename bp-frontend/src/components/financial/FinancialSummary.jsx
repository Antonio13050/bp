import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, TrendingUp, CreditCard, Users } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { startOfMonth, endOfMonth } from "date-fns";

export default function FinancialSummary({ transactions, loading }) {
    const now = new Date();
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);

    const thisMonthTransactions = transactions.filter((t) => {
        const transDate = new Date(t.date);
        return transDate >= monthStart && transDate <= monthEnd;
    });

    const totalRevenue = thisMonthTransactions.reduce(
        (sum, t) => sum + (t.totalAmount || 0),
        0
    );
    const totalBarberEarnings = thisMonthTransactions.reduce(
        (sum, t) => sum + (t.barberAmount || 0),
        0
    );
    const totalShopEarnings = thisMonthTransactions.reduce(
        (sum, t) => sum + (t.shopAmount || 0),
        0
    );
    const totalClients = new Set(
        thisMonthTransactions.map((t) => t.customerName)
    ).size;

    const cards = [
        {
            title: "Receita Total (Mês)",
            value: `R$ ${totalRevenue.toFixed(2)}`,
            icon: DollarSign,
            bgColor: "bg-green-500",
        },
        {
            title: "Barbearia (Mês)",
            value: `R$ ${totalShopEarnings.toFixed(2)}`,
            icon: TrendingUp,
            bgColor: "bg-blue-500",
        },
        {
            title: "Barbeiros (Mês)",
            value: `R$ ${totalBarberEarnings.toFixed(2)}`,
            icon: CreditCard,
            bgColor: "bg-purple-500",
        },
        {
            title: "Clientes Atendidos",
            value: totalClients,
            icon: Users,
            bgColor: "bg-orange-500",
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((card, index) => (
                <Card
                    key={index}
                    className="relative overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow"
                >
                    <div
                        className={`absolute top-0 right-0 w-32 h-32 transform translate-x-8 -translate-y-8 ${card.bgColor} rounded-full opacity-10`}
                    />
                    <CardHeader className="p-6">
                        <div className="flex justify-between items-start">
                            <div className="flex-1">
                                <p className="text-sm font-medium text-gray-500 mb-1">
                                    {card.title}
                                </p>
                                {loading ? (
                                    <Skeleton className="h-8 w-24" />
                                ) : (
                                    <p className="text-3xl font-bold text-gray-900">
                                        {card.value}
                                    </p>
                                )}
                            </div>
                            <div
                                className={`p-3 rounded-xl ${card.bgColor} bg-opacity-10`}
                            >
                                <card.icon
                                    className={`w-6 h-6 ${card.bgColor.replace(
                                        "bg-",
                                        "text-"
                                    )}`}
                                />
                            </div>
                        </div>
                    </CardHeader>
                </Card>
            ))}
        </div>
    );
}
