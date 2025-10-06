import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Search, Pencil, Trash2, Eye } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";

import { useAuth } from "@/contexts/AuthContext";

import useCustomersData from "@/hooks/useCustomersData";
import {
    createCustomer,
    updateCustomer,
    deleteCustomer,
} from "@/services/CustomerService";

import CustomerModal from "../components/customers/CustomerModal";
import CustomerDetails from "../components/customers/CustomerDetails";

export default function Customers() {
    const { user } = useAuth();
    const { customers, appointments, isLoading, reload } =
        useCustomersData(user);

    const [showModal, setShowModal] = useState(false);
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [showDetails, setShowDetails] = useState(false);

    const handleSaveCustomer = async (data) => {
        try {
            if (selectedCustomer) {
                await updateCustomer(data);
                toast.success("Cliente atualizado com sucesso!");
            } else {
                await createCustomer(data);
                toast.success("Cliente criado com sucesso!");
            }
            setShowModal(false);
            setSelectedCustomer(null);
            reload();
        } catch (error) {
            toast.error("Erro ao salvar cliente. Por favor, tente novamente.");
            console.error("Erro ao salvar cliente:", error);
        }
    };

    const handleDeleteCustomer = async (id) => {
        try {
            if (confirm("Tem certeza que deseja excluir este cliente?")) {
                await deleteCustomer(id);
                toast.success("Cliente excluído com sucesso!");
                reload();
            }
        } catch (error) {
            toast.error("Erro ao excluir cliente. Tente novamente.");
            console.error("Erro ao excluir cliente:", error);
        }
    };

    const handleViewDetails = (customer) => {
        setSelectedCustomer(customer);
        setShowDetails(true);
    };

    const filteredCustomers = customers.filter(
        (customer) =>
            customer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            customer.phone?.includes(searchTerm)
    );

    return (
        <div className="p-4 md:p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            Clientes
                        </h1>
                        <p className="text-gray-500 mt-1">
                            Gerencie sua base de clientes
                        </p>
                    </div>
                    <Button
                        onClick={() => {
                            setSelectedCustomer(null);
                            setShowModal(true);
                        }}
                        className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        Novo Cliente
                    </Button>
                </div>

                <div className="mb-6">
                    <div className="relative max-w-md">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <Input
                            placeholder="Buscar por nome ou telefone..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10"
                        />
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border">
                    {isLoading ? (
                        <div className="p-6 space-y-4">
                            {[1, 2, 3, 4, 5].map((i) => (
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
                                        <TableHead>Email</TableHead>
                                        <TableHead>Agendamentos</TableHead>
                                        <TableHead className="text-center">
                                            Ações
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredCustomers.map((customer) => {
                                        const customerAppointments =
                                            appointments.filter(
                                                (apt) =>
                                                    apt.customerId ===
                                                    customer.id
                                            );
                                        return (
                                            <TableRow
                                                key={customer.id}
                                                className="hover:bg-gray-50"
                                            >
                                                <TableCell className="font-medium">
                                                    {customer.name}
                                                </TableCell>
                                                <TableCell>
                                                    {customer.phone}
                                                </TableCell>
                                                <TableCell>
                                                    {customer.email || "-"}
                                                </TableCell>
                                                <TableCell>
                                                    <span className="text-sm text-gray-600">
                                                        {
                                                            customerAppointments.length
                                                        }{" "}
                                                        agendamentos
                                                    </span>
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <div className="flex justify-center gap-2">
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            onClick={() =>
                                                                handleViewDetails(
                                                                    customer
                                                                )
                                                            }
                                                        >
                                                            <Eye className="w-4 h-4" />
                                                        </Button>
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            onClick={() => {
                                                                setSelectedCustomer(
                                                                    customer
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
                                                                handleDeleteCustomer(
                                                                    customer.id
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
                    <CustomerModal
                        customer={selectedCustomer}
                        onSave={handleSaveCustomer}
                        onClose={() => {
                            setShowModal(false);
                            setSelectedCustomer(null);
                        }}
                    />
                )}

                {showDetails && selectedCustomer && (
                    <CustomerDetails
                        customer={selectedCustomer}
                        appointments={appointments.filter(
                            (apt) => apt.customerId === selectedCustomer.id
                        )}
                        onClose={() => {
                            setShowDetails(false);
                            setSelectedCustomer(null);
                        }}
                    />
                )}
            </div>
        </div>
    );
}
