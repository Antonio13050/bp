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
import { Plus, Pencil, Trash2, Clock, DollarSign } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import useServicesData from "@/hooks/useServicesData";
import {
    createService,
    updateService,
    deleteService,
} from "@/services/ServiceService";

import ServiceModal from "../components/services/ServiceModal";

export default function Services() {
    const { user } = useAuth();
    const { services, isLoading, reload } = useServicesData(user);
    const [showModal, setShowModal] = useState(false);
    const [selectedService, setSelectedService] = useState(null);

    const handleSaveService = async (data) => {
        try {
            if (selectedService) {
                await updateService(data);
                toast.success("Serviço atualizado com sucesso!");
            } else {
                await createService(data);
                toast.success("Serviço criado com sucesso!");
            }
            setShowModal(false);
            setSelectedService(null);
            reload();
        } catch (error) {
            toast.error("Erro ao salvar serviço. Tente novamente.");
            console.error("Erro ao salvar serviço:", error);
        }
    };

    const handleDeleteService = async (id) => {
        try {
            if (confirm("Tem certeza que deseja excluir este serviço?")) {
                await deleteService(id);
                toast.success("Serviço excluído com sucesso!");
                reload();
            }
        } catch (error) {
            toast.error("Erro ao deletar serviço. Tente novamente.");
            console.error("Erro ao deletar serviço:", error);
        }
    };

    return (
        <div className="p-4 md:p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            Serviços
                        </h1>
                        <p className="text-gray-500 mt-1">
                            Catálogo de serviços oferecidos
                        </p>
                    </div>
                    <Button
                        onClick={() => {
                            setSelectedService(null);
                            setShowModal(true);
                        }}
                        className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        Novo Serviço
                    </Button>
                </div>

                <div className="bg-white rounded-xl shadow-sm border">
                    {isLoading ? (
                        <div className="p-6 space-y-4">
                            {[1, 2, 3, 4].map((i) => (
                                <Skeleton key={i} className="h-16 w-full" />
                            ))}
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Nome</TableHead>
                                        <TableHead>Descrição</TableHead>
                                        <TableHead>Preço</TableHead>
                                        <TableHead>Duração</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead className="text-center">
                                            Ações
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {services.map((service) => (
                                        <TableRow
                                            key={service.id}
                                            className="hover:bg-gray-50"
                                        >
                                            <TableCell className="font-medium">
                                                {service.name}
                                            </TableCell>
                                            <TableCell className="max-w-xs truncate">
                                                {service.description || "-"}
                                            </TableCell>
                                            <TableCell className="font-semibold text-green-600">
                                                <div className="flex items-center gap-1">
                                                    <DollarSign className="w-4 h-4" />
                                                    R${" "}
                                                    {service.price?.toFixed(2)}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-1">
                                                    <Clock className="w-4 h-4 text-gray-400" />
                                                    {service.duration} min
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                {service.isActive ? (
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
                                                            setSelectedService(
                                                                service
                                                            );
                                                            setShowModal(true);
                                                        }}
                                                    >
                                                        <Pencil className="w-4 h-4" />
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() =>
                                                            handleDeleteService(
                                                                service.id
                                                            )
                                                        }
                                                        className="text-red-600 hover:text-red-700"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </div>

                {showModal && (
                    <ServiceModal
                        service={selectedService}
                        onSave={handleSaveService}
                        onClose={() => {
                            setShowModal(false);
                            setSelectedService(null);
                        }}
                    />
                )}
            </div>
        </div>
    );
}
