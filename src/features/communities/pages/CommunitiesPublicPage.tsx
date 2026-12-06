import { useContext, useEffect, useState, type SyntheticEvent } from "react";
import {
  ArrowRight,
  FileText,
  MessageCircle,
  PlusCircle,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import peopleImage from "@/assets/images/people.jpg";
import { useAuth } from "@/shared/auth";
import { useCommunities } from "../context/CommunitiesContext";
import type {
  ContributionStatus,
  Discussion,
} from "../types/communities.types";
import { Button } from "@/shared/components/ui/Button";
import { Input } from "@/shared/components/ui/Input";
import { Textarea } from "@/shared/components/ui/Textarea";
import { EmptyState } from "@/shared/components/feedback/EmptyState";
import { ConfirmDialog } from "@/shared/components/feedback/ConfirmDialog";
import { SafeImage } from "@/shared/components/media/SafeImage";
import { useGuardian } from "@/features/guardian/context/GuardianContext";
import { NavbarContext } from "@/shared/components/navigation/Navbar/navbar.context";
import { ContextNavigation } from "@/shared/components/navigation/ContextNavigation";
import { Loader } from "@/shared/components/feedback/Loader";
import { discussionContexts } from "../data/communities.data";

const nav = [
  ["Vue d’ensemble", "/communautes"],
  ["Discussions", "/communautes/discussions"],
  ["Groupes", "/communautes/groupes"],
  ["Publier", "/communautes/publier"],
  ["Contribuer", "/communautes/contribuer"],
  ["Mes contributions", "/communautes/mes-contributions"],
] as const;
const moderationLabels = {
  open: "Ouverte",
  closed: "Fermée",
  "under-review": "En cours de vérification",
  hidden: "Masquée",
};
const contributionLabels: Record<ContributionStatus, string> = {
  draft: "Brouillon",
  submitted: "Soumise",
  "under-review": "En cours de vérification",
  approved: "Approuvée",
  rejected: "Non retenue",
};

function CommunityNavigation() {
  return (
    <ContextNavigation
      label="Navigation des communautés"
      items={nav.map(([label, href], index) => ({
        label,
        href,
        end: index === 0,
      }))}
    />
  );
}
function LoginRequired({ action }: { action: string }) {
  const navigate = useNavigate();
  return (
    <EmptyState
      title={`Connectez-vous pour ${action}`}
      description="La consultation reste ouverte à tous. Un compte est nécessaire pour publier et suivre vos propres contenus."
      action={{ label: "Se connecter", onClick: () => navigate("/auth/login") }}
    />
  );
}

function DiscussionList({ discussions }: { discussions: Discussion[] }) {
  const navigate = useNavigate();
  if (!discussions.length)
    return (
      <EmptyState
        icon={MessageCircle}
        eyebrow="ESPACE PRÊT À ACCUEILLIR DES ÉCHANGES"
        title="Aucune discussion publiée pour le moment"
        description="HERITIA n’invente pas de conversations. Les discussions créées par les membres apparaîtront ici avec leur statut de modération."
        action={{
          label: "Lancer une discussion",
          onClick: () => navigate("/communautes/publier"),
        }}
      />
    );
  return (
    <div className="space-y-4">
      {discussions.map((item) => (
        <article
          key={item.id}
          className="rounded-2xl border border-slate-200 bg-white p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
              {moderationLabels[item.moderationState]}
            </span>
            <span className="text-xs text-slate-500">
              Discussion communautaire · non documentaire
            </span>
          </div>
          <h2 className="mt-4 text-2xl font-bold text-[var(--heritia-blue)]">
            {item.title}
          </h2>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
            {item.body}
          </p>
          {item.context && (
            <Link
              to={item.context.href}
              className="mt-4 inline-flex rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800"
            >
              Contexte · {item.context.title}
            </Link>
          )}
          <div className="mt-5 flex items-center justify-between text-sm">
            <span className="font-semibold text-slate-700">
              {item.author.name}
            </span>
            <Link
              to={`/communautes/discussions/${item.id}`}
              className="inline-flex items-center gap-2 font-semibold text-emerald-800"
            >
              Lire et répondre <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

function PublishForm({ contribution = false }: { contribution?: boolean }) {
  const { isAuthenticated } = useAuth();
  const communities = useCommunities();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [contextId, setContextId] = useState("");
  if (!isAuthenticated)
    return <LoginRequired action={contribution ? "contribuer" : "publier"} />;
  function submit(event: SyntheticEvent, status?: ContributionStatus) {
    event.preventDefault();
    if (!title.trim() || !body.trim()) return;
    if (contribution) {
      communities.createContribution({
        title: title.trim(),
        body: body.trim(),
        status: status ?? "submitted",
      });
      navigate("/communautes/mes-contributions");
    } else {
      const item = communities.createDiscussion({
        title: title.trim(),
        body: body.trim(),
        context: discussionContexts.find((context) => context.id === contextId),
      });
      navigate(`/communautes/discussions/${item.id}`);
    }
  }
  return (
    <section className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
      <p className="text-xs font-bold uppercase tracking-[.2em] text-emerald-700">
        {contribution
          ? "Contribution à la mémoire collective"
          : "Discussion communautaire"}
      </p>
      <h1 className="mt-3 text-3xl font-black text-[var(--heritia-blue)]">
        {contribution ? "Proposer une contribution" : "Lancer une discussion"}
      </h1>
      <p className="mt-3 text-sm leading-7 text-slate-600">
        {contribution
          ? "Une contribution suit un cycle éditorial distinct des discussions. Son statut sera toujours visible."
          : "Votre publication est une parole communautaire, pas un contenu documentaire officiel. Elle sera marquée comme en cours de vérification."}
      </p>
      <form onSubmit={(event) => submit(event)} className="mt-7 space-y-5">
        <Input
          label="Titre"
          required
          value={title}
          maxLength={120}
          onChange={(event) => setTitle(event.target.value)}
        />
        <Textarea
          label="Texte"
          required
          value={body}
          maxLength={1500}
          showCount
          autoGrow
          onChange={(event) => setBody(event.target.value)}
        />
        {!contribution && (
          <div className="space-y-2">
            <label
              htmlFor="discussion-context"
              className="text-sm font-semibold text-slate-800"
            >
              Contexte HERITIA associé{" "}
              <span className="font-normal text-slate-500">(facultatif)</span>
            </label>
            <select
              id="discussion-context"
              value={contextId}
              onChange={(event) => setContextId(event.target.value)}
              className="h-11 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-800 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
            >
              <option value="">Aucun contexte associé</option>
              {discussionContexts.map((context) => (
                <option key={context.id} value={context.id}>
                  {context.title}
                </option>
              ))}
            </select>
            <p className="text-xs leading-5 text-slate-500">
              Le lien permet de revenir à la ressource documentée sans
              transformer la discussion en source.
            </p>
          </div>
        )}
        {contribution ? (
          <div className="flex flex-wrap gap-3">
            <Button
              type="button"
              variant="ghost"
              onClick={(event) => submit(event, "draft")}
            >
              Enregistrer comme brouillon
            </Button>
            <Button type="submit">Soumettre la contribution</Button>
          </div>
        ) : (
          <Button type="submit" leftIcon={<PlusCircle className="h-4 w-4" />}>
            Publier pour vérification
          </Button>
        )}
      </form>
    </section>
  );
}

function MyContributions() {
  const { isAuthenticated, user } = useAuth();
  const communities = useCommunities();
  const navigate = useNavigate();
  const [deleteId, setDeleteId] = useState<string>();
  if (!isAuthenticated)
    return <LoginRequired action="consulter vos contributions" />;
  const mine = communities.data.contributions.filter(
    (item) => item.author.id === user?.id,
  );
  return (
    <>
      <section>
        <h1 className="text-4xl font-black text-[var(--heritia-blue)]">
          Mes contributions
        </h1>
        <p className="mt-3 text-slate-600">
          Brouillons et contenus soumis restent clairement séparés des contenus
          officiels.
        </p>
        {mine.length ? (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {mine.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
                  {contributionLabels[item.status]}
                </span>
                <h2 className="mt-4 text-xl font-bold">{item.title}</h2>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                  {item.body}
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-5 text-red-700"
                  onClick={() => setDeleteId(item.id)}
                >
                  Supprimer
                </Button>
              </article>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={FileText}
            title="Aucune contribution personnelle"
            description="Vous pouvez enregistrer un brouillon ou soumettre une contribution à la mémoire collective."
            action={{
              label: "Contribuer",
              onClick: () => navigate("/communautes/contribuer"),
            }}
          />
        )}
      </section>
      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(undefined)}
        title="Supprimer cette contribution ?"
        description="Cette action retirera la contribution de cet appareil."
        confirmLabel="Supprimer"
        destructive
        onConfirm={() => {
          if (deleteId) communities.deleteContribution(deleteId);
          setDeleteId(undefined);
        }}
      />
    </>
  );
}

function DiscussionDetail({ discussion }: { discussion: Discussion }) {
  const { isAuthenticated, user } = useAuth();
  const communities = useCommunities();
  const guardian = useGuardian();
  const { setActive } = guardian;
  const navbar = useContext(NavbarContext);
  const navigate = useNavigate();
  const [reply, setReply] = useState("");
  const [confirm, setConfirm] = useState(false);
  useEffect(() => {
    setActive({
      currentModule: "Communautés",
      currentDiscussion: {
        id: discussion.id,
        title: discussion.title,
        href: `/communautes/discussions/${discussion.id}`,
      },
      currentEntity: { id: discussion.id, title: discussion.title },
      relatedEntities: discussion.context
        ? [
            {
              entity: {
                id: discussion.context.id,
                title: discussion.context.title,
                href: discussion.context.href,
              },
              relation: "Contexte documentaire associé par l’auteur",
              nature: "editorial",
            },
          ]
        : [],
      sourceReferences: [],
      questions: [
        "Comment distinguer ce témoignage d’une source documentaire ?",
      ],
    });
    return () => setActive(null);
  }, [discussion, setActive]);
  return (
    <>
      <CommunityNavigation />
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <Link
          to="/communautes/discussions"
          className="text-sm font-semibold text-emerald-800"
        >
          ← Discussions
        </Link>
        <article className="mt-6 rounded-3xl border border-slate-200 bg-white p-7 sm:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
              {moderationLabels[discussion.moderationState]}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Parole communautaire · non documentaire
            </span>
          </div>
          <h1 className="mt-5 text-4xl font-black text-[var(--heritia-blue)]">
            {discussion.title}
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            Publié par {discussion.author.name} ·{" "}
            {new Date(discussion.createdAt).toLocaleDateString("fr-FR")}
          </p>
          <p className="mt-7 whitespace-pre-line text-base leading-8 text-slate-700">
            {discussion.body}
          </p>
          {discussion.context && (
            <div className="mt-6 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4">
              <p className="text-xs font-bold uppercase tracking-[.16em] text-emerald-700">
                Contexte documentaire associé
              </p>
              <Link
                to={discussion.context.href}
                className="mt-2 inline-flex items-center gap-2 font-semibold text-emerald-900"
              >
                {discussion.context.title} <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="mt-2 text-xs leading-5 text-slate-600">
                Cette ressource apporte du contexte ; la discussion reste une
                parole communautaire.
              </p>
            </div>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              variant="ghost"
              onClick={() => navbar?.setGuardianOpen(true)}
            >
              Interroger le Gardien sur le contexte
            </Button>
            {user?.id === discussion.author.id && (
              <Button
                variant="ghost"
                className="text-red-700"
                onClick={() => setConfirm(true)}
              >
                Supprimer ma discussion
              </Button>
            )}
          </div>
        </article>
        <section className="mt-10">
          <h2 className="text-2xl font-bold">
            Réponses ({discussion.replies.length})
          </h2>
          {discussion.replies.length ? (
            <div className="mt-5 space-y-3">
              {discussion.replies.map((item) => (
                <article key={item.id} className="rounded-2xl bg-slate-50 p-5">
                  <p className="text-sm font-bold">{item.author.name}</p>
                  <p className="mt-2 leading-7 text-slate-700">{item.body}</p>
                </article>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm text-slate-600">
              Aucune réponse pour le moment.
            </p>
          )}
          {isAuthenticated ? (
            <form
              className="mt-6 space-y-3"
              onSubmit={(event) => {
                event.preventDefault();
                if (!reply.trim()) return;
                communities.reply(discussion.id, reply.trim());
                setReply("");
              }}
            >
              <Textarea
                label="Votre réponse"
                value={reply}
                onChange={(event) => setReply(event.target.value)}
              />
              <Button type="submit">Répondre</Button>
            </form>
          ) : (
            <Button asChild className="mt-6">
              <Link to="/auth/login">Se connecter pour répondre</Link>
            </Button>
          )}
        </section>
      </main>
      <ConfirmDialog
        open={confirm}
        onOpenChange={setConfirm}
        title="Supprimer cette discussion ?"
        description="La discussion et ses réponses seront retirées de cet appareil."
        confirmLabel="Supprimer"
        destructive
        onConfirm={() => {
          communities.deleteDiscussion(discussion.id);
          navigate("/communautes/discussions");
        }}
      />
    </>
  );
}

export function CommunitiesPublicPage() {
  const { sectionSlug, discussionId } = useParams();
  const communities = useCommunities();
  const navigate = useNavigate();
  if (communities.status === "loading") {
    return <Loader label="Chargement des communautés" />;
  }
  if (communities.status === "error") {
    return (
      <EmptyState
        title="Communautés indisponibles"
        description={communities.errorMessage}
        action={{ label: "Réessayer", onClick: communities.reload }}
      />
    );
  }
  if (discussionId) {
    const discussion = communities.data.discussions.find(
      (item) => item.id === discussionId,
    );
    return discussion ? (
      <DiscussionDetail discussion={discussion} />
    ) : (
      <EmptyState
        title="Discussion introuvable"
        description="Cette discussion n’existe pas ou a été retirée."
        action={{
          label: "Voir les discussions",
          onClick: () => navigate("/communautes/discussions"),
        }}
      />
    );
  }
  let content;
  if (sectionSlug === "discussions")
    content = (
      <>
        <h1 className="text-4xl font-black">Discussions</h1>
        <p className="mt-3 text-slate-600">
          Des échanges identifiés comme communautaires, distincts des contenus
          documentaires HERITIA.
        </p>
        <div className="mt-8">
          <DiscussionList discussions={communities.data.discussions} />
        </div>
      </>
    );
  else if (sectionSlug === "groupes")
    content = (
      <>
        <h1 className="text-4xl font-black">Groupes</h1>
        <EmptyState
          icon={Users}
          title="Aucun groupe public pour le moment"
          description="Les futurs groupes thématiques apparaîtront ici lorsqu’ils disposeront de données réelles."
        />
      </>
    );
  else if (sectionSlug === "publier") content = <PublishForm />;
  else if (sectionSlug === "contribuer") content = <PublishForm contribution />;
  else if (sectionSlug === "mes-contributions") content = <MyContributions />;
  else if (sectionSlug)
    content = (
      <EmptyState
        title="Section introuvable"
        description="Cet espace communautaire n’existe pas."
        action={{
          label: "Retour aux communautés",
          onClick: () => navigate("/communautes"),
        }}
      />
    );
  else
    content = (
      <>
        <header className="grid overflow-hidden rounded-[2rem] bg-[var(--heritia-blue)] text-white lg:grid-cols-2">
          <div className="p-8 sm:p-12">
            <p className="text-xs font-bold uppercase tracking-[.22em] text-emerald-300">
              Mémoire partagée
            </p>
            <h1 className="mt-4 text-5xl font-black tracking-tight">
              Communautés
            </h1>
            <p className="mt-5 max-w-xl leading-8 text-emerald-50/85">
              Un espace pour échanger, témoigner et contribuer, avec une
              distinction nette entre paroles communautaires et contenus
              documentaires.
            </p>
            <Button asChild className="mt-7">
              <Link to="/communautes/discussions">Voir les discussions</Link>
            </Button>
          </div>
          <SafeImage
            src={peopleImage}
            alt="Membres d’une communauté réunis"
            className="h-full min-h-72 w-full object-cover"
          />
        </header>
        <section className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            [
              MessageCircle,
              "Discuter",
              "Une parole communautaire visible avec son statut.",
            ],
            [
              FileText,
              "Contribuer",
              "Un contenu soumis à un cycle éditorial distinct.",
            ],
            [
              ShieldCheck,
              "Comprendre le statut",
              "Aucune discussion n’est présentée comme une source officielle.",
            ],
          ].map(([Icon, title, description]) => {
            const I = Icon as typeof MessageCircle;
            return (
              <article
                key={String(title)}
                className="rounded-2xl border border-slate-200 p-6"
              >
                <I className="h-6 w-6 text-emerald-700" />
                <h2 className="mt-4 text-xl font-bold">{String(title)}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {String(description)}
                </p>
              </article>
            );
          })}
        </section>
        <section className="mt-12">
          <h2 className="text-3xl font-bold">Discussions récentes</h2>
          <div className="mt-5">
            <DiscussionList discussions={communities.data.discussions} />
          </div>
        </section>
      </>
    );
  return (
    <>
      <CommunityNavigation />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {content}
      </main>
    </>
  );
}
