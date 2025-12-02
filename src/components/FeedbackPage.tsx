import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { MessageCircle, Send, Heart, Sparkles, CheckCircle2, Star } from "lucide-react";

interface FeedbackPageProps {
  onNavigate: (page: string) => void;
}

export function FeedbackPage({ onNavigate }: FeedbackPageProps) {
  const [submitted, setSubmitted] = useState(false);
  const [rating, setRating] = useState<number>(0);
  const [hoveredRating, setHoveredRating] = useState<number>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onNavigate('dashboard');
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <Card className="max-w-md w-full p-8 rounded-2xl border-2 text-center bg-card animate-fade-in-up">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-white" />
          </div>
          <h2 className="mb-3">Thank you for your feedback! 🎉</h2>
          <p className="text-muted-foreground mb-6">
            We truly appreciate you taking the time to help us improve LinkUp. 
            Your input helps us create a better collaboration experience for everyone!
          </p>
          <div className="flex gap-3">
            <Button 
              onClick={() => onNavigate('dashboard')}
              className="flex-1 rounded-xl bg-primary hover:bg-primary/90 text-white"
            >
              Back to Dashboard
            </Button>
            <Button 
              onClick={() => setSubmitted(false)}
              variant="outline"
              className="flex-1 rounded-xl border-2"
            >
              Send More Feedback
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-white rounded-2xl shadow-lg flex items-center justify-center">
              <MessageCircle className="w-8 h-8 text-primary" />
            </div>
            <h1 className="mb-3">We're improving LinkUp with your help! 💙</h1>
            <p className="text-muted-foreground">
              Your feedback is invaluable in shaping the future of peer collaboration. 
              Share your thoughts, suggestions, or report any issues you've encountered.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Feedback Form */}
          <div className="lg:col-span-2">
            <Card className="p-8 rounded-2xl border-2 bg-card">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Rating Section */}
                <div>
                  <Label className="mb-3 block">How would you rate your LinkUp experience?</Label>
                  <div className="flex gap-2 justify-center p-6 bg-muted/30 rounded-xl">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onMouseEnter={() => setHoveredRating(star)}
                        onMouseLeave={() => setHoveredRating(0)}
                        onClick={() => setRating(star)}
                        className="transition-transform hover:scale-110"
                      >
                        <Star
                          className={`w-12 h-12 transition-colors ${
                            star <= (hoveredRating || rating)
                              ? 'fill-primary text-primary'
                              : 'text-muted-foreground'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  {rating > 0 && (
                    <p className="text-center mt-2 text-muted-foreground">
                      {rating === 5 && "Amazing! We're thrilled you love it! 🎉"}
                      {rating === 4 && "Great! We're glad you're enjoying LinkUp! ⭐"}
                      {rating === 3 && "Thanks! We're working to make it better! 💪"}
                      {rating === 2 && "We hear you. Let us know how we can improve! 🤔"}
                      {rating === 1 && "Oh no! Please tell us what went wrong. 😔"}
                    </p>
                  )}
                </div>

                {/* Feedback Type */}
                <div>
                  <Label className="mb-3 block">What would you like to share?</Label>
                  <RadioGroup defaultValue="suggestion" className="space-y-3">
                    <div className="flex items-center space-x-3 p-4 rounded-xl border-2 border-border hover:border-primary/50 transition-colors cursor-pointer">
                      <RadioGroupItem value="suggestion" id="suggestion" />
                      <Label htmlFor="suggestion" className="cursor-pointer flex-1">
                        💡 Feature Suggestion
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 p-4 rounded-xl border-2 border-border hover:border-primary/50 transition-colors cursor-pointer">
                      <RadioGroupItem value="bug" id="bug" />
                      <Label htmlFor="bug" className="cursor-pointer flex-1">
                        🐛 Bug Report
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 p-4 rounded-xl border-2 border-border hover:border-primary/50 transition-colors cursor-pointer">
                      <RadioGroupItem value="improvement" id="improvement" />
                      <Label htmlFor="improvement" className="cursor-pointer flex-1">
                        ✨ General Improvement
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 p-4 rounded-xl border-2 border-border hover:border-primary/50 transition-colors cursor-pointer">
                      <RadioGroupItem value="praise" id="praise" />
                      <Label htmlFor="praise" className="cursor-pointer flex-1">
                        ❤️ Appreciation & Praise
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Email */}
                <div>
                  <Label htmlFor="email" className="mb-2 block">
                    Email Address (Optional)
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@university.edu"
                    className="h-12 rounded-xl bg-input-background border-2 focus:border-primary transition-all"
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    We'll only use this to follow up on your feedback if needed
                  </p>
                </div>

                {/* Feedback Message */}
                <div>
                  <Label htmlFor="feedback" className="mb-2 block">
                    Share your thoughts
                  </Label>
                  <Textarea
                    id="feedback"
                    placeholder="Tell us what's on your mind... We're all ears! 👂"
                    className="min-h-32 rounded-xl bg-input-background border-2 focus:border-primary transition-all resize-none"
                    required
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    Be as detailed as you'd like. Every word helps us improve!
                  </p>
                </div>

                {/* Progress Indicator */}
                <div className="p-4 rounded-xl bg-blue-light/30 border border-primary/20">
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="mb-1">Your feedback matters!</h4>
                      <p className="text-muted-foreground text-sm">
                        We review every submission and regularly implement user suggestions. 
                        Join us in making LinkUp the best collaboration platform for students!
                      </p>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <Button 
                  type="submit" 
                  className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Submit Feedback
                </Button>
              </form>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card className="p-6 rounded-2xl border-2 bg-card">
              <h3 className="mb-4">Community Impact</h3>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <div className="text-primary mb-1">2,847</div>
                  <p className="text-muted-foreground">Feedback Received</p>
                </div>
                <div className="p-4 rounded-xl bg-chart-5/5 border border-chart-5/20">
                  <div className="text-chart-5 mb-1">156</div>
                  <p className="text-muted-foreground">Features Implemented</p>
                </div>
                <div className="p-4 rounded-xl bg-chart-2/5 border border-chart-2/20">
                  <div className="text-chart-2 mb-1">94%</div>
                  <p className="text-muted-foreground">User Satisfaction</p>
                </div>
              </div>
            </Card>

            {/* Recent Updates */}
            <Card className="p-6 rounded-2xl border-2 bg-card">
              <h3 className="mb-4">Recent Updates</h3>
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-muted/50 border border-border">
                  <div className="flex items-start gap-2 mb-1">
                    <CheckCircle2 className="w-4 h-4 text-chart-5 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm">Smart Matching</h4>
                      <p className="text-xs text-muted-foreground">Based on your feedback</p>
                    </div>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-muted/50 border border-border">
                  <div className="flex items-start gap-2 mb-1">
                    <CheckCircle2 className="w-4 h-4 text-chart-5 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm">Dark Mode</h4>
                      <p className="text-xs text-muted-foreground">Requested by 500+ users</p>
                    </div>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-muted/50 border border-border">
                  <div className="flex items-start gap-2 mb-1">
                    <CheckCircle2 className="w-4 h-4 text-chart-5 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm">Calendar Integration</h4>
                      <p className="text-xs text-muted-foreground">Top requested feature</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Support Card */}
            <Card className="p-6 rounded-2xl border-2 bg-gradient-to-br from-primary/10 via-accent/10 to-lavender/10">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-white rounded-full flex items-center justify-center shadow-lg">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <h4 className="mb-2">Need Help?</h4>
                <p className="text-muted-foreground mb-4 text-sm">
                  Our support team is here for you 24/7
                </p>
                <Button 
                  variant="outline"
                  className="w-full rounded-xl border-2"
                >
                  Contact Support
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
