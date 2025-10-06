import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Pencil, Trash2, DollarSign, Scissors } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";

import { useAuth } from "@/contexts/AuthContext";
import {
    createBarber,
    updateBarber,
    deleteBarber,
} from "@/services/BarberService";

import useBarbersData from "@/hooks/useBarbersData";
import BarberModal from "@/components/barbers/BarberModal";

export default function Barbers() {
    const { user } = useAuth();
    const { barbers, transactions, isLoading, reload } = useBarbersData(user);
    const [showModal, setShowModal] = useState(false);
    const [selectedBarber, setSelectedBarber] = useState(null);

    const handleSaveBarber = async (data) => {
        try {
            if (selectedBarber) {
                await updateBarber(data);
                toast.success("Barbeiro atualizado com sucesso!");
            } else {
                await createBarber(data);
                toast.success("Barbeiro criado com sucesso!");
            }
            setShowModal(false);
            setSelectedBarber(null);
            reload();
        } catch (error) {
            toast.error("Erro ao salvar barbeiro. Tente novamente.");
            console.error("Erro ao salvar barbeiro:", error);
        }
    };

    const handleDeleteBarber = async (id) => {
        try {
            if (confirm("Tem certeza que deseja excluir este barbeiro?")) {
                await deleteBarber(id);
                toast.success("Barbeiro excluído com sucesso!");
                reload();
            }
        } catch (error) {
            toast.error("Erro ao excluir barbeiro. Tente novamente.");
            console.error("Erro ao excluir barbeiro:", error);
        }
    };

    return (
        <div className="p-4 md:p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            Barbeiros
                        </h1>
                        <p className="text-gray-500 mt-1">
                            Gerencie sua equipe
                        </p>
                    </div>
                    <Button
                        onClick={() => {
                            setSelectedBarber(null);
                            setShowModal(true);
                        }}
                        className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800"
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        Novo Barbeiro
                    </Button>
                </div>

                <div className="bg-white rounded-xl shadow-sm border">
                    {isLoading ? (
                        <div className="p-6 space-y-4">
                            {[1, 2, 3].map((i) => (
                                <Skeleton key={i} className="h-16 w-full" />
                            ))}
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Nome</TableHead>
                                        <TableHead>Telefone</TableHead>
                                        <TableHead>Especialidade</TableHead>
                                        <TableHead>Comissão</TableHead>
                                        <TableHead>Total Ganho</TableHead>
                                        <TableHead>Atendimentos</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead className="text-center">
                                            Ações
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {barbers.map((barber) => {
                                        const barberTransactions =
                                            transactions.filter(
                                                (t) => t.barberId === barber.id
                                            );
                                        const totalEarnings =
                                            barberTransactions.reduce(
                                                (sum, t) =>
                                                    sum + (t.barberAmount || 0),
                                                0
                                            );
                                        return (
                                            <TableRow
                                                key={barber.id}
                                                className="hover:bg-gray-50"
                                            >
                                                <TableCell className="font-medium">
                                                    {barber.name}
                                                </TableCell>
                                                <TableCell>
                                                    {barber.phone}
                                                </TableCell>
                                                <TableCell>
                                                    {barber.specialty || "-"}
                                                </TableCell>
                                                <TableCell>
                                                    {
                                                        barber.commissionPercentage
                                                    }
                                                    %
                                                </TableCell>
                                                <TableCell className="font-semibold text-green-600">
                                                    <div className="flex items-center gap-1">
                                                        <DollarSign className="w-4 h-4" />
                                                        R${" "}
                                                        {totalEarnings.toFixed(
                                                            2
                                                        )}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-1">
                                                        <Scissors className="w-4 h-4 text-gray-400" />
                                                        {
                                                            barberTransactions.length
                                                        }
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    {barber.isActive ? (
                                                        <Badge className="bg-green-100 text-green-800">
                                                            Ativo
                                                        </Badge>
                                                    ) : (
                                                        <Badge className="bg-gray-100 text-gray-800">
                                                            Inativo
                                                        </Badge>
                                                    )}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <div className="flex justify-center gap-2">
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            onClick={() => {
                                                                setSelectedBarber(
                                                                    barber
                                                                );
                                                                setShowModal(
                                                                    true
                                                                );
                                                            }}
                                                        >
                                                            <Pencil className="w-4 h-4" />
                                                        </Button>
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            onClick={() =>
                                                                handleDeleteBarber(
                                                                    barber.id
                                                                )
                                                            }
                                                            className="text-red-600 hover:text-red-700"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </div>

                {showModal && (
                    <BarberModal
                        barber={selectedBarber}
                        onSave={handleSaveBarber}
                        onClose={() => {
                            setShowModal(false);
                            setSelectedBarber(null);
                        }}
                    />
                )}
            </div>
        </div>
    );
}
