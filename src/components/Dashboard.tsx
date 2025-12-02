import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar } from "./ui/avatar";
import { Users, Calendar, MessageCircle, TrendingUp, Clock, Sparkles, Award, Heart, CheckCircle, ArrowRight, Zap, Target } from "lucide-react";

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const activeGroups = [
    { id: 1, name: "CS Algorithm Study", members: 5, nextMeeting: "Today, 3 PM", color: "bg-chart-1", progress: 75, activity: "active" },
    { id: 2, name: "Data Science Project", members: 4, nextMeeting: "Tomorrow, 2 PM", color: "bg-chart-2", progress: 45, activity: "moderate" },
    { id: 3, name: "UX Research Team", members: 6, nextMeeting: "Friday, 4 PM", color: "bg-chart-5", progress: 90, activity: "very-active" },
  ];

  const newMatches = [
    { id: 1, name: "Sarah Chen", course: "Computer Science", match: 94, avatar: "SC", reason: "Similar coding interests" },
    { id: 2, name: "Ahmed Hassan", course: "Data Science", match: 89, avatar: "AH", reason: "Complementary skills" },
    { id: 3, name: "Maria Garcia", course: "UX Design", match: 87, avatar: "MG", reason: "Same work schedule" },
  ];

  const upcomingEvents = [
    { id: 1, title: "Algorithm Study Session", time: "Today, 3:00 PM", type: "meeting", attendees: ["SC", "AH", "MG"], location: "Zoom" },
    { id: 2, title: "Project Submission Deadline", time: "Nov 15, 11:59 PM", type: "deadline", priority: "high" },
    { id: 3, title: "Team Standup", time: "Tomorrow, 10 AM", type: "meeting", attendees: ["SC", "AH"], location: "Library" },
  ];

  const recentActivity = [
    { id: 1, text: "Sarah Chen accepted your collaboration request", time: "2 hours ago", type: "success" },
    { id: 2, text: "New task assigned in CS Algorithm Study", time: "5 hours ago", type: "info" },
    { id: 3, text: "You earned the 'Reliable Partner' badge! 🎉", time: "Yesterday", type: "achievement" },
  ];

  const weeklyGoal = {
    target: 10,
    completed: 7,
    percentage: 70
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Greeting Section */}
      <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Avatar className="w-16 h-16 border-4 border-white shadow-lg">
                  <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xl">
                    RA
                  </div>
                </Avatar>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-chart-5 rounded-full border-2 border-white flex items-center justify-center">
                  <Sparkles className="w-3 h-3 text-white" />
                </div>
              </div>
              <div>
                <h1 className="mb-1">Hi Raheel, ready to link up today? </h1>
                <p className="text-muted-foreground">
                  You have 3 new match suggestions and 2 upcoming meetings
                </p>
              </div>
            </div>
            
            <Button 
              onClick={() => onNavigate('matches')}
              className="rounded-xl bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl transition-all duration-200 group"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Find New Matches
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Motivational Banner */}
        <Card className="p-6 rounded-2xl border-2 mb-8 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 border-primary/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Target className="w-7 h-7 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="mb-2">Weekly Collaboration Goal</h3>
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-500"
                      style={{ width: `${weeklyGoal.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-muted-foreground text-sm">{weeklyGoal.completed}/{weeklyGoal.target}</span>
                </div>
              </div>
            </div>
            <Badge className="rounded-lg bg-chart-5/10 text-chart-5 border-chart-5/20 px-4 py-2">
              <Zap className="w-4 h-4 mr-1" />
              On Track!
            </Badge>
          </div>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card 
            onClick={() => onNavigate('groups')}
            className="p-6 rounded-2xl border-2 hover:border-primary/50 transition-all duration-200 hover:shadow-lg cursor-pointer bg-card group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 rounded-xl bg-chart-1/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6 text-chart-1" />
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <p className="text-muted-foreground mb-1">Active Groups</p>
            <div className="mb-2">3</div>
            <div className="text-xs text-chart-1 flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-chart-1 animate-pulse"></div>
              2 meetings today
            </div>
          </Card>

          <Card 
            onClick={() => onNavigate('matches')}
            className="p-6 rounded-2xl border-2 hover:border-primary/50 transition-all duration-200 hover:shadow-lg cursor-pointer bg-card group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 rounded-xl bg-chart-2/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6 text-chart-2" />
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <p className="text-muted-foreground mb-1">New Matches</p>
            <div className="mb-2">8</div>
            <div className="text-xs text-chart-2">
              94% compatibility
            </div>
          </Card>

          <Card 
            onClick={() => onNavigate('messages')}
            className="p-6 rounded-2xl border-2 hover:border-primary/50 transition-all duration-200 hover:shadow-lg cursor-pointer bg-card group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 rounded-xl bg-chart-5/10 flex items-center justify-center group-hover:scale-110 transition-transform relative">
                <MessageCircle className="w-6 h-6 text-chart-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-white text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <p className="text-muted-foreground mb-1">Messages</p>
            <div className="mb-2">3 New</div>
            <div className="text-xs text-chart-5">
              From Sarah, Ahmed
            </div>
          </Card>

          <Card 
            onClick={() => onNavigate('profile')}
            className="p-6 rounded-2xl border-2 hover:border-primary/50 transition-all duration-200 hover:shadow-lg cursor-pointer bg-card group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 rounded-xl bg-chart-4/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Award className="w-6 h-6 text-chart-4" />
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <p className="text-muted-foreground mb-1">Badges Earned</p>
            <div className="mb-2">5</div>
            <div className="text-xs text-chart-4">
              1 more to unlock
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Your Active Groups */}
            <Card className="p-6 rounded-2xl border-2 bg-card">
              <div className="flex items-center justify-between mb-6">
                <h3 className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  Your Active Groups
                </h3>
                <Button 
                  variant="ghost" 
                  onClick={() => onNavigate('groups')}
                  className="rounded-lg text-primary"
                >
                  View All
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>

              <div className="space-y-4">
                {activeGroups.map((group) => (
                  <div
                    key={group.id}
                    onClick={() => onNavigate('groups')}
                    className="p-5 rounded-xl border-2 border-border hover:border-primary/50 transition-all cursor-pointer bg-muted/20 hover:shadow-md group"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-xl ${group.color} flex items-center justify-center text-white`}>
                          <Users className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="mb-1">{group.name}</h4>
                          <p className="text-muted-foreground text-sm flex items-center gap-3">
                            <span className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              {group.members} members
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {group.nextMeeting}
                            </span>
                          </p>
                        </div>
                      </div>
                      <Badge variant="secondary" className="rounded-lg">
                        {group.progress}% Complete
                      </Badge>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${group.color} rounded-full transition-all`}
                        style={{ width: `${group.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <Button 
                onClick={() => onNavigate('groups')}
                variant="outline"
                className="w-full mt-4 rounded-xl border-2 border-dashed border-primary/30 bg-transparent hover:bg-primary/5 text-primary h-11"
              >
                <Users className="w-4 h-4 mr-2" />
                Browse All Groups
              </Button>
            </Card>

            {/* Perfect Matches */}
            <Card className="p-6 rounded-2xl border-2 bg-card">
              <div className="flex items-center justify-between mb-6">
                <h3 className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-primary fill-primary" />
                  Perfect Matches For You
                </h3>
                <Button 
                  variant="ghost" 
                  onClick={() => onNavigate('matches')}
                  className="rounded-lg text-primary"
                >
                  See All
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>

              <div className="space-y-3">
                {newMatches.map((match) => (
                  <div
                    key={match.id}
                    onClick={() => onNavigate('matches')}
                    className="p-4 rounded-xl border-2 border-border hover:border-primary/50 transition-all cursor-pointer bg-muted/20 hover:shadow-md"
                  >
                    <div className="flex items-center gap-4">
                      <Avatar className="w-14 h-14 border-2 border-primary/20">
                        <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white">
                          {match.avatar}
                        </div>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4>{match.name}</h4>
                          <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-primary/10 border border-primary/20">
                            <Heart className="w-3 h-3 text-primary fill-primary" />
                            <span className="text-xs text-primary">{match.match}%</span>
                          </div>
                        </div>
                        <p className="text-muted-foreground text-sm mb-2">{match.course}</p>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="rounded-lg text-xs">
                            <Sparkles className="w-3 h-3 mr-1" />
                            {match.reason}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Events */}
            <Card className="p-6 rounded-2xl border-2 bg-card">
              <div className="flex items-center justify-between mb-6">
                <h3 className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Upcoming
                </h3>
                <Button 
                  variant="ghost" 
                  onClick={() => onNavigate('calendar')}
                  size="sm"
                  className="rounded-lg text-primary"
                >
                  View All
                </Button>
              </div>

              <div className="space-y-3">
                {upcomingEvents.map((event) => (
                  <div
                    key={event.id}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      event.type === 'deadline' 
                        ? 'border-destructive/30 bg-destructive/5 hover:border-destructive/50' 
                        : 'border-border bg-muted/20 hover:border-primary/50'
                    }`}
                    onClick={() => onNavigate('calendar')}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        event.type === 'deadline' ? 'bg-destructive/10' : 'bg-primary/10'
                      }`}>
                        {event.type === 'deadline' ? (
                          <Clock className={`w-5 h-5 ${event.type === 'deadline' ? 'text-destructive' : 'text-primary'}`} />
                        ) : (
                          <Calendar className="w-5 h-5 text-primary" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="mb-1">{event.title}</h4>
                        <p className="text-muted-foreground text-xs mb-2">{event.time}</p>
                        {event.type === 'meeting' && event.attendees && (
                          <div className="flex -space-x-2">
                            {event.attendees.map((avatar, i) => (
                              <Avatar key={i} className="w-6 h-6 border-2 border-background">
                                <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs">
                                  {avatar}
                                </div>
                              </Avatar>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Button 
                onClick={() => onNavigate('calendar')}
                variant="outline"
                className="w-full mt-4 rounded-xl border-2 hover:border-primary/50"
              >
                <Calendar className="w-4 h-4 mr-2" />
                View Full Calendar
              </Button>
            </Card>

            {/* Recent Activity */}
            <Card className="p-6 rounded-2xl border-2 bg-card">
              <h3 className="mb-6 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                Recent Activity
              </h3>

              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      activity.type === 'success' ? 'bg-chart-5/10' :
                      activity.type === 'achievement' ? 'bg-chart-4/10' : 'bg-primary/10'
                    }`}>
                      {activity.type === 'success' ? (
                        <CheckCircle className="w-4 h-4 text-chart-5" />
                      ) : activity.type === 'achievement' ? (
                        <Award className="w-4 h-4 text-chart-4" />
                      ) : (
                        <Sparkles className="w-4 h-4 text-primary" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm mb-1">{activity.text}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Motivational Card */}
            <Card className="p-6 rounded-2xl border-2 bg-gradient-to-br from-primary/10 via-accent/10 to-lavender/10">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-white rounded-full flex items-center justify-center shadow-lg">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <h4 className="mb-2">You're doing amazing! 🌟</h4>
                <p className="text-muted-foreground text-sm mb-4">
                  Your collaboration rate increased by 35% this week. Keep building those connections!
                </p>
                <Button 
                  onClick={() => onNavigate('profile')}
                  variant="outline" 
                  className="rounded-xl border-2 border-primary/30 hover:bg-primary/5"
                >
                  View Your Progress
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
