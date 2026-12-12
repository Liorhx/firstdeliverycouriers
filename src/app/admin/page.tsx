'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Lock,
  Phone,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Loader2,
  LogOut,
  Eye,
  EyeOff,
  Save,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';

interface ContactState {
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  defaultWhatsappMessage: string;
  email: string;
  address: string;
  hours: string;
}

export default function AdminPage() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  // Login states
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Form states
  const [phoneInput, setPhoneInput] = useState('');
  const [sameAsPhone, setSameAsPhone] = useState(true);
  const [whatsappInput, setWhatsappInput] = useState('');
  const [hoursInput, setHoursInput] = useState('');
  const [addressInput, setAddressInput] = useState('');
  const [whatsappMsgInput, setWhatsappMsgInput] = useState('');

  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [saveError, setSaveError] = useState('');

  const loadContact = async () => {
    try {
      const res = await fetch('/api/contact', { cache: 'no-store' });
      const json = await res.json();
      if (json.success && json.data) {
        const d: ContactState = json.data;
        setPhoneInput(d.phoneDisplay);
        setWhatsappInput(d.whatsappNumber);
        setHoursInput(d.hours);
        setAddressInput(d.address);
        setWhatsappMsgInput(d.defaultWhatsappMessage);
        const phoneDigits = d.phoneDisplay.replace(/\D/g, '');
        setSameAsPhone(phoneDigits === d.whatsappNumber.replace(/\D/g, ''));
      }
    } catch {
      // Ignore transient load error
    }
  };

  useEffect(() => {
    async function init() {
      try {
        const res = await fetch('/api/admin/login', { cache: 'no-store' });
        const json = await res.json();
        if (json.authenticated) {
          setAuthenticated(true);
          await loadContact();
        }
      } catch {
        setAuthenticated(false);
      } finally {
        setCheckingAuth(false);
      }
    }
    init();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const json = await res.json();

      if (!res.ok || !json.success) {
        setLoginError(json.error || 'Incorrect password.');
        return;
      }

      setAuthenticated(true);
      setPassword('');
      await loadContact();
    } catch {
      setLoginError('Network error while logging in.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveMessage('');
    setSaveError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: phoneInput,
          whatsapp: sameAsPhone ? phoneInput : whatsappInput,
          hours: hoursInput,
          address: addressInput,
          defaultWhatsappMessage: whatsappMsgInput,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        setSaveError(json.error || 'Failed to update phone number.');
        if (res.status === 401) setAuthenticated(false);
        return;
      }

      if (json.data) {
        setPhoneInput(json.data.phoneDisplay);
        setWhatsappInput(json.data.whatsappNumber);
      }

      setSaveMessage(
        json.savedToDisk
          ? `Phone number updated to ${json.data.phoneDisplay} across the entire website!`
          : `Updated to ${json.data.phoneDisplay} (Note: Read-only filesystem detected on this host).`
      );
    } catch {
      setSaveError('Error saving changes. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/login', { method: 'DELETE' });
    setAuthenticated(false);
    setSaveMessage('');
    setSaveError('');
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="flex items-center gap-2.5 text-sm font-bold text-slate-600">
          <Loader2 className="w-5 h-5 animate-spin text-brand-orange" />
          <span>Loading Admin Panel...</span>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-brand-navy via-brand-slate to-slate-950 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-brand-navy text-white flex items-center justify-center mx-auto shadow">
              <Lock className="w-7 h-7 text-brand-orange" />
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-brand-navy">Admin Access</h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Enter your admin password to manage the website phone number and contact details.
            </p>
          </div>

          {loginError && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Admin Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoFocus
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password..."
                  className="w-full pl-4 pr-11 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-brand-orange focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-700"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full py-3.5 rounded-xl bg-brand-navy hover:bg-slate-800 text-white font-extrabold text-sm flex items-center justify-center gap-2 transition shadow-md disabled:opacity-70"
            >
              {loginLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 text-brand-orange" />
                  <span>Unlock Admin Panel</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-6 sm:py-10 px-3 sm:px-6">
      <div className="max-w-2xl mx-auto space-y-5">
        {/* Header Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 flex flex-wrap items-center justify-between gap-3 shadow-sm">
          <div>
            <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              Admin Authenticated
            </span>
            <h1 className="text-lg sm:text-2xl font-extrabold text-brand-navy mt-1">
              Manage Website Phone &amp; Contact
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-brand-navy"
            >
              <span>View Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Notifications */}
        {saveMessage && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-bold flex items-center gap-2.5 shadow-sm">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{saveMessage}</span>
          </div>
        )}

        {saveError && (
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm font-bold flex items-center gap-2.5 shadow-sm">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            <span>{saveError}</span>
          </div>
        )}

        {/* Main Phone Update Form */}
        <form
          onSubmit={handleSave}
          className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-8 space-y-5 shadow-sm"
        >
          <div className="space-y-1.5">
            <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-brand-orange" />
              <span>Primary Call Phone Number</span>
            </label>
            <input
              type="text"
              required
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              placeholder="e.g. 8292798681 or +91 82927 98681"
              className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-orange focus:bg-white text-lg sm:text-2xl font-black text-brand-navy tabular-nums focus:outline-none"
            />
            <p className="text-[11px] text-slate-500">
              Enter 10 digits (auto-formatted as +91 XXXXX XXXXX) or include a country code.
            </p>
          </div>

          <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
            <input
              type="checkbox"
              checked={sameAsPhone}
              onChange={(e) => setSameAsPhone(e.target.checked)}
              className="w-4 h-4 accent-emerald-600"
            />
            <span className="text-xs sm:text-sm font-bold text-slate-700">
              Use the same number for WhatsApp bookings
            </span>
          </label>

          {!sameAsPhone && (
            <div className="space-y-1.5">
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>Separate WhatsApp Number</span>
              </label>
              <input
                type="text"
                required
                value={whatsappInput}
                onChange={(e) => setWhatsappInput(e.target.value)}
                placeholder="e.g. 918292798681"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-emerald-600 focus:bg-white text-base font-bold text-brand-navy tabular-nums focus:outline-none"
              />
            </div>
          )}

          <div className="space-y-1.5 pt-2 border-t border-slate-100">
            <label className="text-xs font-bold text-slate-700">Working Hours</label>
            <input
              type="text"
              value={hoursInput}
              onChange={(e) => setHoursInput(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-brand-orange focus:bg-white"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Office / Desk Address</label>
            <input
              type="text"
              value={addressInput}
              onChange={(e) => setAddressInput(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-brand-orange focus:bg-white"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Default WhatsApp Message</label>
            <textarea
              rows={2}
              value={whatsappMsgInput}
              onChange={(e) => setWhatsappMsgInput(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-brand-orange focus:bg-white resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-4 px-5 rounded-2xl bg-brand-navy hover:bg-slate-800 text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition disabled:opacity-70"
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Saving Changes...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4 text-brand-orange" />
                <span>Save &amp; Update Live Website</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
