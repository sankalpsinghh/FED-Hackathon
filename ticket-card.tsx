import { type Ticket } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface TicketCardProps {
  ticket: Ticket;
}

export function TicketCard({ ticket }: TicketCardProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const retryMutation = useMutation({
    mutationFn: async (ticketId: string) => {
      const response = await apiRequest("POST", `/api/tickets/${ticketId}/retry`);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Processing Restarted",
        description: "The ticket is being processed again.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/tickets'] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to retry processing",
        variant: "destructive",
      });
    },
  });

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'urgent': return 'bg-status-error text-white';
      case 'high': return 'bg-status-warning text-primary';
      case 'medium': return 'bg-accent-blue text-white';
      case 'low': return 'bg-text-muted text-white';
      default: return 'bg-accent-blue text-white';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'bug': return 'bg-status-error text-white';
      case 'feature': return 'bg-accent-green text-white';
      case 'support': return 'bg-accent-blue text-white';
      case 'billing': return 'bg-status-warning text-primary';
      default: return 'bg-accent-blue text-white';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'pending': return 'text-text-muted';
      case 'processing': return 'text-status-warning animate-pulse';
      case 'summarized': return 'text-accent-blue';
      case 'completed': return 'text-status-success';
      case 'failed': return 'text-status-error';
      default: return 'text-text-muted';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'pending': return 'fas fa-clock';
      case 'processing': return 'fas fa-spinner fa-spin';
      case 'summarized': return 'fas fa-brain';
      case 'completed': return 'fas fa-check-circle';
      case 'failed': return 'fas fa-exclamation-triangle';
      default: return 'fas fa-clock';
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    
    const days = Math.floor(hours / 24);
    return `${days} day${days > 1 ? 's' : ''} ago`;
  };

  return (
    <Card className="bg-tertiary border-quaternary hover:border-quaternary/80 transition-colors">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-medium text-text-primary">{ticket.title}</span>
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${getPriorityColor(ticket.priority)}`}>
                {ticket.priority.toUpperCase()}
              </span>
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${getCategoryColor(ticket.category)}`}>
                {ticket.category.toUpperCase()}
              </span>
            </div>
            <p className="text-sm text-text-muted mb-2 line-clamp-2">
              {ticket.description}
            </p>
            <div className="flex items-center space-x-4 text-xs text-text-muted">
              <span>{ticket.email}</span>
              <span>{formatTimeAgo(new Date(ticket.createdAt))}</span>
              <span>#{ticket.id.slice(-6).toUpperCase()}</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="text-right">
              <div className="flex items-center space-x-1 mb-1">
                <div className={`w-2 h-2 rounded-full ${ticket.status === 'processing' ? 'animate-pulse' : ''} ${
                  ticket.status === 'completed' ? 'bg-status-success' :
                  ticket.status === 'failed' ? 'bg-status-error' :
                  ticket.status === 'processing' ? 'bg-status-warning' :
                  'bg-text-muted'
                }`}></div>
                <span className={`text-xs font-medium ${getStatusColor(ticket.status)}`}>
                  {ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
                </span>
              </div>
              <div className="text-xs text-text-muted">
                AI Summary: {ticket.aiSummary ? 'Complete' : ticket.status === 'failed' ? 'Error' : 'Pending'}
              </div>
              <div className="text-xs text-text-muted">
                Slack: {ticket.slackMessageTs ? 'Sent' : ticket.status === 'failed' ? 'Not Sent' : 'Pending'}
              </div>
            </div>
          </div>
        </div>

        {/* AI Summary Section */}
        {ticket.aiSummary ? (
          <div className="bg-primary rounded-lg p-3 border border-quaternary/50">
            <div className="flex items-center space-x-2 mb-2">
              <i className="fas fa-brain text-accent-green text-sm"></i>
              <span className="text-sm font-medium text-text-primary">AI Summary</span>
            </div>
            <p className="text-sm text-text-secondary">{ticket.aiSummary}</p>
          </div>
        ) : ticket.status === 'processing' ? (
          <div className="bg-primary rounded-lg p-3 border border-quaternary/50">
            <div className="flex items-center space-x-2 mb-2">
              <i className="fas fa-brain text-text-muted text-sm animate-pulse"></i>
              <span className="text-sm font-medium text-text-muted">Generating AI Summary...</span>
            </div>
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-accent-green rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-accent-green rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-accent-green rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
          </div>
        ) : ticket.status === 'failed' ? (
          <div className="bg-status-error/10 rounded-lg p-3 border border-status-error/20">
            <div className="flex items-center space-x-2 mb-2">
              <i className="fas fa-exclamation-triangle text-status-error text-sm"></i>
              <span className="text-sm font-medium text-status-error">Processing Failed</span>
            </div>
            <p className="text-sm text-text-secondary mb-2">
              {ticket.errorMessage || 'Unknown error occurred during processing'}
            </p>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => retryMutation.mutate(ticket.id)}
              disabled={retryMutation.isPending}
              className="text-xs text-accent-blue hover:text-blue-400 p-0 h-auto"
            >
              <i className="fas fa-redo mr-1"></i>
              {retryMutation.isPending ? 'Retrying...' : 'Retry Now'}
            </Button>
          </div>
        ) : null}

        {/* Slack Status */}
        {ticket.status === 'completed' && (
          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <i className="fab fa-slack text-purple-400"></i>
              <span className="text-sm text-text-primary">Sent to #support-alerts</span>
              <span className="text-xs text-status-success">✓</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
