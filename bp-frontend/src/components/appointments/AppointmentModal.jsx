import React, { useState, useEffect } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { X } from "lucide-react";
import { format } from "date-fns";

export default function AppointmentModal({
    appointment,
    barbers,
    services,
    customers,
    onSave,
    onClose,
}) {
    const [formData, setFormData] = useState({
        customerName: "",
        customerPhone: "",
        customerId: "",
        barberId: "",
        barberName: "",
        services: [],
        date: format(new Date(), "yyyy-MM-dd"),
        time: "09:00",
        duration: 0,
        totalPrice: 0,
        status: "SCHEDULED",
        notes: "",
    });

    const [selectedServices, setSelectedServices] = useState([]);

    useEffect(() => {
        if (appointment) {
            setFormData(appointment);
            setSelectedServices(appointment.services || []);
        }
    }, [appointment]);

    useEffect(() => {
        // Calcular duração e preço total
        const totalDuration = selectedServices.reduce((sum, s) => {
            const service = services.find((srv) => srv.id === s.serviceId);
            return sum + (service?.duration || 0);
        }, 0);

        const totalPrice = selectedServices.reduce(
            (sum, s) => sum + (s.price || 0),
            0
        );

        setFormData((prev) => ({
            ...prev,
            services: selectedServices,
            duration: totalDuration,
            totalPrice: totalPrice,
        }));
    }, [selectedServices, services]);

    const handleCustomerChange = (customerId) => {
        const customer = customers.find((c) => c.id === customerId);
        if (customer) {
            setFormData((prev) => ({
                ...prev,
                customerId: customer.id,
                customerName: customer.name,
                customerPhone: customer.phone,
            }));
        }
    };

    const handleBarberChange = (barberId) => {
        const barber = barbers.find((b) => b.id === barberId);
        if (barber) {
            setFormData((prev) => ({
                ...prev,
                barberId: barber.id,
                barberName: barber.name,
            }));
        }
    };

    const handleServiceToggle = (serviceId, checked) => {
        const service = services.find((s) => s.id === serviceId);
        if (!service) return;

        if (checked) {
            setSelectedServices([
                ...selectedServices,
                {
                    serviceId: service.id,
                    serviceName: service.name,
                    price: service.price,
                },
            ]);
        } else {
            setSelectedServices(
                selectedServices.filter((s) => s.serviceId !== serviceId)
            );
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (selectedServices.length === 0) {
            alert("Selecione pelo menos um serviço");
            return;
        }
        onSave(formData);
    };

    return (
        <Dialog open={true} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>
                        {appointment
                            ? "Editar Agendamento"
                            : "Novo Agendamento"}
                    </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Cliente</Label>
                            <Select
                                value={formData.customerId}
                                onValueChange={handleCustomerChange}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione ou digite abaixo" />
                                </SelectTrigger>
                                <SelectContent>
                                    {customers.map((customer) => (
                                        <SelectItem
                                            key={customer.id}
                                            value={customer.id}
                                        >
                                            {customer.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label>Nome do Cliente *</Label>
                            <Input
                                value={formData.customerName}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        customerName: e.target.value,
                                    })
                                }
                                placeholder="Nome"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Telefone *</Label>
                            <Input
                                value={formData.customerPhone}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        customerPhone: e.target.value,
                                    })
                                }
                                placeholder="(00) 00000-0000"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Barbeiro *</Label>
                            <Select
                                value={formData.barberId}
                                onValueChange={handleBarberChange}
                                required
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione o barbeiro" />
                                </SelectTrigger>
                                <SelectContent>
                                    {barbers.map((barber) => (
                                        <SelectItem
                                            key={barber.id}
                                            value={barber.id}
                                        >
                                            {barber.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label>Data *</Label>
                            <Input
                                type="date"
                                value={formData.date}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        date: e.target.value,
                                    })
                                }
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Horário *</Label>
                            <Input
                                type="time"
                                value={formData.time}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        time: e.target.value,
                                    })
                                }
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label>Serviços * (selecione um ou mais)</Label>
                        <div className="border rounded-lg p-4 space-y-3 max-h-48 overflow-y-auto">
                            {services.map((service) => (
                                <div
                                    key={service.id}
                                    className="flex items-center justify-between"
                                >
                                    <div className="flex items-center space-x-2">
                                        <Checkbox
                                            id={service.id}
                                            checked={selectedServices.some(
                                                (s) =>
                                                    s.serviceId === service.id
                                            )}
                                            onCheckedChange={(checked) =>
                                                handleServiceToggle(
                                                    service.id,
                                                    checked
                                                )
                                            }
                                        />
                                        <label
                                            htmlFor={service.id}
                                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                                        >
                                            {service.name}
                                        </label>
                                    </div>
                                    <span className="text-sm text-gray-600">
                                        R$ {service.price?.toFixed(2)} -{" "}
                                        {service.duration} min
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {selectedServices.length > 0 && (
                        <div className="bg-blue-50 p-4 rounded-lg space-y-2">
                            <p className="font-semibold text-blue-900">
                                Resumo:
                            </p>
                            {selectedServices.map((service, index) => (
                                <div
                                    key={index}
                                    className="flex justify-between text-sm"
                                >
                                    <span>{service.serviceName}</span>
                                    <span>R$ {service.price?.toFixed(2)}</span>
                                </div>
                            ))}
                            <div className="border-t border-blue-200 pt-2 mt-2">
                                <div className="flex justify-between font-bold">
                                    <span>Total:</span>
                                    <span>
                                        R$ {formData.totalPrice?.toFixed(2)}
                                    </span>
                                </div>
                                <div className="text-sm text-gray-600">
                                    Duração total: {formData.duration} minutos
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Status</Label>
                            <Select
                                value={formData.status}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, status: value })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="SCHEDULED">
                                        Agendado
                                    </SelectItem>
                                    <SelectItem value="CONFIRMED">
                                        Confirmado
                                    </SelectItem>
                                    <SelectItem value="COMPLETED">
                                        Concluído
                                    </SelectItem>
                                    <SelectItem value="CANCELLED">
                                        Cancelado
                                    </SelectItem>
                                    <SelectItem value="NO_SHOW">
                                        Não Compareceu
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label>Observações</Label>
                        <Textarea
                            value={formData.notes}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    notes: e.target.value,
                                })
                            }
                            placeholder="Observações adicionais..."
                            rows={3}
                        />
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                        >
                            Cancelar
                        </Button>
                        <Button
                            type="submit"
                            className="bg-blue-600 hover:bg-blue-700"
                        >
                            Salvar
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
