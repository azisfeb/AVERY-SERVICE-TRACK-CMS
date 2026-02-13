import { useState, useMemo } from "react";
import { Search, Filter } from "lucide-react";
import { mockUnits, UnitData, UnitStatus } from "@/data/units";
import { StatusBadge } from "@/components/StatusBadge";
import UnitDetailDialog from "@/components/UnitDetailDialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

const statusOptions: UnitStatus[] = ["Normal", "Warning", "Service Due", "Service Overdue"];

const UnitMonitoring = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [provinsiFilter, setProvinsiFilter] = useState<string>("all");
  const [selectedUnit, setSelectedUnit] = useState<UnitData | null>(null);

  const filtered = useMemo(() => {
    return mockUnits.filter((u) => {
      const matchSearch =
        !search ||
        u.nomorSeri.toLowerCase().includes(search.toLowerCase()) ||
        u.namaUnit.toLowerCase().includes(search.toLowerCase()) ||
        u.namaDinas.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "all" || u.status === statusFilter;
      const matchProvinsi = provinsiFilter === "all" || u.provinsi === provinsiFilter;
      return matchSearch && matchStatus && matchProvinsi;
    });
  }, [search, statusFilter, provinsiFilter]);

  const provinsiList = [...new Set(mockUnits.map((u) => u.provinsi))];

  return (
    <div>
      <div className="mb-1">
        <h1 className="text-2xl font-bold text-foreground">Unit Monitoring</h1>
        <p className="text-sm text-muted-foreground">
          Last Update at 10/02/2026 15:25:00 WIB{" "}
          <button className="text-primary underline font-medium">Update Now</button>
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 my-5">
        <div className="flex items-center gap-2 flex-wrap">
          <Filter size={16} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Filter by:</span>
          <Select value={provinsiFilter} onValueChange={setProvinsiFilter}>
            <SelectTrigger className="w-[150px] h-9 bg-card">
              <SelectValue placeholder="Provinsi" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Provinsi</SelectItem>
              {provinsiList.map((p) => (
                <SelectItem key={p} value={p}>{p}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[160px] h-9 bg-card">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Status</SelectItem>
              {statusOptions.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="sm:ml-auto relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-9 w-full sm:w-64 bg-card"
          />
        </div>
      </div>

      {/* Table */}
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">No.</TableHead>
                <TableHead>Nomor Seri</TableHead>
                <TableHead>Nama Unit</TableHead>
                <TableHead className="hidden md:table-cell">Provinsi</TableHead>
                <TableHead className="hidden lg:table-cell">Nama Dinas</TableHead>
                <TableHead className="hidden lg:table-cell">Nama Gapoktan</TableHead>
                <TableHead className="hidden xl:table-cell">Unit Location</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((unit, idx) => (
                <TableRow key={unit.id} className="cursor-pointer hover:bg-accent/50" onClick={() => setSelectedUnit(unit)}>
                  <TableCell>{idx + 1}</TableCell>
                  <TableCell>
                    <button className="text-primary underline font-medium">{unit.nomorSeri}</button>
                  </TableCell>
                  <TableCell>{unit.namaUnit}</TableCell>
                  <TableCell className="hidden md:table-cell">{unit.provinsi}</TableCell>
                  <TableCell className="hidden lg:table-cell">{unit.namaDinas}</TableCell>
                  <TableCell className="hidden lg:table-cell">{unit.namaGapoktan}</TableCell>
                  <TableCell className="hidden xl:table-cell">
                    <a href="#" className="text-primary underline">{unit.unitLocation}</a>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={unit.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="flex items-center justify-center gap-2 py-4 border-t border-border">
          <Button variant="outline" size="icon" className="h-8 w-8" disabled>‹</Button>
          <Button size="icon" className="h-8 w-8">1</Button>
          <Button variant="outline" size="icon" className="h-8 w-8" disabled>›</Button>
        </div>
        <p className="text-center text-sm text-muted-foreground pb-4">
          Hasil : 1-{filtered.length} dari {filtered.length} data
        </p>
      </Card>

      <UnitDetailDialog unit={selectedUnit} open={!!selectedUnit} onClose={() => setSelectedUnit(null)} />
    </div>
  );
};

export default UnitMonitoring;
