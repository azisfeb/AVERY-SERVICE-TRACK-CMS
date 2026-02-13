import { Card, CardContent } from "@/components/ui/card";
import { MonitorCog, Bell, Wrench, AlertTriangle } from "lucide-react";

const stats = [
  { label: "Total Unit", value: "128", icon: MonitorCog, color: "text-primary" },
  { label: "Normal", value: "96", icon: MonitorCog, color: "text-status-normal" },
  { label: "Warning", value: "18", icon: AlertTriangle, color: "text-status-warning" },
  { label: "Service Due", value: "10", icon: Wrench, color: "text-status-service-due" },
  { label: "Service Overdue", value: "4", icon: Wrench, color: "text-status-service-overdue" },
  { label: "Notifications", value: "7", icon: Bell, color: "text-primary" },
];

const Dashboard = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground mb-1">Dashboard</h1>
      <p className="text-muted-foreground mb-6">Ringkasan status unit dan layanan</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="hover:shadow-md transition-shadow">
            <CardContent className="flex items-center gap-4 p-5">
              <div className={`p-3 rounded-lg bg-secondary ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
