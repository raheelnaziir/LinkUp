import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar } from "./ui/avatar";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { User, Award, Settings, Shield, Moon, Sun, Type, Eye, Edit2, BookOpen, Code, Palette, Clock, Coffee, Heart } from "lucide-react";
import { Toast } from "./Toast";
import { useState } from "react";

interface ProfilePageProps {
  onNavigate: (page: string) => void;
  theme: "light" | "dark";
  onThemeChange: (theme: "light" | "dark") => void;
  fontSize: string;
  onFontSizeChange: (size: string) => void;
  accentColor: string;
  onAccentColorChange: (color: string) => void;
}

export function ProfilePage({ onNavigate, theme, onThemeChange, fontSize, onFontSizeChange, accentColor, onAccentColorChange }: ProfilePageProps) {
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);
  const [colorBlindMode, setColorBlindMode] = useState(false);
  const [highContrast, setHighContrast] = useState(false);

  const skills = ["React", "Python", "UI/UX Design", "Data Analysis", "Team Leadership"];
  
  const badges = [
    { id: 1, name: "Reliable Partner", icon: Heart, description: "Completed 10+ collaborations", color: "bg-chart-4", earned: true },
    { id: 2, name: "Creative Collaborator", icon: Palette, description: "Contributed creative solutions", color: "bg-chart-2", earned: true },
    { id: 3, name: "Code Master", icon: Code, description: "Helped 5+ peers with coding", color: "bg-chart-1", earned: true },
    { id: 4, name: "Time Keeper", icon: Clock, description: "Never missed a deadline", color: "bg-chart-5", earned: true },
    { id: 5, name: "Study Champion", icon: BookOpen, description: "Organized 20+ study sessions", color: "bg-chart-3", earned: true },
    { id: 6, name: "Early Bird", icon: Coffee, description: "Active morning collaborator", color: "bg-chart-4", earned: false },
  ];

  const stats = [
    { label: "Groups Joined", value: "12" },
    { label: "Collaborations", value: "34" },
    { label: "Hours Studied", value: "156" },
    { label: "Peers Helped", value: "28" },
  ];

  const workPreferences = [
    { label: "Morning Person", value: true },
    { label: "Likes Video Calls", value: true },
    { label: "Prefers In-Person", value: false },
    { label: "Deadline Driven", value: true },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="relative">
                <Avatar className="w-24 h-24 border-4 border-white shadow-xl">
                  <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-2xl">
                    AY
                  </div>
                </Avatar>
                <Button 
                  size="sm" 
                  className="absolute -bottom-2 -right-2 rounded-full w-10 h-10 p-0 bg-white hover:bg-white shadow-lg border-2 border-background"
                >
                  <Edit2 className="w-4 h-4 text-primary" />
                </Button>
              </div>
              <div>
                <h1 className="mb-2">Raheel Nazir</h1>
                <p className="text-muted-foreground mb-2">
                  Computer Science • 3rd Year • Riphah Internaional University
                </p>
                <div className="flex items-center gap-2">
                  <Badge className="rounded-lg bg-primary/10 text-primary border-primary/20">
                    Active Member
                  </Badge>
                  <Badge className="rounded-lg bg-chart-5/10 text-chart-5 border-chart-5/20">
                    5 Badges Earned
                  </Badge>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="rounded-xl border-2"
              >
                <Shield className="w-4 h-4 mr-2" />
                Privacy Settings
              </Button>
              <Button className="rounded-xl bg-primary hover:bg-primary/90 text-white">
                <Edit2 className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats Overview */}
            <Card className="p-6 rounded-2xl border-2 bg-card">
              <h3 className="mb-6 flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" />
                Your Impact
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                  <div 
                    key={index}
                    className="p-4 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 border-2 border-border text-center"
                  >
                    <div className="mb-1 text-primary">{stat.value}</div>
                    <p className="text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* About Section */}
            <Card className="p-6 rounded-2xl border-2 bg-card">
              <div className="flex items-center justify-between mb-4">
                <h3>About Me</h3>
                <Button variant="ghost" size="sm" className="rounded-lg">
                  <Edit2 className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-muted-foreground mb-4">
                Passionate computer science student with a love for building user-friendly applications 
                and solving complex problems. I enjoy collaborating with diverse teams and learning new 
                technologies. Always excited to share knowledge and help peers succeed!
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="rounded-lg">Team Player</Badge>
                <Badge variant="secondary" className="rounded-lg">Problem Solver</Badge>
                <Badge variant="secondary" className="rounded-lg">Quick Learner</Badge>
                <Badge variant="secondary" className="rounded-lg">Mentor</Badge>
              </div>
            </Card>

            {/* Skills */}
            <Card className="p-6 rounded-2xl border-2 bg-card">
              <div className="flex items-center justify-between mb-4">
                <h3>Skills & Expertise</h3>
                <Button variant="ghost" size="sm" className="rounded-lg">
                  <Edit2 className="w-4 h-4" />
                </Button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {skills.map((skill, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-xl border-2 border-border hover:border-primary/50 transition-all bg-muted/30 text-center"
                  >
                    <span>{skill}</span>
                  </div>
                ))}
                <button className="p-4 rounded-xl border-2 border-dashed border-primary/30 bg-transparent hover:bg-primary/5 text-primary transition-all">
                  + Add Skill
                </button>
              </div>
            </Card>

            {/* Badges & Achievements */}
            <Card className="p-6 rounded-2xl border-2 bg-card">
              <h3 className="mb-6 flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" />
                Badges & Achievements
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {badges.map((badge) => {
                  const IconComponent = badge.icon;
                  return (
                    <div
                      key={badge.id}
                      className={`p-5 rounded-2xl border-2 transition-all text-center ${
                        badge.earned
                          ? `${badge.color} bg-opacity-10 border-current hover:shadow-lg cursor-pointer`
                          : 'bg-muted/30 border-border opacity-50'
                      }`}
                    >
                      <div className={`w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center ${
                        badge.earned ? badge.color : 'bg-muted'
                      }`}>
                        <IconComponent className={`w-8 h-8 ${badge.earned ? 'text-white' : 'text-muted-foreground'}`} />
                      </div>
                      <h4 className="mb-1">{badge.name}</h4>
                      <p className="text-muted-foreground text-xs">{badge.description}</p>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Work Preferences */}
            <Card className="p-6 rounded-2xl border-2 bg-card">
              <h3 className="mb-6 flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                Work Preferences
              </h3>
              <div className="space-y-4">
                {workPreferences.map((pref, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-muted/30">
                    <span>{pref.label}</span>
                    <Badge variant={pref.value ? "default" : "secondary"} className="rounded-full">
                      {pref.value ? "Yes" : "No"}
                    </Badge>
                  </div>
                ))}
              </div>
              <Button 
                variant="outline"
                className="w-full mt-4 rounded-xl border-2 border-dashed border-primary/30 bg-transparent hover:bg-primary/5 text-primary"
              >
                Update Preferences
              </Button>
            </Card>

            {/* Accessibility Settings */}
            <Card className="p-6 rounded-2xl border-2 bg-card">
              {toast && (
                <Toast
                  message={toast.message}
                  type={toast.type}
                  onClose={() => setToast(null)}
                />
              )}

              <h3 className="mb-6 flex items-center gap-2">
                <Settings className="w-5 h-5 text-primary" />
                Accessibility
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-xl bg-muted/30">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      {theme === "dark" ? <Moon className="w-4 h-4 text-primary" /> : <Sun className="w-4 h-4 text-primary" />}
                    </div>
                    <Label htmlFor="dark-mode" className="cursor-pointer">Dark Mode</Label>
                  </div>
                  <Switch 
                    id="dark-mode" 
                    checked={theme === "dark"}
                    onCheckedChange={(checked) => {
                      onThemeChange(checked ? "dark" : "light");
                      setToast({ message: `Switched to ${checked ? "dark" : "light"} mode`, type: "success" });
                    }}
                  />
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-muted/30">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Type className="w-4 h-4 text-primary" />
                    </div>
                    <Label htmlFor="large-text" className="cursor-pointer">Larger Text</Label>
                  </div>
                  <Switch 
                    id="large-text"
                    checked={fontSize === "large"}
                    onCheckedChange={(checked) => {
                      onFontSizeChange(checked ? "large" : "normal");
                      setToast({ message: `Font size ${checked ? "increased" : "reset to normal"}`, type: "success" });
                    }}
                  />
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-muted/30">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Eye className="w-4 h-4 text-primary" />
                    </div>
                    <Label htmlFor="colorblind" className="cursor-pointer">Color Blind Mode</Label>
                  </div>
                  <Switch 
                    id="colorblind"
                    checked={colorBlindMode}
                    onCheckedChange={(checked) => {
                      setColorBlindMode(checked);
                      setToast({ message: `Color blind mode ${checked ? "enabled" : "disabled"}`, type: "success" });
                    }}
                  />
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-muted/30">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Sun className="w-4 h-4 text-primary" />
                    </div>
                    <Label htmlFor="high-contrast" className="cursor-pointer">High Contrast</Label>
                  </div>
                  <Switch 
                    id="high-contrast"
                    checked={highContrast}
                    onCheckedChange={(checked) => {
                      setHighContrast(checked);
                      setToast({ message: `High contrast ${checked ? "enabled" : "disabled"}`, type: "success" });
                    }}
                  />
                </div>
              </div>
            </Card>

            {/* Privacy Quick Access */}
            <Card className="p-6 rounded-2xl border-2 bg-card">
              <h3 className="mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                Privacy & Security
              </h3>
              <div className="space-y-2">
                <Button 
                  variant="outline" 
                  className="w-full justify-start rounded-xl border-2 hover:border-primary/50 hover:bg-primary/5"
                >
                  Profile Visibility
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start rounded-xl border-2 hover:border-primary/50 hover:bg-primary/5"
                >
                  Contact Preferences
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start rounded-xl border-2 hover:border-primary/50 hover:bg-primary/5"
                >
                  Data & Privacy
                </Button>
              </div>
            </Card>

            {/* Motivational Card */}
            <Card className="p-6 rounded-2xl border-2 bg-gradient-to-br from-primary/10 via-accent/10 to-lavender/10">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-white rounded-full flex items-center justify-center shadow-lg">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <h4 className="mb-2">Keep Growing! 🌟</h4>
                <p className="text-muted-foreground">
                  You're just 2 collaborations away from earning the "Super Collaborator" badge!
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}