import { useState, useEffect } from "react";
import { LoginPage } from "./components/LoginPage";
import { Dashboard } from "./components/Dashboard";
import { SmartMatch } from "./components/SmartMatch";
import { GroupBoard } from "./components/GroupBoard";
import { CalendarPage } from "./components/CalendarPage";
import { ProfilePage } from "./components/ProfilePage";
import { FeedbackPage } from "./components/FeedbackPage";
import { SettingsPage } from "./components/SettingsPage";
import { MessagesPage } from "./components/MessagesPage";
import { RequestsPage } from "./components/RequestsPage";
import { Sidebar } from "./components/Sidebar";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("login");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [fontSize, setFontSize] = useState<string>("normal");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [accentColor, setAccentColor] = useState<string>("blue");

  const accentColorMap: Record<string, { primary: string; accent: string }> = {
    blue: { primary: "#6B7FD7", accent: "#B8A7E8" },
    purple: { primary: "#9333EA", accent: "#C084FC" },
    green: { primary: "#10B981", accent: "#6EE7B7" },
    pink: { primary: "#EC4899", accent: "#F9A8D4" },
    orange: { primary: "#F97316", accent: "#FDBA74" },
  };

  // Apply theme to document
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  // Apply font size
  useEffect(() => {
    if (fontSize === "large") {
      document.documentElement.style.setProperty("--font-size", "18px");
    } else {
      document.documentElement.style.setProperty("--font-size", "16px");
    }
  }, [fontSize]);

  // Apply accent color
  useEffect(() => {
    const colors = accentColorMap[accentColor];
    if (colors) {
      document.documentElement.style.setProperty("--primary", colors.primary);
      document.documentElement.style.setProperty("--accent", colors.accent);
    }
  }, [accentColor]);

  const handleNavigation = (page: string) => {
    setCurrentPage(page);
    // Scroll to top on navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleThemeChange = (newTheme: "light" | "dark") => {
    setTheme(newTheme);
  };

  const handleFontSizeChange = (size: string) => {
    setFontSize(size);
  };

  const handleAccentColorChange = (color: string) => {
    setAccentColor(color);
  };

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  // Login page doesn't need sidebar
  if (currentPage === "login") {
    return <LoginPage onNavigate={handleNavigation} />;
  }

  // Render current page component
  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard onNavigate={handleNavigation} />;
      case "matches":
        return <SmartMatch onNavigate={handleNavigation} />;
      case "groups":
        return <GroupBoard onNavigate={handleNavigation} />;
      case "calendar":
        return <CalendarPage onNavigate={handleNavigation} />;
      case "profile":
        return (
          <ProfilePage 
            onNavigate={handleNavigation}
            theme={theme}
            onThemeChange={handleThemeChange}
            fontSize={fontSize}
            onFontSizeChange={handleFontSizeChange}
            accentColor={accentColor}
            onAccentColorChange={handleAccentColorChange}
          />
        );
      case "feedback":
        return <FeedbackPage onNavigate={handleNavigation} />;
      case "settings":
        return (
          <SettingsPage
            onNavigate={handleNavigation}
            theme={theme}
            onThemeChange={handleThemeChange}
            accentColor={accentColor}
            onAccentColorChange={handleAccentColorChange}
          />
        );
      case "messages":
        return <MessagesPage onNavigate={handleNavigation} />;
      case "requests":
        return <RequestsPage onNavigate={handleNavigation} />;
      default:
        return <Dashboard onNavigate={handleNavigation} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar 
        currentPage={currentPage} 
        onNavigate={handleNavigation}
        collapsed={sidebarCollapsed}
        onToggleCollapse={toggleSidebar}
      />
      <main className="flex-1 overflow-y-auto">
        {renderPage()}
      </main>
    </div>
  );
}