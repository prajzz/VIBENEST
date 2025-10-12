import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Heart, Brain, Users, Shield, Star, Quote } from "lucide-react";

interface LandingPageProps {
  onGetStarted: () => void;
  onTakeQuiz: () => void;
  onExploreResources: () => void;
}

export function LandingPage({ onGetStarted, onTakeQuiz, onExploreResources }: LandingPageProps) {
  const features = [
    {
      icon: <Heart className="w-8 h-8 text-primary" />,
      title: "Daily Mood Tracking",
      description: "Track your emotional wellness with simple, intuitive tools designed for young people."
    },
    {
      icon: <Brain className="w-8 h-8 text-primary" />,
      title: "Wellness Resources",
      description: "Access guided meditations, breathing exercises, and mindfulness activities."
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Supportive Community",
      description: "Connect with peers in a safe, moderated environment where you can share and support each other."
    },
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: "Privacy & Security",
      description: "Your data is protected with advanced security measures and complete privacy controls."
    }
  ];

  const testimonials = [
    {
      name: "Alex, 19",
      text: "This platform helped me develop healthy coping strategies and connect with others who understand what I'm going through.",
      rating: 5
    },
    {
      name: "Maya, 22",
      text: "The habit tracker was a game-changer for me. I finally feel in control of my mental health journey.",
      rating: 5
    },
    {
      name: "Jordan, 20",
      text: "The community support here is incredible. I never felt judged, only supported and understood.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-green-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-6xl mb-6 text-gray-800">
                Your Mental Health <span className="text-primary">Matters</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg">
                A safe, supportive platform designed specifically for young people to build mental wellness habits, 
                connect with peers, and access professional resources.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" onClick={onGetStarted} className="bg-primary hover:bg-primary/90">
                  Get Started
                </Button>
                <Button size="lg" variant="outline" onClick={onTakeQuiz}>
                  Take Wellness Quiz
                </Button>
                <Button size="lg" variant="ghost" onClick={onExploreResources}>
                  Explore Resources
                </Button>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1752650143737-71844bd21c83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGRpdmVyc2UlMjB5b3VuZyUyMHBlb3BsZSUyMG1lbnRhbCUyMGhlYWx0aCUyMHdlbGxuZXNzfGVufDF8fHx8MTc1OTMxMTgyNXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Happy diverse young people"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4 text-gray-800">
              Tools for Your Mental Wellness Journey
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything you need to build healthy habits, track your progress, and connect with a supportive community.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4 text-gray-800">
              Real Stories from Real People
            </h2>
            <p className="text-lg text-gray-600">
              See how MindfulYouth has helped young people on their mental health journey.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center mb-4">
                    <Quote className="w-6 h-6 text-primary mr-2" />
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
                  <p className="text-sm text-muted-foreground">- {testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl mb-6">
            Ready to Start Your Wellness Journey?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Join thousands of young people who are taking control of their mental health with MindfulYouth.
          </p>
          <Button size="lg" variant="secondary" onClick={onGetStarted}>
            Join MindfulYouth Today
          </Button>
        </div>
      </section>
    </div>
  );
}