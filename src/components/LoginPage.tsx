import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { Mail, Lock, ArrowRight, Users } from "lucide-react";

interface LoginPageProps {
  onNavigate: (page: string) => void;
}

export function LoginPage({ onNavigate }: LoginPageProps) {
  return (
    <div className="min-h-screen flex">
      {/* Left Side - Brand & Description */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#6B7FD7] to-[#B8A7E8] p-12 items-center justify-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-20 w-32 h-32 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-md text-white">
          <div className="mb-8 flex items-center gap-3">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Users className="w-9 h-9 text-white" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-white text-5xl tracking-tight" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700 }}>LinkUp</h1>
            </div>
          </div>
          
          <h2 className="mb-4 text-white text-3xl">Connect. Collaborate. Succeed Together.</h2>
          <p className="text-white/90 mb-8 text-lg leading-relaxed">
            Join thousands of students finding their perfect study partners and project collaborators. 
            Build meaningful connections that enhance your learning journey.
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md animate-fade-in-up">
          <div className="mb-8 lg:hidden flex items-center justify-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-primary" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700 }}>LinkUp</h2>
          </div>

          <div className="mb-8">
            <h2 className="mb-2">Welcome back!</h2>
            <p className="text-muted-foreground">
              Ready to link up and collaborate again? Sign in to continue your journey.
            </p>
          </div>

          {/* Social Login */}
          <div className="space-y-3 mb-6">
            <Button 
              variant="outline" 
              className="w-full h-12 rounded-xl border-2 hover:border-primary hover:bg-primary/5 transition-all duration-200"
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full h-12 rounded-xl border-2 hover:border-primary hover:bg-primary/5 transition-all duration-200"
            >
              <div className="w-5 h-5 mr-2 rounded bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white">
                <span className="text-xs">ID</span>
              </div>
              Sign in with Campus ID
            </Button>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="bg-background px-4 text-muted-foreground">or continue with email</span>
            </div>
          </div>

          {/* Email/Password Form */}
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onNavigate('dashboard'); }}>
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@university.edu"
                className="h-12 rounded-xl bg-input-background border-2 focus:border-primary transition-all duration-200"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-primary" />
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                className="h-12 rounded-xl bg-input-background border-2 focus:border-primary transition-all duration-200"
                required
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox id="remember" />
                <label
                  htmlFor="remember"
                  className="text-sm text-muted-foreground cursor-pointer"
                >
                  Remember me
                </label>
              </div>
              <a href="#" className="text-sm text-primary hover:underline">
                Forgot password?
              </a>
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl transition-all duration-200 group"
            >
              Sign In
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-muted-foreground">
              Don't have an account?{" "}
              <button 
                onClick={() => onNavigate('dashboard')} 
                className="text-primary hover:underline"
              >
                Sign up for free
              </button>
            </p>
          </div>

          {/* Accessibility Notice */}
          <div className="mt-8 p-4 bg-blue-light/30 rounded-xl border border-primary/20">
            <p className="text-sm text-center text-muted-foreground">
              🌟 LinkUp is designed with accessibility in mind. 
              Use Tab to navigate, Enter to select.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}