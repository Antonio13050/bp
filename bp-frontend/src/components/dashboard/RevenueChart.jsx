import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import { DollarSign } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { format, subDays } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function RevenueChart({ transactions, loading }) {
    const getLast7DaysData = () => {
        const data = [];
        for (let i = 6; i >= 0; i--) {
            const date = subDays(new Date(), i);
            const dateStr = format(date, "yyyy-MM-dd");
            const dayRevenue = transactions
                .filter((t) => t.date === dateStr)
                .reduce((sum, t) => sum + (t.totalAmount || 0), 0);

            data.push({
                date: format(date, "dd/MM", { locale: ptBR }),
                revenue: dayRevenue,
            });
        }
        return data;
    };

    const chartData = getLast7DaysData();

    return (
        <Card className="shadow-lg border-none">
            <CardHeader className="border-b bg-gradient-to-r from-gray-50 to-white">
                <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-green-600" />
                    Receita dos Últimos 7 Dias
                </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
                {loading ? (
                    <Skeleton className="w-full h-64" />
                ) : (
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={chartData}>
                            <CartesianGrid
                                strokeDasharray="3 3"
                                stroke="#e5e7eb"
                            />
                            <XAxis
                                dataKey="date"
                                stroke="#6b7280"
                                style={{ fontSize: "12px" }}
                            />
                            <YAxis
                                stroke="#6b7280"
                                style={{ fontSize: "12px" }}
                                tickFormatter={(value) => `R$ ${value}`}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: "#fff",
                                    border: "1px solid #e5e7eb",
                                    borderRadius: "8px",
                                }}
                                formatter={(value) => [
                                    `R$ ${value.toFixed(2)}`,
                                    "Receita",
                                ]}
                            />
                            <Bar
                                dataKey="revenue"
                                fill="url(#colorRevenue)"
                                radius={[8, 8, 0, 0]}
                            />
                            <defs>
                                <linearGradient
                                    id="colorRevenue"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="5%"
                                        stopColor="#10b981"
                                        stopOpacity={0.8}
                                    />
                                    <stop
                                        offset="95%"
                                        stopColor="#10b981"
                                        stopOpacity={0.4}
                                    />
                                </linearGradient>
                            </defs>
                        </BarChart>
                    </ResponsiveContainer>
                )}
            </CardContent>
        </Card>
    );
}
