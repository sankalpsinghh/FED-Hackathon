import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertAlertRuleSchema } from "@shared/schema";
import { Save, X } from "lucide-react";

const formSchema = insertAlertRuleSchema.extend({
  channels: z.array(z.string()).min(1, "Select at least one notification channel"),
});

type FormData = z.infer<typeof formSchema>;

interface AlertRuleBuilderProps {
  onCancel: () => void;
}

export function AlertRuleBuilder({ onCancel }: AlertRuleBuilderProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      triggerEvent: "workflow_failed",
      severity: "medium",
      channels: ["push"],
      messageTemplate: "Alert: {{workflow.name}} {{triggerEvent}} at {{timestamp}}",
      isActive: true,
      retryAttempts: 3,
      conditions: {},
      escalationPolicy: {},
    },
  });

  const createAlertRule = useMutation({
    mutationFn: async (data: FormData) => {
      const response = await apiRequest("POST", "/api/alert-rules", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/alert-rules"] });
      toast({
        title: "Alert rule created",
        description: "Your alert rule has been configured successfully.",
      });
      onCancel();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create alert rule. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    createAlertRule.mutate(data);
  };

  const availableChannels = [
    { id: "push", label: "Push Notifications" },
    { id: "email", label: "Email" },
    { id: "slack", label: "Slack" },
    { id: "webhook", label: "Webhook" },
  ];

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="name">Rule Name</Label>
            <Input
              id="name"
              {...form.register("name")}
              placeholder="Critical workflow failures"
              className="bg-slate-900 border-slate-600"
            />
            {form.formState.errors.name && (
              <p className="text-sm text-red-400 mt-1">{form.formState.errors.name.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              {...form.register("description")}
              placeholder="Alert when critical workflows fail"
              className="bg-slate-900 border-slate-600"
            />
          </div>

          <div>
            <Label htmlFor="triggerEvent">Trigger Event</Label>
            <Select value={form.watch("triggerEvent")} onValueChange={(value) => form.setValue("triggerEvent", value)}>
              <SelectTrigger className="bg-slate-900 border-slate-600">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="workflow_failed">Workflow Failed</SelectItem>
                <SelectItem value="workflow_completed">Workflow Completed</SelectItem>
                <SelectItem value="workflow_started">Workflow Started</SelectItem>
                <SelectItem value="custom_event">Custom Event</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="severity">Severity Level</Label>
            <Select value={form.watch("severity")} onValueChange={(value) => form.setValue("severity", value)}>
              <SelectTrigger className="bg-slate-900 border-slate-600">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="retryAttempts">Retry Attempts</Label>
            <Input
              id="retryAttempts"
              type="number"
              {...form.register("retryAttempts", { valueAsNumber: true })}
              className="bg-slate-900 border-slate-600"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label>Notification Channels</Label>
            <Card className="bg-slate-900 border-slate-600 p-4 mt-2">
              <div className="space-y-3">
                {availableChannels.map((channel) => (
                  <div key={channel.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={channel.id}
                      checked={form.watch("channels")?.includes(channel.id)}
                      onCheckedChange={(checked) => {
                        const currentChannels = form.watch("channels") || [];
                        if (checked) {
                          form.setValue("channels", [...currentChannels, channel.id]);
                        } else {
                          form.setValue("channels", currentChannels.filter(c => c !== channel.id));
                        }
                      }}
                    />
                    <Label htmlFor={channel.id} className="text-sm font-normal">
                      {channel.label}
                    </Label>
                  </div>
                ))}
              </div>
            </Card>
            {form.formState.errors.channels && (
              <p className="text-sm text-red-400 mt-1">{form.formState.errors.channels.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="messageTemplate">Message Template</Label>
            <Textarea
              id="messageTemplate"
              {...form.register("messageTemplate")}
              placeholder="Alert: {{workflow.name}} failed with error {{error.message}} at {{timestamp}}"
              className="bg-slate-900 border-slate-600 h-24"
            />
            <p className="text-xs text-slate-400 mt-1">
              Use variables: {"{{"} workflow.name {"}}}, {"{{"} error.message {"}}}, {"{{"} timestamp {"}}"}
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="isActive"
              checked={form.watch("isActive")}
              onCheckedChange={(checked) => form.setValue("isActive", !!checked)}
            />
            <Label htmlFor="isActive" className="text-sm">
              Enable this alert rule
            </Label>
          </div>
        </div>
      </div>

      <div className="flex justify-end space-x-4 pt-6 border-t border-slate-700">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
        >
          <X className="w-4 h-4 mr-2" />
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={createAlertRule.isPending}
          className="bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700"
        >
          <Save className="w-4 h-4 mr-2" />
          {createAlertRule.isPending ? "Creating..." : "Create Alert Rule"}
        </Button>
      </div>
    </form>
  );
}
