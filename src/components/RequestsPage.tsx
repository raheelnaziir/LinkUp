import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  UserPlus, Check, X, Heart, Clock, Mail, Calendar, 
  Code, Brain, MapPin, GraduationCap, Sparkles, 
  CheckCircle2, XCircle, Users, MessageSquare
} from "lucide-react";
import { Toast } from "./Toast";

interface RequestsPageProps {
  onNavigate: (page: string) => void;
}

interface LinkRequest {
  id: number;
  name: string;
  avatar: string;
  course: string;
  year: string;
  compatibility: number;
  skills: string[];
  workStyle: string;
  location: string;
  message: string;
  timeAgo: string;
  status: "pending" | "accepted" | "rejected";
  mutualConnections?: number;
}

export function RequestsPage({ onNavigate }: RequestsPageProps) {
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);
  const [activeTab, setActiveTab] = useState("pending");
  const [requests, setRequests] = useState<LinkRequest[]>([
    {
      id: 1,
      name: "Sarah Chen",
      avatar: "SC",
      course: "Computer Science",
      year: "3rd Year",
      compatibility: 94,
      skills: ["React", "Python", "UI/UX"],
      workStyle: "Morning Person",
      location: "On Campus",
      message: "Hi! I saw your profile and think we'd work great together on web development projects. Would love to collaborate!",
      timeAgo: "5 minutes ago",
      status: "pending",
      mutualConnections: 3
    },
    {
      id: 2,
      name: "Ahmed Hassan",
      avatar: "AH",
      course: "Data Science",
      year: "2nd Year",
      compatibility: 89,
      skills: ["Machine Learning", "Python", "Statistics"],
      workStyle: "Flexible",
      location: "Remote",
      message: "Hey! Looking for someone to work on ML projects. Your skills match perfectly!",
      timeAgo: "1 hour ago",
      status: "pending",
      mutualConnections: 5
    },
    {
      id: 3,
      name: "Lisa Wang",
      avatar: "LW",
      course: "Computer Science",
      year: "2nd Year",
      compatibility: 82,
      skills: ["JavaScript", "Node.js", "MongoDB"],
      workStyle: "Morning Person",
      location: "On Campus",
      message: "Hi! Would love to team up for the upcoming hackathon. Let's build something amazing!",
      timeAgo: "3 hours ago",
      status: "pending",
      mutualConnections: 2
    },
    {
      id: 4,
      name: "Maria Khan",
      avatar: "MK",
      course: "UX Design",
      year: "4th Year",
      compatibility: 87,
      skills: ["Figma", "User Research", "Prototyping"],
      workStyle: "Afternoon Peak",
      location: "On Campus",
      message: "Your profile looks great! I'd love to collaborate on design projects.",
      timeAgo: "2 days ago",
      status: "accepted",
      mutualConnections: 4
    },
    {
      id: 5,
      name: "David Kim",
      avatar: "DK",
      course: "Data Science",
      year: "3rd Year",
      compatibility: 80,
      skills: ["R", "SQL", "Tableau"],
      workStyle: "Flexible",
      location: "Remote",
      message: "Interested in working on data visualization projects together.",
      timeAgo: "3 days ago",
      status: "rejected",
      mutualConnections: 1
    },
  ]);

  const handleAccept = (request: LinkRequest) => {
    setRequests(prev =>
      prev.map(r => r.id === request.id ? { ...r, status: "accepted" } : r)
    );
    setToast({ 
      message: `✅ You're now connected with ${request.name}! Start chatting in Messages.`, 
      type: "success" 
    });
  };

  const handleReject = (request: LinkRequest) => {
    setRequests(prev =>
      prev.map(r => r.id === request.id ? { ...r, status: "rejected" } : r)
    );
    setToast({ 
      message: `Request from ${request.name} declined`, 
      type: "info" 
    });
  };

  const pendingRequests = requests.filter(r => r.status === "pending");
  const acceptedRequests = requests.filter(r => r.status === "accepted");
  const rejectedRequests = requests.filter(r => r.status === "rejected");

  const renderRequestCard = (request: LinkRequest) => (
    <Card 
      key={request.id}
      className="p-6 rounded-2xl border-2 border-border hover:border-primary/30 transition-all duration-300 bg-card hover:shadow-lg"
    >
      <div className="flex items-start gap-4 mb-4">
        <div className="relative flex-shrink-0">
          <Avatar className="w-16 h-16 border-2 border-primary/20">
            <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-lg">
              {request.avatar}
            </div>
          </Avatar>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 border-2 border-card flex items-center justify-center">
            <Heart className="w-4 h-4 text-primary fill-primary" />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h3 className="mb-1">{request.name}</h3>
              <p className="text-sm text-muted-foreground mb-1">
                {request.course} • {request.year}
              </p>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {request.location}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {request.timeAgo}
                </span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <Badge className="rounded-full bg-gradient-to-r from-primary/20 to-accent/20 border-primary/30 text-primary px-3">
                {request.compatibility}% Match
              </Badge>
              {request.mutualConnections && request.mutualConnections > 0 && (
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {request.mutualConnections} mutual
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Message */}
      <div className="p-4 rounded-xl bg-muted/30 border border-border/50 mb-4">
        <div className="flex items-start gap-2 mb-2">
          <Mail className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
          <p className="text-sm">{request.message}</p>
        </div>
      </div>

      {/* Skills and Work Style */}
      <div className="space-y-3 mb-4">
        <div>
          <div className="flex items-center gap-2 mb-2 text-xs text-muted-foreground">
            <Code className="w-3 h-3" />
            <span>Skills</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {request.skills.map((skill, index) => (
              <Badge key={index} variant="secondary" className="rounded-lg text-xs">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Brain className="w-4 h-4" />
          <span>Work Style: <span className="text-foreground">{request.workStyle}</span></span>
        </div>
      </div>

      {/* Action Buttons */}
      {request.status === "pending" && (
        <div className="flex gap-3">
          <Button
            onClick={() => handleAccept(request)}
            className="flex-1 rounded-xl bg-primary hover:bg-primary/90 text-white h-11 group"
          >
            <Check className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
            Accept Request
          </Button>
          <Button
            onClick={() => handleReject(request)}
            variant="outline"
            className="flex-1 rounded-xl border-2 hover:bg-destructive/10 hover:border-destructive/50 hover:text-destructive h-11 group"
          >
            <X className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
            Decline
          </Button>
        </div>
      )}

      {request.status === "accepted" && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 p-3 rounded-xl bg-chart-5/10 border border-chart-5/30">
            <CheckCircle2 className="w-5 h-5 text-chart-5" />
            <span className="text-sm text-chart-5">Connection accepted!</span>
          </div>
          <Button
            onClick={() => onNavigate('messages')}
            className="w-full rounded-xl bg-primary hover:bg-primary/90 text-white h-11"
          >
            <MessageSquare className="w-4 h-4 mr-2" />
            Send Message
          </Button>
        </div>
      )}

      {request.status === "rejected" && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-muted/30 border border-border">
          <XCircle className="w-5 h-5 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Request declined</span>
        </div>
      )}
    </Card>
  );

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
              <h1 className="mb-2 flex items-center gap-3">
                <UserPlus className="w-8 h-8 text-primary" />
                Connection Requests
              </h1>
              <p className="text-muted-foreground">
                Manage your incoming collaboration requests
              </p>
            </div>
            <div className="flex gap-3">
              <Badge className="rounded-lg bg-primary/10 text-primary border-primary/20 px-4 py-2">
                <Clock className="w-4 h-4 mr-2" />
                {pendingRequests.length} Pending
              </Badge>
              <Badge className="rounded-lg bg-chart-5/10 text-chart-5 border-chart-5/20 px-4 py-2">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                {acceptedRequests.length} Accepted
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-3 mb-8 rounded-xl h-12 p-1 bg-muted/30">
            <TabsTrigger 
              value="pending" 
              className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm"
            >
              <Clock className="w-4 h-4 mr-2" />
              Pending ({pendingRequests.length})
            </TabsTrigger>
            <TabsTrigger 
              value="accepted"
              className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm"
            >
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Accepted ({acceptedRequests.length})
            </TabsTrigger>
            <TabsTrigger 
              value="rejected"
              className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm"
            >
              <XCircle className="w-4 h-4 mr-2" />
              Declined ({rejectedRequests.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-4 animate-fade-in">
            {pendingRequests.length === 0 ? (
              <Card className="p-12 rounded-2xl border-2 border-dashed border-border bg-muted/10 text-center">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center">
                    <UserPlus className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <div>
                    <h3 className="mb-2">No Pending Requests</h3>
                    <p className="text-muted-foreground mb-4">
                      You're all caught up! Check back later for new connection requests.
                    </p>
                    <Button
                      onClick={() => onNavigate('matches')}
                      className="rounded-xl bg-primary hover:bg-primary/90 text-white"
                    >
                      <Sparkles className="w-4 h-4 mr-2" />
                      Find New Matches
                    </Button>
                  </div>
                </div>
              </Card>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {pendingRequests.map(renderRequestCard)}
              </div>
            )}
          </TabsContent>

          <TabsContent value="accepted" className="space-y-4 animate-fade-in">
            {acceptedRequests.length === 0 ? (
              <Card className="p-12 rounded-2xl border-2 border-dashed border-border bg-muted/10 text-center">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-chart-5/20 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-chart-5" />
                  </div>
                  <div>
                    <h3 className="mb-2">No Accepted Requests Yet</h3>
                    <p className="text-muted-foreground">
                      Start accepting connection requests to build your network!
                    </p>
                  </div>
                </div>
              </Card>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {acceptedRequests.map(renderRequestCard)}
              </div>
            )}
          </TabsContent>

          <TabsContent value="rejected" className="space-y-4 animate-fade-in">
            {rejectedRequests.length === 0 ? (
              <Card className="p-12 rounded-2xl border-2 border-dashed border-border bg-muted/10 text-center">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center">
                    <XCircle className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <div>
                    <h3 className="mb-2">No Declined Requests</h3>
                    <p className="text-muted-foreground">
                      Requests you decline will appear here.
                    </p>
                  </div>
                </div>
              </Card>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {rejectedRequests.map(renderRequestCard)}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
