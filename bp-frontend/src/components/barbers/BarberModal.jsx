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
import { Switch } from "@/components/ui/switch";

export default function BarberModal({ barber, onSave, onClose }) {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        specialty: "",
        commissionPercentage: 50,
        isActive: true,
    });

    useEffect(() => {
        if (barber) {
            setFormData(barber);
        }
    }, [barber]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <Dialog open={true} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        {barber ? "Editar Barbeiro" : "Novo Barbeiro"}
                    </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label>Nome *</Label>
                        <Input
                            value={formData.name}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    name: e.target.value,
                                })
                            }
                            placeholder="Nome completo"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>Telefone *</Label>
                        <Input
                            value={formData.phone}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    phone: e.target.value,
                                })
                            }
                            placeholder="(00) 00000-0000"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>Especialidade</Label>
                        <Input
                            value={formData.specialty}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    specialty: e.target.value,
                                })
                            }
                            placeholder="Ex: Cortes modernos, Barba..."
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>Comissão (%)</Label>
                        <Input
                            type="number"
                            min="0"
                            max="100"
                            value={formData.commissionPercentage}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    commissionPercentage: parseFloat(
                                        e.target.value
                                    ),
                                })
                            }
                        />
                    </div>

                    <div className="flex items-center justify-between">
                        <Label>Barbeiro Ativo</Label>
                        <Switch
                            checked={formData.isActive}
                            onCheckedChange={(checked) =>
                                setFormData({ ...formData, isActive: checked })
                            }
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
                            className="bg-orange-600 hover:bg-orange-700"
                        >
                            Salvar
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
