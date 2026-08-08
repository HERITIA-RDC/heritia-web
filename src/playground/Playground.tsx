import { Card } from "@/shared/components/data-display/Card/Card";
import { Container } from "@/shared/components/layout/Container";
import { Section } from "@/shared/components/layout/Section";
import { Button } from "@/shared/components/ui/Button/Button";
import { Input } from "@/shared/components/ui/Input/Input";
import { ArrowRight, } from "lucide-react";
import {
  AchievementBadge,
  CommunityBadge,
  ExplorationBadge,
  LevelBadge,
  RarityBadge,
  RegionBadge,
  StatusBadge,
  TimelineBadge,
} from "@/shared/components/ui/Badge";
import { Avatar,} from "@/shared/components/ui/Avatar";

import {
  Award,
  Crown,
} from "lucide-react";
import { Alert } from "@/shared/components/feedback/Alert/Alert";
import { Tabs } from "@/shared/components/data-display/Tabs";
import { Badge } from "@/shared/components/ui/Badge";
import { Menu } from "@/shared/components/navigation/Menu";
import {
  Breadcrumb,
} from "@/shared/components/navigation/Breadcrumb";
const items = [
  {
    label: "Explorer",
    description: "Découvrez le patrimoine",
    icon: Compass,
    active: true,
  },
  {
    label: "Chronologie",
    description: "Voyagez à travers le temps",
    icon: History,
  },
  {
    label: "Expéditions",
    description: "Partez à l'aventure",
    icon: Map,
  },
  {
    label: "Articles",
    description: "Approfondissez vos connaissances",
    icon: BookOpen,
    badge: "Nouveau",
  },
];
import {
  Globe,
  Landmark,
  Users,
  ScrollText,
  BookOpen,
  Compass,
  History,
  Map,
} from "lucide-react";


import { Grid } from "@/shared/components/layout/Grid";
import { Checkbox } from "@/shared/components/ui/Checkbox";
import { Textarea } from "@/shared/components/ui/Textarea/Textarea";
import { Navbar } from "@/shared/components/navigation/Navbar/Navbar";
import { Footer } from "@/shared/components/navigation/Footer";
import { WeeklyTreasure, type WeeklyTreasureData } from "@/shared/components/WeeklyTreasure/WeeklyTreasure";
import royaumeKongoImage from "@/assets/images/royaume-kongo.jpg";
import { EmptyState, SearchEmptyState } from "@/shared/components/feedback/EmptyState/EmptyState";
import { useState } from "react";
import { Loader } from "@/shared/components/feedback/Loader/Loader";
import { Toast } from "@/shared/components/feedback/Toast/Toast";
import { Timeline, TimelineItem } from "@/shared/components/data-display/Timeline/Timeline";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/shared/components/data-display/Accordion/Accordion";
import { Page } from "@/shared/components/layout/Page/Page";


const weeklyTreasure: WeeklyTreasureData = {
  id: "royaume-kongo",

  title: "Le Royaume Kongo",

  description:
    "L’un des plus puissants royaumes d’Afrique centrale, qui a joué un rôle majeur dans les échanges et la diplomatie de la région.",

  image: royaumeKongoImage,

  category: {
    label: "Chronologie",
  },

  readingTime: "8 min de lecture",

  period: "XIVᵉ siècle",

  summary:
    "Découvrez l’histoire du Royaume Kongo, son organisation politique, ses échanges commerciaux et son influence sur l’Afrique centrale avant la colonisation.",

  quickInfo: [
    "Bas-Congo",
    "XIVᵉ siècle",
    "8 min de lecture",
  ],

  href: "/chronologie/royaume-kongo",
};

export default function Playground() {
    const [searchQuery, setSearchQuery] = useState("");
    function handleStart() {
  console.log("Starting exploration...");
}

function handleReset() {
  setSearchQuery("");
}
  return (
    <>
    <Navbar />
    <Section>
      <Container className="flex flex-col items-center gap-6">
<Input
  label="Mot de passe"
  type="password"
  placeholder="Votre mot de passe"
  showPasswordToggle
/>
<Button rounded="pill" size="lg">
    Créer un compte
</Button>
    <Card>
            <Card.Header>
              <h2 className="text-xl font-bold text-slate-900">
                Royaume Kongo
              </h2>

              <p className="text-slate-500">
                Le plus puissant royaume d'Afrique centrale.
              </p>
            </Card.Header>

            <Card.Content>
              <p className="text-slate-600">
                Découvrez son histoire, ses rois, son organisation politique et
                son influence sur toute la région.
              </p>
            </Card.Content>

            <Card.Footer>
              <Button rounded="pill">
                Explorer
              </Button>
            </Card.Footer>
          </Card>

          {/* Carte interactive */}
          <Card variant="interactive">
            <Card.Header>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
                  <Globe className="text-emerald-700" />
                </div>

                <div>
                  <h2 className="font-bold">
                    Expédition historique
                  </h2>

                  <p className="text-sm text-slate-500">
                    Nouvelle aventure
                  </p>
                </div>
              </div>
            </Card.Header>

            <Card.Content>
              <p className="text-slate-600">
                Partez à la découverte des anciennes civilisations congolaises
                à travers une expérience interactive.
              </p>
            </Card.Content>

            <Card.Footer>
              <Button
                rounded="pill"
                rightIcon={<ArrowRight size={18} />}
              >
                Commencer
              </Button>
            </Card.Footer>
          </Card>
              <div className="flex flex-wrap gap-3">
     </div>
    

    <div className="w-full space-y-8">

  <div className="space-y-3">
    <h2 className="text-2xl font-bold">
      Badge
    </h2>

    <p className="text-slate-500">
      Composant officiel du Design System HERITIA.
    </p>
  </div>

  {/* Badge de base */}

  <div className="space-y-3">

    <h3 className="font-semibold">
      Badge de base
    </h3>

    <div className="flex flex-wrap gap-3">

      <Badge>Culture</Badge>

      <Badge variant="heritage">
        Patrimoine
      </Badge>

      <Badge variant="kingdom">
        Royaume Kongo
      </Badge>

      <Badge variant="province">
        Province
      </Badge>

      <Badge variant="history">
        Antiquité
      </Badge>

      <Badge variant="museum">
        Musée
      </Badge>

      <Badge variant="nature">
        Forêt
      </Badge>

      <Badge variant="community">
        Communauté
      </Badge>

      <Badge variant="guardian">
        Gardien
      </Badge>

      <Badge variant="ai">
        IA
      </Badge>

    </div>

  </div>

  <WeeklyTreasure
        treasure={weeklyTreasure}
        onDiscover={(treasure) => {
          console.log(
            "Découvrir :",
            treasure.href,
          );
        }}
        onFavorite={(treasure) => {
          console.log(
            "Favori :",
            treasure.id,
          );
        }}
      />

  {/* Tailles */}

  <div className="space-y-3">

    <h3 className="font-semibold">
      Tailles
    </h3>

    <div className="flex items-center flex-wrap gap-3">

      <Badge size="tiny">
        Tiny
      </Badge>

      <Badge size="sm">
        Small
      </Badge>

      <Badge size="md">
        Medium
      </Badge>

      <Badge size="lg">
        Large
      </Badge>

      <Badge size="xl">
        XL
      </Badge>

    </div>

  </div>

  {/* Formes */}

  <div className="space-y-3">

    <h3 className="font-semibold">
      Formes
    </h3>

    <div className="flex flex-wrap gap-3">

      <Badge shape="default">
        Default
      </Badge>

      <Badge shape="pill">
        Pill
      </Badge>

      <Badge shape="square">
        Square
      </Badge>

      <Badge shape="hexagon">
        Hexagon
      </Badge>

    </div>

  </div>

  {/* Variantes métiers */}

  <div className="space-y-3">

    <h3 className="font-semibold">
      Variantes HERITIA
    </h3>

    <div className="flex flex-wrap gap-3">

      <AchievementBadge>
        Mémoire retrouvée
      </AchievementBadge>

      <StatusBadge status="success">
        Validé
      </StatusBadge>

      <StatusBadge status="warning">
        En attente
      </StatusBadge>

      <StatusBadge status="danger">
        Refusé
      </StatusBadge>

      <RegionBadge>
        Royaume Kongo
      </RegionBadge>

      <TimelineBadge>
        XVe siècle
      </TimelineBadge>

      <LevelBadge level={12}>
        Niveau 12
      </LevelBadge>

      <RarityBadge rarity="rare">
        Rare
      </RarityBadge>

      <RarityBadge rarity="epic">
        Épique
      </RarityBadge>

      <RarityBadge rarity="legendary">
        Légendaire
      </RarityBadge>

      <RarityBadge rarity="mythical">
        Mythique
      </RarityBadge>

      <CommunityBadge>
        Historien
      </CommunityBadge>

      <ExplorationBadge>
        Expédition
      </ExplorationBadge>

    </div>

  </div>

</div>

<div className="w-full space-y-8">

  <div className="space-y-2">
    <h2 className="text-2xl font-bold">
      Avatar
    </h2>

    <p className="text-slate-500">
      Composant officiel du Design System HERITIA.
    </p>
  </div>

  {/* Avatar de base */}

  <div className="space-y-3">

    <h3 className="font-semibold">
      Avatar par défaut
    </h3>

    <div className="flex flex-wrap gap-4">

      <Avatar
        name="Hubert Lubula"
      />

      <Avatar
        name="Marie Kanku"
      />

      <Avatar
        name="Joseph Kabila"
      />

      <Avatar
        name="Patrice Lumumba"
      />

    </div>

  </div>

  {/* Tailles */}

  <div className="space-y-3">

    <h3 className="font-semibold">
      Tailles
    </h3>

    <div className="flex items-end gap-4">

      <Avatar
        size="tiny"
        name="HL"
      />

      <Avatar
        size="sm"
        name="HL"
      />

      <Avatar
        size="md"
        name="HL"
      />

      <Avatar
        size="lg"
        name="HL"
      />

      <Avatar
        size="xl"
        name="HL"
      />

    </div>

  </div>

  {/* Formes */}

  <div className="space-y-3">

    <h3 className="font-semibold">
      Formes
    </h3>

    <div className="flex gap-4">

      <Avatar
        shape="circle"
        name="Hubert Lubula"
      />

      <Avatar
        shape="rounded"
        name="Hubert Lubula"
      />

      <Avatar
        shape="square"
        name="Hubert Lubula"
      />

    </div>

  </div>

  {/* Variantes */}

  <div className="space-y-3">

    <h3 className="font-semibold">
      Variantes
    </h3>

    <div className="flex gap-4">

      <Avatar
        variant="solid"
        name="Hubert Lubula"
      />

      <Avatar
        variant="soft"
        name="Hubert Lubula"
      />

      <Avatar
        variant="outlined"
        name="Hubert Lubula"
      />

    </div>

  </div>

  {/* Statuts */}

  <div className="space-y-3">

    <h3 className="font-semibold">
      Statuts
    </h3>

    <div className="flex gap-4">

      <Avatar
        status="online"
        name="Hubert Lubula"
      />

      <Avatar
        status="offline"
        name="Hubert Lubula"
      />

      <Avatar
        status="away"
        name="Hubert Lubula"
      />

      <Avatar
        status="busy"
        name="Hubert Lubula"
      />

    </div>

  </div>

  {/* Badge */}

  <div className="space-y-3">

    <h3 className="font-semibold">
      Badge personnalisé
    </h3>

    <div className="flex gap-4">

      <Avatar
        name="Hubert Lubula"
        badge={
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-yellow-500 text-white">
            <Award size={12} />
          </div>
        }
      />

      <Avatar
        name="Marie Kanku"
        badge={
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-violet-600 text-white">
            <Crown size={12} />
          </div>
        }
      />

    </div>

  </div>

  {/* Image */}

  <div className="space-y-3">

    <h3 className="font-semibold">
      Image
    </h3>

    <div className="flex gap-4">

      <Avatar
        src="https://i.pravatar.cc/150?img=5"
        name="Hubert Lubula"
      />

      <Avatar
        src="https://i.pravatar.cc/150?img=12"
        name="Marie Kanku"
      />

    </div>

  </div>

</div>


<div className="w-full space-y-10">

  <div className="space-y-2">
    <h2 className="text-2xl font-bold">
      Alert
    </h2>

    <p className="text-slate-500">
      Composant officiel du Design System HERITIA.
    </p>
  </div>

  {/* API simple */}

  <div className="space-y-4">

    <h3 className="font-semibold">
      API simple
    </h3>

    <Alert
      variant="info"
      title="Nouvelle expédition"
      description="Une nouvelle mission est disponible."
    />

    <Alert
      variant="success"
      title="Profil enregistré"
      description="Toutes les modifications ont été sauvegardées."
    />

    <Alert
      variant="warning"
      title="Connexion instable"
      description="Certaines données pourraient ne pas être synchronisées."
    />

    <Alert
      variant="danger"
      title="Erreur"
      description="Impossible de charger les informations."
    />

  </div>

  {/* Avec action */}

  <div className="space-y-4">

    <h3 className="font-semibold">
      Avec action
    </h3>

    <Alert
      variant="warning"
      title="Quitter cette page ?"
      description="Les modifications non enregistrées seront perdues."
      action={
        <Button size="sm">
          Continuer
        </Button>
      }
    />

  </div>

  {/* Fermable */}

  <div className="space-y-4">

    <h3 className="font-semibold">
      Fermable
    </h3>

    <Alert
      variant="success"
      dismissible
      title="Notification"
      description="Vous pouvez fermer cette alerte."
      onDismiss={() => alert("Alert fermée")}
    />

  </div>

  {/* API composée */}

  <div className="space-y-4">

    <h3 className="font-semibold">
      API composée
    </h3>

    <Alert variant="danger">

      <Alert.Icon />

      <Alert.Content>

        <Alert.Title>
          Erreur critique
        </Alert.Title>

        <Alert.Description>
          Impossible de contacter le serveur.
        </Alert.Description>

      </Alert.Content>

      <Alert.Action>

        <Button
          size="sm"
          rounded="pill"
        >
          Réessayer
        </Button>

      </Alert.Action>

    </Alert>

  </div>

</div>


<div className="w-full space-y-10">
  <div className="space-y-2">
    <h2 className="text-2xl font-bold">
      Tabs
    </h2>

    <p className="text-slate-500">
      Composant officiel du Design System HERITIA.
    </p>
  </div>

  <Tabs defaultValue="history">
    <Tabs.List variant="pill">

      <Tabs.Trigger
        value="history"
        icon={<ScrollText size={16} />}
      >
        Histoire
      </Tabs.Trigger>

      <Tabs.Trigger
        value="kingdoms"
        icon={<Landmark size={16} />}
      >
        Royaumes
      </Tabs.Trigger>

      <Tabs.Trigger
        value="cultures"
        icon={<Globe size={16} />}
      >
        Cultures
      </Tabs.Trigger>

      <Tabs.Trigger
        value="community"
        icon={<Users size={16} />}
        badge={
          <Badge
            size="tiny"
            variant="danger"
            shape="pill"
          >
            12
          </Badge>
        }
      >
        Communauté
      </Tabs.Trigger>

    </Tabs.List>

    <Tabs.Content value="history">

      <Card>
        <Card.Header>
          <h3 className="font-semibold">
            Histoire du Congo
          </h3>
        </Card.Header>

        <Card.Content>
          Découvrez les grandes périodes historiques de la RDC,
          depuis les premiers peuples jusqu'à aujourd'hui.
        </Card.Content>
      </Card>

    </Tabs.Content>

    <Tabs.Content value="kingdoms">

      <Card>
        <Card.Header>
          <h3 className="font-semibold">
            Royaumes
          </h3>
        </Card.Header>

        <Card.Content>
          Royaume Kongo, Kuba, Luba, Lunda...
        </Card.Content>
      </Card>

    </Tabs.Content>

    <Tabs.Content value="cultures">

      <Card>
        <Card.Header>
          <h3 className="font-semibold">
            Cultures
          </h3>
        </Card.Header>

        <Card.Content>
          Les traditions, les langues et les coutumes des peuples
          congolais.
        </Card.Content>
      </Card>

    </Tabs.Content>

    <Tabs.Content value="community">

      <Card>
        <Card.Header>
          <h3 className="font-semibold">
            Communauté
          </h3>
        </Card.Header>

        <Card.Content>
          Retrouvez les membres et les discussions autour de
          l'histoire congolaise.
        </Card.Content>
      </Card>

    </Tabs.Content>

  </Tabs>
</div>

<div className="space-y-12">

  {/* Grille simple */}
  <div>
    <h2 className="mb-4 text-xl font-bold">
      Grid simple
    </h2>

    <Grid cols={3}>
      {[1,2,3,4,5,6].map((item) => (
        <Card key={item}>
          <Card.Content>
            Carte {item}
          </Card.Content>
        </Card>
      ))}
    </Grid>
  </div>
  <EmptyState
  title="Aucune expédition pour le moment"
  description="Votre voyage à travers la mémoire congolaise commence ici."
  action={{
    label: "Commencer une expédition",
    onClick: handleStart,
  }}
/>
<SearchEmptyState
  query={searchQuery}
  onReset={handleReset}
/>
<EmptyState
  variant="locked"
  title="Cette exploration est encore verrouillée"
  description="Continuez votre voyage pour découvrir ce fragment de notre mémoire."
/>

  {/* Grid avec Grid.Item */}
  <div>
    <h2 className="mb-4 text-xl font-bold">
      Grid.Item
    </h2>

    <Grid cols={12}>
      <Grid.Item span={8}>
        <Card>
          <Card.Content>
            Span 8
          </Card.Content>
        </Card>
      </Grid.Item>

      <Grid.Item span={4}>
        <Card>
          <Card.Content>
            Span 4
          </Card.Content>
        </Card>
      </Grid.Item>
    </Grid>
  </div>

  {/* AutoFit */}
  <div>
    <h2 className="mb-4 text-xl font-bold">
      Auto Fit
    </h2>

    <Grid
      autoFit
      minItemWidth={260}
    >
      {Array.from({ length: 8 }).map((_, index) => (
        <Card key={index}>
          <Card.Content>
            Carte {index + 1}
          </Card.Content>
        </Card>
      ))}
    </Grid>
  </div>

</div>
<section className="space-y-8">

  <h2 className="text-2xl font-bold">
    Checkbox
  </h2>

  <div className="space-y-5">

    <Checkbox
      id="checkbox-1"
      label="J'accepte les conditions d'utilisation"
    />

    <Checkbox
      id="checkbox-2"
      label="Recevoir les actualités HERITIA"
      description="Nous vous enverrons uniquement les informations importantes."
    />

    <Checkbox
      id="checkbox-3"
      variant="success"
      defaultChecked
      label="Passeport culturel activé"
    />

    <Checkbox
      id="checkbox-4"
      variant="danger"
      label="Supprimer définitivement ce contenu"
    />

    <Checkbox
      id="checkbox-5"
      checked="indeterminate"
      label="Sélection partielle"
    />

    <Checkbox
      id="checkbox-6"
      disabled
      label="Option désactivée"
    />

    <Checkbox
      id="checkbox-7"
      size="lg"
      label="Grande taille"
    />

    <Checkbox
      id="checkbox-8"
      labelPosition="left"
      label="Label à gauche"
    />

    <Checkbox
      id="checkbox-9"
      error="Vous devez accepter cette condition."
      label="Condition obligatoire"
    />

  </div>

</section>

<Textarea
  label="Description"
  placeholder="Décrivez votre découverte..."
/>

<Textarea
  label="Biographie"
  helperText="Maximum 500 caractères."
  showCount
  maxLength={500}
/>

<Textarea
  label="Article"
  autoGrow
  placeholder="Commencez à écrire..."
/>

<Textarea
  label="Erreur"
  error="Ce champ est obligatoire."
/>

<Textarea
  label="Chargement"
  loading
/>

<Textarea
  label="Grande taille"
  size="lg"
/>

<Textarea
  label="Sans redimensionnement"
  resize="none"
/>

<Textarea
  label="Ghost"
  variant="ghost"
/>

<Textarea
  label="Filled"
  variant="filled"
/>
<Loader />
<Loader variant="compact" />
<Loader
  variant="inline"
  label="Chargement..."
/>
<Loader label="Ouverture des archives…" />
<Loader label="Préparation de l'expédition…" />
<Loader label="Révélation du fragment…" />
<Loader label="Consultation de la mémoire…" />
<Toast
  variant="success"
  title="Fragment découvert"
  description="Vous venez de découvrir un nouveau chapitre de l'histoire du Royaume Kongo."
  onClose={() => {}}
/>
<Toast
  variant="info"
  title="Nouvelle expédition disponible"
  description="Une nouvelle exploration vient d'être ajoutée à votre parcours."
  onClose={() => {}}
/>
<Toast
  variant="warning"
  title="Exploration incomplète"
  description="Certaines connaissances de cette expédition restent encore à découvrir."
  onClose={() => {}}
/>
<Toast
  variant="error"
  title="Impossible de charger la mémoire"
  description="Une erreur est survenue pendant la récupération des connaissances."
  onClose={() => {}}
/>

    <Timeline>
      <TimelineItem
        date="1390"
        category="Origines"
        title="Naissance du Royaume Kongo"
        description="
          Une nouvelle puissance politique
          commence à prendre forme au cœur
          de l'Afrique centrale.
        "
        status="completed"
      />

      <TimelineItem
        date="1482"
        category="Rencontre"
        title="Arrivée des Portugais"
        description="
          Un nouveau chapitre commence dans
          l'histoire du royaume.
        "
        status="current"
      />

      <TimelineItem
        date="XVIe siècle"
        category="Expansion"
        title="Le royaume à son apogée"
        description="
          Découvrez les territoires, les peuples
          et les structures qui composent le royaume.
        "
        status="upcoming"
      />

      <TimelineItem
        date="À découvrir"
        category="Mémoire"
        title="La suite de l'histoire"
        status="locked"
      />
    </Timeline>

    <Accordion>
  <AccordionItem value="kingdom">
    <AccordionTrigger>
      Le Royaume Kongo
    </AccordionTrigger>

    <AccordionContent>
      Découvrez son organisation politique,
      ses territoires, ses échanges et son
      héritage culturel.
    </AccordionContent>
  </AccordionItem>

  <AccordionItem value="culture">
    <AccordionTrigger>
      Culture et traditions
    </AccordionTrigger>

    <AccordionContent>
      Explorez les pratiques culturelles
      associées aux différents peuples.
    </AccordionContent>
  </AccordionItem>

  <AccordionItem
    value="secret"
    locked
  >
    <AccordionTrigger>
      Fragment oublié
    </AccordionTrigger>

    <AccordionContent>
      Ce fragment sera révélé lorsque
      certaines conditions d'exploration
      seront remplies.
    </AccordionContent>
  </AccordionItem>
</Accordion>
<Menu
  title="Votre exploration"
  items={items}
/>
<Breadcrumb
        items={[
          {
            label: "Explorer",
            icon: Compass,
          },
          {
            label: "Chronologie",
            icon: History,
          },
          {
            label: "Royaume Kongo",
            current: true,
          },
        ]}
      />

      </Container>
      <Page
      breadcrumb={
        <Breadcrumb
          items={[
            {
              label: "Explorer",
              icon: Compass,
              current: true,
            },
          ]}
        />
      }
      eyebrow="Votre voyage commence ici"
      title="Explorer le patrimoine"
      description="
        Parcourez les peuples, les royaumes,
        les traditions et les grandes périodes
        qui ont façonné la mémoire congolaise.
      "
    >
      {/* Contenu de la page */}

      <div>
        Les cartes d'exploration arrivent ici.
      </div>
    </Page>
      
    </Section><Footer /></>
  );
}