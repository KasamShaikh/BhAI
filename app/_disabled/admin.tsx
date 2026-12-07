"use client";

import { useState } from "react";
import {
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowLeft,
  LogOut,
  Mail,
  Linkedin,
  MessageSquareText,
  Calendar,
  Search,
  Heart,
} from "lucide-react";

interface Inquiry {
  id: number;
  name: string;
  email: string;
  linkedin: string | null;
  query: string;
  created_at: string;
}

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [search, setSearch] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok) {
        setToken(data.token);
        setPassword("");
        fetchInquiries(data.token);
      } else {
        setLoginError(data.error || "Login failed.");
      }
    } catch {
      setLoginError("Network error. Please try again.");
    } finally {
      setLoginLoading(false);
    }
  };

  const fetchInquiries = async (authToken: string) => {
    setDataLoading(true);
    try {
      const res = await fetch("/api/admin/inquiries", {
        headers: { Authorization: `Bearer ${authToken}` },
      });

      const data = await res.json();

      if (res.ok) {
        setInquiries(data.inquiries);
      } else if (res.status === 401) {
        setToken(null);
      }
    } catch {
      // silently fail
    } finally {
      setDataLoading(false);
    }
  };

  const handleLogout = () => {
    setToken(null);
    setInquiries([]);
    setUsername("");
    setSearch("");
  };

  const filtered = inquiries.filter(
    (i) =>
      i.name.toLowerCase().includes(search.toLowerCase()) ||
      i.email.toLowerCase().includes(search.toLowerCase()) ||
      i.query.toLowerCase().includes(search.toLowerCase())
  );

  // ─── Login Screen ───
  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 relative bg-brand-dark text-white">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-brand-purple/15 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-brand-orange/10 rounded-full blur-[100px]" />
        </div>

        <div className="relative z-10 w-full max-w-md">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </a>

          <div className="bg-brand-dark-card/60 backdrop-blur-xl border border-white/5 rounded-3xl p-8 sm:p-10">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-brand-purple to-brand-orange mb-4">
                <Lock className="w-7 h-7 text-white" />
              </div>
              <h1 className="text-2xl font-bold">
                Bhai&apos;s <span className="gradient-text">Dashboard</span>
              </h1>
              <p className="text-sm text-zinc-500 mt-1">
                Authorized access only
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-zinc-300">
                  <User className="w-4 h-4 text-brand-purple-light" />
                  Username
                </label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-5 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-brand-purple/50 focus:ring-1 focus:ring-brand-purple/30 transition-all"
                  placeholder="Enter username"
                />
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-zinc-300">
                  <Lock className="w-4 h-4 text-brand-orange" />
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPass ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-5 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-brand-orange/50 focus:ring-1 focus:ring-brand-orange/30 transition-all pr-12"
                    placeholder="Enter password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                  >
                    {showPass ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {loginError && (
                <div className="px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-400">
                  {loginError}
                </div>
              )}

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full px-6 py-3.5 bg-gradient-to-r from-brand-purple to-brand-orange text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-brand-purple/30 transition-all duration-300 hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loginLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    Sign In
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // ─── Dashboard ───
  return (
    <div className="min-h-screen relative bg-brand-dark text-white">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-purple/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-brand-orange/8 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <Heart className="w-6 h-6 text-brand-orange fill-brand-orange" />
            <div>
              <h1 className="text-2xl font-bold">
                Bhai&apos;s <span className="gradient-text">Inbox</span>
              </h1>
              <p className="text-sm text-zinc-500">
                {inquiries.length} message{inquiries.length !== 1 ? "s" : ""}{" "}
                received
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => token && fetchInquiries(token)}
              className="px-4 py-2 text-sm bg-white/5 border border-white/10 rounded-xl text-zinc-300 hover:text-white hover:bg-white/10 transition-all"
            >
              Refresh
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 hover:bg-red-500/20 transition-all flex items-center gap-2"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search by name, email, or query..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-5 py-3 bg-brand-dark-card/60 border border-white/5 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-brand-purple/50 focus:ring-1 focus:ring-brand-purple/30 transition-all"
          />
        </div>

        {/* Loading */}
        {dataLoading && (
          <div className="text-center py-20">
            <div className="w-8 h-8 border-2 border-brand-purple/30 border-t-brand-purple rounded-full animate-spin mx-auto mb-4" />
            <p className="text-zinc-500">Loading messages...</p>
          </div>
        )}

        {/* Empty state */}
        {!dataLoading && filtered.length === 0 && (
          <div className="text-center py-20">
            <MessageSquareText className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
            <p className="text-zinc-500 text-lg">
              {search ? "No matching messages found." : "No messages yet."}
            </p>
          </div>
        )}

        {/* Inquiry Cards */}
        {!dataLoading && filtered.length > 0 && (
          <div className="grid gap-4">
            {filtered.map((inquiry) => (
              <div
                key={inquiry.id}
                className="bg-brand-dark-card/60 backdrop-blur-sm border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all"
              >
                <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                  {/* Avatar */}
                  <div className="shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-purple to-brand-orange flex items-center justify-center text-white font-bold text-lg">
                      {inquiry.name.charAt(0).toUpperCase()}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-3">
                      <h3 className="text-lg font-semibold text-white">
                        {inquiry.name}
                      </h3>
                      <div className="flex items-center gap-3 text-xs text-zinc-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(inquiry.created_at + "Z").toLocaleString()}
                        </span>
                        <span className="bg-white/5 px-2 py-0.5 rounded-full">
                          #{inquiry.id}
                        </span>
                      </div>
                    </div>

                    {/* Meta */}
                    <div className="flex flex-wrap gap-3 mb-4">
                      <a
                        href={`mailto:${inquiry.email}`}
                        className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-brand-orange transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        {inquiry.email}
                      </a>
                      {inquiry.linkedin && (
                        <a
                          href={inquiry.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-brand-purple-light transition-colors"
                        >
                          <Linkedin className="w-3.5 h-3.5" />
                          LinkedIn
                        </a>
                      )}
                    </div>

                    {/* Query */}
                    <div className="bg-white/[0.03] border border-white/5 rounded-xl p-4">
                      <p className="text-sm text-zinc-300 leading-relaxed whitespace-pre-wrap">
                        {inquiry.query}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
