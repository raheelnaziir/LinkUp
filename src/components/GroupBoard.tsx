import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar } from "./ui/avatar";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { Users, Plus, MessageCircle, Paperclip, Send, MoreVertical, Calendar, CheckCircle2, Circle, Clock, Search, X, ChevronDown, ChevronUp } from "lucide-react";
import { Toast } from "./Toast";

interface GroupBoardProps {
  onNavigate: (page: string) => void;
}

export function GroupBoard({ onNavigate }: GroupBoardProps) {
  const [message, setMessage] = useState("");
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [chatVisible, setChatVisible] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

  const groupMembers = [
    { id: 1, name: "Ayesha", avatar: "AY", role: "Admin", online: true },
    { id: 2, name: "Sarah", avatar: "SC", role: "Member", online: true },
    { id: 3, name: "Ahmed", avatar: "AH", role: "Member", online: false },
    { id: 4, name: "Maria", avatar: "MG", role: "Member", online: true },
  ];

  const tasks = {
    pending: [
      { id: 1, title: "Research user personas", assignee: "Sarah", priority: "high", dueDate: "Nov 15" },
      { id: 2, title: "Set up database schema", assignee: "Ahmed", priority: "medium", dueDate: "Nov 16" },
    ],
    inProgress: [
      { id: 3, title: "Design wireframes", assignee: "Maria", priority: "high", dueDate: "Nov 14" },
      { id: 4, title: "Implement authentication", assignee: "Ayesha", priority: "high", dueDate: "Nov 15" },
    ],
    done: [
      { id: 5, title: "Project kickoff meeting", assignee: "Team", priority: "low", dueDate: "Nov 10" },
      { id: 6, title: "Requirements gathering", assignee: "Sarah", priority: "medium", dueDate: "Nov 11" },
    ],
  };

  const messages = [
    { id: 1, sender: "Sarah", avatar: "SC", message: "Hey team! I've completed the user research. Uploading findings now. 📊", time: "10:30 AM", mine: false },
    { id: 2, sender: "You", avatar: "AY", message: "Great work Sarah! I'll review them this afternoon. 👍", time: "10:35 AM", mine: true },
    { id: 3, sender: "Maria", avatar: "MG", message: "Can we schedule a sync tomorrow at 3 PM? Would love to discuss the wireframes!", time: "11:00 AM", mine: false },
    { id: 4, sender: "You", avatar: "AY", message: "Works for me! I'll send a calendar invite. 📅", time: "11:05 AM", mine: true },
    { id: 5, sender: "Ahmed", avatar: "AH", message: "Database schema is almost done. Should we do a quick review?", time: "12:15 PM", mine: false },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-destructive/10 text-destructive border-destructive/20";
      case "medium": return "bg-chart-4/10 text-chart-4 border-chart-4/20";
      case "low": return "bg-chart-5/10 text-chart-5 border-chart-5/20";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      setToast({ message: "Message sent! ✉️", type: "success" });
      setMessage("");
    }
  };

  const handleTaskAdd = () => {
    setToast({ message: "Task added successfully! 📝", type: "success" });
  };

  const TaskCard = ({ task }: { task: any }) => (
    <div className="p-4 rounded-xl bg-card border-2 border-border hover:border-primary/50 transition-all duration-200 cursor-grab active:cursor-grabbing group">
      <div className="flex items-start justify-between mb-3">
        <h4 className="flex-1">{task.title}</h4>
        <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6 p-0">
          <MoreVertical className="w-4 h-4" />
        </Button>
      </div>
      
      <div className="flex items-center gap-2 mb-3">
        <Badge className={`rounded-lg text-xs ${getPriorityColor(task.priority)}`}>
          {task.priority}
        </Badge>
        <div className="flex items-center gap-1 text-muted-foreground">
          <Calendar className="w-3 h-3" />
          <span className="text-xs">{task.dueDate}</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Avatar className="w-6 h-6 border border-border">
          <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs">
            {task.assignee.charAt(0)}
          </div>
        </Avatar>
        <span className="text-muted-foreground text-sm">{task.assignee}</span>
      </div>
    </div>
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1">
              <div className="w-12 h-12 rounded-xl bg-chart-1 flex items-center justify-center text-white flex-shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h2 className="mb-1">CS Algorithm Study Group</h2>
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-2">
                    {groupMembers.slice(0, 4).map((member) => (
                      <Avatar key={member.id} className="w-8 h-8 border-2 border-background">
                        <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs">
                          {member.avatar}
                        </div>
                      </Avatar>
                    ))}
                  </div>
                  <span className="text-muted-foreground text-sm">4 members • 3 online</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              {/* Expandable Search */}
              <div className={`flex items-center gap-2 transition-all duration-300 ${searchExpanded ? 'w-64' : 'w-10'}`}>
                {searchExpanded ? (
                  <div className="flex items-center gap-2 w-full">
                    <Input
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search tasks..."
                      className="h-10 rounded-xl bg-input-background border-2 focus:border-primary"
                      autoFocus
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSearchExpanded(false);
                        setSearchQuery("");
                      }}
                      className="rounded-xl h-10 w-10 p-0"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSearchExpanded(true)}
                    className="rounded-xl h-10 w-10 p-0 border-2"
                  >
                    <Search className="w-4 h-4" />
                  </Button>
                )}
              </div>

              <Button 
                onClick={() => onNavigate('calendar')}
                variant="outline" 
                className="rounded-xl border-2 h-10"
              >
                <Calendar className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Schedule</span>
              </Button>
              <Button className="rounded-xl bg-primary hover:bg-primary/90 text-white h-10">
                <Paperclip className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Resources</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Kanban Board */}
          <div className={`transition-all duration-300 ${chatVisible ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Pending Column */}
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 rounded-xl bg-muted/50 border-2 border-border">
                  <div className="flex items-center gap-2">
                    <Circle className="w-5 h-5 text-chart-4" />
                    <h3>Pending</h3>
                  </div>
                  <Badge variant="secondary" className="rounded-full">
                    {tasks.pending.length}
                  </Badge>
                </div>
                
                <div className="space-y-3">
                  {tasks.pending.map((task) => (
                    <TaskCard key={task.id} task={task} />
                  ))}
                  <Button
                    onClick={handleTaskAdd}
                    variant="outline"
                    className="w-full rounded-xl border-2 border-dashed border-primary/30 bg-transparent hover:bg-primary/5 text-primary h-11"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Task
                  </Button>
                </div>
              </div>

              {/* In Progress Column */}
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 rounded-xl bg-chart-1/10 border-2 border-chart-1/30">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-chart-1" />
                    <h3>In Progress</h3>
                  </div>
                  <Badge className="rounded-full bg-chart-1/20 text-chart-1 border-chart-1/30">
                    {tasks.inProgress.length}
                  </Badge>
                </div>
                
                <div className="space-y-3">
                  {tasks.inProgress.map((task) => (
                    <TaskCard key={task.id} task={task} />
                  ))}
                  <Button
                    onClick={handleTaskAdd}
                    variant="outline"
                    className="w-full rounded-xl border-2 border-dashed border-primary/30 bg-transparent hover:bg-primary/5 text-primary h-11"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Task
                  </Button>
                </div>
              </div>

              {/* Done Column */}
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 rounded-xl bg-chart-5/10 border-2 border-chart-5/30">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-chart-5" />
                    <h3>Done</h3>
                  </div>
                  <Badge className="rounded-full bg-chart-5/20 text-chart-5 border-chart-5/30">
                    {tasks.done.length}
                  </Badge>
                </div>
                
                <div className="space-y-3">
                  {tasks.done.map((task) => (
                    <TaskCard key={task.id} task={task} />
                  ))}
                </div>
              </div>
            </div>

            {/* Group Progress */}
            <Card className="mt-6 p-6 rounded-2xl border-2 bg-card">
              <h3 className="mb-4">Group Progress</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-muted-foreground">Overall Completion</span>
                    <span className="text-primary">60%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-primary to-accent w-[60%] rounded-full"></div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                  <div className="text-center">
                    <div className="text-muted-foreground mb-1 text-sm">Total Tasks</div>
                    <div>10</div>
                  </div>
                  <div className="text-center">
                    <div className="text-muted-foreground mb-1 text-sm">Completed</div>
                    <div className="text-chart-5">6</div>
                  </div>
                  <div className="text-center">
                    <div className="text-muted-foreground mb-1 text-sm">In Progress</div>
                    <div className="text-chart-1">4</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Chat Sidebar - Collapsible */}
          <div className={`lg:col-span-1 transition-all duration-300 ${chatVisible ? 'block' : 'hidden lg:block'}`}>
            <Card className="rounded-2xl border-2 overflow-hidden flex flex-col h-[calc(100vh-200px)] bg-card">
              <div className="p-4 border-b border-border bg-muted/30 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-primary" />
                  <h3>Group Chat</h3>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setChatVisible(!chatVisible)}
                  className="rounded-lg h-8 w-8 p-0"
                >
                  {chatVisible ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                </Button>
              </div>

              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex gap-3 ${msg.mine ? 'flex-row-reverse' : ''}`}
                    >
                      <Avatar className="w-8 h-8 border border-border flex-shrink-0">
                        <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs">
                          {msg.avatar}
                        </div>
                      </Avatar>
                      <div className={`flex-1 ${msg.mine ? 'items-end' : 'items-start'} flex flex-col`}>
                        <div className="flex items-baseline gap-2 mb-1">
                          <span className={`text-sm ${msg.mine ? 'order-2' : ''}`}>{msg.sender}</span>
                          <span className="text-xs text-muted-foreground">{msg.time}</span>
                        </div>
                        <div
                          className={`p-3 rounded-2xl max-w-[85%] ${
                            msg.mine
                              ? 'bg-primary text-white rounded-br-sm'
                              : 'bg-muted rounded-bl-sm'
                          }`}
                        >
                          <p className="text-sm">{msg.message}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              <div className="p-4 border-t border-border bg-background">
                <div className="flex gap-2">
                  <Input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="rounded-xl bg-input-background border-2 focus:border-primary"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handleSendMessage();
                      }
                    }}
                  />
                  <Button 
                    className="rounded-xl bg-primary hover:bg-primary/90 text-white px-4"
                    onClick={handleSendMessage}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2 text-center">
                  Press Enter to send • Be kind and collaborative
                </p>
              </div>
            </Card>

            {/* Toggle Chat Button - Mobile */}
            <Button
              onClick={() => setChatVisible(!chatVisible)}
              className="lg:hidden fixed bottom-6 right-6 rounded-full w-14 h-14 bg-primary hover:bg-primary/90 text-white shadow-xl z-50"
            >
              <MessageCircle className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}