import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MobilePreview } from "@/components/mobile/mobile-preview";
import { useNotifications } from "@/hooks/use-notifications";
import { 
  Smartphone, Download, Bell, Wifi, Shield, Battery, 
  CheckCircle, Globe, Zap, Star, ArrowRight 
} from "lucide-react";

export default function MobileApp() {
  const [installPrompt, setInstallPrompt] = useState<any>(null);
  const { requestNotificationPermission, isSupported } = useNotifications();

  const handleInstallPWA = () => {
    if (installPrompt) {
      installPrompt.prompt();
      installPrompt.userChoice.then((result: any) => {
        if (result.outcome === 'accepted') {
          setInstallPrompt(null);
        }
      });
    } else {
      // Fallback instructions for manual installation
      alert('To install: Open browser menu > Install App or Add to Home Screen');
    }
  };

  const handleEnableNotifications = async () => {
    try {
      await requestNotificationPermission();
    } catch (error) {
      console.error('Failed to enable notifications:', error);
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="outline" className="bg-gradient-to-r from-primary-500/20 to-purple-500/20 border-primary-500/30">
                <Smartphone className="w-3 h-3 mr-1" />
                Progressive Web App
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-primary-400 to-purple-400 bg-clip-text text-transparent">
                  Mobile App
                </span>
                <br />
                Experience
              </h1>
              <p className="text-xl text-slate-400 leading-relaxed">
                Take Trigger.dev notifications with you anywhere. Our Progressive Web App provides a native mobile experience with offline support and push notifications.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={handleInstallPWA}
                size="lg" 
                className="bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700"
              >
                <Download className="w-4 h-4 mr-2" />
                Install Mobile App
              </Button>
              <Button 
                onClick={handleEnableNotifications}
                variant="outline" 
                size="lg"
                disabled={!isSupported}
              >
                <Bell className="w-4 h-4 mr-2" />
                Enable Notifications
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-sm text-slate-400">Works offline</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-sm text-slate-400">Push notifications</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-sm text-slate-400">Native app feel</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-sm text-slate-400">Cross-platform</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <MobilePreview />
          </div>
        </div>

        {/* Features */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Native App Features
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Get all the power of Trigger.dev notifications in a mobile-optimized interface
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-slate-800 border-slate-700 hover:border-primary-500/50 transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg flex items-center justify-center mb-4">
                  <Bell className="w-6 h-6 text-white" />
                </div>
                <CardTitle>Push Notifications</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Receive instant push notifications for workflow events, even when the app is closed. Never miss a critical alert.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700 hover:border-green-500/50 transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center mb-4">
                  <Wifi className="w-6 h-6 text-white" />
                </div>
                <CardTitle>Offline Support</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  View cached notifications and manage settings even without an internet connection. Sync automatically when back online.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700 hover:border-purple-500/50 transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center mb-4">
                  <Smartphone className="w-6 h-6 text-white" />
                </div>
                <CardTitle>Native Experience</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Enjoy smooth animations, native-like navigation, and mobile-optimized interface designed for touch interaction.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700 hover:border-yellow-500/50 transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-lg flex items-center justify-center mb-4">
                  <Battery className="w-6 h-6 text-white" />
                </div>
                <CardTitle>Battery Optimized</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Efficient background processing and smart notification batching to preserve battery life without missing important alerts.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700 hover:border-cyan-500/50 transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <CardTitle>Secure & Private</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  End-to-end encryption for all notifications and secure local storage. Your workflow data stays protected.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700 hover:border-pink-500/50 transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-pink-600 rounded-lg flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <CardTitle>Cross-Platform</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Works seamlessly across iOS, Android, and desktop browsers. One app for all your devices with data sync.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Installation Guide */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Easy Installation
            </h2>
            <p className="text-xl text-slate-400">
              Get started in seconds with our Progressive Web App
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-slate-800 border-slate-700 text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg">
                  1
                </div>
                <CardTitle>Click Install</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Click the "Install Mobile App" button above or look for the install prompt in your browser.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700 text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg">
                  2
                </div>
                <CardTitle>Add to Home Screen</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Confirm the installation and the app will be added to your home screen like any other app.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700 text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg">
                  3
                </div>
                <CardTitle>Start Monitoring</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Open the app, enable notifications, and start receiving real-time alerts for your workflows.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Benefits */}
        <section className="mb-20">
          <Card className="bg-gradient-to-br from-primary-500/20 via-purple-500/20 to-slate-900 border border-slate-700">
            <CardContent className="p-12">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <h2 className="text-3xl lg:text-4xl font-bold">
                    Why Choose Our Mobile App?
                  </h2>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <Star className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold mb-1">No App Store Required</h3>
                        <p className="text-slate-400 text-sm">Install directly from your browser without app store approval delays or restrictions.</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Zap className="w-5 h-5 text-primary-400 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold mb-1">Always Up-to-Date</h3>
                        <p className="text-slate-400 text-sm">Automatic updates ensure you always have the latest features and security improvements.</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Shield className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold mb-1">Lightweight & Fast</h3>
                        <p className="text-slate-400 text-sm">Minimal storage footprint with fast loading times and smooth performance.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-600">
                    <h3 className="font-semibold mb-4">Download Stats</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Install Size</span>
                        <span className="font-medium">< 2MB</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Load Time</span>
                        <span className="font-medium">< 1s</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Offline Ready</span>
                        <span className="font-medium text-green-400">100%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Battery Impact</span>
                        <span className="font-medium text-green-400">Minimal</span>
                      </div>
                    </div>
                  </div>
                  <Button 
                    onClick={handleInstallPWA}
                    size="lg" 
                    className="w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Install Now
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
