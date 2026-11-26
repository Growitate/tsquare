import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, User, Shield, Bell, Moon, Sun, Save } from 'lucide-react';
import { useToast } from '../components/Toast';

export function SettingsPage() {
  const { toast } = useToast();
  const [studioName, setStudioName] = useState('T Square Architects & Interior Designers');
  const [studioEmail, setStudioEmail] = useState('tsquarearchitectss@gmail.com');
  const [leadNotifications, setLeadNotifications] = useState(true);
  const [themeMode, setThemeMode] = useState('light');

  const handleSave = (e) => {
    e.preventDefault();
    toast({
      title: 'Studio preferences saved',
      description: 'Your configuration updates have been recorded.',
    });
  };

  return (
    <div className="min-h-screen bg-background pt-20 sm:pt-24 pb-20 px-4 sm:px-6 md:px-10">
      <div className="mx-auto max-w-3xl space-y-8">
        {/* Header */}
        <div className="border-b border-border pb-6 flex items-center justify-between">
          <div>
            <Link
              to="/admin/leads"
              className="inline-flex items-center gap-2 text-[10px] tracking-wide-luxe uppercase text-muted-foreground hover:text-foreground transition-colors mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Leads</span>
            </Link>
            <h1 className="font-heading font-light text-3xl md:text-4xl">Studio Settings</h1>
            <p className="text-xs text-muted-foreground font-light mt-1">
              Configure studio notification channels, profile, and design system preferences.
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSave} className="space-y-6">
          <div className="border border-border p-5 sm:p-8 bg-secondary/20 space-y-6">
            <h2 className="text-xs tracking-wide-luxe uppercase text-foreground font-medium flex items-center gap-2">
              <User className="w-4 h-4 text-accent" />
              <span>Studio Profile</span>
            </h2>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-muted-foreground mb-1">Studio Brand Name</label>
                <input
                  type="text"
                  value={studioName}
                  onChange={(e) => setStudioName(e.target.value)}
                  className="w-full bg-background border border-border p-3 text-base sm:text-xs focus:outline-none focus:border-foreground"
                />
              </div>

              <div>
                <label className="block text-muted-foreground mb-1">Inquiry Notification Email</label>
                <input
                  type="email"
                  value={studioEmail}
                  onChange={(e) => setStudioEmail(e.target.value)}
                  className="w-full bg-background border border-border p-3 text-base sm:text-xs focus:outline-none focus:border-foreground"
                />
              </div>
            </div>
          </div>

          <div className="border border-border p-6 md:p-8 bg-secondary/20 space-y-6">
            <h2 className="text-xs tracking-wide-luxe uppercase text-foreground font-medium flex items-center gap-2">
              <Bell className="w-4 h-4 text-accent" />
              <span>Notification Preferences</span>
            </h2>

            <div className="flex items-center justify-between py-2 text-xs">
              <div>
                <p className="font-medium text-foreground">Instant WhatsApp &amp; Email Alerts</p>
                <p className="text-muted-foreground">Receive real-time notifications for high-priority luxury client briefs.</p>
              </div>
              <input
                type="checkbox"
                checked={leadNotifications}
                onChange={(e) => setLeadNotifications(e.target.checked)}
                className="w-4 h-4 accent-foreground cursor-pointer"
              />
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="px-8 py-3 bg-foreground text-background text-xs tracking-wide-luxe uppercase hover:bg-accent hover:text-foreground transition-colors flex items-center gap-2 font-medium"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Configuration</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
