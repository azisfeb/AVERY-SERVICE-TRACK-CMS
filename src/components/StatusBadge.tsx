import { UnitStatus } from "@/data/units";
import { Badge } from "@/components/ui/badge";

const statusConfig: Record<UnitStatus, { className: string }> = {
  Normal: { className: "bg-status-normal/10 text-status-normal border-status-normal/30" },
  Warning: { className: "bg-status-warning/10 text-status-warning border-status-warning/30" },
  "Service Due": { className: "bg-status-service-due/10 text-status-service-due border-status-service-due/30" },
  "Service Overdue": { className: "bg-status-service-overdue/10 text-status-service-overdue border-status-service-overdue/30" },
};

const dotColor: Record<UnitStatus, string> = {
  Normal: "bg-status-normal",
  Warning: "bg-status-warning",
  "Service Due": "bg-status-service-due",
  "Service Overdue": "bg-status-service-overdue",
};

export const StatusBadge = ({ status }: { status: UnitStatus }) => (
  <Badge variant="outline" className={`font-medium ${statusConfig[status].className}`}>
    <span className={`w-2 h-2 rounded-full mr-1.5 ${dotColor[status]}`} />
    {status}
  </Badge>
);
