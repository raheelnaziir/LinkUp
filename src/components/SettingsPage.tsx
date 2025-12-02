import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Settings, Palette, Bell, Shield, Globe, Mail, Smartphone, Moon, Sun, Monitor } from "lucide-react";
import { Toast } from "./Toast";

interface SettingsPageProps {
  onNavigate: (page: string) => void;
  theme: "light" | "dark";
  onThemeChange: (theme: "light" | "dark") => void;
  accentColor: string;
  onAccentColorChange: (color: string) => void;
}

export function SettingsPage({ onNavigate, theme, onThemeChange, accentColor, onAccentColorChange }: SettingsPageProps) {
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    groupUpdates: true,
    newMatches: true,
    messages: true,
  });

  const accentColors = [
    { name: "Blue", value: "blue", primary: "#6B7FD7", accent: "#B8A7E8" },
    { name: "Purple", value: "purple", primary: "#9333EA", accent: "#C084FC" },
    { name: "Green", value: "green", primary: "#10B981", accent: "#6EE7B7" },
    { name: "Pink", value: "pink", primary: "#EC4899", accent: "#F9A8D4" },
    { name: "Orange", value: "orange", primary: "#F97316", accent: "#FDBA74" },
  ];

  const handleSaveSettings = () => {
    setToast({ message: "Settings saved successfully! 🎉", type: "success" });
  };

  const handleThemeChange = (newTheme: "light" | "dark") => {
    onThemeChange(newTheme);
    setToast({ message: `Switched to ${newTheme} mode`, type: "success" });
  };

  return (
    <div className="min-h-screen bg-background">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="mb-2">Advanced Settings ⚙️</h1>
              <p className="text-muted-foreground">
                Customize your LinkUp experience and preferences
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="space-y-6">
          {/* Appearance Settings */}
          <Card className="p-6 rounded-2xl border-2 bg-card">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Palette className="w-5 h-5 text-primary" />
              </div>
              <h3>Appearance</h3>
            </div>

            <div className="space-y-6">
              {/* Theme Selection */}
              <div>
                <Label className="mb-3 block">Theme Mode</Label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => handleThemeChange("light")}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      theme === "light"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <Sun className="w-6 h-6 mx-auto mb-2 text-primary" />
                    <p className="text-center">Light</p>
                  </button>
                  <button
                    onClick={() => handleThemeChange("dark")}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      theme === "dark"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <Moon className="w-6 h-6 mx-auto mb-2 text-primary" />
                    <p className="text-center">Dark</p>
                  </button>
                  <button
                    className="p-4 rounded-xl border-2 border-border hover:border-primary/50 transition-all opacity-50"
                    disabled
                  >
                    <Monitor className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-center text-muted-foreground">System</p>
                    <p className="text-xs text-muted-foreground mt-1">Coming Soon</p>
                  </button>
                </div>
              </div>

              {/* Color Scheme */}
              <div>
                <Label className="mb-3 block">Accent Color</Label>
                <div className="grid grid-cols-5 gap-3">
                  {accentColors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => {
                        onAccentColorChange(color.value);
                        setToast({ message: `Switched to ${color.name} accent! 🎨`, type: "success" });
                      }}
                      className={`group relative p-1 rounded-xl transition-all ${
                        accentColor === color.value ? 'ring-2 ring-primary ring-offset-2' : ''
                      }`}
                    >
                      <div
                        className="w-full aspect-square rounded-xl hover:scale-110 transition-transform"
                        style={{ backgroundColor: color.primary }}
                      />
                      <p className="text-xs text-center mt-1 text-muted-foreground group-hover:text-foreground">
                        {color.name}
                      </p>
                      {accentColor === color.value && (
                        <div className="absolute top-0 right-0 w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                          <span className="text-white text-xs">✓</span>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Font Size */}
              <div>
                <Label className="mb-3 block">Font Size</Label>
                <Select defaultValue="medium">
                  <SelectTrigger className="rounded-xl h-11 bg-input-background border-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="small">Small</SelectItem>
                    <SelectItem value="medium">Medium (Default)</SelectItem>
                    <SelectItem value="large">Large</SelectItem>
                    <SelectItem value="xl">Extra Large</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          {/* Notification Settings */}
          <Card className="p-6 rounded-2xl border-2 bg-card">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Bell className="w-5 h-5 text-primary" />
              </div>
              <h3>Notifications</h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <div>
                    <Label htmlFor="email-notif" className="cursor-pointer">Email Notifications</Label>
                    <p className="text-xs text-muted-foreground">Receive updates via email</p>
                  </div>
                </div>
                <Switch
                  id="email-notif"
                  checked={notifications.email}
                  onCheckedChange={(checked) => {
                    setNotifications({ ...notifications, email: checked });
                    setToast({ message: `Email notifications ${checked ? "enabled" : "disabled"}`, type: "success" });
                  }}
                />
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-primary" />
                  <div>
                    <Label htmlFor="push-notif" className="cursor-pointer">Push Notifications</Label>
                    <p className="text-xs text-muted-foreground">Get notified on your device</p>
                  </div>
                </div>
                <Switch
                  id="push-notif"
                  checked={notifications.push}
                  onCheckedChange={(checked) => {
                    setNotifications({ ...notifications, push: checked });
                    setToast({ message: `Push notifications ${checked ? "enabled" : "disabled"}`, type: "success" });
                  }}
                />
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-primary" />
                  <div>
                    <Label htmlFor="group-notif" className="cursor-pointer">Group Updates</Label>
                    <p className="text-xs text-muted-foreground">New messages and tasks</p>
                  </div>
                </div>
                <Switch
                  id="group-notif"
                  checked={notifications.groupUpdates}
                  onCheckedChange={(checked) => {
                    setNotifications({ ...notifications, groupUpdates: checked });
                    setToast({ message: `Group updates ${checked ? "enabled" : "disabled"}`, type: "success" });
                  }}
                />
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-primary" />
                  <div>
                    <Label htmlFor="match-notif" className="cursor-pointer">New Match Suggestions</Label>
                    <p className="text-xs text-muted-foreground">When you have new matches</p>
                  </div>
                </div>
                <Switch
                  id="match-notif"
                  checked={notifications.newMatches}
                  onCheckedChange={(checked) => {
                    setNotifications({ ...notifications, newMatches: checked });
                    setToast({ message: `Match notifications ${checked ? "enabled" : "disabled"}`, type: "success" });
                  }}
                />
              </div>
            </div>
          </Card>

          {/* Privacy & Security */}
          <Card className="p-6 rounded-2xl border-2 bg-card">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <h3>Privacy & Security</h3>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="mb-3 block">Profile Visibility</Label>
                <Select defaultValue="everyone">
                  <SelectTrigger className="rounded-xl h-11 bg-input-background border-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="everyone">Everyone</SelectItem>
                    <SelectItem value="groups">My Groups Only</SelectItem>
                    <SelectItem value="private">Private</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="mb-3 block">Who can message you</Label>
                <Select defaultValue="matched">
                  <SelectTrigger className="rounded-xl h-11 bg-input-background border-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="everyone">Everyone</SelectItem>
                    <SelectItem value="matched">Matched Peers Only</SelectItem>
                    <SelectItem value="groups">Group Members Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          {/* Language & Region */}
          <Card className="p-6 rounded-2xl border-2 bg-card">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Globe className="w-5 h-5 text-primary" />
              </div>
              <h3>Language & Region</h3>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="mb-3 block">Language</Label>
                <Select defaultValue="en">
                  <SelectTrigger className="rounded-xl h-11 bg-input-background border-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Spanish</SelectItem>
                    <SelectItem value="fr">French</SelectItem>
                    <SelectItem value="de">German</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="mb-3 block">Timezone</Label>
                <Select defaultValue="pst">
                  <SelectTrigger className="rounded-xl h-11 bg-input-background border-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pst">Pacific Time (PST)</SelectItem>
                    <SelectItem value="est">Eastern Time (EST)</SelectItem>
                    <SelectItem value="gmt">Greenwich Mean Time (GMT)</SelectItem>
                    <SelectItem value="cet">Central European Time (CET)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          {/* Save Button */}
          <div className="flex gap-3">
            <Button
              onClick={handleSaveSettings}
              className="flex-1 h-12 rounded-xl bg-primary hover:bg-primary/90 text-white shadow-lg"
            >
              Save All Changes
            </Button>
            <Button
              onClick={() => onNavigate('dashboard')}
              variant="outline"
              className="rounded-xl border-2 h-12 px-8"
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}