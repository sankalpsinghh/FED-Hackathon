import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Notification } from "@shared/schema";
import { CheckCircle, XCircle, AlertTriangle, Info, Clock, ExternalLink } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface NotificationHistoryProps {
  limit?: number;
  showTitle?: boolean;
}

export function NotificationHistory({ limit = 50, showTitle = true }: NotificationHistoryProps) {
  const { data: notifications = [], isLoading } = useQuery<Notification[]>({
    queryKey: ["/api/notifications"],
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case "error":
        return <XCircle className="w-4 h-4 text-red-400" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-yellow-400" />;
      case "info":
        return <Info className="w-4 h-4 text-blue-400" />;
      default:
        return <Info className="w-4 h-4 text-slate-400" />;
    }
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case "success":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "error":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      case "warning":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "info":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      default:
        return "bg-slate-500/20 text-slate-400 border-slate-500/30";
    }
  };

  const formatChannels = (channels: string[] | any) => {
    if (Array.isArray(channels)) {
      return channels.join(", ");
    }
    return "unknown";
  };

  const formatDeliveryStatus = (status: any) => {
    if (typeof status === "object" && status !== null) {
      const statuses = Object.entries(status);
      if (statuses.length === 0) return "no status";
      
      const successCount = statuses.filter(([_, s]) => s === "sent" || s === "delivered").length;
      const totalCount = statuses.length;
      
      if (successCount === totalCount) {
        return "delivered";
      } else if (successCount > 0) {
        return "partial";
      } else {
        return "failed";
      }
    }
    return "unknown";
  };

  const getDeliveryStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "text-green-400";
      case "partial":
        return "text-yellow-400";
      case "failed":
        return "text-red-400";
      default:
        return "text-slate-400";
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="bg-slate-800 border-slate-700">
            <CardContent className="p-4">
              <div className="animate-pulse space-y-2">
                <div className="h-4 bg-slate-700 rounded w-1/3"></div>
                <div className="h-3 bg-slate-700 rounded w-2/3"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const displayNotifications = limit ? notifications.slice(0, limit) : notifications;

  if (displayNotifications.length === 0) {
    return (
      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="p-8 text-center">
          <Clock className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No notifications yet</h3>
          <p className="text-slate-400 mb-4">
            Configure alert rules to start receiving notifications for your workflows.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {showTitle && (
        <CardHeader className="px-0">
          <CardTitle className="flex items-center">
            <Clock className="w-5 h-5 mr-2" />
            Recent Notifications
          </CardTitle>
        </CardHeader>
      )}
      
      <div className="space-y-3">
        {displayNotifications.map((notification) => (
          <Card key={notification.id} className="bg-slate-800 border-slate-700 hover:border-slate-600 transition-colors">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1 min-w-0">
                  <div className="mt-0.5">
                    {getTypeIcon(notification.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium truncate">{notification.title}</h4>
                      <Badge className={getTypeBadgeColor(notification.type)}>
                        {notification.type}
                      </Badge>
                      {!notification.isRead && (
                        <div className="w-2 h-2 bg-primary-400 rounded-full"></div>
                      )}
                    </div>
                    
                    <p className="text-sm text-slate-400 mb-2 line-clamp-2">
                      {notification.message}
                    </p>
                    
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                      <span className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
                      </span>
                      
                      <span>
                        Channels: {formatChannels(notification.channels)}
                      </span>
                      
                      <span className={`capitalize ${getDeliveryStatusColor(formatDeliveryStatus(notification.deliveryStatus))}`}>
                        {formatDeliveryStatus(notification.deliveryStatus)}
                      </span>
                      
                      {notification.workflowId && (
                        <span className="flex items-center">
                          Workflow: {notification.workflowId}
                          <ExternalLink className="w-3 h-3 ml-1" />
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="ml-4">
                  <Button variant="ghost" size="sm" className="text-xs">
                    Mark as read
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
