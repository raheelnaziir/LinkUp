import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar } from "./ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Input } from "./ui/input";
import { Slider } from "./ui/slider";
import { Label } from "./ui/label";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
import { Sparkles, Brain, Code, Clock, Coffee, Moon, Sun, Users, Heart, X, Check, ChevronDown, ChevronUp, Loader2, MapPin, GraduationCap } from "lucide-react";
import { Toast } from "./Toast";
import { MultiSelectFilter } from "./MultiSelectFilter";

interface SmartMatchProps {
  onNavigate: (page: string) => void;
}

export function SmartMatch({ onNavigate }: SmartMatchProps) {
  const [selectedMatch, setSelectedMatch] = useState<number | null>(null);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);
  const [displayedMatches, setDisplayedMatches] = useState(4);
  const [compatibilityRange, setCompatibilityRange] = useState([70]);
  
  // Multi-select states
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [selectedWorkStyles, setSelectedWorkStyles] = useState<string[]>([]);
  const [selectedYears, setSelectedYears] = useState<string[]>([]);

  const allMatches = [
    {
      id: 1, name: "Sarah Chen", avatar: "SC", course: "Computer Science", year: "3rd Year", compatibility: 94,
      skills: ["React", "Python", "UI/UX"], workStyle: "Morning Person", goals: "Building SaaS products", location: "On Campus",
      bio: "Passionate about creating user-friendly applications. Love collaborating on full-stack projects!",
      personality: "Analytical", availability: "Weekdays",
      radarData: [
        { skill: "Technical", value: 95 }, { skill: "Communication", value: 88 },
        { skill: "Creativity", value: 85 }, { skill: "Time Mgmt", value: 92 }, { skill: "Teamwork", value: 90 },
      ]
    },
    {
      id: 2, name: "Ahmed Hassan", avatar: "AH", course: "Data Science", year: "2nd Year", compatibility: 89,
      skills: ["Machine Learning", "Statistics", "Python"], workStyle: "Flexible", goals: "Research in AI", location: "Remote",
      bio: "Data enthusiast exploring the intersection of ML and social good. Open to learning new technologies!",
      personality: "Methodical", availability: "Anytime",
      radarData: [
        { skill: "Technical", value: 92 }, { skill: "Communication", value: 82 },
        { skill: "Creativity", value: 78 }, { skill: "Time Mgmt", value: 88 }, { skill: "Teamwork", value: 85 },
      ]
    },
    {
      id: 3, name: "Maria Khan", avatar: "MK", course: "UX Design", year: "4th Year", compatibility: 87,
      skills: ["Figma", "User Research", "Prototyping"], workStyle: "Afternoon Peak", goals: "Product Design", location: "On Campus",
      bio: "Design thinking advocate with a focus on accessibility. Let's create inclusive digital experiences!",
      personality: "Creative", availability: "Afternoons",
      radarData: [
        { skill: "Technical", value: 75 }, { skill: "Communication", value: 95 },
        { skill: "Creativity", value: 98 }, { skill: "Time Mgmt", value: 85 }, { skill: "Teamwork", value: 92 },
      ]
    },
    {
      id: 4, name: "Jamal Williams", avatar: "JW", course: "Software Engineering", year: "3rd Year", compatibility: 85,
      skills: ["Java", "Databases", "DevOps"], workStyle: "Night Owl", goals: "Backend Development", location: "Hybrid",
      bio: "Backend specialist who loves solving complex problems. Always up for a coding challenge!",
      personality: "Logical", availability: "Evenings",
      radarData: [
        { skill: "Technical", value: 94 }, { skill: "Communication", value: 80 },
        { skill: "Creativity", value: 75 }, { skill: "Time Mgmt", value: 82 }, { skill: "Teamwork", value: 88 },
      ]
    },
    {
      id: 5, name: "Lisa Wang", avatar: "LW", course: "Computer Science", year: "2nd Year", compatibility: 82,
      skills: ["JavaScript", "Node.js", "MongoDB"], workStyle: "Morning Person", goals: "Full Stack Development", location: "On Campus",
      bio: "Love building things from scratch! Looking for teammates who enjoy problem-solving and learning together.",
      personality: "Enthusiastic", availability: "Mornings",
      radarData: [
        { skill: "Technical", value: 88 }, { skill: "Communication", value: 85 },
        { skill: "Creativity", value: 80 }, { skill: "Time Mgmt", value: 87 }, { skill: "Teamwork", value: 91 },
      ]
    },
    {
      id: 6, name: "David Kim", avatar: "DK", course: "Data Science", year: "3rd Year", compatibility: 80,
      skills: ["R", "SQL", "Tableau"], workStyle: "Flexible", goals: "Data Analytics", location: "Remote",
      bio: "Data visualization enthusiast. Always excited to collaborate on data-driven projects!",
      personality: "Detail-Oriented", availability: "Weekends",
      radarData: [
        { skill: "Technical", value: 86 }, { skill: "Communication", value: 83 },
        { skill: "Creativity", value: 77 }, { skill: "Time Mgmt", value: 85 }, { skill: "Teamwork", value: 84 },
      ]
    },
  ];

  const handleApplyFilters = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDisplayedMatches(allMatches.length);
      setToast({ message: `Found ${allMatches.length} matches based on your filters! 🎯`, type: "success" });
    }, 1500);
  };

  const handleClearAllFilters = () => {
    setSelectedSkills([]);
    setSelectedCourses([]);
    setSelectedWorkStyles([]);
    setSelectedYears([]);
    setCompatibilityRange([70]);
    setToast({ message: "All filters cleared", type: "info" });
  };

  const handleLinkUp = (matchName: string) => {
    setToast({ message: `🎉 Connection request sent to ${matchName}! They'll see it in their Requests page.`, type: "success" });
  };

  const handleReject = (matchName: string) => {
    setToast({ message: `${matchName} removed from matches`, type: "info" });
  };

  const getWorkStyleIcon = (style: string) => {
    if (style.includes("Morning")) return <Sun className="w-4 h-4" />;
    if (style.includes("Night")) return <Moon className="w-4 h-4" />;
    if (style.includes("Afternoon")) return <Coffee className="w-4 h-4" />;
    return <Clock className="w-4 h-4" />;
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="mb-2">Smart Match 🎯</h1>
              <p className="text-muted-foreground">
                Find your perfect study partners based on skills, goals, and compatibility
              </p>
            </div>
            <Badge className="rounded-lg bg-primary/10 text-primary border-primary/20 px-4 py-2">
              <Sparkles className="w-4 h-4 mr-2" />
              {allMatches.length} Matches Available
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Filters */}
        <Card className="p-6 rounded-2xl border-2 mb-6 bg-card">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <h3>Filter Your Matches</h3>
            </div>
            <Button
              variant="ghost"
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
              className="rounded-xl"
            >
              {showAdvancedFilters ? (
                <>
                  <ChevronUp className="w-4 h-4 mr-2" />
                  Hide Advanced
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4 mr-2" />
                  Show Advanced
                </>
              )}
            </Button>
          </div>

          {/* Basic Filters */}
          <div className="space-y-4 mb-4">
            {/* Skills - Chip-based Multi-Select */}
            <div>
              <label className="text-sm text-muted-foreground mb-3 block flex items-center gap-2">
                <Code className="w-4 h-4" />
                Skills
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  { value: "react", label: "React" },
                  { value: "python", label: "Python" },
                  { value: "javascript", label: "JavaScript" },
                  { value: "java", label: "Java" },
                  { value: "cpp", label: "C++" },
                  { value: "design", label: "UI/UX" },
                  { value: "figma", label: "Figma" },
                  { value: "ml", label: "Machine Learning" },
                  { value: "databases", label: "Databases" },
                  { value: "devops", label: "DevOps" },
                  { value: "cloud", label: "Cloud" },
                  { value: "git", label: "Git" },
                  { value: "mobile", label: "Mobile Dev" },
                ].map((skill) => {
                  const isSelected = selectedSkills.includes(skill.value);
                  return (
                    <button
                      key={skill.value}
                      onClick={() => {
                        if (isSelected) {
                          setSelectedSkills(selectedSkills.filter((s) => s !== skill.value));
                        } else {
                          setSelectedSkills([...selectedSkills, skill.value]);
                        }
                      }}
                      className={`px-4 py-2 rounded-full text-sm transition-all border-2 ${
                        isSelected
                          ? "bg-primary text-white border-primary shadow-sm"
                          : "bg-muted/30 text-foreground border-border hover:border-primary/50 hover:bg-muted/50"
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 inline-block mr-1" />}
                      {skill.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Other Filters - Dropdown Multi-Select */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <MultiSelectFilter
                label="Course"
                options={[
                  { value: "cs", label: "Computer Science" },
                  { value: "ds", label: "Data Science" },
                  { value: "ux", label: "UX Design" },
                  { value: "se", label: "Software Engineering" },
                ]}
                selectedValues={selectedCourses}
                onValuesChange={setSelectedCourses}
              />

              <MultiSelectFilter
                label="Work Style"
                options={[
                  { value: "morning", label: "Morning Person" },
                  { value: "afternoon", label: "Afternoon Peak" },
                  { value: "night", label: "Night Owl" },
                  { value: "flexible", label: "Flexible" },
                ]}
                selectedValues={selectedWorkStyles}
                onValuesChange={setSelectedWorkStyles}
              />

              <MultiSelectFilter
                label="Year"
                options={[
                  { value: "1st", label: "1st Year" },
                  { value: "2nd", label: "2nd Year" },
                  { value: "3rd", label: "3rd Year" },
                  { value: "4th", label: "4th Year" },
                ]}
                selectedValues={selectedYears}
                onValuesChange={setSelectedYears}
              />
            </div>
          </div>

          {/* Advanced Filters */}
          {showAdvancedFilters && (
            <div className="space-y-4 pt-4 border-t border-border animate-fade-in-up">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <Select>
                  <SelectTrigger className="rounded-xl h-11 bg-input-background border-2">
                    <SelectValue placeholder="Personality Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Personalities</SelectItem>
                    <SelectItem value="analytical">Analytical</SelectItem>
                    <SelectItem value="creative">Creative</SelectItem>
                    <SelectItem value="methodical">Methodical</SelectItem>
                    <SelectItem value="logical">Logical</SelectItem>
                    <SelectItem value="enthusiastic">Enthusiastic</SelectItem>
                  </SelectContent>
                </Select>

                <Select>
                  <SelectTrigger className="rounded-xl h-11 bg-input-background border-2">
                    <SelectValue placeholder="Availability" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Any Time</SelectItem>
                    <SelectItem value="mornings">Mornings</SelectItem>
                    <SelectItem value="afternoons">Afternoons</SelectItem>
                    <SelectItem value="evenings">Evenings</SelectItem>
                    <SelectItem value="weekends">Weekends</SelectItem>
                    <SelectItem value="weekdays">Weekdays</SelectItem>
                  </SelectContent>
                </Select>

                <Select>
                  <SelectTrigger className="rounded-xl h-11 bg-input-background border-2">
                    <SelectValue placeholder="Location Preference" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    <SelectItem value="campus">On Campus</SelectItem>
                    <SelectItem value="remote">Remote Only</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="mb-3 block">
                  Minimum Compatibility: {compatibilityRange[0]}%
                </Label>
                <Slider
                  value={compatibilityRange}
                  onValueChange={setCompatibilityRange}
                  min={0}
                  max={100}
                  step={5}
                  className="w-full"
                />
              </div>

              <div>
                <Label className="mb-3 block">Search by Name or Skills</Label>
                <Input
                  placeholder="e.g., React, Python, Design..."
                  className="rounded-xl h-11 bg-input-background border-2 focus:border-primary"
                />
              </div>
            </div>
          )}

          {/* Apply Filters Button */}
          <div className="flex gap-3 mt-4">
            <Button
              onClick={handleApplyFilters}
              disabled={loading}
              className="flex-1 rounded-xl bg-primary hover:bg-primary/90 text-white h-11"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Apply Filters
                </>
              )}
            </Button>
            <Button
              onClick={handleClearAllFilters}
              variant="outline"
              className="rounded-xl border-2 h-11 px-6"
            >
              Clear All
            </Button>
          </div>
        </Card>

        {/* Matches Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {allMatches.slice(0, displayedMatches).map((match) => (
            <Card
              key={match.id}
              className={`p-6 rounded-2xl border-2 transition-all duration-300 cursor-pointer bg-card ${
                selectedMatch === match.id
                  ? "border-primary shadow-xl shadow-primary/20"
                  : "border-border hover:border-primary/50 hover:shadow-lg"
              }`}
              onClick={() => setSelectedMatch(selectedMatch === match.id ? null : match.id)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <Avatar className="w-16 h-16 border-2 border-primary/20">
                    <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white">
                      {match.avatar}
                    </div>
                  </Avatar>
                  <div>
                    <h3 className="mb-1">{match.name}</h3>
                    <p className="text-muted-foreground">
                      {match.course} • {match.year}
                    </p>
                    <div className="flex items-center gap-1 text-muted-foreground mt-1">
                      <MapPin className="w-3 h-3" />
                      <span className="text-xs">{match.location}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30">
                    <Heart className="w-4 h-4 text-primary fill-primary" />
                    <span className="text-primary">{match.compatibility}%</span>
                  </div>
                  <p className="text-muted-foreground mt-1 text-xs">Match</p>
                </div>
              </div>

              <p className="text-muted-foreground mb-4">{match.bio}</p>

              {/* Skills */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2 text-muted-foreground text-sm">
                  <Code className="w-4 h-4" />
                  <span>Skills</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {match.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="rounded-lg">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Work Style & Personality */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="p-3 rounded-xl bg-muted/50 border border-border">
                  <div className="flex items-center gap-2 mb-1 text-muted-foreground text-sm">
                    {getWorkStyleIcon(match.workStyle)}
                    <span>Work Style</span>
                  </div>
                  <p className="text-sm">{match.workStyle}</p>
                </div>
                <div className="p-3 rounded-xl bg-muted/50 border border-border">
                  <div className="flex items-center gap-2 mb-1 text-muted-foreground text-sm">
                    <Brain className="w-4 h-4" />
                    <span>Personality</span>
                  </div>
                  <p className="text-sm">{match.personality}</p>
                </div>
              </div>

              {/* Expanded View */}
              {selectedMatch === match.id && (
                <div className="animate-fade-in-up">
                  <div className="border-t border-border pt-4 mb-4">
                    <h4 className="mb-3 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-primary" />
                      Compatibility Breakdown
                    </h4>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart data={match.radarData}>
                          <PolarGrid stroke="#6B7FD7" strokeOpacity={0.2} />
                          <PolarAngleAxis
                            dataKey="skill"
                            tick={{ fill: "#717182", fontSize: 12 }}
                          />
                          <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} />
                          <Radar
                            name={match.name}
                            dataKey="value"
                            stroke="#6B7FD7"
                            fill="#6B7FD7"
                            fillOpacity={0.3}
                          />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-blue-light/30 border border-primary/20 mb-4">
                    <div className="flex items-start gap-3">
                      <Sparkles className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="mb-1">Why you match well</h4>
                        <p className="text-muted-foreground text-sm">
                          You both share similar technical skills and complementary work styles.
                          Great potential for productive collaboration on {match.goals.toLowerCase()} projects!
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLinkUp(match.name);
                  }}
                  className="flex-1 rounded-xl bg-primary hover:bg-primary/90 text-white h-11"
                >
                  <Check className="w-4 h-4 mr-2" />
                  Link Up
                </Button>
                <Button
                  onClick={(e) => e.stopPropagation()}
                  variant="outline"
                  className="rounded-xl h-11 border-2 hover:bg-muted"
                >
                  View Profile
                </Button>
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleReject(match.name);
                  }}
                  variant="ghost"
                  className="rounded-xl h-11 hover:bg-destructive/10 hover:text-destructive"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Load More */}
        {displayedMatches < allMatches.length && (
          <div className="mt-8 text-center">
            <Button
              onClick={() => setDisplayedMatches(prev => Math.min(prev + 2, allMatches.length))}
              variant="outline"
              className="rounded-xl border-2 border-dashed border-primary/30 bg-transparent hover:bg-primary/5 text-primary px-8"
            >
              <Users className="w-4 h-4 mr-2" />
              Load More Matches ({allMatches.length - displayedMatches} remaining)
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}