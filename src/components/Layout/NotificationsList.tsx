
import React from 'react';
import { Bell, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

type Notification = {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
};

interface NotificationsListProps {
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
}

export function NotificationsList({ notifications, onMarkAsRead }: NotificationsListProps) {
  if (notifications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[300px] text-center text-muted-foreground">
        <Bell className="h-10 w-10 mb-3 opacity-20" />
        <p>No notifications yet</p>
        <p className="text-sm">You'll see notifications here when they arrive</p>
      </div>
    );
  }

  return (
    <ScrollArea className="h-[500px] mt-6 pr-4">
      <div className="space-y-4 pb-4">
        {notifications.map((notification) => (
          <div key={notification.id} className="relative">
            <div className={`rounded-lg border p-4 ${notification.read ? 'bg-white' : 'bg-blue-50'}`}>
              <div className="flex justify-between items-start mb-1">
                <div className="font-medium flex items-center">
                  {notification.title}
                  {!notification.read && (
                    <Badge variant="default" className="ml-2 bg-hospital-blue text-xs">
                      New
                    </Badge>
                  )}
                </div>
                <span className="text-xs text-muted-foreground">{notification.time}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{notification.message}</p>
              {!notification.read && (
                <div className="flex justify-end">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-7 text-xs" 
                    onClick={() => onMarkAsRead(notification.id)}
                  >
                    <CheckCircle2 className="mr-1 h-3 w-3" />
                    Mark as read
                  </Button>
                </div>
              )}
            </div>
            <Separator className="my-2" />
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
