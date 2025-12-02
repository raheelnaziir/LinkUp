import { Button } from "./ui/button";
import { Home, Sparkles, Users, Calendar, MessageCircle, User, MessageSquare, Settings, LogOut, Menu, X, UserPlus } from "lucide-react";

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export function Sidebar({ currentPage, onNavigate, collapsed, onToggleCollapse }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'matches', label: 'Matches', icon: Sparkles },
    { id: 'groups', label: 'Groups', icon: Users },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'messages', label: 'Messages', icon: MessageCircle, badge: 3 },
    { id: 'requests', label: 'Requests', icon: UserPlus, badge: 3 },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const bottomItems = [
    { id: 'feedback', label: 'Feedback', icon: MessageSquare },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Sidebar */}
      <div className={`${collapsed ? 'w-20' : 'w-64'} h-screen bg-card border-r border-border flex flex-col sticky top-0 transition-all duration-300 ease-in-out`}>
        {/* Logo */}
        <div className="p-6 border-b border-border flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center text-white">
                <Users className="w-6 h-6" />
              </div>
              <h3 style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700 }}>LinkUp</h3>
            </div>
          )}
          {collapsed && (
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center text-white mx-auto">
              <Users className="w-6 h-6" />
            </div>
          )}
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <Button
                key={item.id}
                variant={isActive ? "default" : "ghost"}
                className={`w-full ${collapsed ? 'justify-center px-0' : 'justify-start'} h-11 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                    : 'hover:bg-primary/5 hover:text-primary'
                }`}
                onClick={() => onNavigate(item.id)}
                title={collapsed ? item.label : undefined}
              >
                <IconComponent className={`w-5 h-5 ${collapsed ? '' : 'mr-3'}`} />
                {!collapsed && (
                  <>
                    <span className="flex-1 text-left">{item.label}</span>
                    {item.badge && (
                      <span className="ml-auto bg-destructive text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
                {collapsed && item.badge && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
                )}
              </Button>
            );
          })}
        </nav>

        {/* Bottom Navigation */}
        <div className="p-4 space-y-1 border-t border-border">
          {bottomItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <Button
                key={item.id}
                variant={isActive ? "default" : "ghost"}
                className={`w-full ${collapsed ? 'justify-center px-0' : 'justify-start'} h-11 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-primary text-white' 
                    : 'hover:bg-primary/5 hover:text-primary'
                }`}
                onClick={() => onNavigate(item.id)}
                title={collapsed ? item.label : undefined}
              >
                <IconComponent className={`w-5 h-5 ${collapsed ? '' : 'mr-3'}`} />
                {!collapsed && item.label}
              </Button>
            );
          })}
          
          <Button
            variant="ghost"
            className={`w-full ${collapsed ? 'justify-center px-0' : 'justify-start'} h-11 rounded-xl hover:bg-destructive/10 hover:text-destructive transition-all duration-200`}
            onClick={() => onNavigate('login')}
            title={collapsed ? "Sign Out" : undefined}
          >
            <LogOut className={`w-5 h-5 ${collapsed ? '' : 'mr-3'}`} />
            {!collapsed && 'Sign Out'}
          </Button>
        </div>
      </div>

      {/* Toggle Button */}
      <Button
        onClick={onToggleCollapse}
        className="fixed top-6 left-[calc(var(--sidebar-width)-1.5rem)] z-50 rounded-full w-10 h-10 p-0 bg-primary hover:bg-primary/90 text-white shadow-xl transition-all duration-300"
        style={{ '--sidebar-width': collapsed ? '5rem' : '16rem' } as React.CSSProperties}
      >
        {collapsed ? <Menu className="w-5 h-5" /> : <X className="w-5 h-5" />}
      </Button>
    </>
  );
}