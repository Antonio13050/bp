import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Scissors, DollarSign } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { startOfMonth } from "date-fns";

export default function BarberEarnings({ transactions, loading }) {
    const monthStart = startOfMonth(new Date());
    const thisMonthTransactions = transactions.filter(
        (t) => new Date(t.date) >= monthStart
    );

    const getBarberStats = () => {
        const stats = {};
        thisMonthTransactions.forEach((t) => {
            if (!stats[t.barberId]) {
                stats[t.barberId] = {
                    name: t.barberName,
                    total: 0,
                    count: 0,
                };
            }
            stats[t.barberId].total += t.barberAmount || 0;
            stats[t.barberId].count += 1;
        });
        return Object.values(stats).sort((a, b) => b.total - a.total);
    };

    const barberStats = getBarberStats();

    return (
        <Card className="shadow-lg border-none">
            <CardHeader className="border-b bg-gradient-to-r from-gray-50 to-white">
                <CardTitle className="flex items-center gap-2">
                    <Scissors className="w-5 h-5 text-orange-600" />
                    Ganhos por Barbeiro (Mês)
                </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
                {loading ? (
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="space-y-2">
                                <Skeleton className="h-4 w-32" />
                                <Skeleton className="h-2 w-full" />
                            </div>
                        ))}
                    </div>
                ) : barberStats.length === 0 ? (
                    <div className="text-center py-8">
                        <DollarSign className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-gray-500">
                            Nenhuma transação registrada
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {barberStats.map((stat, index) => (
                            <div key={index}>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="font-medium text-gray-900">
                                        {stat.name}
                                    </span>
                                    <span className="text-sm font-bold text-green-600">
                                        R$ {stat.total.toFixed(2)}
                                    </span>
                                </div>
                                <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                                    <div
                                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full"
                                        style={{
                                            width: `${
                                                barberStats[0].total > 0
                                                    ? (stat.total /
                                                          barberStats[0]
                                                              .total) *
                                                      100
                                                    : 0
                                            }%`,
                                        }}
                                    />
                                </div>
                                <p className="text-xs text-gray-500 mt-1">
                                    {stat.count} atendimentos
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
