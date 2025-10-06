import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, Download } from "lucide-react";

import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import useFinancialData from "@/hooks/useFinancialData";
import {
    createTransaction,
    deleteTransaction,
} from "@/services/FinancialService";
import { updateStatusAppointment } from "@/services/AppointmentService";

import TransactionModal from "../components/financial/TransactionModal";
import FinancialSummary from "../components/financial/FinancialSummary";
import BarberEarnings from "../components/financial/BarberEarnings";
import TransactionsList from "../components/financial/TransactionsList";

export default function Financial() {
    const { user } = useAuth();
    const {
        transactions,
        appointments,
        barbers,
        customers,
        services,
        isLoading,
        reload,
    } = useFinancialData(user);
    const [showModal, setShowModal] = useState(false);

    const handleSaveTransaction = async (data) => {
        try {
            await createTransaction(data);
            toast.success("Transação criada com sucesso!");

            // Se veio de um agendamento, marcar como concluído
            if (data.appointmentId) {
                await updateStatusAppointment(data.appointmentId, {
                    status: "COMPLETED",
                });
            }
        } catch (error) {
            toast.error("Erro ao salvar transação. Tente novamente.");
            console.error("Erro ao salvar transação:", error);
            return;
        }

        setShowModal(false);
        reload();
    };

    const handleDeleteTransaction = async (id) => {
        if (confirm("Tem certeza que deseja excluir esta transação?")) {
            await deleteTransaction(id);
            reload();
        }
    };

    return (
        <div className="p-4 md:p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
            <div className="max-w-7xl mx-auto space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            Financeiro
                        </h1>
                        <p className="text-gray-500 mt-1">
                            Controle financeiro completo
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <Button
                            onClick={() => setShowModal(true)}
                            className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Registrar Atendimento
                        </Button>
                    </div>
                </div>

                {user?.scope === "ADMIN" && (
                    <FinancialSummary
                        transactions={transactions}
                        loading={isLoading}
                    />
                )}
                {user?.scope === "ADMIN" ? (
                    <div className="grid lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2">
                            <TransactionsList
                                transactions={transactions}
                                onDelete={handleDeleteTransaction}
                                loading={isLoading}
                                canDelete={user?.scope === "ADMIN"}
                            />
                        </div>

                        <div>
                            <BarberEarnings
                                transactions={transactions}
                                loading={isLoading}
                            />
                        </div>
                    </div>
                ) : (
                    <TransactionsList
                        transactions={transactions}
                        onDelete={handleDeleteTransaction}
                        loading={isLoading}
                        canDelete={user?.scope === "ADMIN"}
                    />
                )}

                {showModal && (
                    <TransactionModal
                        appointments={appointments.filter(
                            (appt) => appt.status != "COMPLETED"
                        )}
                        barbers={barbers}
                        customers={customers}
                        services={services}
                        onSave={handleSaveTransaction}
                        onClose={() => setShowModal(false)}
                    />
                )}
            </div>
        </div>
    );
}
