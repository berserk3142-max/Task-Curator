import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function Settings() {
  const { user, login, logout } = useAuth();
  const navigate = useNavigate();

  // Profile form
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMsg, setProfileMsg] = useState('');
  const [profileErr, setProfileErr] = useState('');

  // Password form
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordMsg, setPasswordMsg] = useState('');
  const [passwordErr, setPasswordErr] = useState('');

  // Delete account
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleProfileSave(e: React.FormEvent) {
    e.preventDefault();
    setProfileErr('');
    setProfileMsg('');
    if (!name.trim()) return setProfileErr('Name is required');

    setProfileSaving(true);
    try {
      const { data } = await api.patch('/api/auth/profile', { name, email });
      // Re-store the updated user in auth context
      const token = localStorage.getItem('token');
      if (token) login(token, data);
      setProfileMsg('Profile updated successfully');
    } catch (err: any) {
      setProfileErr(err.response?.data?.error || 'Failed to update profile');
    } finally {
      setProfileSaving(false);
    }
  }

  async function handlePasswordChange(e: React.FormEvent) {
    e.preventDefault();
    setPasswordErr('');
    setPasswordMsg('');

    if (newPassword.length < 6) return setPasswordErr('New password must be at least 6 characters');
    if (newPassword !== confirmPassword) return setPasswordErr('Passwords do not match');

    setPasswordSaving(true);
    try {
      await api.patch('/api/auth/password', { currentPassword, newPassword });
      setPasswordMsg('Password changed successfully');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      setPasswordErr(err.response?.data?.error || 'Failed to change password');
    } finally {
      setPasswordSaving(false);
    }
  }

  async function handleDeleteAccount() {
    setDeleting(true);
    try {
      await api.delete('/api/auth/account');
      logout();
      navigate('/login');
    } catch {
      setDeleting(false);
    }
  }

  const memberSince = user?.created_at
    ? new Date(user.created_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '—';

  const initials = user?.name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'U';

  return (
    <div className="flex-1 flex flex-col">
      {/* ═══ Page Header ═══ */}
      <div className="px-6 md:px-12 py-10 md:py-14 hairline-b bg-card">
        <h1 className="font-serif text-4xl md:text-5xl font-light text-primary tracking-tight mb-2">
          Settings
        </h1>
        <p className="text-base text-muted-foreground max-w-xl leading-relaxed">
          Manage your account details, credentials, and editorial preferences.
        </p>
      </div>

      <div className="flex-1 px-6 md:px-12 py-8 bg-card">
        <div className="max-w-2xl space-y-10">

          {/* ═══ Account Overview ═══ */}
          <section>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-accent text-primary flex items-center justify-center font-serif font-bold text-2xl border border-border">
                {initials}
              </div>
              <div>
                <p className="font-serif text-xl text-primary">{user?.name}</p>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
                <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                  Member since {memberSince}
                </p>
              </div>
            </div>
          </section>

          {/* ═══ Profile Section ═══ */}
          <section>
            <div className="border-b-2 border-primary pb-2 mb-6">
              <h2 className="font-serif text-xl text-primary flex items-center gap-2">
                <span className="material-symbols-outlined text-[22px]">person</span>
                Profile Information
              </h2>
            </div>

            {profileMsg && (
              <div className="mb-4 px-4 py-3 bg-primary/5 text-primary text-sm border border-primary/20 flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">check_circle</span>
                {profileMsg}
              </div>
            )}
            {profileErr && (
              <div className="mb-4 px-4 py-3 bg-destructive/10 text-destructive text-sm border border-destructive/20 flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">error</span>
                {profileErr}
              </div>
            )}

            <form onSubmit={handleProfileSave} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="settings-name" className="label-caps text-muted-foreground">
                  Full Name
                </Label>
                <Input
                  id="settings-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="h-11 rounded-none border-border bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="settings-email" className="label-caps text-muted-foreground">
                  Email Address
                </Label>
                <Input
                  id="settings-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11 rounded-none border-border bg-background"
                />
              </div>
              <Button
                type="submit"
                disabled={profileSaving}
                className="rounded-none font-sans text-sm font-semibold"
              >
                {profileSaving ? 'Saving…' : 'Save Changes'}
              </Button>
            </form>
          </section>

          {/* ═══ Password Section ═══ */}
          <section>
            <div className="border-b-2 border-primary pb-2 mb-6">
              <h2 className="font-serif text-xl text-primary flex items-center gap-2">
                <span className="material-symbols-outlined text-[22px]">lock</span>
                Change Password
              </h2>
            </div>

            {passwordMsg && (
              <div className="mb-4 px-4 py-3 bg-primary/5 text-primary text-sm border border-primary/20 flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">check_circle</span>
                {passwordMsg}
              </div>
            )}
            {passwordErr && (
              <div className="mb-4 px-4 py-3 bg-destructive/10 text-destructive text-sm border border-destructive/20 flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">error</span>
                {passwordErr}
              </div>
            )}

            <form onSubmit={handlePasswordChange} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="settings-current-pw" className="label-caps text-muted-foreground">
                  Current Password
                </Label>
                <Input
                  id="settings-current-pw"
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="h-11 rounded-none border-border bg-background"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="settings-new-pw" className="label-caps text-muted-foreground">
                    New Password
                  </Label>
                  <Input
                    id="settings-new-pw"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    placeholder="Min. 6 characters"
                    className="h-11 rounded-none border-border bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="settings-confirm-pw" className="label-caps text-muted-foreground">
                    Confirm Password
                  </Label>
                  <Input
                    id="settings-confirm-pw"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    placeholder="Re-enter new password"
                    className="h-11 rounded-none border-border bg-background"
                  />
                </div>
              </div>
              <Button
                type="submit"
                disabled={passwordSaving}
                className="rounded-none font-sans text-sm font-semibold"
              >
                {passwordSaving ? 'Updating…' : 'Update Password'}
              </Button>
            </form>
          </section>

          {/* ═══ Danger Zone ═══ */}
          <section>
            <div className="border-b-2 border-destructive pb-2 mb-6">
              <h2 className="font-serif text-xl text-destructive flex items-center gap-2">
                <span className="material-symbols-outlined text-[22px]">warning</span>
                Danger Zone
              </h2>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Once you delete your account, all of your data will be permanently removed. This action cannot be undone.
            </p>
            <button
              onClick={() => setShowDeleteDialog(true)}
              className="border border-destructive text-destructive px-4 py-2.5 font-sans text-sm font-semibold hover:bg-destructive hover:text-white transition-colors tracking-wide"
            >
              Delete Account
            </button>

            <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
              <DialogContent className="sm:max-w-md rounded-none border-border">
                <DialogHeader>
                  <DialogTitle className="font-serif text-xl text-destructive">
                    Confirm Account Deletion
                  </DialogTitle>
                  <DialogDescription>
                    This will permanently remove your account and all associated data. This action is irreversible.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter className="mt-4">
                  <Button
                    variant="outline"
                    onClick={() => setShowDeleteDialog(false)}
                    className="rounded-none"
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={handleDeleteAccount}
                    disabled={deleting}
                    className="rounded-none"
                  >
                    {deleting ? 'Deleting…' : 'Yes, Delete My Account'}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </section>
        </div>
      </div>
    </div>
  );
}
