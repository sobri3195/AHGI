import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Settings as SettingsIcon,
  User,
  Bell,
  Shield,
  Globe,
  Database,
  Key,
  Mail,
  Phone,
  MapPin,
  Building,
  Save,
  Lock,
  Trash2,
  Plus,
  Edit,
  AlertTriangle,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  role: string;
  organization: string;
  location: string;
  bio: string;
}

interface NotificationSettings {
  emailNotifications: boolean;
  smsNotifications: boolean;
  pushNotifications: boolean;
  patientAlerts: boolean;
  deviceAlerts: boolean;
  systemUpdates: boolean;
  weeklyReports: boolean;
}

interface SecuritySettings {
  twoFactorAuth: boolean;
  sessionTimeout: number;
  ipWhitelist: string[];
  apiAccess: boolean;
}

interface APIKey {
  id: string;
  name: string;
  key: string;
  created: Date;
  lastUsed: Date | null;
  status: "active" | "revoked";
}

export default function Settings() {
  const [activeTab, setActiveTab] = useState("profile");

  // Profile state
  const [profile, setProfile] = useState<UserProfile>({
    name: "Dr. Ahmad Rizki",
    email: "ahmad.rizki@ahgi.id",
    phone: "+6281234567890",
    role: "System Administrator",
    organization: "AHGI - Jakarta",
    location: "Jakarta, Indonesia",
    bio: "Healthcare IT specialist focused on TB care innovation",
  });

  // Notification settings
  const [notifications, setNotifications] = useState<NotificationSettings>({
    emailNotifications: true,
    smsNotifications: true,
    pushNotifications: true,
    patientAlerts: true,
    deviceAlerts: true,
    systemUpdates: false,
    weeklyReports: true,
  });

  // Security settings
  const [security, setSecurity] = useState<SecuritySettings>({
    twoFactorAuth: true,
    sessionTimeout: 30,
    ipWhitelist: ["192.168.1.1", "10.0.0.1"],
    apiAccess: true,
  });

  // API Keys
  const [apiKeys, setApiKeys] = useState<APIKey[]>([
    {
      id: "key-001",
      name: "Production API",
      key: "ahgi_prod_***********************xyz",
      created: new Date(2024, 0, 15),
      lastUsed: new Date(Date.now() - 1000 * 60 * 30),
      status: "active",
    },
    {
      id: "key-002",
      name: "Development API",
      key: "ahgi_dev_************************abc",
      created: new Date(2024, 1, 20),
      lastUsed: new Date(Date.now() - 1000 * 60 * 60 * 2),
      status: "active",
    },
  ]);

  // Dialog states
  const [showPasswordDialog, setShowPasswordDialog] = useState(false);
  const [showAPIKeyDialog, setShowAPIKeyDialog] = useState(false);
  const [showIPDialog, setShowIPDialog] = useState(false);
  const [showDeleteAccountDialog, setShowDeleteAccountDialog] = useState(false);

  // Form states
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [newAPIKey, setNewAPIKey] = useState({
    name: "",
    environment: "production",
  });

  const [newIP, setNewIP] = useState("");

  // Handlers
  const handleSaveProfile = () => {
    toast({
      title: "Profile Updated",
      description: "Your profile has been saved successfully.",
    });
  };

  const handleSaveNotifications = () => {
    toast({
      title: "Notifications Updated",
      description: "Your notification preferences have been saved.",
    });
  };

  const handleChangePassword = () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast({
        title: "Error",
        description: "Passwords do not match.",
        variant: "destructive",
      });
      return;
    }

    if (passwordForm.newPassword.length < 8) {
      toast({
        title: "Error",
        description: "Password must be at least 8 characters.",
        variant: "destructive",
      });
      return;
    }

    setShowPasswordDialog(false);
    setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });

    toast({
      title: "Password Changed",
      description: "Your password has been updated successfully.",
    });
  };

  const handleToggle2FA = () => {
    setSecurity({ ...security, twoFactorAuth: !security.twoFactorAuth });
    toast({
      title: security.twoFactorAuth ? "2FA Disabled" : "2FA Enabled",
      description: security.twoFactorAuth
        ? "Two-factor authentication has been disabled."
        : "Two-factor authentication has been enabled.",
    });
  };

  const handleGenerateAPIKey = () => {
    if (!newAPIKey.name) {
      toast({
        title: "Error",
        description: "API key name is required.",
        variant: "destructive",
      });
      return;
    }

    const key: APIKey = {
      id: `key-${Date.now()}`,
      name: newAPIKey.name,
      key: `ahgi_${newAPIKey.environment}_${Math.random().toString(36).substring(2, 15)}`,
      created: new Date(),
      lastUsed: null,
      status: "active",
    };

    setApiKeys([...apiKeys, key]);
    setShowAPIKeyDialog(false);
    setNewAPIKey({ name: "", environment: "production" });

    toast({
      title: "API Key Generated",
      description: "New API key has been created. Copy it now, it won't be shown again.",
    });
  };

  const handleRevokeAPIKey = (keyId: string) => {
    setApiKeys(apiKeys.map(k => (k.id === keyId ? { ...k, status: "revoked" as const } : k)));
    toast({
      title: "API Key Revoked",
      description: "The API key has been revoked and can no longer be used.",
      variant: "destructive",
    });
  };

  const handleDeleteAPIKey = (keyId: string) => {
    setApiKeys(apiKeys.filter(k => k.id !== keyId));
    toast({
      title: "API Key Deleted",
      description: "The API key has been permanently deleted.",
      variant: "destructive",
    });
  };

  const handleAddIP = () => {
    if (!newIP) {
      toast({
        title: "Error",
        description: "IP address is required.",
        variant: "destructive",
      });
      return;
    }

    // Simple IP validation
    const ipPattern = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (!ipPattern.test(newIP)) {
      toast({
        title: "Error",
        description: "Invalid IP address format.",
        variant: "destructive",
      });
      return;
    }

    setSecurity({ ...security, ipWhitelist: [...security.ipWhitelist, newIP] });
    setShowIPDialog(false);
    setNewIP("");

    toast({
      title: "IP Added",
      description: `${newIP} has been added to the whitelist.`,
    });
  };

  const handleRemoveIP = (ip: string) => {
    setSecurity({
      ...security,
      ipWhitelist: security.ipWhitelist.filter(i => i !== ip),
    });

    toast({
      title: "IP Removed",
      description: `${ip} has been removed from the whitelist.`,
      variant: "destructive",
    });
  };

  const handleExportData = () => {
    toast({
      title: "Export Started",
      description: "Your data export is being prepared...",
    });

    setTimeout(() => {
      toast({
        title: "Export Complete",
        description: "Your data has been exported successfully.",
      });
    }, 2000);
  };

  const handleDeleteAccount = () => {
    toast({
      title: "Account Deletion",
      description: "This is a demo. Account deletion would be processed here.",
      variant: "destructive",
    });
    setShowDeleteAccountDialog(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="mt-1 text-muted-foreground">
            Manage your account, preferences, and security settings
          </p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="profile" className="gap-2">
            <User className="h-4 w-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2">
            <Bell className="h-4 w-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-2">
            <Shield className="h-4 w-4" />
            Security
          </TabsTrigger>
          <TabsTrigger value="api" className="gap-2">
            <Key className="h-4 w-4" />
            API Keys
          </TabsTrigger>
          <TabsTrigger value="advanced" className="gap-2">
            <Database className="h-4 w-4" />
            Advanced
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-4">
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold">Personal Information</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="name"
                    className="pl-10"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    className="pl-10"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="phone"
                    className="pl-10"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Select
                  value={profile.role}
                  onValueChange={(value) => setProfile({ ...profile, role: value })}
                >
                  <SelectTrigger id="role">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="System Administrator">System Administrator</SelectItem>
                    <SelectItem value="Healthcare Provider">Healthcare Provider</SelectItem>
                    <SelectItem value="Data Analyst">Data Analyst</SelectItem>
                    <SelectItem value="Support Staff">Support Staff</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="organization">Organization</Label>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="organization"
                    className="pl-10"
                    value={profile.organization}
                    onChange={(e) => setProfile({ ...profile, organization: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="location"
                    className="pl-10"
                    value={profile.location}
                    onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                  />
                </div>
              </div>

              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  rows={3}
                  value={profile.bio}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowPasswordDialog(true)}>
                <Lock className="mr-2 h-4 w-4" />
                Change Password
              </Button>
              <Button onClick={handleSaveProfile}>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </div>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-4">
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold">Notification Preferences</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="mb-3 font-medium">Channels</h4>
                <div className="space-y-3">
                  {[
                    { key: "emailNotifications", label: "Email Notifications", icon: Mail },
                    { key: "smsNotifications", label: "SMS Notifications", icon: Phone },
                    { key: "pushNotifications", label: "Push Notifications", icon: Bell },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between rounded-lg border p-4">
                      <div className="flex items-center gap-3">
                        <item.icon className="h-5 w-5 text-muted-foreground" />
                        <Label htmlFor={item.key} className="cursor-pointer">
                          {item.label}
                        </Label>
                      </div>
                      <Switch
                        id={item.key}
                        checked={notifications[item.key as keyof NotificationSettings] as boolean}
                        onCheckedChange={(checked) =>
                          setNotifications({ ...notifications, [item.key]: checked })
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-3 font-medium">Alert Types</h4>
                <div className="space-y-3">
                  {[
                    { key: "patientAlerts", label: "Patient Alerts" },
                    { key: "deviceAlerts", label: "IoT Device Alerts" },
                    { key: "systemUpdates", label: "System Updates" },
                    { key: "weeklyReports", label: "Weekly Reports" },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between rounded-lg border p-4">
                      <Label htmlFor={item.key} className="cursor-pointer">
                        {item.label}
                      </Label>
                      <Switch
                        id={item.key}
                        checked={notifications[item.key as keyof NotificationSettings] as boolean}
                        onCheckedChange={(checked) =>
                          setNotifications({ ...notifications, [item.key]: checked })
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <Button onClick={handleSaveNotifications}>
                <Save className="mr-2 h-4 w-4" />
                Save Preferences
              </Button>
            </div>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-4">
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold">Security Settings</h3>
            
            <div className="space-y-6">
              {/* Two-Factor Authentication */}
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <p className="font-medium">Two-Factor Authentication</p>
                  <p className="text-sm text-muted-foreground">
                    Add an extra layer of security to your account
                  </p>
                </div>
                <Switch
                  checked={security.twoFactorAuth}
                  onCheckedChange={handleToggle2FA}
                />
              </div>

              {/* Session Timeout */}
              <div className="space-y-2">
                <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                <Select
                  value={security.sessionTimeout.toString()}
                  onValueChange={(value) =>
                    setSecurity({ ...security, sessionTimeout: parseInt(value) })
                  }
                >
                  <SelectTrigger id="sessionTimeout">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15 minutes</SelectItem>
                    <SelectItem value="30">30 minutes</SelectItem>
                    <SelectItem value="60">1 hour</SelectItem>
                    <SelectItem value="120">2 hours</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* IP Whitelist */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>IP Whitelist</Label>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowIPDialog(true)}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add IP
                  </Button>
                </div>
                <div className="space-y-2">
                  {security.ipWhitelist.map((ip, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between rounded-lg border p-3"
                    >
                      <code className="text-sm">{ip}</code>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveIP(ip)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* API Keys Tab */}
        <TabsContent value="api" className="space-y-4">
          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold">API Keys</h3>
              <Button onClick={() => setShowAPIKeyDialog(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Generate New Key
              </Button>
            </div>

            <div className="space-y-3">
              {apiKeys.map((key) => (
                <div
                  key={key.id}
                  className="flex items-center justify-between rounded-lg border p-4"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">{key.name}</p>
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs ${
                          key.status === "active"
                            ? "bg-success/10 text-success"
                            : "bg-destructive/10 text-destructive"
                        }`}
                      >
                        {key.status}
                      </span>
                    </div>
                    <code className="text-sm text-muted-foreground">{key.key}</code>
                    <p className="text-xs text-muted-foreground mt-1">
                      Created: {key.created.toLocaleDateString()} •{" "}
                      Last used:{" "}
                      {key.lastUsed
                        ? key.lastUsed.toLocaleString()
                        : "Never"}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {key.status === "active" && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleRevokeAPIKey(key.id)}
                      >
                        Revoke
                      </Button>
                    )}
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDeleteAPIKey(key.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Advanced Tab */}
        <TabsContent value="advanced" className="space-y-4">
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold">Data Management</h3>
            <div className="space-y-4">
              <div className="rounded-lg border p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium">Export Data</p>
                    <p className="text-sm text-muted-foreground">
                      Download all your data in JSON format
                    </p>
                  </div>
                  <Button variant="outline" onClick={handleExportData}>
                    <Database className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                </div>
              </div>

              <div className="rounded-lg border border-destructive/50 bg-destructive/5 p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-destructive">
                      <AlertTriangle className="h-5 w-5" />
                      <p className="font-medium">Delete Account</p>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      Permanently delete your account and all associated data
                    </p>
                  </div>
                  <Button
                    variant="destructive"
                    onClick={() => setShowDeleteAccountDialog(true)}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Change Password Dialog */}
      <Dialog open={showPasswordDialog} onOpenChange={setShowPasswordDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Change Password</DialogTitle>
            <DialogDescription>
              Update your password to keep your account secure
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="currentPassword">Current Password</Label>
              <Input
                id="currentPassword"
                type="password"
                value={passwordForm.currentPassword}
                onChange={(e) =>
                  setPasswordForm({ ...passwordForm, currentPassword: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="newPassword">New Password</Label>
              <Input
                id="newPassword"
                type="password"
                value={passwordForm.newPassword}
                onChange={(e) =>
                  setPasswordForm({ ...passwordForm, newPassword: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm New Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={passwordForm.confirmPassword}
                onChange={(e) =>
                  setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowPasswordDialog(false);
                setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleChangePassword}>Change Password</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Generate API Key Dialog */}
      <Dialog open={showAPIKeyDialog} onOpenChange={setShowAPIKeyDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Generate API Key</DialogTitle>
            <DialogDescription>
              Create a new API key for programmatic access
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="keyName">Key Name</Label>
              <Input
                id="keyName"
                placeholder="e.g., Mobile App API"
                value={newAPIKey.name}
                onChange={(e) => setNewAPIKey({ ...newAPIKey, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="environment">Environment</Label>
              <Select
                value={newAPIKey.environment}
                onValueChange={(value) => setNewAPIKey({ ...newAPIKey, environment: value })}
              >
                <SelectTrigger id="environment">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="production">Production</SelectItem>
                  <SelectItem value="development">Development</SelectItem>
                  <SelectItem value="staging">Staging</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowAPIKeyDialog(false);
                setNewAPIKey({ name: "", environment: "production" });
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleGenerateAPIKey}>Generate Key</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add IP Dialog */}
      <Dialog open={showIPDialog} onOpenChange={setShowIPDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add IP to Whitelist</DialogTitle>
            <DialogDescription>
              Add an IP address to allow access to the system
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="ipAddress">IP Address</Label>
              <Input
                id="ipAddress"
                placeholder="e.g., 192.168.1.1"
                value={newIP}
                onChange={(e) => setNewIP(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowIPDialog(false);
                setNewIP("");
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleAddIP}>Add IP</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Account Confirmation Dialog */}
      <Dialog open={showDeleteAccountDialog} onOpenChange={setShowDeleteAccountDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              Delete Account
            </DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete your account
              and remove all your data from our servers.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowDeleteAccountDialog(false)}
            >
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteAccount}>
              Delete Account
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

