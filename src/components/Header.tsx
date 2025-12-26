import { useState } from 'react';
import { Building2, Bell, User, Shield, Check, AlertCircle, Info, Clock, X, Languages } from 'lucide-react';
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
import { ScrollArea } from './ui/scroll-area';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { useLanguage, LANGUAGE_CONFIGS } from '../contexts/LanguageContext';

export function Header() {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const { language, setLanguage, t, languageConfig } = useLanguage();

  const notifications = [
    {
      id: 1,
      type: 'success',
      title: t('notification.orgUpdated'),
      message: t('notification.orgUpdatedMsg'),
      time: t('notification.timeAgo.minutes').replace('{count}', '5'),
      read: false,
    },
    {
      id: 2,
      type: 'warning',
      title: t('notification.approvalPending'),
      message: t('notification.approvalPendingMsg'),
      time: t('notification.timeAgo.hour'),
      read: false,
    },
    {
      id: 3,
      type: 'info',
      title: t('notification.bulkImportCompleted'),
      message: t('notification.bulkImportCompletedMsg'),
      time: t('notification.timeAgo.hours').replace('{count}', '3'),
      read: true,
    },
    {
      id: 4,
      type: 'info',
      title: t('notification.systemUpdate'),
      message: t('notification.systemUpdateMsg'),
      time: t('notification.timeAgo.day'),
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

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'he', name: 'עברית', flag: '🇮🇱', rtl: true },
    { code: 'ar', name: 'العربية', flag: '🇸🇦', rtl: true },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <div className="bg-blue-50 p-2 rounded-lg">
            <Building2 className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-neutral-900">{t('header.company')}</h1>
            <p className="text-xs text-neutral-600">{t('header.subtitle')}</p>
          </div>
          <Badge variant="outline" className="ml-2 border-neutral-300 bg-neutral-50">
            <Shield className="mr-1 h-3 w-3" />
            {t('header.production')}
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
                      {t('header.notifications')}
                    </h3>
                    <p className="text-xs text-neutral-600 mt-0.5">
                      {unreadCount === 1 
                        ? t('header.unread').replace('{count}', String(unreadCount))
                        : t('header.unread_plural').replace('{count}', String(unreadCount))
                      }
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
                  {t('header.viewAll')}
                </Button>
              </div>
            </PopoverContent>
          </Popover>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="hover:bg-neutral-100">
                <Languages className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>{t('header.selectLanguage')}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {languages.map((lang) => (
                <DropdownMenuItem
                  key={lang.code}
                  onClick={() => setLanguage(lang.code as any)}
                  className={language === lang.code ? 'bg-blue-50' : ''}
                >
                  <span className="mr-2">{lang.flag}</span>
                  <span className={lang.rtl ? 'font-arabic' : ''}>{lang.name}</span>
                  {language === lang.code && (
                    <Check className="ml-auto h-4 w-4 text-blue-600" />
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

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
                  <p className="text-xs text-neutral-600">{t('header.orgAdmin')}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>{t('header.profile')}</DropdownMenuItem>
              <DropdownMenuItem>{t('header.securitySettings')}</DropdownMenuItem>
              <DropdownMenuItem>{t('header.rolePermissions')}</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-red-600">{t('header.signOut')}</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}