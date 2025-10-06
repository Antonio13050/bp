import React from "react";
import { Card, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function StatsCard({
    title,
    value,
    icon: Icon,
    bgColor,
    loading,
}) {
    return (
        <Card className="relative overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow">
            <div
                className={`absolute top-0 right-0 w-32 h-32 transform translate-x-8 -translate-y-8 ${bgColor} rounded-full opacity-10`}
            />
            <CardHeader className="p-6">
                <div className="flex justify-between items-start">
                    <div className="flex-1">
                        <p className="text-sm font-medium text-gray-500 mb-1">
                            {title}
                        </p>
                        {loading ? (
                            <Skeleton className="h-8 w-24" />
                        ) : (
                            <p className="text-3xl font-bold text-gray-900">
                                {value}
                            </p>
                        )}
                    </div>
                    <div className={`p-3 rounded-xl ${bgColor} bg-opacity-10`}>
                        <Icon
                            className={`w-6 h-6 ${bgColor.replace(
                                "bg-",
                                "text-"
                            )}`}
                        />
                    </div>
                </div>
            </CardHeader>
        </Card>
    );
}
