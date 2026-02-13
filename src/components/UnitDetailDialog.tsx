import { UnitData } from "@/data/units";
import { StatusBadge } from "@/components/StatusBadge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

interface Props {
  unit: UnitData | null;
  open: boolean;
  onClose: () => void;
}

const InfoRow = ({ label, value, isLink }: { label: string; value: string; isLink?: boolean }) => (
  <div className="flex gap-2">
    <span className="text-muted-foreground text-sm min-w-[120px]">{label}</span>
    {isLink ? (
      <a href="#" className="text-sm text-primary underline">{value}</a>
    ) : (
      <span className="text-sm text-foreground">{value}</span>
    )}
  </div>
);

const UnitDetailDialog = ({ unit, open, onClose }: Props) => {
  if (!unit) return null;

  const progressColor =
    unit.servicePercentage >= 100 ? "bg-status-service-overdue" :
    unit.servicePercentage >= 80 ? "bg-status-warning" :
    "bg-status-normal";

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">Detail Unit</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column - Unit info */}
          <div className="lg:col-span-2 space-y-6">
            <section className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-3">Informasi Unit</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <InfoRow label="Nama Unit" value={unit.namaUnit} />
                <InfoRow label="No. Mesin" value={unit.noMesin} />
                <InfoRow label="Tipe Unit" value={unit.tipeUnit} />
                <InfoRow label="Tipe GPS" value={unit.tipeGPS} />
                <InfoRow label="No. Seri" value={unit.nomorSeri} />
                <InfoRow label="No. GPS" value={unit.noGPS} />
                <InfoRow label="No. Rangka" value={unit.noRangka} />
                <InfoRow label="Location" value={unit.location} isLink />
              </div>
            </section>

            <section className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-3">Dinas</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <InfoRow label="Nama Dinas" value={unit.namaDinas} />
                <InfoRow label="PIC Dinas" value={unit.picDinas} />
                <InfoRow label="Provinsi" value={unit.provinsi} />
                <InfoRow label="Contact PIC" value={unit.contactPIC} />
                <InfoRow label="Kab/Kota" value={unit.kabKota} />
                <InfoRow label="Alamat" value={unit.alamat} />
              </div>
            </section>

            <section className="border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-3">Gapoktan</h3>
              <div className="space-y-2">
                <InfoRow label="Nama" value={unit.namaDinas} />
                <InfoRow label="PIC" value={unit.picGapoktan} />
                <InfoRow label="Contact PIC" value={unit.contactGapoktan} />
              </div>
            </section>
          </div>

          {/* Right column - Service Status */}
          <div className="space-y-6">
            <section>
              <h3 className="font-semibold text-foreground mb-3">Service Status</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <Progress value={Math.min(unit.servicePercentage, 100)} className="h-3" />
                  </div>
                  <span className="text-sm font-medium">{unit.servicePercentage}%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Status</span>
                  <StatusBadge status={unit.status} />
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Hour Meter</span>
                  <span className="font-medium">{unit.totalHourMeter} hours</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Hours Since Last Service</span>
                  <span className="font-medium">{unit.hoursSinceLastService} hours</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Next Service</span>
                  <span className="font-medium">{unit.nextService} hour meter</span>
                </div>
              </div>
            </section>

            <Separator />

            <section>
              <h3 className="font-semibold text-foreground mb-3">Service History</h3>
              <div className="space-y-3">
                {unit.serviceHistory.map((s, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-muted-foreground mt-1.5 shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{s.name}</p>
                      <p className="text-xs text-muted-foreground">Hour Meter: {s.hourMeter}</p>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">{s.date}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default UnitDetailDialog;
