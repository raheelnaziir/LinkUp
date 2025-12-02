import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar } from "./ui/avatar";
import { Calendar, ChevronLeft, ChevronRight, Clock, Users, Video, MapPin, Lightbulb, Plus } from "lucide-react";
import { Toast } from "./Toast";

interface CalendarPageProps {
  onNavigate: (page: string) => void;
}

export function CalendarPage({ onNavigate }: CalendarPageProps) {
  const [viewMode, setViewMode] = useState<"week" | "month">("week");
  const [currentMonth, setCurrentMonth] = useState(10); // November (0-indexed)
  const [currentYear, setCurrentYear] = useState(2024);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const dates = ["11", "12", "13", "14", "15", "16", "17"];

  const handlePreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
    setToast({ message: `Viewing ${monthNames[currentMonth === 0 ? 11 : currentMonth - 1]} ${currentMonth === 0 ? currentYear - 1 : currentYear}`, type: "info" });
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
    setToast({ message: `Viewing ${monthNames[currentMonth === 11 ? 0 : currentMonth + 1]} ${currentMonth === 11 ? currentYear + 1 : currentYear}`, type: "info" });
  };

  const handleToday = () => {
    setCurrentMonth(10); // November
    setCurrentYear(2024);
    setToast({ message: "Jumped to today!", type: "success" });
  };

  const events = [
    { 
      id: 1, 
      title: "Algorithm Study Session", 
      time: "3:00 PM - 5:00 PM", 
      date: "13", 
      type: "meeting",
      location: "Online - Zoom",
      attendees: ["Sarah", "Ahmed", "Maria"],
      color: "bg-chart-1"
    },
    { 
      id: 2, 
      title: "Project Submission Deadline", 
      time: "11:59 PM", 
      date: "15", 
      type: "deadline",
      location: "Canvas",
      color: "bg-destructive"
    },
    { 
      id: 3, 
      title: "Team Standup", 
      time: "10:00 AM - 10:30 AM", 
      date: "14", 
      type: "meeting",
      location: "Library Room 204",
      attendees: ["Sarah", "Ahmed"],
      color: "bg-chart-5"
    },
    { 
      id: 4, 
      title: "UX Review Session", 
      time: "2:00 PM - 4:00 PM", 
      date: "16", 
      type: "meeting",
      location: "Online - Google Meet",
      attendees: ["Maria"],
      color: "bg-chart-2"
    },
  ];

  const upcomingMeetings = [
    { id: 1, title: "Algorithm Study Session", time: "Today at 3:00 PM", with: "Sarah, Ahmed, Maria", avatar: "CS" },
    { id: 2, title: "Team Standup", time: "Tomorrow at 10:00 AM", with: "Sarah, Ahmed", avatar: "TS" },
    { id: 3, title: "UX Review Session", time: "Friday at 2:00 PM", with: "Maria", avatar: "UX" },
  ];

  const getEventsForDate = (date: string) => {
    return events.filter(event => event.date === date);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="mb-2">Calendar & Meetings 📅</h1>
              <p className="text-muted-foreground">
                Manage your study sessions, deadlines, and group meetings
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 bg-card border-2 border-border rounded-xl p-1">
                <Button
                  variant={viewMode === "week" ? "default" : "ghost"}
                  className={`rounded-lg h-9 ${viewMode === "week" ? 'bg-primary text-white' : ''}`}
                  onClick={() => setViewMode("week")}
                >
                  Week
                </Button>
                <Button
                  variant={viewMode === "month" ? "default" : "ghost"}
                  className={`rounded-lg h-9 ${viewMode === "month" ? 'bg-primary text-white' : ''}`}
                  onClick={() => setViewMode("month")}
                >
                  Month
                </Button>
              </div>
              <Button className="rounded-xl bg-primary hover:bg-primary/90 text-white">
                <Plus className="w-4 h-4 mr-2" />
                New Event
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Smart Suggestion Banner */}
        <Card className="p-6 rounded-2xl border-2 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 border-primary/20 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Lightbulb className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="mb-2">Smart Scheduling Suggestion</h3>
              <p className="text-muted-foreground mb-4">
                You and Hamza are both free on Thursday at 3 PM. This would be a great time to 
                work on the Data Science project together!
              </p>
              <div className="flex gap-3">
                <Button className="rounded-xl bg-primary hover:bg-primary/90 text-white">
                  Schedule Meetup
                </Button>
                <Button variant="outline" className="rounded-xl border-2">
                  View More Suggestions
                </Button>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar View */}
          <div className="lg:col-span-2">
            <Card className="p-6 rounded-2xl border-2 bg-card">
              {/* Calendar Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <h2>{monthNames[currentMonth]} {currentYear}</h2>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="sm" className="rounded-lg h-8 w-8 p-0" onClick={handlePreviousMonth}>
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="rounded-lg h-8 w-8 p-0" onClick={handleNextMonth}>
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                <Button variant="outline" className="rounded-xl border-2" onClick={handleToday}>
                  Today
                </Button>
              </div>

              {/* Week View */}
              <div className="space-y-4">
                {/* Day Headers */}
                <div className="grid grid-cols-7 gap-2">
                  {weekDays.map((day, index) => {
                    const isToday = dates[index] === "13";
                    return (
                      <div 
                        key={day} 
                        className={`text-center p-3 rounded-xl ${
                          isToday ? 'bg-primary text-white' : 'bg-muted/50'
                        }`}
                      >
                        <div className="text-muted-foreground mb-1">{day}</div>
                        <div className={isToday ? 'text-white' : ''}>{dates[index]}</div>
                      </div>
                    );
                  })}
                </div>

                {/* Time Slots */}
                <div className="space-y-2">
                  {["9:00 AM", "12:00 PM", "3:00 PM", "6:00 PM"].map((time) => (
                    <div key={time} className="grid grid-cols-7 gap-2">
                      {dates.map((date) => {
                        const dateEvents = getEventsForDate(date);
                        const timeEvents = dateEvents.filter(e => e.time.startsWith(time.split(':')[0]));
                        
                        return (
                          <div
                            key={`${date}-${time}`}
                            className="min-h-20 p-2 rounded-lg border-2 border-border hover:border-primary/30 transition-colors bg-muted/20"
                          >
                            {timeEvents.length > 0 ? (
                              <div className="space-y-1">
                                {timeEvents.map((event) => (
                                  <div
                                    key={event.id}
                                    className={`p-2 rounded-lg ${event.color} bg-opacity-20 border-2 border-current text-xs cursor-pointer hover:shadow-md transition-shadow`}
                                  >
                                    <div className="line-clamp-2">{event.title}</div>
                                  </div>
                                ))}
                              </div>
                            ) : null}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Event Legend */}
            <div className="mt-4 flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-chart-1"></div>
                <span className="text-muted-foreground">Meetings</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-destructive"></div>
                <span className="text-muted-foreground">Deadlines</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-chart-5"></div>
                <span className="text-muted-foreground">Study Sessions</span>
              </div>
            </div>
          </div>

          {/* Sidebar - Upcoming Events */}
          <div className="space-y-6">
            <Card className="p-6 rounded-2xl border-2 bg-card">
              <div className="flex items-center gap-2 mb-6">
                <Clock className="w-5 h-5 text-primary" />
                <h3>Upcoming Meetings</h3>
              </div>

              <div className="space-y-3">
                {upcomingMeetings.map((meeting) => (
                  <div
                    key={meeting.id}
                    className="p-4 rounded-xl bg-muted/50 border-2 border-border hover:border-primary/50 transition-all duration-200 cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <Avatar className="w-10 h-10 border-2 border-background">
                        <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs">
                          {meeting.avatar}
                        </div>
                      </Avatar>
                      <div className="flex-1">
                        <h4 className="mb-1">{meeting.title}</h4>
                        <div className="flex items-center gap-1 text-muted-foreground mb-2">
                          <Clock className="w-3 h-3" />
                          <span className="text-xs">{meeting.time}</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Users className="w-3 h-3" />
                          <span className="text-xs">{meeting.with}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Button 
                variant="outline"
                className="w-full mt-4 rounded-xl border-2 border-dashed border-primary/30 bg-transparent hover:bg-primary/5 text-primary"
              >
                View All Meetings
              </Button>
            </Card>

            {/* Detailed Event Card */}
            <Card className="p-6 rounded-2xl border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5">
              <Badge className="mb-4 rounded-lg bg-chart-1/20 text-chart-1 border-chart-1/30">
                Today at 3:00 PM
              </Badge>
              
              <h3 className="mb-3">Algorithm Study Session</h3>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>3:00 PM - 5:00 PM</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Video className="w-4 h-4" />
                  <span>Online - Zoom</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <div className="flex -space-x-2">
                    {["SC", "AH", "MG"].map((avatar, i) => (
                      <Avatar key={i} className="w-6 h-6 border-2 border-background">
                        <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs">
                          {avatar}
                        </div>
                      </Avatar>
                    ))}
                  </div>
                  <span>+ You</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button className="flex-1 rounded-xl bg-primary hover:bg-primary/90 text-white">
                  Join Meeting
                </Button>
                <Button variant="outline" className="rounded-xl border-2">
                  Details
                </Button>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="p-6 rounded-2xl border-2 bg-card">
              <h4 className="mb-4">Quick Actions</h4>
              <div className="space-y-2">
                <Button 
                  variant="outline" 
                  className="w-full justify-start rounded-xl border-2 hover:border-primary/50 hover:bg-primary/5"
                >
                  <Calendar className="w-4 h-4 mr-3" />
                  Schedule Group Meeting
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start rounded-xl border-2 hover:border-primary/50 hover:bg-primary/5"
                >
                  <Clock className="w-4 h-4 mr-3" />
                  Set Study Reminder
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start rounded-xl border-2 hover:border-primary/50 hover:bg-primary/5"
                >
                  <MapPin className="w-4 h-4 mr-3" />
                  Book Study Room
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}