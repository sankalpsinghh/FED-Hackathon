import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertRuleBuilder } from "@/components/alerts/alert-rule-builder";
import { AlertList } from "@/components/alerts/alert-list";
import { NotificationHistory } from "@/components/alerts/notification-history";
import { useNotifications } from "@/hooks/use-notifications";
import { Bell, Settings, History, BarChart3, Plus, Zap } from "lucide-react";

export default function Alerts() {
  const [showRuleBuilder, setShowRuleBuilder] = useState(false);
  const { stats } = useNotifications();

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold mb-2">Smart Alerts</h1>
              <p className="text-xl text-slate-400">
                Configure intelligent notifications for your workflows
              </p>
            </div>
            <Button 
              onClick={() => setShowRuleBuilder(true)}
              className="bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Alert Rule
            </Button>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-400 flex items-center">
                <Bell className="w-4 h-4 mr-2" />
                Today's Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.today || 0}</div>
              <p className="text-xs text-slate-400">notifications sent</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-400 flex items-center">
                <BarChart3 className="w-4 h-4 mr-2" />
                This Week
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.thisWeek || 0}</div>
              <p className="text-xs text-slate-400">total alerts</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-400 flex items-center">
                <Zap className="w-4 h-4 mr-2" />
                Delivery Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-400">98.4%</div>
              <p className="text-xs text-slate-400">success rate</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-400 flex items-center">
                <Settings className="w-4 h-4 mr-2" />
                Active Rules
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-slate-400">configured rules</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="rules" className="space-y-6">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="rules" className="data-[state=active]:bg-slate-700">
              <Settings className="w-4 h-4 mr-2" />
              Alert Rules
            </TabsTrigger>
            <TabsTrigger value="history" className="data-[state=active]:bg-slate-700">
              <History className="w-4 h-4 mr-2" />
              Notification History
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-slate-700">
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="rules" className="space-y-6">
            {showRuleBuilder && (
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle>Create New Alert Rule</CardTitle>
                  <CardDescription>
                    Configure intelligent alert conditions and notification channels
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <AlertRuleBuilder onCancel={() => setShowRuleBuilder(false)} />
                </CardContent>
              </Card>
            )}
            
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle>Active Alert Rules</CardTitle>
                <CardDescription>
                  Manage your configured alert rules and their status
                </CardDescription>
              </CardHeader>
              <CardContent>
                <AlertList />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle>Notification History</CardTitle>
                <CardDescription>
                  View all notifications sent through your alert rules
                </CardDescription>
              </CardHeader>
              <CardContent>
                <NotificationHistory />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle>Delivery Analytics</CardTitle>
                  <CardDescription>
                    Monitor notification delivery rates and performance
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Push Notifications</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div className="w-full h-full bg-green-400 rounded-full"></div>
                      </div>
                      <span className="text-sm font-medium">99.2%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Email</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div className="w-5/6 h-full bg-blue-400 rounded-full"></div>
                      </div>
                      <span className="text-sm font-medium">97.8%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Slack</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div className="w-11/12 h-full bg-purple-400 rounded-full"></div>
                      </div>
                      <span className="text-sm font-medium">98.9%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Webhooks</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div className="w-4/5 h-full bg-yellow-400 rounded-full"></div>
                      </div>
                      <span className="text-sm font-medium">95.6%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle>Response Times</CardTitle>
                  <CardDescription>
                    Average notification delivery times by channel
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Push Notifications</span>
                    <Badge variant="secondary">0.8s</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">WebSocket</span>
                    <Badge variant="secondary">0.1s</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Email</span>
                    <Badge variant="secondary">2.3s</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Slack</span>
                    <Badge variant="secondary">1.1s</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Webhooks</span>
                    <Badge variant="secondary">1.8s</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700 lg:col-span-2">
                <CardHeader>
                  <CardTitle>Alert Volume Trends</CardTitle>
                  <CardDescription>
                    Track notification volume over time to identify patterns
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-slate-900 rounded-lg flex items-center justify-center border border-slate-700">
                    <p className="text-slate-400">Chart visualization would be implemented here with a charting library</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
