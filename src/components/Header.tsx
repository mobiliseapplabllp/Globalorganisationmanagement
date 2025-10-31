import { useState } from 'react';
import { Building2, Bell, Settings, User, Shield, Check, AlertCircle, Info, Clock, Palette, Globe, Lock, Users as UsersIcon, X } from 'lucide-react';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Badge } from './ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { ScrollArea } from './ui/scroll-area';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';

export function Header() {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const notifications = [
    {
      id: 1,
      type: 'success',
      title: 'Organization Updated',
      message: 'MOBILISE APP LAB LIMITED details updated successfully',
      time: '5 minutes ago',
      read: false,
    },
    {
      id: 2,
      type: 'warning',
      title: 'Approval Pending',
      message: 'Cost Center "Marketing Operations" awaits your approval',
      time: '1 hour ago',
      read: false,
    },
    {
      id: 3,
      type: 'info',
      title: 'Bulk Import Completed',
      message: '15 locations imported successfully',
      time: '3 hours ago',
      read: true,
    },
    {
      id: 4,
      type: 'info',
      title: 'System Update',
      message: 'New security features enabled',
      time: '1 day ago',
      read: true,
    },
  ];

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <Check className="h-5 w-5 text-green-600" />;
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-yellow-600" />;
      case 'info':
        return <Info className="h-5 w-5 text-blue-600" />;
      default:
        return <Bell className="h-5 w-5 text-neutral-600" />;
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <div className="bg-blue-50 p-2 rounded-lg">
            <Building2 className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-neutral-900">MOBILISE APP LAB LIMITED</h1>
            <p className="text-xs text-neutral-600">Organization Master Management</p>
          </div>
          <Badge variant="outline" className="ml-2 border-neutral-300 bg-neutral-50">
            <Shield className="mr-1 h-3 w-3" />
            PRODUCTION
          </Badge>
        </div>

        <div className="flex items-center gap-3">
          <Popover open={notificationsOpen} onOpenChange={setNotificationsOpen}>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="relative hover:bg-neutral-100">
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-96 p-0 mr-4" align="end">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-neutral-900 flex items-center gap-2">
                      <Bell className="h-4 w-4 text-blue-600" />
                      Notifications
                    </h3>
                    <p className="text-xs text-neutral-600 mt-0.5">
                      You have {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setNotificationsOpen(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <ScrollArea className="max-h-[400px]">
                <div className="p-2 space-y-1">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-3 rounded-lg border transition-all hover:shadow-md ${
                        notification.read 
                          ? 'bg-white border-neutral-200' 
                          : 'bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5">{getNotificationIcon(notification.type)}</div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-neutral-900 truncate">{notification.title}</p>
                          <p className="text-xs text-neutral-600 mt-1 line-clamp-2">{notification.message}</p>
                          <div className="flex items-center gap-1 mt-2 text-xs text-neutral-500">
                            <Clock className="h-3 w-3" />
                            {notification.time}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              
              <div className="border-t p-2">
                <Button variant="ghost" className="w-full text-xs" size="sm">
                  View all notifications
                </Button>
              </div>
            </PopoverContent>
          </Popover>
          
          <Button variant="ghost" size="icon" onClick={() => setSettingsOpen(true)} className="hover:bg-neutral-100">
            <Settings className="h-5 w-5" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="hover:bg-neutral-100">
                <User className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div>
                  <p>John Smith</p>
                  <p className="text-xs text-neutral-600">Org Admin</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Security Settings</DropdownMenuItem>
              <DropdownMenuItem>Role Permissions</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-red-600">Sign Out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Settings Drawer */}
      <Sheet open={settingsOpen} onOpenChange={setSettingsOpen}>
        <SheetContent className="w-[80vw] sm:w-[540px]">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Settings
            </SheetTitle>
            <SheetDescription>
              Manage your application preferences
            </SheetDescription>
          </SheetHeader>
          
          <ScrollArea className="h-[calc(100vh-140px)] mt-6">
            <div className="space-y-6 pr-4">
              {/* Appearance */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Palette className="h-4 w-4 text-neutral-600" />
                  <h3 className="text-neutral-900">Appearance</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="theme">Theme</Label>
                    <Select defaultValue="light">
                      <SelectTrigger id="theme" className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="dark">Dark</SelectItem>
                        <SelectItem value="system">System</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="compact">Compact Mode</Label>
                    <Switch id="compact" />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Notifications */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Bell className="h-4 w-4 text-neutral-600" />
                  <h3 className="text-neutral-900">Notifications</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="email-notif">Email Notifications</Label>
                    <Switch id="email-notif" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="approval-notif">Approval Alerts</Label>
                    <Switch id="approval-notif" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="system-notif">System Updates</Label>
                    <Switch id="system-notif" />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Regional */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Globe className="h-4 w-4 text-neutral-600" />
                  <h3 className="text-neutral-900">Regional Settings</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="language">Language</Label>
                    <Select defaultValue="en">
                      <SelectTrigger id="language" className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="fr">French</SelectItem>
                        <SelectItem value="de">German</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="timezone">Timezone</Label>
                    <Select defaultValue="utc">
                      <SelectTrigger id="timezone" className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="utc">UTC</SelectItem>
                        <SelectItem value="gmt">GMT</SelectItem>
                        <SelectItem value="est">EST</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="currency">Currency</Label>
                    <Select defaultValue="gbp">
                      <SelectTrigger id="currency" className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="gbp">GBP</SelectItem>
                        <SelectItem value="usd">USD</SelectItem>
                        <SelectItem value="eur">EUR</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Security */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Lock className="h-4 w-4 text-neutral-600" />
                  <h3 className="text-neutral-900">Security</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="2fa">Two-Factor Auth</Label>
                    <Switch id="2fa" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="session-timeout">Auto Logout</Label>
                    <Switch id="session-timeout" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="audit">Audit Logging</Label>
                    <Switch id="audit" defaultChecked />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Access Control */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <UsersIcon className="h-4 w-4 text-neutral-600" />
                  <h3 className="text-neutral-900">Access Control</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="maker-checker">Maker-Checker</Label>
                    <Switch id="maker-checker" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="role-based">Role-Based Access</Label>
                    <Switch id="role-based" defaultChecked />
                  </div>
                </div>
              </div>
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>
    </header>
  );
}
