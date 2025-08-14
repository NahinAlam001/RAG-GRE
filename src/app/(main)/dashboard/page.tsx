
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import PerformanceChart from "@/components/dashboard/performance-chart";
import PerformanceSummary from "@/components/dashboard/performance-summary";
import { mockPerformanceData } from "@/lib/mock-data";

export default function DashboardPage() {
    return (
        <div className="p-6 space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Performance Dashboard</h1>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Performance by Topic</CardTitle>
                        <CardDescription>Your quiz scores across different quant topics.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <PerformanceChart data={mockPerformanceData} />
                    </CardContent>
                </Card>
                <PerformanceSummary />
            </div>
        </div>
    )
}
