import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Notification } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";
import { CheckCircle, XCircle, AlertTriangle, Info, Battery, Signal, Wifi } from "lucide-react";

export function MobilePreview() {
  const { data: notifications = [] } = useQuery<Notification[]>({
    queryKey: ["/api/notifications"],
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle className="w-3 h-3 text-green-400" />;
      case "error":
        return <XCircle className="w-3 h-3 text-red-400" />;
      case "warning":
        return <AlertTriangle className="w-3 h-3 text-yellow-400" />;
      case "info":
        return <Info className="w-3 h-3 text-blue-400" />;
      default:
        return <Info className="w-3 h-3 text-slate-400" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "success":
        return "border-green-500/30";
      case "error":
        return "border-red-500/30";
      case "warning":
        return "border-yellow-500/30";
      case "info":
        return "border-blue-500/30";
      default:
        return "border-slate-500/30";
    }
  };

  // Use the latest 3 notifications for preview
  const previewNotifications = notifications.slice(0, 3);

  return (
    <div className="relative mx-auto w-80 h-96 bg-slate-800 rounded-3xl p-2 shadow-2xl">
      <div className="w-full h-full bg-slate-900 rounded-2xl overflow-hidden">
        {/* Phone Status Bar */}
        <div className="h-8 bg-slate-800 flex items-center justify-between px-6 text-xs text-slate-400">
          <span>9:41 AM</span>
          <div className="flex items-center space-x-1">
            <Signal className="w-3 h-3" />
            <Wifi className="w-3 h-3" />
            <span>100%</span>
            <Battery className="w-4 h-3" />
          </div>
        </div>
        
        {/* App Content */}
        <div className="p-4 space-y-4 h-full">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Trigger.dev</h3>
            <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-purple-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">T</span>
            </div>
          </div>

          {/* Notification Cards */}
          <div className="space-y-3 overflow-y-auto max-h-64">
            {previewNotifications.length > 0 ? (
              previewNotifications.map((notification, index) => (
                <Card key={notification.id || index} className={`bg-slate-800/50 border ${getTypeColor(notification.type)} rounded-lg p-3`}>
                  <div className="flex items-center space-x-2 mb-2">
                    {getTypeIcon(notification.type)}
                    <Badge variant="outline" className="text-xs">
                      {notification.type}
                    </Badge>
                    <span className="text-xs text-slate-400">
                      {formatDistanceToNow(new Date(notification.createdAt || Date.now()), { addSuffix: true })}
                    </span>
                  </div>
                  <p className="text-sm font-medium line-clamp-1">{notification.title}</p>
                  <p className="text-xs text-slate-400 line-clamp-2">{notification.message}</p>
                  {notification.workflowId && (
                    <p className="text-xs text-slate-500 mt-1">ID: {notification.workflowId}</p>
                  )}
                </Card>
              ))
            ) : (
              // Default demo notifications when no data is available
              <>
                <Card className="bg-green-500/20 border border-green-500/30 rounded-lg p-3">
                  <div className="flex items-center space-x-2 mb-2">
                    <CheckCircle className="w-3 h-3 text-green-400" />
                    <Badge variant="outline" className="text-xs text-green-400">Success</Badge>
                    <span className="text-xs text-slate-400">2 min ago</span>
                  </div>
                  <p className="text-sm font-medium">AI content generation completed</p>
                  <p className="text-xs text-slate-400">Task ID: gen-content-001</p>
                </Card>

                <Card className="bg-red-500/20 border border-red-500/30 rounded-lg p-3">
                  <div className="flex items-center space-x-2 mb-2">
                    <XCircle className="w-3 h-3 text-red-400" />
                    <Badge variant="outline" className="text-xs text-red-400">Failed</Badge>
                    <span className="text-xs text-slate-400">5 min ago</span>
                  </div>
                  <p className="text-sm font-medium">Video processing task failed</p>
                  <p className="text-xs text-slate-400">Retry attempt 2/3</p>
                </Card>

                <Card className="bg-yellow-500/20 border border-yellow-500/30 rounded-lg p-3">
                  <div className="flex items-center space-x-2 mb-2">
                    <AlertTriangle className="w-3 h-3 text-yellow-400" />
                    <Badge variant="outline" className="text-xs text-yellow-400">Running</Badge>
                    <span className="text-xs text-slate-400">12 min ago</span>
                  </div>
                  <p className="text-sm font-medium">Large dataset processing</p>
                  <p className="text-xs text-slate-400">Progress: 67%</p>
                </Card>
              </>
            )}
          </div>

          {/* Bottom Navigation */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-slate-800 rounded-xl p-3 flex justify-around">
              <button className="p-2 rounded-lg bg-primary-500/20">
                <svg className="w-5 h-5 text-primary-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2L3 7v11a1 1 0 001 1h3v-7h6v7h3a1 1 0 001-1V7l-7-5z"/>
                </svg>
              </button>
              <button className="p-2">
                <svg className="w-5 h-5 text-slate-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </button>
              <button className="p-2">
                <svg className="w-5 h-5 text-slate-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
                </svg>
              </button>
              <button className="p-2">
                <svg className="w-5 h-5 text-slate-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating notification indicator */}
      <div className="absolute -top-4 -right-4 bg-gradient-to-r from-primary-500 to-purple-500 rounded-lg p-3 shadow-lg animate-bounce">
        <div className="flex items-center space-x-2">
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z"/>
          </svg>
          <span className="text-sm font-medium text-white">Live!</span>
        </div>
      </div>
    </div>
  );
}
