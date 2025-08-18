import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { AlertRule } from "@shared/schema";
import { MoreHorizontal, Edit, Trash2, Bell, BellOff } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function AlertList() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: alertRules = [], isLoading } = useQuery<AlertRule[]>({
    queryKey: ["/api/alert-rules"],
  });

  const updateAlertRule = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<AlertRule> }) => {
      const response = await apiRequest("PUT", `/api/alert-rules/${id}`, updates);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/alert-rules"] });
      toast({
        title: "Alert rule updated",
        description: "The alert rule has been updated successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update alert rule.",
        variant: "destructive",
      });
    },
  });

  const deleteAlertRule = useMutation({
    mutationFn: async (id: string) => {
      const response = await apiRequest("DELETE", `/api/alert-rules/${id}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/alert-rules"] });
      toast({
        title: "Alert rule deleted",
        description: "The alert rule has been deleted successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete alert rule.",
        variant: "destructive",
      });
    },
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      case "high":
        return "bg-orange-500/20 text-orange-400 border-orange-500/30";
      case "medium":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "low":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      default:
        return "bg-slate-500/20 text-slate-400 border-slate-500/30";
    }
  };

  const formatTriggerEvent = (event: string) => {
    return event.replace(/_/g, " ").replace(/\b\w/g, l => l.toUpperCase());
  };

  const formatChannels = (channels: string[] | any) => {
    if (Array.isArray(channels)) {
      return channels.join(", ");
    }
    return "No channels";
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

  if (alertRules.length === 0) {
    return (
      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="p-8 text-center">
          <Bell className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No alert rules configured</h3>
          <p className="text-slate-400 mb-4">
            Create your first alert rule to start receiving notifications for workflow events.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {alertRules.map((rule) => (
        <Card key={rule.id} className="bg-slate-800 border-slate-700 hover:border-slate-600 transition-colors">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="flex items-center space-x-2">
                    {rule.isActive ? (
                      <Bell className="w-4 h-4 text-green-400" />
                    ) : (
                      <BellOff className="w-4 h-4 text-slate-400" />
                    )}
                    <h3 className="font-semibold truncate">{rule.name}</h3>
                  </div>
                  <Badge className={getSeverityColor(rule.severity)}>
                    {rule.severity}
                  </Badge>
                </div>
                
                {rule.description && (
                  <p className="text-sm text-slate-400 mb-2">{rule.description}</p>
                )}
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
                  <span>Trigger: {formatTriggerEvent(rule.triggerEvent)}</span>
                  <span>Channels: {formatChannels(rule.channels)}</span>
                  <span>Retries: {rule.retryAttempts}</span>
                </div>
              </div>

              <div className="flex items-center space-x-4 ml-4">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-slate-400">Active</span>
                  <Switch
                    checked={rule.isActive}
                    onCheckedChange={(checked) =>
                      updateAlertRule.mutate({ id: rule.id, updates: { isActive: checked } })
                    }
                    disabled={updateAlertRule.isPending}
                  />
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="bg-slate-800 border-slate-700">
                    <DropdownMenuItem className="text-slate-300 hover:bg-slate-700">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Rule
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      className="text-red-400 hover:bg-red-500/20"
                      onClick={() => deleteAlertRule.mutate(rule.id)}
                      disabled={deleteAlertRule.isPending}
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete Rule
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
