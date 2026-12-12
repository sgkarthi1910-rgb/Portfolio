import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Terminal,
  Command,
  ExternalLink,
  RefreshCw,
  GitBranch,
  Star,
  AlertCircle,
  ArrowUpRight,
  Activity,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { GithubIcon } from './Icons';
import AnimatedSection from './AnimatedSection';
import CommandCenterEnvironment from './environments/CommandCenterEnvironment';

const GITHUB_USERNAME = 'sgkarthi1910-rgb';

function isExcludedRepo(repoName) {
  if (!repoName) return false;
  const raw = repoName.toLowerCase();
  const normalized = raw.replace(/[\s_.-]+/g, '');
  if (
    normalized === 'portfolio' ||
    normalized === 'myportfolio' ||
    normalized === 'selvaguru' ||
    normalized === 'animerangerstoolkit' ||
    normalized === 'animeranferstoolkit' ||
    normalized === 'sgkarthirgbgithubio' ||
    raw.includes('rangers') ||
    raw.includes('ranfers') ||
    raw.endsWith('.github.io')
  ) {
    return true;
  }
  return false;
}

function formatRelativeDate(isoDate) {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  const diffDays = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return 'Today';
  if (diffDays === 1) return '1d ago';
  if (diffDays < 30) return `${diffDays}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export default function CommandCenter({
  onOpenCommandPalette,
  onOpenTerminal,
}) {
  const [ghState, setGhState] = useState({
    status: 'loading', // 'loading' | 'ready' | 'error'
    profile: null,
    repos: [],
    events: [],
    errorMessage: '',
  });

  const loadGitHubData = useCallback(async (signal) => {
    const [profileRes, reposRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { signal }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=15`,
        { signal }
      ),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=15`,
        { signal }
      ),
    ]);

    if (!profileRes.ok || !reposRes.ok) {
      const isRateLimit = profileRes.status === 403 || reposRes.status === 403;
      throw new Error(
        isRateLimit
          ? 'GitHub API rate limit reached for this network.'
          : `GitHub API returned status ${profileRes.status}.`
      );
    }

    const profile = await profileRes.json();
    const rawRepos = await reposRes.json();
    const rawEvents = eventsRes.ok ? await eventsRes.json() : [];

    const repos = (Array.isArray(rawRepos) ? rawRepos : [])
      .filter((repo) => !isExcludedRepo(repo.name))
      .slice(0, 6);

    const events = (Array.isArray(rawEvents) ? rawEvents : [])
      .filter((ev) => {
        const repoPart = ev.repo?.name?.split('/').pop();
        return !isExcludedRepo(repoPart);
      });

    return {
      status: 'ready',
      profile,
      repos,
      events,
      errorMessage: '',
    };
  }, []);

  const handleSyncGitHub = useCallback(async () => {
    setGhState((prev) => ({ ...prev, status: 'loading', errorMessage: '' }));
    try {
      const next = await loadGitHubData();
      setGhState(next);
    } catch (err) {
      setGhState({
        status: 'error',
        profile: null,
        repos: [],
        events: [],
        errorMessage:
          err.message || 'Unable to reach GitHub public API right now.',
      });
    }
  }, [loadGitHubData]);

  useEffect(() => {
    const controller = new AbortController();
    loadGitHubData(controller.signal)
      .then((next) => setGhState(next))
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setGhState({
          status: 'error',
          profile: null,
          repos: [],
          events: [],
          errorMessage:
            err.message || 'Unable to reach GitHub public API right now.',
        });
      });
    return () => controller.abort();
  }, [loadGitHubData]);

  const languageBreakdown = useMemo(() => {
    const counts = {};
    ghState.repos.forEach((repo) => {
      if (repo.language) {
        counts[repo.language] = (counts[repo.language] || 0) + 1;
      }
    });
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    if (!total) return [];
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({
        name,
        count,
        pct: Math.round((count / total) * 100),
      }));
  }, [ghState.repos]);

  return (
    <section
      id="command-center"
      className="relative py-16 sm:py-20 lg:py-28 border-b border-white/[0.08] overflow-hidden"
    >
      <CommandCenterEnvironment />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <AnimatedSection className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 lg:pb-10 border-b border-white/[0.08] text-left">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#637CFF] mb-3">
              01B / Developer Workstation
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F2F4F8] tracking-tight leading-none">
              Live GitHub Telemetry
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#101216] hover:bg-[#15181E] border border-white/[0.12] hover:border-[#637CFF]/60 text-xs font-mono text-[#F2F4F8] transition-colors cursor-pointer"
            >
              <Command className="w-3.5 h-3.5 text-[#637CFF]" />
              <span>Command Palette</span>
              <kbd className="hidden sm:inline px-1.5 py-0.5 bg-[#08090B] border border-white/[0.08] text-[10px] text-[#9DA5B4]">
                Ctrl+K
              </kbd>
            </button>

            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#101216] hover:bg-[#15181E] border border-white/[0.12] hover:border-[#637CFF]/60 text-xs font-mono text-[#F2F4F8] transition-colors cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5 text-[#637CFF]" />
              <span>Launch CLI</span>
            </button>
          </div>
        </AnimatedSection>

        {/* Live GitHub Workstation Deck */}
        <AnimatedSection delay={0.06} className="pt-8 lg:pt-10 text-left">
          <div className="bg-[#101216]/90 border border-white/[0.08] max-lg:rounded-lg overflow-hidden">
            {/* Workstation Status Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#0B0D11] border-b border-white/[0.08]">
              <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-wider text-[#D1D5DB]">
                <Activity className="w-3.5 h-3.5 text-[#637CFF]" />
                <span>GitHub Public Stream // @{GITHUB_USERNAME}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSyncGitHub}
                  disabled={ghState.status === 'loading'}
                  aria-label="Refresh GitHub activity"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#101216] border border-white/[0.08] hover:border-white/[0.2] text-[10px] font-mono uppercase tracking-wider text-[#9DA5B4] hover:text-[#F2F4F8] transition-colors cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw
                    className={`w-3 h-3 ${
                      ghState.status === 'loading' ? 'animate-spin text-[#637CFF]' : ''
                    }`}
                  />
                  <span>Sync</span>
                </button>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#101216] border border-white/[0.08] hover:border-[#637CFF]/50 text-[10px] font-mono uppercase tracking-wider text-[#F2F4F8] transition-colors"
                >
                  <GithubIcon className="w-3 h-3" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Panel Content */}
            <div className="p-5 sm:p-6">
              {ghState.status === 'loading' && (
                <div className="space-y-4" aria-busy="true" aria-label="Loading GitHub activity">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="h-16 bg-[#08090B] border border-white/[0.06] animate-pulse"
                      />
                    ))}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className="h-24 bg-[#08090B] border border-white/[0.06] animate-pulse"
                      />
                    ))}
                  </div>
                </div>
              )}

              {ghState.status === 'error' && (
                <div className="p-6 bg-[#08090B] border border-white/[0.08] space-y-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-[#F2F4F8]">
                        Live GitHub telemetry is temporarily unavailable
                      </p>
                      <p className="text-xs font-mono text-[#9DA5B4]">
                        {ghState.errorMessage}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleSyncGitHub}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#101216] border border-white/[0.12] hover:border-[#637CFF] text-xs font-mono uppercase tracking-wider text-[#F2F4F8] transition-colors cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5 text-[#637CFF]" />
                      <span>Retry Fetch</span>
                    </button>
                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#637CFF] text-[#08090B] text-xs font-mono font-semibold uppercase tracking-wider"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Open GitHub Directly</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              )}

              {ghState.status === 'ready' && ghState.profile && (
                <div className="space-y-6">
                  {/* Verified Public Profile Summary */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div className="p-3.5 bg-[#08090B] border border-white/[0.08]">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#5A6270] block">
                        Public Repos
                      </span>
                      <span className="font-display text-2xl font-bold text-[#F2F4F8]">
                        {ghState.profile.public_repos}
                      </span>
                    </div>
                    <div className="p-3.5 bg-[#08090B] border border-white/[0.08]">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#5A6270] block">
                        Followers
                      </span>
                      <span className="font-display text-2xl font-bold text-[#F2F4F8]">
                        {ghState.profile.followers}
                      </span>
                    </div>
                    <div className="col-span-2 sm:col-span-1 p-3.5 bg-[#08090B] border border-white/[0.08]">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#5A6270] block">
                        GitHub Handle
                      </span>
                      <a
                        href={ghState.profile.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-mono text-[#637CFF] hover:underline truncate block mt-1.5"
                      >
                        @{ghState.profile.login}
                      </a>
                    </div>
                  </div>

                  {/* Language Breakdown from Recent Repos */}
                  {languageBreakdown.length > 0 && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#9DA5B4]">
                        <span>Active Repo Languages</span>
                        <span>Sampled from {ghState.repos.length} latest repos</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {languageBreakdown.map((lang) => (
                          <span
                            key={lang.name}
                            className="px-2.5 py-1 bg-[#08090B] border border-white/[0.08] text-[11px] font-mono text-[#D1D5DB]"
                          >
                            {lang.name}{' '}
                            <span className="text-[#637CFF]">{lang.pct}%</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Recent Repositories */}
                  {ghState.repos.length > 0 && (
                    <div className="space-y-3">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-[#5A6270]">
                        Recently Updated Repositories
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {ghState.repos.map((repo) => (
                          <a
                            key={repo.id}
                            href={repo.html_url}
                            target="_blank"
                            rel="noreferrer"
                            className="group p-3.5 bg-[#08090B] border border-white/[0.08] hover:border-[#637CFF]/60 transition-colors flex flex-col justify-between gap-2.5"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-mono font-semibold text-[#F2F4F8] group-hover:text-[#637CFF] transition-colors truncate flex items-center gap-1.5">
                                  <GitBranch className="w-3 h-3 text-[#637CFF] shrink-0" />
                                  <span className="truncate">{repo.name}</span>
                                </span>
                                <ArrowUpRight className="w-3.5 h-3.5 text-[#5A6270] group-hover:text-[#637CFF] shrink-0" />
                              </div>
                              {repo.description && (
                                <p className="text-[11px] text-[#9DA5B4] line-clamp-2 mt-1.5 leading-relaxed">
                                  {repo.description}
                                </p>
                              )}
                            </div>
                            <div className="flex items-center justify-between text-[10px] font-mono text-[#5A6270] pt-2 border-t border-white/[0.06]">
                              <span>{repo.language || 'Repository'}</span>
                              <div className="flex items-center gap-3">
                                <span className="inline-flex items-center gap-1">
                                  <Star className="w-3 h-3 text-[#637CFF]" />
                                  {repo.stargazers_count}
                                </span>
                                <span>{formatRelativeDate(repo.updated_at)}</span>
                              </div>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Recent Public Events */}
                  {ghState.events.length > 0 && (
                    <div className="pt-3 border-t border-white/[0.08] space-y-2">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#5A6270] block">
                        Recent Public Activity
                      </span>
                      <div className="space-y-1.5">
                        {ghState.events.slice(0, 3).map((ev) => (
                          <div
                            key={ev.id}
                            className="flex items-center justify-between gap-3 text-[11px] font-mono py-1.5 px-2.5 bg-[#08090B] border border-white/[0.06]"
                          >
                            <span className="text-[#D1D5DB] truncate">
                              <span className="text-[#637CFF] mr-2">
                                {ev.type.replace('Event', '')}
                              </span>
                              {ev.repo?.name}
                            </span>
                            <span className="text-[#5A6270] shrink-0">
                              {formatRelativeDate(ev.created_at)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
