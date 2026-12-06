import { after, beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";

process.env.VITE_CONFIG_NATIVE_IGNORE_WARNING = "true";

const session = new Map();

Object.defineProperty(globalThis, "sessionStorage", {
  configurable: true,
  value: {
    getItem: (key) => session.get(key) ?? null,
    setItem: (key, value) => session.set(key, value),
    removeItem: (key) => session.delete(key),
  },
});

const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
});

after(() => server.close());
beforeEach(() => session.clear());

test("la photo du joueur utilise l'origine du site avec une API relative", async () => {
  const { resolvePlayerMediaUrl } = await server.ssrLoadModule("/src/shared/auth/player-api.ts");
  assert.equal(resolvePlayerMediaUrl("/media/player-photos/photo.webp", "/api/v1", "https://heritia.example"), "https://heritia.example/media/player-photos/photo.webp");
  assert.equal(resolvePlayerMediaUrl("/media/player-photos/photo.webp", "https://api.heritia.example/api/v1", "https://heritia.example"), "https://api.heritia.example/media/player-photos/photo.webp");
});

test("l'inscription transmet les justificatifs au service OTP sans créer de compte sur /auth/register", async () => {
  const requests = [];

  globalThis.fetch = async (url, options) => {
    requests.push({ url: String(url), options });

    return new Response(
      JSON.stringify({
        data: {
          registrationId: "registration-1",
          maskedEmail: "e***@example.test",
          expiresAt: "2026-12-03T12:05:00.000Z",
          resendAvailableAt: "2026-12-03T12:01:00.000Z",
          attemptsRemaining: 5,
        },
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      },
    );
  };

  const { playerApi } = await server.ssrLoadModule(
    "/src/shared/auth/player-api.ts",
  );
  const proof = new File(["justificatif"], "preuve.pdf", {
    type: "application/pdf",
  });
  const result = await playerApi.startRegistration({
    firstName: "Élève",
    lastName: "Test",
    username: "eleve_test",
    email: "eleve@example.test",
    birthDate: "2008-01-01",
    sex: "prefer-not-to-say",
    country: "RDC",
    profileType: "pupil",
    institutionRegistrationMode: "REGISTERED",
    institutionId: "institution-1",
    institutionName: "École Gardien de la Mémoire Congolaise",
    documents: [{ kind: "ENROLLMENT_PROOF", file: proof }],
    password: "MotDePasse@2026",
  });

  assert.equal(requests.length, 1);
  assert.match(requests[0].url, /\/api\/v1\/player-auth\/registrations$/);
  assert.equal(requests[0].options.method, "POST");
  assert.equal(requests[0].options.body.get("ENROLLMENT_PROOF").name, proof.name);
  assert.equal(await requests[0].options.body.get("ENROLLMENT_PROOF").text(), "justificatif");
  const registration = JSON.parse(await requests[0].options.body.get("registration").text());
  assert.equal(registration.institutionId, "institution-1");
  assert.equal(registration.profileType, "pupil");
  assert.equal(result.status, "verification_required");
  assert.equal(session.get("heritia.player.refresh.v2"), undefined);
});

test("l'absence du service OTP bloque l'inscription sans appeler /auth/register", async () => {
  const requests = [];
  globalThis.fetch = async (url) => {
    requests.push(String(url));
    return new Response(
      JSON.stringify({ error: { code: "NOT_FOUND", message: "Route not found" } }),
      { status: 404, headers: { "Content-Type": "application/json" } },
    );
  };

  const { playerApi } = await server.ssrLoadModule(
    "/src/shared/auth/player-api.ts",
  );

  await assert.rejects(
    playerApi.startRegistration({
      firstName: "Compte",
      lastName: "Indépendant",
      username: "independent_test",
      email: "independent@example.test",
      birthDate: "2000-01-01",
      sex: "prefer-not-to-say",
      country: "RDC",
      profileType: "independent",
      documents: [],
      password: "MotDePasse@2026",
    }),
    /Aucun compte n'a été créé/,
  );
  assert.equal(requests.length, 1);
  assert.match(requests[0], /\/player-auth\/registrations$/);
  assert.equal(session.get("heritia.player.refresh.v2"), undefined);
});

test("le mode joueur indépendant utilise une session authentifiée", async () => {
  const requests = [];
  const overview = {
    profileType: "independent",
    accountStatus: "ACTIVE",
    emailVerificationStatus: "VERIFIED",
    playerMode: "EXPLORER",
    affiliation: {
      status: "NONE",
      registeredInstitution: false,
    },
    documentVerificationStatus: "NOT_REQUIRED",
    statistics: {
      experiencePoints: 0,
      level: 1,
      levelProgress: 0,
      quizAttempts: 0,
      quizAverage: 0,
      expeditionsStarted: 0,
      expeditionsCompleted: 0,
      badgesEarned: 0,
      activitiesCompleted: 0,
    },
  };

  globalThis.fetch = async (url, options = {}) => {
    const request = { url: String(url), options };
    requests.push(request);

    if (request.url.endsWith("/player-auth/login")) {
      return new Response(
        JSON.stringify({
          data: {
            accessToken: "access-independent",
            refreshToken: "refresh-independent",
            user: {
              id: "independent-1",
              email: "independent@example.test",
              username: "independent_test",
              displayName: "Compte Indépendant",
              emailVerified: true,
              roles: ["LEARNER"],
              profileType: "independent",
              playerMode: "EXPLORER",
            },
          },
        }),
        {
          status: 201,
          headers: { "Content-Type": "application/json" },
        },
      );
    }

    if (request.url.endsWith("/players/me/player-mode")) {
      return new Response(
        JSON.stringify({
          data: {
            ...overview,
            playerMode: "PLAYER",
          },
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        },
      );
    }

    if (request.url.endsWith("/players/me/notifications")) {
      return new Response(
        JSON.stringify({
          data: {
            items: [
              {
                id: "notification-1",
                category: "AFFILIATION",
                title: "Rattachement enregistré",
                detail: "Votre établissement peut consulter votre profil.",
                read: false,
                createdAt: "2026-11-29T10:00:00.000Z",
              },
            ],
          },
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        },
      );
    }

    if (request.url.endsWith("/players/me/messages")) {
      const data = request.options.method === "POST"
        ? {
            id: "message-1",
            threadId: "thread-1",
            subject: "Question",
            body: "Bonjour",
            sender: {
              id: "independent-1",
              name: "Compte Indépendant",
              kind: "PLAYER",
            },
            recipients: [],
            createdAt: "2026-11-29T10:00:00.000Z",
          }
        : { items: [] };

      return new Response(JSON.stringify({ data }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (request.url.endsWith("/players/me/institution")) {
      return new Response(
        JSON.stringify({
          data: {
            institution: {
              id: "school-1",
              name: "École Gardien de la Mémoire Congolaise",
              type: "SCHOOL",
              description: "Établissement culturel partenaire de HERITIA.",
            },
            affiliation: {
              status: "ACTIVE",
              registeredInstitution: true,
              institutionId: "school-1",
              institutionName: "École Gardien de la Mémoire Congolaise",
            },
            announcements: [],
            resources: [],
          },
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        },
      );
    }

    return new Response(JSON.stringify({ data: overview }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };

  const { playerApi } = await server.ssrLoadModule(
    "/src/shared/auth/player-api.ts",
  );

  await playerApi.login("independent@example.test", "MotDePasse@2026");

  const initial = await playerApi.getPlayerOverview();
  const activated = await playerApi.activatePlayerMode();
  const notifications = await playerApi.listNotifications();
  const institutionSpace = await playerApi.getInstitutionSpace();
  const message = await playerApi.sendMessage({
    subject: "Question",
    body: "Bonjour",
    institutionId: "school-1",
  });
  const overviewRequest = requests.find((item) =>
    item.url.endsWith("/players/me"),
  );
  const activationRequest = requests.find((item) =>
    item.url.endsWith("/players/me/player-mode"),
  );

  assert.equal(initial.playerMode, "EXPLORER");
  assert.equal(activated.playerMode, "PLAYER");
  assert.equal(notifications.items.length, 1);
  assert.equal(
    institutionSpace.institution.name,
    "École Gardien de la Mémoire Congolaise",
  );
  assert.equal(institutionSpace.affiliation.status, "ACTIVE");
  assert.equal(message.threadId, "thread-1");
  assert.equal(
    overviewRequest.options.headers.Authorization,
    "Bearer access-independent",
  );
  assert.equal(activationRequest.options.method, "POST");
  assert.deepEqual(JSON.parse(activationRequest.options.body), {
    mode: "PLAYER",
  });
  assert.ok(requests.some((item) =>
    item.url.endsWith("/players/me/notifications")
    && item.options.headers.Authorization === "Bearer access-independent",
  ));
  assert.ok(requests.some((item) =>
    item.url.endsWith("/players/me/messages")
    && item.options.method === "POST",
  ));
  assert.ok(requests.some((item) =>
    item.url.endsWith("/players/me/institution")
    && item.options.headers.Authorization === "Bearer access-independent",
  ));
});

test("la sécurité du joueur charge et révoque ses sessions avec le jeton courant", async () => {
  const requests = [];
  globalThis.fetch = async (url, options = {}) => {
    const path = String(url);
    requests.push({ path, options });
    if (path.endsWith("/player-auth/login")) {
      return new Response(JSON.stringify({ data: {
        accessToken: "access-sessions",
        refreshToken: "refresh-sessions",
        user: { id: "player-1", email: "player@example.test", username: "player", displayName: "Player", emailVerified: true, roles: ["LEARNER"], profileType: "independent", playerMode: "EXPLORER", accountStatus: "ACTIVE", emailVerificationStatus: "VERIFIED" },
      } }), { status: 200, headers: { "Content-Type": "application/json" } });
    }
    if (path.endsWith("/players/me/sessions") && options.method === "GET") {
      return new Response(JSON.stringify({ data: { items: [{ id: "session-1", isCurrent: true, userAgent: "Test", createdAt: new Date().toISOString(), expiresAt: new Date().toISOString() }] } }), { status: 200, headers: { "Content-Type": "application/json" } });
    }
    return new Response(JSON.stringify({ data: { revoked: 1 } }), { status: 200, headers: { "Content-Type": "application/json" } });
  };
  const { playerApi } = await server.ssrLoadModule("/src/shared/auth/player-api.ts");
  await playerApi.login("player@example.test", "password");
  assert.equal((await playerApi.listSessions()).items[0].isCurrent, true);
  await playerApi.revokeSession("session-1");
  await playerApi.revokeAllSessions();
  const sessionRequests = requests.filter(({ path }) => path.includes("/players/me/sessions"));
  assert.deepEqual(sessionRequests.map(({ options }) => options.method), ["GET", "DELETE", "DELETE"]);
  assert.ok(sessionRequests.every(({ options }) => options.headers.Authorization === "Bearer access-sessions"));
});

test("des requêtes joueur simultanées partagent un seul renouvellement de session", async () => {
  const requests = [];
  globalThis.fetch = async (url, options = {}) => {
    const path = String(url);
    const authorization = new Headers(options.headers).get("Authorization");
    requests.push({ path, authorization });
    if (path.endsWith("/player-auth/login")) {
      return Response.json({ data: {
        accessToken: "expired-access",
        refreshToken: "initial-refresh",
        user: { id: "player-1", email: "player@example.test", username: "player", roles: ["LEARNER"] },
      } });
    }
    if (path.endsWith("/player-auth/refresh")) {
      assert.equal(JSON.parse(options.body).refreshToken, "initial-refresh");
      return Response.json({ data: { accessToken: "renewed-access", refreshToken: "renewed-refresh" } });
    }
    if (authorization === "Bearer expired-access") {
      return Response.json({ error: { code: "UNAUTHORIZED", message: "Jeton expiré" } }, { status: 401 });
    }
    assert.equal(authorization, "Bearer renewed-access");
    return Response.json({ data: { items: [], playerMode: "EXPLORER" } });
  };

  const { playerApi } = await server.ssrLoadModule("/src/shared/auth/player-api.ts");
  await playerApi.login("player@example.test", "password");
  await Promise.all([playerApi.getPlayerOverview(), playerApi.listNotifications()]);
  assert.equal(requests.filter(({ path }) => path.endsWith("/player-auth/refresh")).length, 1);
  assert.equal(session.get("heritia.player.refresh.v2"), "renewed-refresh");
});

test("un délai réseau expiré conserve le jeton de renouvellement du joueur", async () => {
  globalThis.fetch = async (url) => {
    if (String(url).endsWith("/player-auth/login")) {
      return Response.json({ data: {
        accessToken: "access-timeout",
        refreshToken: "refresh-timeout",
        user: { id: "player-1", email: "player@example.test", username: "player", roles: ["LEARNER"] },
      } });
    }
    throw new DOMException("Timed out", "TimeoutError");
  };
  const { playerApi } = await server.ssrLoadModule("/src/shared/auth/player-api.ts");
  await playerApi.login("player@example.test", "password");
  await assert.rejects(playerApi.getPlayerOverview(), (error) => error.code === "REQUEST_TIMEOUT");
  assert.equal(session.get("heritia.player.refresh.v2"), "refresh-timeout");
});

test("les phrases de passe acceptées par l'API passent aussi les formulaires Web", async () => {
  const { calculatePasswordStrength } = await server.ssrLoadModule(
    "/src/features/authentication/components/PasswordStrength/PasswordStrength.tsx",
  );
  assert.equal(calculatePasswordStrength("une longue phrase de passe").isValid, true);
  assert.equal(calculatePasswordStrength("heritia123").isValid, false);
  assert.equal(calculatePasswordStrength("a".repeat(257)).isValid, false);
});

test("le jeton obtenu après OTP survit au rechargement puis disparaît après le reset", async () => {
  globalThis.fetch = async (url) => {
    const path = String(url);
    if (path.endsWith("/password/forgot")) return Response.json({ data: {
      resetId: "reset-1", maskedEmail: "p***@example.test",
      expiresAt: new Date(Date.now() + 600_000).toISOString(),
      resendAvailableAt: new Date(Date.now() + 60_000).toISOString(), attemptsRemaining: 5,
    } });
    if (path.endsWith("/password/verify")) return Response.json({ data: { resetGrant: "grant-1" } });
    if (path.endsWith("/password/reset")) return Response.json({ data: null });
    throw new Error(`Unexpected request: ${path}`);
  };
  const { playerApi } = await server.ssrLoadModule("/src/shared/auth/player-api.ts");
  const challenge = await playerApi.requestPasswordReset("pupil@example.test");
  assert.equal(challenge.email, "pupil@example.test");
  assert.equal(await playerApi.verifyPasswordReset(challenge.resetId, "123456"), "grant-1");
  assert.equal(playerApi.getPasswordResetGrant(), "grant-1");
  await playerApi.resetPassword("grant-1", "une longue phrase de passe", "une longue phrase de passe");
  assert.equal(playerApi.getPasswordResetGrant(), null);
});
