import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Wallet, Trash2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

const paymentMethodColors = {
    CASH: "bg-green-100 text-green-800",
    DEBIT: "bg-blue-100 text-blue-800",
    CREDIT: "bg-purple-100 text-purple-800",
    PIX: "bg-cyan-100 text-cyan-800",
};

const paymentMethodLabels = {
    CASH: "Dinheiro",
    DEBIT: "Débito",
    CREDIT: "Crédito",
    PIX: "PIX",
};

export default function TransactionsList({
    transactions,
    onDelete,
    loading,
    canDelete = true,
}) {
    return (
        <Card className="shadow-lg border-none">
            <CardHeader className="border-b bg-gradient-to-r from-gray-50 to-white">
                <CardTitle className="flex items-center gap-2">
                    <Wallet className="w-5 h-5 text-green-600" />
                    Histórico de Transações
                </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
                {loading ? (
                    <div className="space-y-3">
                        {[1, 2, 3, 4].map((i) => (
                            <Skeleton key={i} className="h-20 w-full" />
                        ))}
                    </div>
                ) : transactions.length === 0 ? (
                    <div className="text-center py-12">
                        <Wallet className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-gray-500">
                            Nenhuma transação registrada
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {transactions.map((transaction) => (
                            <div
                                key={transaction.id}
                                className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 p-4 border rounded-lg hover:shadow-md transition-shadow"
                            >
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <p className="font-semibold text-gray-900">
                                            {transaction.customerName}
                                        </p>
                                        <Badge
                                            className={
                                                paymentMethodColors[
                                                    transaction.paymentMethod
                                                ]
                                            }
                                        >
                                            {
                                                paymentMethodLabels[
                                                    transaction.paymentMethod
                                                ]
                                            }
                                        </Badge>
                                        {transaction.isWalkIn && (
                                            <Badge className="bg-purple-100 text-purple-800">
                                                Não agendado
                                            </Badge>
                                        )}
                                    </div>
                                    <p className="text-sm text-gray-600 mb-1">
                                        {transaction.services
                                            ?.map((s) => s.serviceName)
                                            .join(", ")}{" "}
                                        - {transaction.barberName}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        {format(
                                            new Date(transaction.date),
                                            "dd/MM/yyyy",
                                            { locale: ptBR }
                                        )}
                                    </p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="text-right">
                                        <p className="text-lg font-bold text-green-600">
                                            R${" "}
                                            {transaction.totalAmount?.toFixed(
                                                2
                                            )}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            Barbeiro: R${" "}
                                            {transaction.barberAmount?.toFixed(
                                                2
                                            )}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            Casa: R${" "}
                                            {transaction.shopAmount?.toFixed(2)}
                                        </p>
                                    </div>
                                    {canDelete && (
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            onClick={() =>
                                                onDelete(transaction.id)
                                            }
                                            className="text-red-600 hover:text-red-700"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
