import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Send,
  FileDown,
  Plus,
  Eye,
  Edit,
  Trash2,
  Search,
  Filter,
  Download,
  RefreshCw,
  Upload,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Patient {
  id: string;
  name: string;
  facility: string;
  tbType: string;
  stage: string;
  adherence: number;
  outcome: string;
  phone?: string;
  address?: string;
  startDate?: string;
  notes?: string;
}

const initialPatients: Patient[] = [
  {
    id: "TB-001",
    name: "Ahmad Rizki",
    facility: "RS Jakarta Utara",
    tbType: "Pulmonary",
    stage: "Intensive Phase",
    adherence: 87,
    outcome: "On Track",
    phone: "+62 812-3456-7890",
    address: "Jakarta Utara",
    startDate: "2024-01-15",
    notes: "Patient responding well to treatment",
  },
  {
    id: "TB-002",
    name: "Siti Nurhaliza",
    facility: "Puskesmas Surabaya",
    tbType: "MDR-TB",
    stage: "Continuation",
    adherence: 62,
    outcome: "At Risk",
    phone: "+62 813-4567-8901",
    address: "Surabaya",
    startDate: "2023-11-20",
    notes: "Needs closer monitoring for adherence",
  },
  {
    id: "TB-003",
    name: "Budi Santoso",
    facility: "RS Bandung Pusat",
    tbType: "Pulmonary",
    stage: "Intensive Phase",
    adherence: 94,
    outcome: "On Track",
    phone: "+62 814-5678-9012",
    address: "Bandung",
    startDate: "2024-02-01",
    notes: "Excellent adherence",
  },
  {
    id: "TB-004",
    name: "Dewi Kusuma",
    facility: "RS Medan",
    tbType: "Extra-pulmonary",
    stage: "Follow-up",
    adherence: 78,
    outcome: "Monitor",
    phone: "+62 815-6789-0123",
    address: "Medan",
    startDate: "2023-12-10",
    notes: "Regular check-ups recommended",
  },
  {
    id: "TB-005",
    name: "Eko Prasetyo",
    facility: "Puskesmas Makassar",
    tbType: "Pulmonary",
    stage: "Continuation",
    adherence: 91,
    outcome: "On Track",
    phone: "+62 816-7890-1234",
    address: "Makassar",
    startDate: "2024-01-05",
    notes: "Progressing as expected",
  },
];

const getAdherenceBadge = (adherence: number) => {
  if (adherence >= 85) return "bg-success text-success-foreground";
  if (adherence >= 70) return "bg-warning text-warning-foreground";
  return "bg-destructive text-destructive-foreground";
};

const getOutcomeBadge = (outcome: string) => {
  switch (outcome) {
    case "On Track":
      return "default";
    case "At Risk":
      return "destructive";
    case "Monitor":
      return "secondary";
    default:
      return "outline";
  }
};

export default function CaseManagement() {
  const { toast } = useToast();
  const [patients, setPatients] = useState<Patient[]>(initialPatients);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterOutcome, setFilterOutcome] = useState<string>("all");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [newPatient, setNewPatient] = useState<Partial<Patient>>({
    name: "",
    facility: "",
    tbType: "Pulmonary",
    stage: "Intensive Phase",
    adherence: 100,
    outcome: "On Track",
    phone: "",
    address: "",
    startDate: new Date().toISOString().split("T")[0],
    notes: "",
  });

  // Filter patients based on search and outcome
  const filteredPatients = patients.filter((patient) => {
    const matchesSearch =
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.facility.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesOutcome =
      filterOutcome === "all" || patient.outcome === filterOutcome;

    return matchesSearch && matchesOutcome;
  });

  // Generate new patient ID
  const generatePatientId = () => {
    const maxId = Math.max(
      ...patients.map((p) => parseInt(p.id.split("-")[1])),
      0
    );
    return `TB-${String(maxId + 1).padStart(3, "0")}`;
  };

  // CRUD Operations
  const handleAddPatient = () => {
    if (!newPatient.name || !newPatient.facility) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    const patient: Patient = {
      id: generatePatientId(),
      name: newPatient.name!,
      facility: newPatient.facility!,
      tbType: newPatient.tbType || "Pulmonary",
      stage: newPatient.stage || "Intensive Phase",
      adherence: newPatient.adherence || 100,
      outcome: newPatient.outcome || "On Track",
      phone: newPatient.phone,
      address: newPatient.address,
      startDate: newPatient.startDate,
      notes: newPatient.notes,
    };

    setPatients([...patients, patient]);
    setShowAddDialog(false);
    setNewPatient({
      name: "",
      facility: "",
      tbType: "Pulmonary",
      stage: "Intensive Phase",
      adherence: 100,
      outcome: "On Track",
      phone: "",
      address: "",
      startDate: new Date().toISOString().split("T")[0],
      notes: "",
    });

    toast({
      title: "Patient Added",
      description: `${patient.name} has been added successfully`,
    });
  };

  const handleUpdatePatient = () => {
    if (!selectedPatient) return;

    setPatients(
      patients.map((p) =>
        p.id === selectedPatient.id ? selectedPatient : p
      )
    );
    setShowEditDialog(false);

    toast({
      title: "Patient Updated",
      description: `${selectedPatient.name}'s information has been updated`,
    });
  };

  const handleDeletePatient = (patientId: string) => {
    const patient = patients.find((p) => p.id === patientId);
    setPatients(patients.filter((p) => p.id !== patientId));

    toast({
      title: "Patient Removed",
      description: `${patient?.name} has been removed from the system`,
      variant: "destructive",
    });
  };

  const handleViewPatient = (patient: Patient) => {
    setSelectedPatient(patient);
    setShowViewDialog(true);
  };

  const handleEditPatient = (patient: Patient) => {
    setSelectedPatient({ ...patient });
    setShowEditDialog(true);
  };

  const handleSendReminder = (patient: Patient) => {
    toast({
      title: "Reminder Sent",
      description: `Medication reminder sent to ${patient.name}`,
    });
  };

  // Export functions
  const handleExportCSV = () => {
    const headers = [
      "Patient ID",
      "Name",
      "Facility",
      "TB Type",
      "Stage",
      "Adherence",
      "Outcome",
      "Phone",
      "Address",
      "Start Date",
    ];
    const csvContent = [
      headers.join(","),
      ...filteredPatients.map((p) =>
        [
          p.id,
          p.name,
          p.facility,
          p.tbType,
          p.stage,
          p.adherence,
          p.outcome,
          p.phone || "",
          p.address || "",
          p.startDate || "",
        ].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `TB_Cases_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();

    toast({
      title: "CSV Exported",
      description: "Patient data has been exported successfully",
    });
  };

  const handleExportSATUSEHAT = () => {
    toast({
      title: "Exporting to SATUSEHAT",
      description: "Patient data is being synchronized with SATUSEHAT system...",
    });

    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Export Successful",
        description: `${filteredPatients.length} patient records synced with SATUSEHAT`,
      });
    }, 2000);
  };

  const stats = {
    total: patients.length,
    onTrack: patients.filter((p) => p.outcome === "On Track").length,
    atRisk: patients.filter((p) => p.outcome === "At Risk").length,
    avgAdherence: Math.round(
      patients.reduce((sum, p) => sum + p.adherence, 0) / patients.length
    ),
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Case Management
          </h1>
          <p className="mt-1 text-muted-foreground">
            Patient tracking and treatment monitoring
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="gap-2"
            onClick={handleExportCSV}
          >
            <FileDown className="h-4 w-4" />
            Export CSV
          </Button>
          <Button
            className="gap-2 bg-primary hover:bg-primary/90"
            onClick={handleExportSATUSEHAT}
          >
            <Upload className="h-4 w-4" />
            Export to SATUSEHAT
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="p-4">
          <div className="text-sm text-muted-foreground">Total Patients</div>
          <div className="text-2xl font-bold">{stats.total}</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-muted-foreground">On Track</div>
          <div className="text-2xl font-bold text-success">{stats.onTrack}</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-muted-foreground">At Risk</div>
          <div className="text-2xl font-bold text-destructive">
            {stats.atRisk}
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-muted-foreground">Avg Adherence</div>
          <div className="text-2xl font-bold">{stats.avgAdherence}%</div>
        </Card>
      </div>

      {/* Filters and Actions */}
      <Card className="p-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-1 gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search patients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={filterOutcome} onValueChange={setFilterOutcome}>
              <SelectTrigger className="w-[180px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Outcomes</SelectItem>
                <SelectItem value="On Track">On Track</SelectItem>
                <SelectItem value="At Risk">At Risk</SelectItem>
                <SelectItem value="Monitor">Monitor</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button
            onClick={() => setShowAddDialog(true)}
            className="gap-2 bg-primary"
          >
            <Plus className="h-4 w-4" />
            Add Patient
          </Button>
        </div>
      </Card>

      {/* Table */}
      <Card className="shadow-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Patient ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Facility</TableHead>
              <TableHead>TB Type</TableHead>
              <TableHead>Stage</TableHead>
              <TableHead>Adherence</TableHead>
              <TableHead>Outcome</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPatients.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8">
                  <p className="text-muted-foreground">No patients found</p>
                </TableCell>
              </TableRow>
            ) : (
              filteredPatients.map((patient) => (
                <TableRow key={patient.id}>
                  <TableCell className="font-medium">{patient.id}</TableCell>
                  <TableCell>{patient.name}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {patient.facility}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{patient.tbType}</Badge>
                  </TableCell>
                  <TableCell className="text-sm">{patient.stage}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Badge className={getAdherenceBadge(patient.adherence)}>
                        {patient.adherence}%
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getOutcomeBadge(patient.outcome)}>
                      {patient.outcome}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleSendReminder(patient)}
                        title="Send Reminder"
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleViewPatient(patient)}
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleEditPatient(patient)}
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDeletePatient(patient.id)}
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Add Patient Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Patient</DialogTitle>
            <DialogDescription>
              Register a new TB patient in the system
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={newPatient.name}
                  onChange={(e) =>
                    setNewPatient({ ...newPatient, name: e.target.value })
                  }
                  placeholder="Patient name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="facility">Facility *</Label>
                <Input
                  id="facility"
                  value={newPatient.facility}
                  onChange={(e) =>
                    setNewPatient({ ...newPatient, facility: e.target.value })
                  }
                  placeholder="Hospital/Puskesmas"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="tbType">TB Type</Label>
                <Select
                  value={newPatient.tbType}
                  onValueChange={(value) =>
                    setNewPatient({ ...newPatient, tbType: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pulmonary">Pulmonary</SelectItem>
                    <SelectItem value="Extra-pulmonary">
                      Extra-pulmonary
                    </SelectItem>
                    <SelectItem value="MDR-TB">MDR-TB</SelectItem>
                    <SelectItem value="XDR-TB">XDR-TB</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="stage">Treatment Stage</Label>
                <Select
                  value={newPatient.stage}
                  onValueChange={(value) =>
                    setNewPatient({ ...newPatient, stage: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Intensive Phase">
                      Intensive Phase
                    </SelectItem>
                    <SelectItem value="Continuation">Continuation</SelectItem>
                    <SelectItem value="Follow-up">Follow-up</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={newPatient.phone}
                  onChange={(e) =>
                    setNewPatient({ ...newPatient, phone: e.target.value })
                  }
                  placeholder="+62 xxx-xxxx-xxxx"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="startDate">Treatment Start Date</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={newPatient.startDate}
                  onChange={(e) =>
                    setNewPatient({ ...newPatient, startDate: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                value={newPatient.address}
                onChange={(e) =>
                  setNewPatient({ ...newPatient, address: e.target.value })
                }
                placeholder="Patient address"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                value={newPatient.notes}
                onChange={(e) =>
                  setNewPatient({ ...newPatient, notes: e.target.value })
                }
                placeholder="Additional notes..."
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowAddDialog(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleAddPatient}>Add Patient</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Patient Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Patient Details</DialogTitle>
            <DialogDescription>
              {selectedPatient?.id} - {selectedPatient?.name}
            </DialogDescription>
          </DialogHeader>
          {selectedPatient && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Patient ID</Label>
                  <p className="text-lg font-semibold">{selectedPatient.id}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Full Name</Label>
                  <p className="text-lg font-semibold">
                    {selectedPatient.name}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Facility</Label>
                  <p>{selectedPatient.facility}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">TB Type</Label>
                  <p>{selectedPatient.tbType}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Stage</Label>
                  <p>{selectedPatient.stage}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Start Date</Label>
                  <p>{selectedPatient.startDate || "-"}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Adherence</Label>
                  <Badge className={getAdherenceBadge(selectedPatient.adherence)}>
                    {selectedPatient.adherence}%
                  </Badge>
                </div>
                <div>
                  <Label className="text-muted-foreground">Outcome</Label>
                  <Badge variant={getOutcomeBadge(selectedPatient.outcome)}>
                    {selectedPatient.outcome}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Phone</Label>
                  <p>{selectedPatient.phone || "-"}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Address</Label>
                  <p>{selectedPatient.address || "-"}</p>
                </div>
              </div>

              {selectedPatient.notes && (
                <div>
                  <Label className="text-muted-foreground">Notes</Label>
                  <p className="text-sm">{selectedPatient.notes}</p>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setShowViewDialog(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Patient Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Patient</DialogTitle>
            <DialogDescription>
              Update patient information and treatment status
            </DialogDescription>
          </DialogHeader>
          {selectedPatient && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input
                    value={selectedPatient.name}
                    onChange={(e) =>
                      setSelectedPatient({
                        ...selectedPatient,
                        name: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Facility</Label>
                  <Input
                    value={selectedPatient.facility}
                    onChange={(e) =>
                      setSelectedPatient({
                        ...selectedPatient,
                        facility: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>TB Type</Label>
                  <Select
                    value={selectedPatient.tbType}
                    onValueChange={(value) =>
                      setSelectedPatient({ ...selectedPatient, tbType: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pulmonary">Pulmonary</SelectItem>
                      <SelectItem value="Extra-pulmonary">
                        Extra-pulmonary
                      </SelectItem>
                      <SelectItem value="MDR-TB">MDR-TB</SelectItem>
                      <SelectItem value="XDR-TB">XDR-TB</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Treatment Stage</Label>
                  <Select
                    value={selectedPatient.stage}
                    onValueChange={(value) =>
                      setSelectedPatient({ ...selectedPatient, stage: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Intensive Phase">
                        Intensive Phase
                      </SelectItem>
                      <SelectItem value="Continuation">Continuation</SelectItem>
                      <SelectItem value="Follow-up">Follow-up</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Adherence (%)</Label>
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    value={selectedPatient.adherence}
                    onChange={(e) =>
                      setSelectedPatient({
                        ...selectedPatient,
                        adherence: parseInt(e.target.value),
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Outcome</Label>
                  <Select
                    value={selectedPatient.outcome}
                    onValueChange={(value) =>
                      setSelectedPatient({ ...selectedPatient, outcome: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="On Track">On Track</SelectItem>
                      <SelectItem value="At Risk">At Risk</SelectItem>
                      <SelectItem value="Monitor">Monitor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Phone Number</Label>
                  <Input
                    value={selectedPatient.phone}
                    onChange={(e) =>
                      setSelectedPatient({
                        ...selectedPatient,
                        phone: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Input
                    type="date"
                    value={selectedPatient.startDate}
                    onChange={(e) =>
                      setSelectedPatient({
                        ...selectedPatient,
                        startDate: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Address</Label>
                <Input
                  value={selectedPatient.address}
                  onChange={(e) =>
                    setSelectedPatient({
                      ...selectedPatient,
                      address: e.target.value,
                    })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Notes</Label>
                <Textarea
                  value={selectedPatient.notes}
                  onChange={(e) =>
                    setSelectedPatient({
                      ...selectedPatient,
                      notes: e.target.value,
                    })
                  }
                  rows={3}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowEditDialog(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleUpdatePatient}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
