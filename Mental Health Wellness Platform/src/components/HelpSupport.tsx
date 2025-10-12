import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Alert, AlertDescription } from "./ui/alert";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { 
  Phone, 
  MessageSquare, 
  Globe, 
  Clock, 
  AlertTriangle, 
  Heart,
  MapPin,
  ExternalLink,
  Shield,
  Users,
  BookOpen,
  Video,
  Mail,
  Headphones
} from "lucide-react";

export function HelpSupport() {
  const [selectedCrisis, setSelectedCrisis] = useState<string | null>(null);

  const emergencyContacts = [
    {
      name: "National Suicide Prevention Lifeline",
      number: "988",
      description: "Free and confidential emotional support 24/7",
      available: "24/7",
      services: ["Crisis intervention", "Suicide prevention", "Emotional support"],
      website: "suicidepreventionlifeline.org"
    },
    {
      name: "Crisis Text Line",
      number: "Text HOME to 741741",
      description: "Free crisis support via text message",
      available: "24/7",
      services: ["Text-based crisis support", "Anonymous", "Trained counselors"],
      website: "crisistextline.org"
    },
    {
      name: "National Sexual Assault Hotline",
      number: "1-800-656-HOPE (4673)",
      description: "Support for survivors of sexual assault",
      available: "24/7",
      services: ["Crisis support", "Information", "Local referrals"],
      website: "rainn.org"
    },
    {
      name: "LGBT National Hotline",
      number: "1-888-843-4564",
      description: "Support for LGBTQ+ youth and adults",
      available: "Mon-Fri 4pm-12am, Sat 12pm-5pm ET",
      services: ["Peer support", "Information", "Local resources"],
      website: "lgbthotline.org"
    }
  ];

  const indiaEmergencyContacts = [
    {
      name: "Kiran Mental Health Helpline",
      number: "1800-599-0019",
      description: "National mental health helpline by Ministry of Health",
      available: "24/7",
      services: ["Crisis counseling", "Mental health support", "Suicide prevention"],
      website: "mohfw.gov.in"
    },
    {
      name: "AASRA Suicide Prevention",
      number: "91-22-2754-6669",
      description: "24x7 helpline for those contemplating suicide",
      available: "24/7",
      services: ["Suicide prevention", "Crisis intervention", "Emotional support"],
      website: "aasra.info"
    },
    {
      name: "Vandrevala Foundation",
      number: "1860-266-2345",
      description: "Free 24/7 mental health support and counseling",
      available: "24/7",
      services: ["Mental health support", "Crisis counseling", "Suicide prevention"],
      website: "vandrevalafoundation.com"
    },
    {
      name: "Sneha Suicide Prevention",
      number: "044-2464-0050",
      description: "Chennai-based suicide prevention and mental health support",
      available: "24/7",
      services: ["Suicide prevention", "Emotional support", "Mental health counseling"],
      website: "snehaindia.org"
    },
    {
      name: "iCall Helpline",
      number: "022-2556-3291",
      description: "Psychosocial helpline by TISS",
      available: "Mon-Sat 8am-10pm",
      services: ["Psychological support", "Counseling", "Mental health guidance"],
      website: "icallhelpline.org"
    },
    {
      name: "Connecting Trust",
      number: "080-2549-7777",
      description: "Bangalore-based crisis helpline",
      available: "24/7",
      services: ["Crisis support", "Suicide prevention", "Emotional counseling"],
      website: "connectingtrust.org"
    }
  ];

  const professionalHelp = [
    {
      type: "Therapists & Counselors",
      description: "Licensed mental health professionals",
      icon: <Users className="w-6 h-6 text-blue-600" />,
      services: ["Individual therapy", "Group therapy", "Specialized treatment"],
      howToFind: "Psychology Today, insurance provider directory, local clinics"
    },
    {
      type: "Psychiatrists",
      description: "Medical doctors specializing in mental health",
      icon: <Heart className="w-6 h-6 text-red-600" />,
      services: ["Medication management", "Diagnosis", "Treatment planning"],
      howToFind: "Referral from primary care doctor, insurance directory"
    },
    {
      type: "Support Groups",
      description: "Peer support and shared experiences",
      icon: <Users className="w-6 h-6 text-green-600" />,
      services: ["Peer support", "Shared experiences", "Coping strategies"],
      howToFind: "NAMI, local community centers, online platforms"
    },
    {
      type: "Online Therapy",
      description: "Professional therapy via video calls",
      icon: <Video className="w-6 h-6 text-purple-600" />,
      services: ["Convenient access", "Licensed therapists", "Flexible scheduling"],
      howToFind: "BetterHelp, Talkspace, MDLIVE, insurance covered options"
    }
  ];

  const selfHelpResources = [
    {
      title: "Mental Health Apps",
      description: "Guided meditation, mood tracking, and coping tools",
      icon: <Headphones className="w-5 h-5" />,
      examples: ["Headspace", "Calm", "Sanvello", "Mindfulness apps"]
    },
    {
      title: "Educational Websites",
      description: "Learn about mental health conditions and treatments",
      icon: <BookOpen className="w-5 h-5" />,
      examples: ["NAMI.org", "MentalHealth.gov", "NIMH.nih.gov"]
    },
    {
      title: "Peer Support Communities",
      description: "Connect with others who share similar experiences",
      icon: <Users className="w-5 h-5" />,
      examples: ["7 Cups", "NAMI Support Groups", "Reddit communities"]
    },
    {
      title: "Wellness Resources",
      description: "Tools for maintaining good mental health",
      icon: <Heart className="w-5 h-5" />,
      examples: ["Exercise apps", "Sleep hygiene guides", "Nutrition resources"]
    }
  ];

  const warningSigns = [
    "Thoughts of suicide or self-harm",
    "Severe depression that interferes with daily life",
    "Panic attacks or severe anxiety",
    "Substance abuse",
    "Eating disorders",
    "Trauma or PTSD symptoms",
    "Psychosis or disconnection from reality",
    "Inability to cope with daily activities"
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl mb-4">Help & Support</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          You're not alone. Here are resources and contacts to help you through difficult times.
        </p>
      </div>

      {/* Emergency Alert */}
      <Alert className="border-red-200 bg-red-50">
        <AlertTriangle className="h-4 w-4 text-red-600" />
        <AlertDescription>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <span className="text-red-800">
              <strong>In Crisis?</strong> If you're having thoughts of suicide or immediate harm, call 1800-599-0019 or go to your nearest emergency room.
            </span>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="destructive" size="sm">
                  <Phone className="w-4 h-4 mr-2" />
                  Emergency Contacts
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle className="text-red-600">Emergency Mental Health Contacts</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  {/* India Primary Crisis Line */}
                  <Card className="border-red-200 bg-red-50">
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-red-800 mb-2">🇮🇳 Kiran Mental Health Helpline (India)</h3>
                      <p className="text-lg font-mono text-red-700 mb-2">1800-599-0019</p>
                      <p className="text-sm text-red-600 mb-2">National mental health helpline by Ministry of Health</p>
                      <Badge variant="outline" className="text-red-600">
                        <Clock className="w-3 h-3 mr-1" />
                        24/7
                      </Badge>
                    </CardContent>
                  </Card>
                  
                  {/* International Crisis Lines */}
                  {emergencyContacts.slice(0, 2).map((contact, index) => (
                    <Card key={index} className="border-red-200">
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-red-800 mb-2">{contact.name}</h3>
                        <p className="text-lg font-mono text-red-700 mb-2">{contact.number}</p>
                        <p className="text-sm text-red-600 mb-2">{contact.description}</p>
                        <Badge variant="outline" className="text-red-600">
                          <Clock className="w-3 h-3 mr-1" />
                          {contact.available}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </AlertDescription>
      </Alert>

      {/* Crisis Helplines */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Phone className="w-5 h-5 text-primary" />
            <span>International Crisis Helplines</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {emergencyContacts.map((contact, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2">{contact.name}</h3>
                  <div className="space-y-2">
                    <p className="text-lg font-mono text-primary">{contact.number}</p>
                    <p className="text-sm text-muted-foreground">{contact.description}</p>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">
                        <Clock className="w-3 h-3 mr-1" />
                        {contact.available}
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      {contact.services.map((service, idx) => (
                        <Badge key={idx} variant="secondary" className="mr-1 mb-1 text-xs">
                          {service}
                        </Badge>
                      ))}
                    </div>
                    <Button variant="outline" size="sm" className="w-full mt-2">
                      <ExternalLink className="w-4 h-4 mr-1" />
                      Visit Website
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* India Crisis Helplines */}
      <Card className="border-orange-200 bg-orange-50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Phone className="w-5 h-5 text-orange-600" />
            <span className="text-orange-800">Mental Health Helplines - India</span>
          </CardTitle>
          <p className="text-sm text-orange-700">
            Dedicated mental health support services available across India in multiple languages
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {indiaEmergencyContacts.map((contact, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow border-orange-100">
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2 text-orange-900">{contact.name}</h3>
                  <div className="space-y-2">
                    <p className="text-lg font-mono text-orange-700 font-semibold">{contact.number}</p>
                    <p className="text-sm text-orange-600">{contact.description}</p>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="border-orange-300 text-orange-700">
                        <Clock className="w-3 h-3 mr-1" />
                        {contact.available}
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      {contact.services.map((service, idx) => (
                        <Badge key={idx} variant="secondary" className="mr-1 mb-1 text-xs bg-orange-100 text-orange-800">
                          {service}
                        </Badge>
                      ))}
                    </div>
                    <Button variant="outline" size="sm" className="w-full mt-2 border-orange-300 text-orange-700 hover:bg-orange-100">
                      <ExternalLink className="w-4 h-4 mr-1" />
                      Visit Website
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Professional Help */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-primary" />
            <span>Professional Mental Health Support</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            {professionalHelp.map((help, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="bg-gray-100 rounded-full p-2">
                      {help.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2">{help.type}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{help.description}</p>
                      
                      <div className="space-y-2">
                        <div>
                          <h4 className="text-sm font-medium mb-1">Services:</h4>
                          <div className="flex flex-wrap gap-1">
                            {help.services.map((service, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {service}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="text-sm font-medium mb-1">How to Find:</h4>
                          <p className="text-xs text-muted-foreground">{help.howToFind}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Self-Help Resources */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BookOpen className="w-5 h-5 text-primary" />
            <span>Self-Help Resources</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {selfHelpResources.map((resource, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4 text-center">
                  <div className="bg-primary/10 rounded-full p-3 w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                    {resource.icon}
                  </div>
                  <h3 className="font-semibold mb-2">{resource.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{resource.description}</p>
                  <div className="space-y-1">
                    {resource.examples.map((example, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs block w-full">
                        {example}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Warning Signs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-orange-600" />
            <span>When to Seek Immediate Help</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            If you or someone you know is experiencing any of these warning signs, reach out for professional help immediately:
          </p>
          <div className="grid md:grid-cols-2 gap-2">
            {warningSigns.map((sign, index) => (
              <div key={index} className="flex items-center space-x-2 p-2 bg-rose-50 dark:bg-rose-950/20 rounded">
                <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 flex-shrink-0" />
                <span className="text-sm">{sign}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Additional Support */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6 text-center">
          <Heart className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-blue-900 mb-2">You Are Not Alone</h3>
          <p className="text-blue-800 mb-4">
            Mental health struggles are common and treatable. Reaching out for help is a sign of strength, not weakness.
            Recovery is possible, and there are people who want to help you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-blue-600 hover:bg-blue-700">
              <MessageSquare className="w-4 h-4 mr-2" />
              Start a Conversation
            </Button>
            <Button variant="outline" className="border-blue-600 text-blue-600">
              <MapPin className="w-4 h-4 mr-2" />
              Find Local Resources
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}