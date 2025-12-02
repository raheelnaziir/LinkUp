import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Avatar } from "./ui/avatar";
import { ScrollArea } from "./ui/scroll-area";
import { 
  Search, X, Send, Smile, Paperclip, Mic, MoreVertical, 
  Phone, Video, Info, ChevronLeft, ChevronRight,
  Check, CheckCheck, Heart, Clock, Sparkles, Calendar,
  File, Image as ImageIcon, Pin, Users, Settings, MessageCircle
} from "lucide-react";
import { Toast } from "./Toast";

interface MessagesPageProps {
  onNavigate: (page: string) => void;
}

interface Conversation {
  id: number;
  name: string;
  avatar: string;
  course: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  type: "direct" | "group";
  compatibility?: number;
}

interface Message {
  id: number;
  sender: string;
  avatar: string;
  content: string;
  time: string;
  mine: boolean;
  status?: "sent" | "delivered" | "read";
  emotion?: "positive" | "neutral" | "question";
}

export function MessagesPage({ onNavigate }: MessagesPageProps) {
  const [conversationsCollapsed, setConversationsCollapsed] = useState(false);
  const [contextPanelOpen, setContextPanelOpen] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [messageInput, setMessageInput] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedConversation, setSelectedConversation] = useState<number>(1);
  const [isTyping, setIsTyping] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

  const conversations: Conversation[] = [
    { 
      id: 1, 
      name: "Sarah Chen", 
      avatar: "SC", 
      course: "Computer Science",
      lastMessage: "That sounds great! Let's meet at 3 PM tomorrow 😊",
      time: "2m ago",
      unread: 2,
      online: true,
      type: "direct",
      compatibility: 94
    },
    { 
      id: 2, 
      name: "Ahmed Hassan", 
      avatar: "AH", 
      course: "Data Science",
      lastMessage: "I've uploaded the dataset to our shared folder",
      time: "15m ago",
      unread: 0,
      online: true,
      type: "direct",
      compatibility: 89
    },
    { 
      id: 3, 
      name: "CS Algorithm Study", 
      avatar: "CS", 
      course: "Group • 5 members",
      lastMessage: "Maria: Who's joining the study session?",
      time: "1h ago",
      unread: 5,
      online: false,
      type: "group"
    },
    { 
      id: 4, 
      name: "Maria Khan", 
      avatar: "MK", 
      course: "UX Design",
      lastMessage: "I'll send you the wireframes by tonight",
      time: "3h ago",
      unread: 0,
      online: false,
      type: "direct",
      compatibility: 87
    },
    { 
      id: 5, 
      name: "Data Science Project", 
      avatar: "DS", 
      course: "Group • 4 members",
      lastMessage: "You: Sounds good! Let's do it",
      time: "Yesterday",
      unread: 0,
      online: false,
      type: "group"
    },
  ];

  const messages: Message[] = [
    {
      id: 1,
      sender: "Sarah Chen",
      avatar: "SC",
      content: "Hey! I saw your post about needing help with the algorithm assignment. I'd love to collaborate!",
      time: "10:30 AM",
      mine: false,
      status: "read",
      emotion: "positive"
    },
    {
      id: 2,
      sender: "You",
      avatar: "AY",
      content: "Oh that's perfect! I've been stuck on the dynamic programming section. Are you free this week?",
      time: "10:32 AM",
      mine: true,
      status: "read",
      emotion: "question"
    },
    {
      id: 3,
      sender: "Sarah Chen",
      avatar: "SC",
      content: "Yes! I'm actually really comfortable with DP. How about we meet tomorrow?",
      time: "10:33 AM",
      mine: false,
      status: "read",
      emotion: "positive"
    },
    {
      id: 4,
      sender: "You",
      avatar: "AY",
      content: "That would be amazing! What time works for you?",
      time: "10:35 AM",
      mine: true,
      status: "read",
      emotion: "question"
    },
    {
      id: 5,
      sender: "Sarah Chen",
      avatar: "SC",
      content: "That sounds great! Let's meet at 3 PM tomorrow 😊",
      time: "10:37 AM",
      mine: false,
      status: "read",
      emotion: "positive"
    },
    {
      id: 6,
      sender: "You",
      avatar: "AY",
      content: "Perfect! See you then 🎉",
      time: "10:38 AM",
      mine: true,
      status: "delivered",
      emotion: "positive"
    },
  ];

  const activeConvo = conversations.find(c => c.id === selectedConversation);

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      setToast({ message: "Message sent! ✉️", type: "success" });
      setMessageInput("");
      // Simulate typing indicator
      setTimeout(() => setIsTyping(true), 1000);
      setTimeout(() => setIsTyping(false), 3000);
    }
  };

  const getEmotionGradient = (emotion?: string) => {
    switch (emotion) {
      case "positive": return "from-chart-5/5 to-chart-5/10";
      case "question": return "from-primary/5 to-accent/10";
      default: return "from-muted/30 to-muted/50";
    }
  };

  const filteredConversations = conversations.filter(conv => {
    if (activeFilter === "groups") return conv.type === "group";
    if (activeFilter === "direct") return conv.type === "direct";
    if (activeFilter === "unread") return conv.unread > 0;
    return true;
  });

  return (
    <div className="h-screen bg-background flex overflow-hidden">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Left Sidebar - Conversations */}
      <div 
        className={`${conversationsCollapsed ? 'w-0' : 'w-96'} transition-all duration-300 ease-in-out overflow-hidden bg-card flex flex-col border-r border-border/50`}
      >
        {/* Conversations Header */}
        <div className="p-6 border-b border-border/50 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-primary" />
              Messages
            </h2>
            <div className="flex items-center gap-2">
              {!searchExpanded && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSearchExpanded(true)}
                  className="rounded-lg w-9 h-9 p-0"
                >
                  <Search className="w-4 h-4" />
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setConversationsCollapsed(true)}
                className="rounded-lg w-9 h-9 p-0"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Search Bar */}
          {searchExpanded && (
            <div className="flex items-center gap-2 animate-fade-in">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search conversations..."
                  className="pl-9 rounded-xl border-2 h-10"
                  autoFocus
                />
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchExpanded(false);
                  setSearchQuery("");
                }}
                className="rounded-lg w-9 h-9 p-0"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          )}

          {/* Filter Tabs */}
          <div className="flex gap-2">
            {["all", "direct", "groups", "unread"].map((filter) => (
              <Button
                key={filter}
                variant={activeFilter === filter ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-lg capitalize text-xs px-3 ${
                  activeFilter === filter 
                    ? "bg-primary text-white" 
                    : "hover:bg-primary/5"
                }`}
              >
                {filter}
              </Button>
            ))}
          </div>
        </div>

        {/* Conversations List */}
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-2">
            {filteredConversations.map((conv) => (
              <div
                key={conv.id}
                onClick={() => setSelectedConversation(conv.id)}
                className={`p-4 rounded-2xl cursor-pointer transition-all duration-200 ${
                  selectedConversation === conv.id
                    ? "bg-primary/10 border-2 border-primary/30 shadow-sm"
                    : "bg-muted/20 border-2 border-transparent hover:border-primary/20 hover:bg-muted/30"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="relative flex-shrink-0">
                    <Avatar className="w-12 h-12 border-2 border-background">
                      <div className={`w-full h-full ${
                        conv.type === "group" 
                          ? "bg-gradient-to-br from-chart-3 to-chart-4"
                          : "bg-gradient-to-br from-primary to-accent"
                      } flex items-center justify-center text-white`}>
                        {conv.avatar}
                      </div>
                    </Avatar>
                    {conv.online && (
                      <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-chart-5 border-2 border-card rounded-full"></div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="truncate">{conv.name}</h4>
                      <span className="text-xs text-muted-foreground flex-shrink-0 ml-2">
                        {conv.time}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2 truncate">
                      {conv.course}
                    </p>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-muted-foreground truncate flex-1">
                        {conv.lastMessage}
                      </p>
                      {conv.unread > 0 && (
                        <Badge className="ml-2 rounded-full bg-destructive text-white border-0 h-5 min-w-[20px] px-1.5 text-xs">
                          {conv.unread}
                        </Badge>
                      )}
                    </div>
                    {conv.compatibility && (
                      <div className="mt-2 flex items-center gap-1 text-xs text-primary">
                        <Heart className="w-3 h-3 fill-primary" />
                        <span>{conv.compatibility}% compatible</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Collapsed Sidebar Toggle */}
      {conversationsCollapsed && (
        <Button
          onClick={() => setConversationsCollapsed(false)}
          className="absolute top-6 left-4 z-50 rounded-full w-10 h-10 p-0 bg-primary text-white shadow-xl hover:shadow-2xl"
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
      )}

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-card min-w-0 h-screen max-h-screen overflow-hidden">
        {/* Chat Header */}
        {activeConvo && (
          <div className="px-6 py-4 border-b border-border/50 bg-card flex-shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Avatar className="w-12 h-12 border-2 border-primary/10">
                    <div className={`w-full h-full ${
                      activeConvo.type === "group" 
                        ? "bg-gradient-to-br from-chart-3 to-chart-4"
                        : "bg-gradient-to-br from-primary to-accent"
                    } flex items-center justify-center text-white`}>
                      {activeConvo.avatar}
                    </div>
                  </Avatar>
                  {activeConvo.online && (
                    <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-chart-5 border-2 border-card rounded-full"></div>
                  )}
                </div>
                <div>
                  <h3 className="mb-1">{activeConvo.name}</h3>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span>{activeConvo.course}</span>
                    {activeConvo.online && (
                      <span className="flex items-center gap-1 text-chart-5">
                        <div className="w-1.5 h-1.5 bg-chart-5 rounded-full animate-pulse"></div>
                        Online
                      </span>
                    )}
                    {activeConvo.compatibility && (
                      <span className="flex items-center gap-1 text-primary">
                        <Heart className="w-3 h-3 fill-primary" />
                        {activeConvo.compatibility}%
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="rounded-xl hover:bg-muted/50"
                  onClick={() => setToast({ message: "Voice call started 📞", type: "info" })}
                >
                  <Phone className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="rounded-xl hover:bg-muted/50"
                  onClick={() => setToast({ message: "Video call started 📹", type: "info" })}
                >
                  <Video className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onNavigate('profile')}
                  className="rounded-xl px-4 hover:bg-muted/50"
                >
                  View Profile
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setContextPanelOpen(!contextPanelOpen)}
                  className="rounded-xl hover:bg-muted/50"
                >
                  <Info className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Messages Area - Scrollable */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className="px-6 py-4">
            <div className="max-w-4xl mx-auto space-y-4">
              {/* Date Separator */}
              <div className="flex items-center justify-center my-4">
                <div className="px-4 py-2 bg-muted/50 backdrop-blur-sm rounded-full border border-border/50">
                  <span className="text-sm text-muted-foreground">Earlier today</span>
                </div>
              </div>

              {/* AI Meeting Suggestion */}
              <div className="flex justify-center my-4">
                <Card className="p-4 rounded-2xl border-2 border-primary/20 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 max-w-md shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm mb-3">
                        🗓️ You both are free tomorrow at 3 PM. Would you like to schedule a study session?
                      </p>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          className="rounded-lg bg-primary hover:bg-primary/90 text-white text-xs"
                          onClick={() => {
                            setToast({ message: "Meeting scheduled! 📅", type: "success" });
                            onNavigate('calendar');
                          }}
                        >
                          <Calendar className="w-3 h-3 mr-1" />
                          Schedule It
                        </Button>
                        <Button 
                          size="sm" 
                          variant="ghost"
                          className="rounded-lg text-xs hover:bg-muted/50"
                          onClick={() => setToast({ message: "Suggestion dismissed", type: "info" })}
                        >
                          Not now
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Messages */}
              {messages.map((msg, index) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.mine ? "justify-end" : "justify-start"} animate-fade-in`}
                >
                  <div className={`flex gap-3 max-w-[70%] ${msg.mine ? "flex-row-reverse" : ""}`}>
                    {!msg.mine && (
                      <Avatar className="w-10 h-10 border-2 border-background flex-shrink-0">
                        <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-sm">
                          {msg.avatar}
                        </div>
                      </Avatar>
                    )}

                    <div className={`flex flex-col ${msg.mine ? "items-end" : "items-start"}`}>
                      <div
                        className={`relative px-5 py-3 rounded-3xl ${
                          msg.mine
                            ? "rounded-br-lg bg-gradient-to-br from-primary to-accent text-white shadow-sm"
                            : `rounded-bl-lg bg-gradient-to-br ${getEmotionGradient(msg.emotion)} backdrop-blur-sm border border-border/50 shadow-sm`
                        }`}
                      >
                        <p className={`${msg.mine ? "text-white" : "text-foreground"} text-sm leading-relaxed`}>
                          {msg.content}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 mt-1 px-2">
                        <span className="text-xs text-muted-foreground">{msg.time}</span>
                        {msg.mine && msg.status && (
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            {msg.status === "read" ? (
                              <CheckCheck className="w-3 h-3 text-primary" />
                            ) : msg.status === "delivered" ? (
                              <CheckCheck className="w-3 h-3" />
                            ) : (
                              <Check className="w-3 h-3" />
                            )}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start animate-fade-in">
                  <div className="flex gap-3 items-end">
                    <Avatar className="w-10 h-10 border-2 border-background">
                      <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-sm">
                        SC
                      </div>
                    </Avatar>
                    <div className="px-5 py-3 rounded-3xl rounded-bl-lg bg-muted/50 border border-border/50 shadow-sm">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Spacer */}
              <div className="h-4"></div>
            </div>
          </div>
        </div>

        {/* Message Input - Fixed at Bottom */}
        <div className="flex-shrink-0 px-6 py-4 border-t border-border/50 bg-card">
          <div className="max-w-4xl mx-auto">
            {/* Quick Reactions */}
            <div className="flex gap-2 mb-3">
              <Button
                variant="ghost"
                size="sm"
                className="rounded-full bg-muted/30 hover:bg-primary/10 text-xs px-3 py-1.5 h-auto"
                onClick={() => {
                  setMessageInput("Sounds good! 👍");
                }}
              >
                👍 Sounds good
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="rounded-full bg-muted/30 hover:bg-primary/10 text-xs px-3 py-1.5 h-auto"
                onClick={() => {
                  setMessageInput("Let's do it!");
                }}
              >
                🎯 Let's do it
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="rounded-full bg-muted/30 hover:bg-primary/10 text-xs px-3 py-1.5 h-auto"
                onClick={() => {
                  setMessageInput("Thanks! 🙏");
                }}
              >
                🙏 Thanks
              </Button>
            </div>

            {/* Input Field with Icons */}
            <div className="flex items-center gap-3">
              <div className="flex-1 relative">
                <div className="flex items-center gap-2 pl-3 pr-4 py-2.5 rounded-3xl bg-muted/30 border-2 border-border/50 focus-within:border-primary focus-within:shadow-lg transition-all shadow-sm hover:border-primary/30">
                  {/* Left Side - Upload File Icon */}
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="rounded-full w-9 h-9 p-0 hover:bg-primary/10 flex-shrink-0 transition-colors"
                    onClick={() => setToast({ message: "Upload file dialog opened 📎", type: "info" })}
                    title="Upload file"
                  >
                    <Paperclip className="w-4.5 h-4.5 text-muted-foreground hover:text-primary transition-colors" />
                  </Button>
                  
                  {/* Text Input Field */}
                  <Input
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    placeholder="Write a message…"
                    className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 px-2 h-9 placeholder:text-muted-foreground/60"
                  />

                  {/* Right Side - Audio/Voice Icon */}
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="rounded-full w-9 h-9 p-0 hover:bg-primary/10 flex-shrink-0 transition-colors"
                    onClick={() => setToast({ message: "Voice input started 🎤", type: "info" })}
                    title="Voice message"
                  >
                    <Mic className="w-4.5 h-4.5 text-muted-foreground hover:text-primary transition-colors" />
                  </Button>
                </div>
              </div>

              {/* Send Button */}
              <Button
                onClick={handleSendMessage}
                disabled={!messageInput.trim()}
                className="rounded-full w-12 h-12 p-0 bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0 group"
                title="Send message"
              >
                <Send className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Button>
            </div>

            {/* Helper Text */}
            <p className="text-xs text-muted-foreground mt-2 ml-1 flex items-center gap-4">
              <span className="flex items-center gap-1">
                <Paperclip className="w-3 h-3" />
                Upload files
              </span>
              <span className="flex items-center gap-1">
                <Mic className="w-3 h-3" />
                Voice message
              </span>
              <span className="flex items-center gap-1">
                <Send className="w-3 h-3" />
                Send (Enter)
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Right Context Panel */}
      {contextPanelOpen && activeConvo && (
        <div className="w-80 border-l border-border/50 bg-card flex flex-col animate-slide-in-right">
          <div className="px-6 py-6 border-b border-border/50 flex items-center justify-between">
            <h3>Details</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setContextPanelOpen(false)}
              className="rounded-lg w-9 h-9 p-0 hover:bg-muted/50"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <ScrollArea className="flex-1 px-6 py-6">
            <div className="space-y-6">
              {/* Profile Section */}
              <div className="text-center">
                <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-primary/10">
                  <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-3xl">
                    {activeConvo.avatar}
                  </div>
                </Avatar>
                <h3 className="mb-1">{activeConvo.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{activeConvo.course}</p>
                {activeConvo.compatibility && (
                  <Badge className="rounded-full bg-primary/10 text-primary border-primary/20">
                    <Heart className="w-3 h-3 mr-1 fill-primary" />
                    {activeConvo.compatibility}% Match
                  </Badge>
                )}
              </div>

              {/* Quick Actions */}
              <div>
                <h4 className="mb-3">Quick Actions</h4>
                <div className="space-y-2">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start rounded-xl hover:bg-muted/50"
                    onClick={() => {
                      setToast({ message: "Meeting scheduled! 📅", type: "success" });
                      onNavigate('calendar');
                    }}
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Meeting
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start rounded-xl hover:bg-muted/50"
                    onClick={() => onNavigate('profile')}
                  >
                    <Users className="w-4 h-4 mr-2" />
                    View Profile
                  </Button>
                </div>
              </div>

              {/* Shared Files */}
              <div>
                <h4 className="mb-3">Shared Files (3)</h4>
                <div className="space-y-2">
                  <div className="p-3 rounded-xl bg-muted/20 border border-border/50 flex items-center gap-3 hover:bg-muted/30 cursor-pointer transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-chart-1/10 flex items-center justify-center">
                      <File className="w-5 h-5 text-chart-1" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm truncate">Assignment_Draft.pdf</p>
                      <p className="text-xs text-muted-foreground">2.4 MB</p>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-muted/20 border border-border/50 flex items-center gap-3 hover:bg-muted/30 cursor-pointer transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-chart-5/10 flex items-center justify-center">
                      <ImageIcon className="w-5 h-5 text-chart-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm truncate">Wireframe_v2.png</p>
                      <p className="text-xs text-muted-foreground">1.8 MB</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pinned Messages */}
              <div>
                <h4 className="mb-3">Pinned Messages</h4>
                <div className="p-3 rounded-xl bg-primary/5 border border-primary/20">
                  <div className="flex items-start gap-2 mb-2">
                    <Pin className="w-3 h-3 text-primary mt-1 flex-shrink-0" />
                    <p className="text-sm">Meeting at 3 PM tomorrow in the library study room.</p>
                  </div>
                  <p className="text-xs text-muted-foreground">Pinned by Sarah</p>
                </div>
              </div>
            </div>
          </ScrollArea>
        </div>
      )}
    </div>
  );
}