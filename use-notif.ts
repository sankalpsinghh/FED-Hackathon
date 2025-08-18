import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

interface NotificationStats {
  total: number;
  unread: number;
  today: number;
  thisWeek: number;
}

export function useNotifications() {
  const [isSupported, setIsSupported] = useState(false);
  const [permission, setPermission] = useState<NotificationPermission>("default");

  const { data: stats } = useQuery<NotificationStats>({
    queryKey: ["/api/notifications/stats"],
  });

  useEffect(() => {
    // Check if notifications are supported
    if ("Notification" in window) {import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import * as schema from "@shared/schema";

neonConfig.webSocketConstructor = ws;

if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL must be set. Did you forget to provision a database?",
  );
}

export const pool = new Pool({ connectionString: process.env.DATABASE_URL });
export const db = drizzle({ client: pool, schema });
