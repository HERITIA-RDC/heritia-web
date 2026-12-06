import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Bell, ChevronLeft, ChevronRight, LogOut, Menu, Settings, X } from "lucide-react";
import { useAuth } from "@/shared/auth";
import { Avatar } from "@/shared/components/ui/Avatar";
import { ConfirmDialog } from "@/shared/components/feedback/ConfirmDialog";
import { usePlayerCommunications } from "../communications/PlayerCommunicationsContext";
import { userDestinations } from "../data/user-content";
import { LogoMark } from "@/shared/components/brand/LogoMark";
import { ScrollRevealScope } from "@/shared/motion/ScrollRevealScope";

const sectionName: Record<string, string> = {
  "/profile": "Vue générale", "/profile/account": "Profil", "/profile/guardian": "Mon Gardien", "/profile/life-map": "Carte de vie",
  "/profile/progress": "Statistiques", "/profile/expeditions": "Expéditions", "/profile/quiz": "Quiz et évaluations",
  "/profile/badges": "Mes badges", "/profile/passport": "Passeport culturel", "/profile/activities": "Activités",
  "/profile/institution": "Mon établissement", "/profile/favorites": "Favoris", "/profile/messages": "Messages",
  "/profile/notifications": "Notifications", "/profile/settings": "Paramètres", "/profile/settings/security": "Sécurité", "/help": "Centre d’aide",
};

export function PersonalShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();
  const { user, signOut, playerOverview } = useAuth();
  const { unreadNotificationCount, unreadMessageCount } = usePlayerCommunications();
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem("heritia-personal-sidebar") === "collapsed");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => { window.scrollTo(0, 0); }, [location.pathname]);
  useEffect(() => { localStorage.setItem("heritia-personal-sidebar", collapsed ? "collapsed" : "expanded"); }, [collapsed]);
  useEffect(() => {
    if (!mobileOpen) return;
    closeButtonRef.current?.focus();
    const onEscape = (event: KeyboardEvent) => { if (event.key === "Escape") { setMobileOpen(false); menuButtonRef.current?.focus(); } };
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [mobileOpen]);

  const title = sectionName[location.pathname] ?? "Espace personnel";
  const playerSections = new Set(["/profile/guardian", "/profile/life-map", "/profile/passport", "/profile/badges", "/profile/expeditions", "/profile/progress"]);

  function sidebar(isMobile: boolean) {
    const compact = !isMobile && collapsed;
    return (
      <div className="flex h-full min-h-0 flex-col bg-[var(--heritia-blue)] text-white">
        <div className={`flex h-[74px] shrink-0 items-center border-b border-white/10 ${compact ? "justify-center" : "gap-3 px-5"}`}>
          <Link to="/profile" className="flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" aria-label="HERITIA, vue générale">
            <LogoMark variant="white" className="size-11" />
            {!compact && <span className="leading-tight"><strong className="block text-sm">HERITIA</strong><span className="text-xs text-[var(--heritia-blue-on-muted)]">Espace personnel</span></span>}
          </Link>
        </div>
        <div className="personal-sidebar-scroll min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-3 py-4">
          <Link to="/profile/account" onClick={() => setMobileOpen(false)} className={`mb-3 flex items-center rounded-[18px] border border-white/20 bg-white/10 p-2.5 hover:bg-white/15 ${compact ? "justify-center" : "gap-3"}`} title={compact ? user?.name ?? "Profil" : undefined}>
            <Avatar src={user?.avatar} name={user?.name} size="sm" shape="circle" className="size-10 shrink-0" />
            {!compact && <span className="min-w-0"><strong className="block truncate text-sm font-semibold">{user?.name ?? "Mon profil"}</strong><span className="block truncate text-xs text-[var(--heritia-blue-on-muted)]">{user?.role ?? "Explorateur"}</span></span>}
          </Link>
          <nav aria-label="Espace personnel" className="space-y-1">
            {userDestinations.filter(({ href }) => href !== "/profile/settings" && href !== "/profile/settings/security" && (!playerSections.has(href) || playerOverview?.playerMode === "PLAYER")).map(({ href, label, icon: Icon }) => (
              <NavLink key={href} to={href} onClick={() => setMobileOpen(false)} end={href === "/profile"} title={compact ? label : undefined} aria-label={compact ? label : undefined} className={({ isActive }) => `flex min-h-11 items-center rounded-xl border px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${compact ? "justify-center" : "gap-3"} ${isActive ? "border-white/20 bg-[var(--heritia-blue-raised)] text-white" : "border-transparent text-[var(--heritia-blue-on-muted)] hover:bg-white/10 hover:text-white"}`}>
                <Icon className="size-[19px] shrink-0" aria-hidden="true" />
                {!compact && <span className="flex-1 truncate">{label}</span>}
                {!compact && href === "/profile/notifications" && unreadNotificationCount > 0 && <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500/20 px-1 text-[10px] font-bold leading-none text-red-100">{unreadNotificationCount > 99 ? "99+" : unreadNotificationCount}</span>}
                {!compact && href === "/profile/messages" && unreadMessageCount > 0 && <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--heritia-green)] px-1 text-[10px] leading-none text-white">{unreadMessageCount > 99 ? "99+" : unreadMessageCount}</span>}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="shrink-0 space-y-1 border-t border-white/10 px-3 py-3">
          <Link to="/" onClick={() => setMobileOpen(false)} className={`flex min-h-11 items-center rounded-xl px-3 text-sm font-medium text-[var(--heritia-blue-on-muted)] hover:bg-white/10 hover:text-white ${compact ? "justify-center" : "gap-3"}`} title={compact ? "Retour au site HERITIA" : undefined} aria-label={compact ? "Retour au site HERITIA" : undefined}><ArrowLeft className="size-5 shrink-0" aria-hidden="true" />{!compact && "Retour au site HERITIA"}</Link>
          <NavLink to="/profile/settings" onClick={() => setMobileOpen(false)} title={compact ? "Paramètres" : undefined} aria-label={compact ? "Paramètres" : undefined} className={({ isActive }) => `flex min-h-11 items-center rounded-xl px-3 text-sm font-medium ${compact ? "justify-center" : "gap-3"} ${isActive ? "bg-[var(--heritia-blue-raised)] text-white" : "text-[var(--heritia-blue-on-muted)] hover:bg-white/10 hover:text-white"}`}><Settings className="size-5" aria-hidden="true" />{!compact && "Paramètres"}</NavLink>
          {!isMobile && <button type="button" onClick={() => setCollapsed((value) => !value)} className={`hidden min-h-11 w-full items-center rounded-xl px-3 text-sm text-[var(--heritia-blue-on-muted)] hover:bg-white/10 hover:text-white lg:flex ${compact ? "justify-center" : "gap-3"}`} aria-label={compact ? "Développer le menu" : "Réduire le menu"} aria-expanded={!compact}>{compact ? <ChevronRight className="size-5" /> : <ChevronLeft className="size-5" />}{!compact && "Réduire le menu"}</button>}
          <button type="button" onClick={() => setLogoutOpen(true)} className={`flex min-h-11 w-full items-center rounded-xl px-3 text-sm text-[var(--heritia-blue-on-muted)] hover:bg-white/10 hover:text-white ${compact ? "justify-center" : "gap-3"}`} aria-label="Se déconnecter"><LogOut className="size-5" aria-hidden="true" />{!compact && "Se déconnecter"}</button>
        </div>
      </div>
    );
  }

  return (
    <div className="personal-space min-h-screen bg-[var(--heritia-surface)] text-[var(--heritia-blue)]">
      <aside className={`fixed inset-y-0 left-0 z-30 hidden transition-[width] duration-200 lg:block ${collapsed ? "w-[78px]" : "w-[280px]"}`}>{sidebar(false)}</aside>
      {mobileOpen && <div className="fixed inset-0 z-40 bg-[var(--heritia-blue-deep)]/60 lg:hidden" onClick={() => setMobileOpen(false)} aria-hidden="true" />}
      <aside className={`fixed inset-y-0 left-0 z-50 w-[min(280px,90vw)] transition-transform duration-200 lg:hidden ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`} aria-label="Menu personnel" aria-hidden={!mobileOpen} inert={!mobileOpen}>
        {sidebar(true)}
        <button ref={closeButtonRef} type="button" onClick={() => { setMobileOpen(false); menuButtonRef.current?.focus(); }} className="absolute right-3 top-4 rounded-lg p-2 text-white focus-visible:outline-2 focus-visible:outline-white" aria-label="Fermer le menu"><X className="size-5" /></button>
      </aside>
      <div className={`min-h-screen transition-[margin] duration-200 ${collapsed ? "lg:ml-[78px]" : "lg:ml-[280px]"}`}>
        <header className="sticky top-0 z-20 flex h-[74px] items-center justify-between gap-4 border-b border-[var(--heritia-blue-line)] bg-white px-4 sm:px-6 lg:px-7">
          <div className="flex min-w-0 items-center gap-3 sm:gap-5">
            <button ref={menuButtonRef} type="button" onClick={() => setMobileOpen(true)} className="grid size-10 shrink-0 place-items-center rounded-lg border border-[var(--heritia-blue-line)] lg:hidden" aria-label="Ouvrir le menu"><Menu className="size-5" /></button>
            <Link to="/" className="hidden size-9 shrink-0 place-items-center rounded-lg border border-[var(--heritia-blue-line)] text-[var(--heritia-blue)] hover:bg-[var(--heritia-surface)] sm:grid" aria-label="Retour au site"><ArrowLeft className="size-4" /></Link>
            <div className="min-w-0"><p className="truncate text-sm font-semibold">{playerOverview?.playerMode === "PLAYER" ? "Joueur HERITIA" : "Espace HERITIA"} <span className="font-normal text-[var(--heritia-blue-soft)]">· {title}</span></p><p className="hidden truncate text-xs text-[var(--heritia-blue-soft)] sm:block">{user?.name ?? "Mon compte"}{playerOverview?.playerMode === "PLAYER" ? ` · Niveau ${playerOverview.statistics.level}` : " · Découvertes culturelles"}</p></div>
          </div>
          <Link to="/profile/notifications" className="relative grid size-10 shrink-0 place-items-center rounded-lg hover:bg-[var(--heritia-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--heritia-blue)]" aria-label={unreadNotificationCount ? `${unreadNotificationCount} notifications non lues` : "Notifications"}><Bell className="size-5 text-[var(--heritia-blue-soft)]" />{unreadNotificationCount > 0 && <span className="absolute -right-1 top-0 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500/15 px-1 text-[10px] font-bold text-red-700">{unreadNotificationCount > 99 ? "99+" : unreadNotificationCount}</span>}</Link>
        </header>
        <motion.main key={location.pathname} id="main-content" className="mx-auto w-full max-w-[1500px] p-4 sm:p-6 lg:p-7" initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}><ScrollRevealScope><Outlet /></ScrollRevealScope></motion.main>
      </div>
      <ConfirmDialog open={logoutOpen} onOpenChange={setLogoutOpen} title="Se déconnecter ?" description="Voulez-vous quitter votre espace HERITIA ?" confirmLabel="Se déconnecter" cancelLabel="Rester connecté" destructive onConfirm={() => { signOut(); navigate("/", { replace: true }); }} />
    </div>
  );
}
