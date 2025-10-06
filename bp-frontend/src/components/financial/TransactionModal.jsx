import React, { useState } from "react";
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
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function TransactionModal({
    appointments,
    barbers,
    customers,
    services,
    onSave,
    onClose,
}) {
    const [transactionType, setTransactionType] = useState("walk_in");
    const [formData, setFormData] = useState({
        appointmentId: "",
        barberId: "",
        barberName: "",
        customerId: "",
        customerName: "",
        services: [],
        totalAmount: 0,
        barberAmount: 0,
        shopAmount: 0,
        paymentMethod: "CASH",
        date: format(new Date(), "yyyy-MM-dd"),
        isWalkIn: true,
        notes: "",
    });

    const [selectedServices, setSelectedServices] = useState([]);

    React.useEffect(() => {
        // Calcular valores
        const totalAmount = selectedServices.reduce(
            (sum, s) => sum + (s.price || 0),
            0
        );
        const barber = barbers.find((b) => b.id === formData.barberId);
        const commission = barber?.commissionPercentage || 50;
        const barberAmount = (totalAmount * commission) / 100;
        const shopAmount = totalAmount - barberAmount;

        setFormData((prev) => ({
            ...prev,
            services: selectedServices.map((s) => ({
                serviceName: s.serviceName,
                price: s.price,
            })),
            totalAmount: totalAmount,
            barberAmount: barberAmount,
            shopAmount: shopAmount,
        }));
    }, [selectedServices, formData.barberId, barbers]);

    const handleAppointmentChange = (appointmentId) => {
        const appointment = appointments.find((a) => a.id === appointmentId);
        if (appointment) {
            const barber = barbers.find((b) => b.id === appointment.barberId);
            const commission = barber?.commissionPercentage || 50;
            const barberAmount = (appointment.totalPrice * commission) / 100;
            const shopAmount = appointment.totalPrice - barberAmount;

            setFormData((prev) => ({
                ...prev,
                appointmentId: appointment.id,
                barberId: appointment.barberId,
                barberName: appointment.barberName,
                customerId: appointment.customerId,
                customerName: appointment.customerName,
                services:
                    appointment.services?.map((s) => ({
                        serviceName: s.serviceName,
                        price: s.price,
                    })) || [],
                totalAmount: appointment.totalPrice,
                barberAmount: barberAmount,
                shopAmount: shopAmount,
                date: appointment.date,
                isWalkIn: false,
            }));

            // Marcar serviços como selecionados
            const appointmentServices =
                appointment.services?.map((s) => ({
                    serviceId: s.serviceId,
                    serviceName: s.serviceName,
                    price: s.price,
                })) || [];
            setSelectedServices(appointmentServices);
        }
    };

    const handleCustomerChange = (customerId) => {
        const customer = customers.find((c) => c.id === customerId);
        if (customer) {
            setFormData((prev) => ({
                ...prev,
                customerId: customer.id,
                customerName: customer.name,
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
                    <DialogTitle>Registrar Atendimento</DialogTitle>
                </DialogHeader>

                <Tabs
                    value={transactionType}
                    onValueChange={setTransactionType}
                >
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="walk_in">
                            Cliente sem Agendamento
                        </TabsTrigger>
                        <TabsTrigger value="appointment">
                            Com Agendamento
                        </TabsTrigger>
                    </TabsList>

                    <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                        <TabsContent value="appointment" className="space-y-4">
                            <div className="space-y-2">
                                <Label>Selecionar Agendamento</Label>
                                <Select
                                    value={formData.appointmentId}
                                    onValueChange={handleAppointmentChange}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Selecione um agendamento" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {appointments.map((apt) => {
                                            const statusLabels = {
                                                SCHEDULED: "Agendado",
                                                CONFIRMED: "Confirmado",
                                                COMPLETED: "Concluído",
                                                CANCELLED: "Cancelado",
                                                NO_SHOW: "Não Compareceu",
                                            };
                                            return (
                                                <SelectItem
                                                    key={apt.id}
                                                    value={apt.id}
                                                >
                                                    {format(
                                                        new Date(apt.date),
                                                        "dd/MM/yyyy",
                                                        { locale: ptBR }
                                                    )}{" "}
                                                    - {apt.time} -{" "}
                                                    {apt.customerName} -{" "}
                                                    {apt.barberName} - [
                                                    {statusLabels[apt.status]}]
                                                </SelectItem>
                                            );
                                        })}
                                    </SelectContent>
                                </Select>
                            </div>

                            {formData.appointmentId && (
                                <>
                                    <div className="space-y-2">
                                        <Label>Cliente</Label>
                                        <Input
                                            value={formData.customerName}
                                            disabled
                                            className="bg-gray-50"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label>Barbeiro *</Label>
                                        <Select
                                            value={formData.barberId}
                                            onValueChange={handleBarberChange}
                                        >
                                            <SelectTrigger>
                                                <SelectValue />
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
                                        <p className="text-xs text-gray-500">
                                            Você pode alterar o barbeiro se
                                            necessário
                                        </p>
                                    </div>

                                    <div className="space-y-2">
                                        <Label>
                                            Serviços * (ajuste se necessário)
                                        </Label>
                                        <div className="border rounded-lg p-4 space-y-3 max-h-48 overflow-y-auto">
                                            {services.map((service) => (
                                                <div
                                                    key={service.id}
                                                    className="flex items-center justify-between"
                                                >
                                                    <div className="flex items-center space-x-2">
                                                        <Checkbox
                                                            id={`service-apt-${service.id}`}
                                                            checked={selectedServices.some(
                                                                (s) =>
                                                                    s.serviceId ===
                                                                    service.id
                                                            )}
                                                            onCheckedChange={(
                                                                checked
                                                            ) =>
                                                                handleServiceToggle(
                                                                    service.id,
                                                                    checked
                                                                )
                                                            }
                                                        />
                                                        <label
                                                            htmlFor={`service-apt-${service.id}`}
                                                            className="text-sm font-medium leading-none cursor-pointer"
                                                        >
                                                            {service.name}
                                                        </label>
                                                    </div>
                                                    <span className="text-sm text-gray-600">
                                                        R${" "}
                                                        {service.price?.toFixed(
                                                            2
                                                        )}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                        <p className="text-xs text-gray-500">
                                            Você pode ajustar os serviços se
                                            necessário
                                        </p>
                                    </div>
                                </>
                            )}
                        </TabsContent>

                        <TabsContent value="walk_in" className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Barbeiro *</Label>
                                    <Select
                                        value={formData.barberId}
                                        onValueChange={handleBarberChange}
                                        required
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Selecione" />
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
                                    <Label>Cliente Cadastrado</Label>
                                    <Select
                                        value={formData.customerId}
                                        onValueChange={handleCustomerChange}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Ou digite abaixo" />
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

                                <div className="space-y-2 col-span-2">
                                    <Label>Nome do Cliente *</Label>
                                    <Input
                                        value={formData.customerName}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                customerName: e.target.value,
                                            })
                                        }
                                        placeholder="Nome do cliente"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label>
                                    Serviços Realizados * (selecione um ou mais)
                                </Label>
                                <div className="border rounded-lg p-4 space-y-3 max-h-48 overflow-y-auto">
                                    {services.map((service) => (
                                        <div
                                            key={service.id}
                                            className="flex items-center justify-between"
                                        >
                                            <div className="flex items-center space-x-2">
                                                <Checkbox
                                                    id={`service-${service.id}`}
                                                    checked={selectedServices.some(
                                                        (s) =>
                                                            s.serviceId ===
                                                            service.id
                                                    )}
                                                    onCheckedChange={(
                                                        checked
                                                    ) =>
                                                        handleServiceToggle(
                                                            service.id,
                                                            checked
                                                        )
                                                    }
                                                />
                                                <label
                                                    htmlFor={`service-${service.id}`}
                                                    className="text-sm font-medium leading-none cursor-pointer"
                                                >
                                                    {service.name}
                                                </label>
                                            </div>
                                            <span className="text-sm text-gray-600">
                                                R$ {service.price?.toFixed(2)}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </TabsContent>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Forma de Pagamento *</Label>
                                <Select
                                    value={formData.paymentMethod}
                                    onValueChange={(value) =>
                                        setFormData({
                                            ...formData,
                                            paymentMethod: value,
                                        })
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="CASH">
                                            Dinheiro
                                        </SelectItem>
                                        <SelectItem value="DEBIT">
                                            Débito
                                        </SelectItem>
                                        <SelectItem value="CREDIT">
                                            Crédito
                                        </SelectItem>
                                        <SelectItem value="PIX">PIX</SelectItem>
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
                        </div>

                        {selectedServices.length > 0 && (
                            <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                                <div>
                                    <p className="text-sm text-gray-600">
                                        Total
                                    </p>
                                    <p className="text-lg font-bold text-gray-900">
                                        R$ {formData.totalAmount?.toFixed(2)}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">
                                        Barbeiro
                                    </p>
                                    <p className="text-lg font-bold text-green-600">
                                        R$ {formData.barberAmount?.toFixed(2)}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">
                                        Barbearia
                                    </p>
                                    <p className="text-lg font-bold text-blue-600">
                                        R$ {formData.shopAmount?.toFixed(2)}
                                    </p>
                                </div>
                            </div>
                        )}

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
                                className="bg-green-600 hover:bg-green-700"
                            >
                                {transactionType === "appointment" &&
                                formData.appointmentId
                                    ? "Registrar e Concluir Agendamento"
                                    : "Registrar Atendimento"}
                            </Button>
                        </DialogFooter>
                    </form>
                </Tabs>
            </DialogContent>
        </Dialog>
    );
}
