import { useState } from "react";

/* =========================================================================
   GBACHI — Prototype V0
   Coaching fitness & nutrition, marché ivoirien
   ========================================================================= */

/* ---------------------------- DONNÉES MÉTIER ---------------------------- */

const EXERCICE_POOL = {
  salle: {
    bas: [
      { nom: "Squat barre", note: "charge progressive" },
      { nom: "Presse à cuisses", note: "" },
      { nom: "Soulevé de terre roumain", note: "ischio-jambiers" },
      { nom: "Fentes avant haltères", note: "" },
      { nom: "Leg curl", note: "isolation ischio" },
    ],
    hautPush: [
      { nom: "Développé couché barre", note: "" },
      { nom: "Développé militaire haltères", note: "épaules" },
      { nom: "Dips lestés", note: "triceps/pecs" },
      { nom: "Écarté couché haltères", note: "isolation pecs" },
    ],
    hautPull: [
      { nom: "Tirage horizontal poulie", note: "dos" },
      { nom: "Traction lestée ou assistée", note: "dos/biceps" },
      { nom: "Rowing barre", note: "" },
      { nom: "Curl biceps haltères", note: "isolation" },
    ],
    core: [
      { nom: "Gainage planche", note: "durée" },
      { nom: "Crunch câble", note: "" },
      { nom: "Relevé de jambes suspendu", note: "" },
    ],
    cardio: [
      { nom: "Rameur", note: "intervalles" },
      { nom: "Vélo elliptique", note: "" },
      { nom: "Corde à sauter", note: "" },
    ],
  },
  maison_sans_materiel: {
    bas: [
      { nom: "Squat au poids du corps", note: "tempo lent" },
      { nom: "Fentes marchées", note: "" },
      { nom: "Squat bulgare (chaise)", note: "" },
      { nom: "Pont fessier", note: "" },
      { nom: "Chaise contre le mur", note: "isométrique" },
    ],
    hautPush: [
      { nom: "Pompes classiques", note: "" },
      { nom: "Pompes surélevées (pieds sur chaise)", note: "plus difficile" },
      { nom: "Pompes diamant", note: "triceps" },
      { nom: "Dips entre deux chaises", note: "" },
    ],
    hautPull: [
      { nom: "Superman", note: "dos" },
      { nom: "Rowing avec sac/serviette sous les pieds", note: "improvisé" },
      { nom: "Traction porte (si accès)", note: "optionnel" },
    ],
    core: [
      { nom: "Gainage planche", note: "" },
      { nom: "Gainage latéral", note: "" },
      { nom: "Crunch classique", note: "" },
      { nom: "Mountain climbers", note: "" },
    ],
    cardio: [
      { nom: "Jumping jacks", note: "" },
      { nom: "Burpees", note: "" },
      { nom: "Corde à sauter (ou mime)", note: "" },
      { nom: "Sprint sur place genoux hauts", note: "" },
    ],
  },
  maison_materiel_basique: {
    bas: [
      { nom: "Squat goblet haltère", note: "" },
      { nom: "Fentes haltères", note: "" },
      { nom: "Soulevé de terre jambes tendues haltères", note: "" },
      { nom: "Pont fessier avec élastique", note: "" },
    ],
    hautPush: [
      { nom: "Développé haltères au sol", note: "" },
      { nom: "Développé militaire haltères", note: "" },
      { nom: "Pompes lestées (sac à dos)", note: "" },
    ],
    hautPull: [
      { nom: "Rowing haltère unilatéral", note: "" },
      { nom: "Tirage élastique", note: "" },
      { nom: "Curl biceps haltères", note: "" },
    ],
    core: [
      { nom: "Gainage planche", note: "" },
      { nom: "Russian twist avec haltère", note: "" },
      { nom: "Relevé de jambes au sol", note: "" },
    ],
    cardio: [
      { nom: "Corde à sauter", note: "" },
      { nom: "Squat jump", note: "" },
      { nom: "Burpees", note: "" },
    ],
  },
};

const SPORT_ADDON = {
  football: {
    label: "Football",
    seance: {
      titre: "Préparation physique foot",
      exercices: [
        { nom: "Sprints fractionnés 10x30m", note: "récup 45s" },
        { nom: "Échelle de rythme (agilité)", note: "" },
        { nom: "Sauts pliométriques (squat jump, sauts latéraux)", note: "" },
        { nom: "Gainage + renforcement ischio-jambiers", note: "prévention blessure" },
        { nom: "Travail de la cheville (stabilité)", note: "prévention entorse" },
      ],
    },
    positions: {
      gardien: "Priorité : réflexes, détente latérale, plyométrie explosive courte.",
      defenseur: "Priorité : force sur les duels, jeu aérien (détente verticale), puissance.",
      milieu: "Priorité : endurance intermittente, répétition d'efforts, VMA.",
      attaquant: "Priorité : vitesse pure, explosivité, accélération sur 10-20m.",
    },
  },
  basketball: {
    label: "Basketball",
    seance: {
      titre: "Préparation physique basket",
      exercices: [
        { nom: "Squat jump", note: "détente verticale" },
        { nom: "Box jump (ou saut sur surface stable)", note: "" },
        { nom: "Sprints courts + changements de direction", note: "" },
        { nom: "Mobilité épaules et chevilles", note: "" },
        { nom: "Gainage complet", note: "" },
      ],
    },
    positions: {
      meneur: "Priorité : vitesse, changements de direction, endurance intermittente.",
      arriere: "Priorité : explosivité, détente, tir en mouvement (physique).",
      ailier: "Priorité : polyvalence, puissance et vitesse combinées.",
      pivot: "Priorité : force, jeu aérien, puissance dans le contact.",
    },
  },
  autre: {
    label: "Autre sport / performance générale",
    seance: {
      titre: "Athlétisme général",
      exercices: [
        { nom: "Sprints courts", note: "" },
        { nom: "Sauts pliométriques", note: "" },
        { nom: "Gainage complet", note: "" },
        { nom: "Circuit cardio-force", note: "" },
      ],
    },
    positions: {},
  },
};

const REPAS_SUGGESTIONS = {
  proteines: [
    "Poisson braisé", "Poulet grillé (sans peau)", "Œufs", "Haricots niébé",
    "Poisson fumé (avec modération, riche en sel)", "Viande de bœuf maigre", "Yaourt nature",
  ],
  glucides: [
    "Riz", "Attiéké", "Foutou banane", "Igname bouillie", "Banane plantain (bouillie/braisée)",
    "Patate douce", "Riz gras (portion modérée)",
  ],
  legumes: ["Sauce gombo", "Sauce feuille (peu d'huile)", "Salade de crudités", "Légumes sautés"],
  collations: ["Fruits frais (mangue, orange, banane)", "Arachides (petite poignée)", "Yaourt nature", "Bouillie de mil/maïs légère"],
};

/* ---------------------------- LOGIQUE MÉTIER ---------------------------- */

function calculerBMR({ sexe, poids, taille, age }) {
  const base = 10 * poids + 6.25 * taille - 5 * age;
  return sexe === "homme" ? base + 5 : base - 161;
}

function joursEntrainement(niveau) {
  return { debutant: 3, intermediaire: 4, avance: 5 }[niveau] || 3;
}

function calculerTDEE({ bmr, niveau, sportFreq }) {
  const jours = joursEntrainement(niveau) + Math.round((sportFreq || 0) / 2);
  const joursTotal = Math.min(jours, 6);
  const multiplicateur = 1.2 + joursTotal * 0.075;
  return { tdee: bmr * multiplicateur, joursTotal };
}

function ajusterCalories(tdee, objectif) {
  const facteurs = {
    perte_de_poids: 0.85,
    prise_de_masse: 1.12,
    tonification: 0.95,
    forme_generale: 1.0,
  };
  return Math.round(tdee * (facteurs[objectif] || 1));
}

function calculerMacros({ calories, poids, objectif }) {
  const proteineParKg = { perte_de_poids: 2.0, prise_de_masse: 1.8, tonification: 2.0, forme_generale: 1.6 }[objectif] || 1.8;
  const proteinesG = Math.round(proteineParKg * poids);
  const proteinesKcal = proteinesG * 4;
  const lipidesKcal = calories * 0.25;
  const lipidesG = Math.round(lipidesKcal / 9);
  const glucidesKcal = Math.max(calories - proteinesKcal - lipidesKcal, 0);
  const glucidesG = Math.round(glucidesKcal / 4);
  return { proteinesG, lipidesG, glucidesG };
}

function schemaSeries(objectif) {
  if (objectif === "prise_de_masse") return "4 x 8-10";
  if (objectif === "perte_de_poids") return "3 x 15";
  if (objectif === "tonification") return "3 x 12-15";
  return "3 x 12";
}

function construireProgramme({ niveau, lieu, objectif, sport, sportFreq }) {
  const pool = EXERCICE_POOL[lieu];
  const series = schemaSeries(objectif);
  const jours = [];

  const jourFullBody = (titre) => ({
    titre,
    exercices: [
      { ...choisir(pool.bas, 0), series },
      { ...choisir(pool.hautPush, 0), series },
      { ...choisir(pool.hautPull, 0), series },
      { ...choisir(pool.bas, 1), series },
      { ...choisir(pool.core, 0), series: "3 x max" },
      objectif === "perte_de_poids" ? { ...choisir(pool.cardio, 0), series: "10-15 min" } : null,
    ].filter(Boolean),
  });

  const jourHaut = (titre) => ({
    titre,
    exercices: [
      { ...choisir(pool.hautPush, 0), series },
      { ...choisir(pool.hautPull, 0), series },
      { ...choisir(pool.hautPush, 1), series },
      { ...choisir(pool.hautPull, 1), series },
      { ...choisir(pool.core, 1), series: "3 x max" },
    ].filter((e) => e.nom),
  });

  const jourBas = (titre) => ({
    titre,
    exercices: [
      { ...choisir(pool.bas, 0), series },
      { ...choisir(pool.bas, 1), series },
      { ...choisir(pool.bas, 2), series },
      { ...choisir(pool.core, 0), series: "3 x max" },
      { ...choisir(pool.cardio, 0), series: "10 min" },
    ].filter((e) => e.nom),
  });

  if (niveau === "debutant") {
    jours.push(jourFullBody("Séance A — Full body"));
    jours.push(jourFullBody("Séance B — Full body"));
    jours.push(jourFullBody("Séance C — Full body"));
  } else if (niveau === "intermediaire") {
    jours.push(jourHaut("Séance A — Haut du corps"));
    jours.push(jourBas("Séance B — Bas du corps"));
    jours.push(jourHaut("Séance C — Haut du corps"));
    jours.push(jourBas("Séance D — Bas du corps"));
  } else {
    jours.push(jourHaut("Séance A — Push"));
    jours.push(jourHaut("Séance B — Pull"));
    jours.push(jourBas("Séance C — Bas du corps"));
    jours.push(jourHaut("Séance D — Push"));
    jours.push(jourBas("Séance E — Bas du corps + cardio"));
  }

  if (sport && sport !== "aucun" && SPORT_ADDON[sport]) {
    const nbSeances = sportFreq >= 4 ? 1 : 2;
    for (let i = 0; i < nbSeances; i++) {
      jours.push({ ...SPORT_ADDON[sport].seance, sport: true });
    }
  }

  return jours;
}

function choisir(liste, index) {
  if (!liste || liste.length === 0) return { nom: "", note: "" };
  return liste[index % liste.length];
}

/* --------------------------------- UI ----------------------------------- */

const NIVEAUX = [
  { id: "debutant", label: "Débutant", desc: "Peu ou pas d'expérience" },
  { id: "intermediaire", label: "Intermédiaire", desc: "6 mois à 2 ans de pratique" },
  { id: "avance", label: "Avancé", desc: "2 ans et plus de pratique régulière" },
];

const OBJECTIFS = [
  { id: "perte_de_poids", label: "Perte de poids" },
  { id: "prise_de_masse", label: "Prise de masse" },
  { id: "tonification", label: "Tonification" },
  { id: "forme_generale", label: "Forme générale" },
];

const LIEUX = [
  { id: "salle", label: "Salle équipée", desc: "Accès à une salle de sport" },
  { id: "maison_sans_materiel", label: "Maison — sans matériel", desc: "Poids du corps uniquement" },
  { id: "maison_materiel_basique", label: "Maison — matériel basique", desc: "Haltères, élastiques" },
];

const SPORTS = [
  { id: "aucun", label: "Aucun, fitness général" },
  { id: "football", label: "Football" },
  { id: "basketball", label: "Basketball" },
  { id: "autre", label: "Autre sport" },
];

const POSITIONS_FOOT = ["gardien", "defenseur", "milieu", "attaquant"];
const POSITIONS_BASKET = ["meneur", "arriere", "ailier", "pivot"];

function GbachiApp() {
  const [step, setStep] = useState(0);
  const [tab, setTab] = useState("programme");
  const [data, setData] = useState({
    sexe: "homme",
    age: "",
    taille: "",
    poids: "",
    niveau: "",
    objectif: "",
    lieu: "",
    sport: "",
    position: "",
    sportFreq: 2,
  });

  const totalSteps = 6;

  function update(field, value) {
    setData((d) => ({ ...d, [field]: value }));
  }

  function canNext() {
    if (step === 0) return data.age && data.taille && data.poids;
    if (step === 1) return !!data.niveau;
    if (step === 2) return !!data.objectif;
    if (step === 3) return !!data.lieu;
    if (step === 4) return !!data.sport;
    return true;
  }

  function next() {
    if (step < totalSteps - 1) setStep(step + 1);
  }
  function back() {
    if (step > 0) setStep(step - 1);
  }

  const bmr = data.age && data.taille && data.poids
    ? calculerBMR({ sexe: data.sexe, poids: Number(data.poids), taille: Number(data.taille), age: Number(data.age) })
    : 0;
  const { tdee, joursTotal } = calculerTDEE({ bmr, niveau: data.niveau || "debutant", sportFreq: data.sport !== "aucun" ? data.sportFreq : 0 });
  const calories = ajusterCalories(tdee, data.objectif || "forme_generale");
  const macros = calculerMacros({ calories, poids: Number(data.poids) || 60, objectif: data.objectif || "forme_generale" });
  const programme = data.lieu ? construireProgramme({
    niveau: data.niveau || "debutant",
    lieu: data.lieu,
    objectif: data.objectif || "forme_generale",
    sport: data.sport,
    sportFreq: data.sportFreq,
  }) : [];

  const ringPct = Math.min(100, Math.round((calories / 3500) * 100));

  return (
    <div style={styles.app}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;600;700;800&family=Inter:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        .gb-btn { transition: transform .15s ease, background .15s ease; }
        .gb-btn:active { transform: scale(0.97); }
        .gb-card { transition: border-color .15s ease, transform .15s ease; }
        .gb-card:hover { transform: translateY(-2px); }
        input[type=number]::-webkit-inner-spin-button { opacity: 1; }
      `}</style>

      <header style={styles.header}>
        <div style={styles.logoRow}>
          <div style={styles.logoMark}>G</div>
          <span style={styles.logoText}>gbachi</span>
        </div>
        {step < totalSteps - 1 && (
          <div style={styles.progressWrap}>
            <span style={styles.progressLabel}>{String(step + 1).padStart(2, "0")} / {String(totalSteps - 1).padStart(2, "0")}</span>
            <div style={styles.progressTrack}>
              <div style={{ ...styles.progressFill, width: `${(step / (totalSteps - 2)) * 100}%` }} />
            </div>
          </div>
        )}
      </header>

      <main style={styles.main}>
        {step === 0 && (
          <StepCard eyebrow="01 — Toi" title="Parle-moi de toi">
            <Field label="Sexe">
              <Segmented options={[{ id: "homme", label: "Homme" }, { id: "femme", label: "Femme" }]} value={data.sexe} onChange={(v) => update("sexe", v)} />
            </Field>
            <div style={styles.row3}>
              <Field label="Âge">
                <input style={styles.input} type="number" placeholder="25" value={data.age} onChange={(e) => update("age", e.target.value)} />
              </Field>
              <Field label="Taille (cm)">
                <input style={styles.input} type="number" placeholder="175" value={data.taille} onChange={(e) => update("taille", e.target.value)} />
              </Field>
              <Field label="Poids (kg)">
                <input style={styles.input} type="number" placeholder="70" value={data.poids} onChange={(e) => update("poids", e.target.value)} />
              </Field>
            </div>
          </StepCard>
        )}

        {step === 1 && (
          <StepCard eyebrow="02 — Niveau" title="Où en es-tu dans ta pratique ?">
            <ChoiceList options={NIVEAUX} value={data.niveau} onChange={(v) => update("niveau", v)} />
          </StepCard>
        )}

        {step === 2 && (
          <StepCard eyebrow="03 — Objectif" title="Quel est ton objectif principal ?">
            <ChoiceList options={OBJECTIFS} value={data.objectif} onChange={(v) => update("objectif", v)} />
          </StepCard>
        )}

        {step === 3 && (
          <StepCard eyebrow="04 — Lieu" title="Où vas-tu t'entraîner ?">
            <ChoiceList options={LIEUX} value={data.lieu} onChange={(v) => update("lieu", v)} />
          </StepCard>
        )}

        {step === 4 && (
          <StepCard eyebrow="05 — Sport" title="Pratiques-tu un sport en particulier ?">
            <ChoiceList options={SPORTS} value={data.sport} onChange={(v) => { update("sport", v); update("position", ""); }} />
            {(data.sport === "football" || data.sport === "basketball") && (
              <>
                <Field label="Poste / position">
                  <Segmented
                    options={(data.sport === "football" ? POSITIONS_FOOT : POSITIONS_BASKET).map((p) => ({ id: p, label: p.charAt(0).toUpperCase() + p.slice(1) }))}
                    value={data.position}
                    onChange={(v) => update("position", v)}
                  />
                </Field>
                <Field label={`Séances de ${data.sport === "football" ? "foot" : "basket"} par semaine`}>
                  <Segmented
                    options={[1, 2, 3, 4, 5].map((n) => ({ id: n, label: String(n) }))}
                    value={data.sportFreq}
                    onChange={(v) => update("sportFreq", v)}
                  />
                </Field>
              </>
            )}
          </StepCard>
        )}

        {step === 5 && (
          <ResultView data={data} bmr={bmr} tdee={tdee} calories={calories} macros={macros} programme={programme} tab={tab} setTab={setTab} ringPct={ringPct} joursTotal={joursTotal} restart={() => { setStep(0); setData({ sexe: "homme", age: "", taille: "", poids: "", niveau: "", objectif: "", lieu: "", sport: "", position: "", sportFreq: 2 }); }} />
        )}
      </main>

      {step < totalSteps - 1 && (
        <footer style={styles.footer}>
          <button className="gb-btn" style={{ ...styles.btnGhost, visibility: step === 0 ? "hidden" : "visible" }} onClick={back}>← Retour</button>
          <button className="gb-btn" style={{ ...styles.btnPrimary, opacity: canNext() ? 1 : 0.4, pointerEvents: canNext() ? "auto" : "none" }} onClick={next}>
            {step === totalSteps - 2 ? "Voir mon programme" : "Continuer"} →
          </button>
        </footer>
      )}
    </div>
  );
}

function StepCard({ eyebrow, title, children }) {
  return (
    <div style={styles.stepCard}>
      <span style={styles.eyebrow}>{eyebrow}</span>
      <h1 style={styles.stepTitle}>{title}</h1>
      <div style={{ marginTop: 28 }}>{children}</div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={styles.fieldLabel}>{label}</label>
      {children}
    </div>
  );
}

function Segmented({ options, value, onChange }) {
  return (
    <div style={styles.segmented}>
      {options.map((o) => (
        <button key={o.id} className="gb-btn" onClick={() => onChange(o.id)} style={{ ...styles.segBtn, ...(value === o.id ? styles.segBtnActive : {}) }}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

function ChoiceList({ options, value, onChange }) {
  return (
    <div style={styles.choiceList}>
      {options.map((o) => (
        <button key={o.id} className="gb-btn gb-card" onClick={() => onChange(o.id)} style={{ ...styles.choiceCard, ...(value === o.id ? styles.choiceCardActive : {}) }}>
          <div>
            <div style={styles.choiceLabel}>{o.label}</div>
            {o.desc && <div style={styles.choiceDesc}>{o.desc}</div>}
          </div>
          <div style={{ ...styles.radio, ...(value === o.id ? styles.radioActive : {}) }} />
        </button>
      ))}
    </div>
  );
}

function ResultView({ data, bmr, calories, macros, programme, tab, setTab, ringPct, joursTotal, restart }) {
  const objectifLabel = OBJECTIFS.find((o) => o.id === data.objectif)?.label;
  const sportInfo = data.sport && data.sport !== "aucun" ? SPORT_ADDON[data.sport] : null;
  const posNote = sportInfo && data.position ? sportInfo.positions[data.position] : null;

  return (
    <div style={styles.resultWrap}>
      <div style={styles.resultHeader}>
        <div>
          <span style={styles.eyebrow}>06 — Ton programme</span>
          <h1 style={styles.stepTitle}>C'est prêt.</h1>
          <p style={styles.resultSub}>
            {objectifLabel} · Niveau {NIVEAUX.find((n) => n.id === data.niveau)?.label.toLowerCase()} · {LIEUX.find((l) => l.id === data.lieu)?.label}
            {sportInfo ? ` · ${sportInfo.label}` : ""}
          </p>
        </div>
        <button className="gb-btn" style={styles.btnGhostSmall} onClick={restart}>Recommencer</button>
      </div>

      <div style={styles.dashGrid}>
        <div style={styles.ringCard}>
          <svg width="132" height="132" viewBox="0 0 132 132">
            <circle cx="66" cy="66" r="56" fill="none" stroke="#2A362F" strokeWidth="12" />
            <circle
              cx="66" cy="66" r="56" fill="none" stroke="#E2622B" strokeWidth="12"
              strokeDasharray={2 * Math.PI * 56}
              strokeDashoffset={2 * Math.PI * 56 * (1 - ringPct / 100)}
              strokeLinecap="round"
              transform="rotate(-90 66 66)"
            />
            <text x="66" y="60" textAnchor="middle" fontSize="26" fontWeight="800" fill="#F2EDE4" fontFamily="Bricolage Grotesque">{calories}</text>
            <text x="66" y="80" textAnchor="middle" fontSize="11" fill="#9FB0A5" fontFamily="Inter">kcal / jour</text>
          </svg>
          <div style={styles.macroRow}>
            <MacroPill label="Protéines" value={`${macros.proteinesG}g`} color="#E2622B" />
            <MacroPill label="Glucides" value={`${macros.glucidesG}g`} color="#C9E265" />
            <MacroPill label="Lipides" value={`${macros.lipidesG}g`} color="#7BA88F" />
          </div>
        </div>

        <div style={styles.infoCard}>
          <InfoLine label="Métabolisme de base" value={`${Math.round(bmr)} kcal`} />
          <InfoLine label="Jours d'activité / semaine pris en compte" value={`${joursTotal}`} />
          <InfoLine label="Séances programme" value={`${programme.length}`} />
          {posNote && <div style={styles.posNote}>{posNote}</div>}
        </div>
      </div>

      <div style={styles.tabRow}>
        <button className="gb-btn" style={{ ...styles.tabBtn, ...(tab === "programme" ? styles.tabBtnActive : {}) }} onClick={() => setTab("programme")}>Programme</button>
        <button className="gb-btn" style={{ ...styles.tabBtn, ...(tab === "nutrition" ? styles.tabBtnActive : {}) }} onClick={() => setTab("nutrition")}>Nutrition</button>
      </div>

      {tab === "programme" ? (
        <div style={styles.seanceGrid}>
          {programme.map((s, i) => (
            <div key={i} style={{ ...styles.seanceCard, ...(s.sport ? styles.seanceCardSport : {}) }}>
              <div style={styles.seanceTitle}>{s.titre}</div>
              <ul style={styles.exList}>
                {s.exercices.map((ex, j) => (
                  <li key={j} style={styles.exItem}>
                    <span>{ex.nom}{ex.note ? <span style={styles.exNote}> — {ex.note}</span> : null}</span>
                    <span style={styles.exSeries}>{ex.series}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <div style={styles.nutriGrid}>
          <NutriCategory title="Protéines" items={REPAS_SUGGESTIONS.proteines} />
          <NutriCategory title="Glucides" items={REPAS_SUGGESTIONS.glucides} />
          <NutriCategory title="Légumes & fibres" items={REPAS_SUGGESTIONS.legumes} />
          <NutriCategory title="Collations" items={REPAS_SUGGESTIONS.collations} />
          <div style={styles.nutriNote}>
            Vise 3 repas principaux composés d'une source de protéines, une source de glucides et des légumes, plus 1-2 collations selon ta faim. Adapte les portions à ton objectif : {objectifLabel?.toLowerCase()}.
          </div>
        </div>
      )}

      <div style={styles.pricingTeaser}>
        <div>
          <div style={styles.pricingEyebrow}>Débloquer le suivi complet</div>
          <div style={styles.pricingText}>Suivi de progression, régénération régulière, coach IA — à partir de 3 500 FCFA/mois</div>
        </div>
        <button className="gb-btn" style={styles.btnPrimary}>Voir les formules</button>
      </div>
    </div>
  );
}

function MacroPill({ label, value, color }) {
  return (
    <div style={styles.macroPill}>
      <div style={{ width: 8, height: 8, borderRadius: 99, background: color }} />
      <span style={styles.macroPillLabel}>{label}</span>
      <span style={styles.macroPillValue}>{value}</span>
    </div>
  );
}

function InfoLine({ label, value }) {
  return (
    <div style={styles.infoLine}>
      <span style={styles.infoLabel}>{label}</span>
      <span style={styles.infoValue}>{value}</span>
    </div>
  );
}

function NutriCategory({ title, items }) {
  return (
    <div style={styles.nutriCard}>
      <div style={styles.nutriTitle}>{title}</div>
      <ul style={styles.nutriList}>
        {items.map((it, i) => <li key={i} style={styles.nutriItem}>{it}</li>)}
      </ul>
    </div>
  );
}

/* -------------------------------- STYLES --------------------------------- */

const COL_BG = "#14201C";
const COL_BG2 = "#1B2A23";
const COL_SAND = "#F2EDE4";
const COL_ORANGE = "#E2622B";
const COL_LIME = "#C9E265";
const COL_MUTED = "#9FB0A5";
const COL_LINE = "#2A362F";

const styles = {
  app: {
    minHeight: "100%",
    background: COL_BG,
    color: COL_SAND,
    fontFamily: "'Inter', sans-serif",
    display: "flex",
    flexDirection: "column",
    padding: "24px 20px 90px",
    position: "relative",
    maxWidth: 560,
    margin: "0 auto",
  },
  header: { display: "flex", flexDirection: "column", gap: 18, marginBottom: 8 },
  logoRow: { display: "flex", alignItems: "center", gap: 10 },
  logoMark: {
    width: 32, height: 32, borderRadius: 8, background: COL_ORANGE, color: COL_BG,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 800, fontSize: 17,
  },
  logoText: { fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 700, fontSize: 20, letterSpacing: -0.5 },
  progressWrap: { display: "flex", alignItems: "center", gap: 12 },
  progressLabel: { fontSize: 12, color: COL_MUTED, fontVariantNumeric: "tabular-nums", minWidth: 44 },
  progressTrack: { flex: 1, height: 4, background: COL_LINE, borderRadius: 4, overflow: "hidden" },
  progressFill: { height: "100%", background: COL_ORANGE, borderRadius: 4, transition: "width .3s ease" },
  main: { flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", paddingTop: 24 },
  eyebrow: { fontSize: 12, letterSpacing: 1.5, textTransform: "uppercase", color: COL_ORANGE, fontWeight: 600 },
  stepTitle: { fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 30, fontWeight: 800, margin: "10px 0 0", lineHeight: 1.15, letterSpacing: -0.5 },
  stepCard: { paddingBottom: 12 },
  fieldLabel: { display: "block", fontSize: 13, color: COL_MUTED, marginBottom: 8, fontWeight: 500 },
  row3: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 },
  input: {
    width: "100%", background: COL_BG2, border: `1px solid ${COL_LINE}`, borderRadius: 10,
    padding: "13px 14px", color: COL_SAND, fontSize: 16, fontFamily: "'Inter', sans-serif", outline: "none",
  },
  segmented: { display: "flex", flexWrap: "wrap", gap: 8 },
  segBtn: {
    background: COL_BG2, border: `1px solid ${COL_LINE}`, color: COL_SAND, borderRadius: 999,
    padding: "9px 16px", fontSize: 14, cursor: "pointer", fontFamily: "'Inter', sans-serif", fontWeight: 500,
  },
  segBtnActive: { background: COL_ORANGE, borderColor: COL_ORANGE, color: COL_BG, fontWeight: 700 },
  choiceList: { display: "flex", flexDirection: "column", gap: 10 },
  choiceCard: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    background: COL_BG2, border: `1px solid ${COL_LINE}`, borderRadius: 12,
    padding: "16px 18px", cursor: "pointer", textAlign: "left",
  },
  choiceCardActive: { borderColor: COL_ORANGE, background: "#22301F" },
  choiceLabel: { fontSize: 16, fontWeight: 700, fontFamily: "'Bricolage Grotesque', sans-serif" },
  choiceDesc: { fontSize: 13, color: COL_MUTED, marginTop: 3 },
  radio: { width: 18, height: 18, borderRadius: 99, border: `2px solid ${COL_LINE}`, flexShrink: 0 },
  radioActive: { border: `6px solid ${COL_ORANGE}` },
  footer: {
    position: "sticky", bottom: 0, display: "flex", justifyContent: "space-between", alignItems: "center",
    paddingTop: 20, marginTop: 24, borderTop: `1px solid ${COL_LINE}`, background: COL_BG,
  },
  btnGhost: { background: "none", border: "none", color: COL_MUTED, fontSize: 15, cursor: "pointer", fontWeight: 500 },
  btnGhostSmall: { background: "none", border: `1px solid ${COL_LINE}`, color: COL_SAND, fontSize: 13, cursor: "pointer", borderRadius: 8, padding: "8px 14px" },
  btnPrimary: {
    background: COL_ORANGE, color: COL_BG, border: "none", borderRadius: 10,
    padding: "13px 24px", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "'Inter', sans-serif",
  },
  resultWrap: { display: "flex", flexDirection: "column", gap: 20 },
  resultHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 },
  resultSub: { color: COL_MUTED, fontSize: 14, marginTop: 8 },
  dashGrid: { display: "grid", gridTemplateColumns: "auto 1fr", gap: 14 },
  ringCard: { background: COL_BG2, border: `1px solid ${COL_LINE}`, borderRadius: 14, padding: 18, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 },
  macroRow: { display: "flex", flexDirection: "column", gap: 6, width: "100%" },
  macroPill: { display: "flex", alignItems: "center", gap: 8, fontSize: 12.5 },
  macroPillLabel: { color: COL_MUTED, flex: 1 },
  macroPillValue: { fontWeight: 700 },
  infoCard: { background: COL_BG2, border: `1px solid ${COL_LINE}`, borderRadius: 14, padding: 18, display: "flex", flexDirection: "column", gap: 12, justifyContent: "center" },
  infoLine: { display: "flex", justifyContent: "space-between", fontSize: 13.5 },
  infoLabel: { color: COL_MUTED },
  infoValue: { fontWeight: 700 },
  posNote: { fontSize: 12.5, color: COL_LIME, borderTop: `1px solid ${COL_LINE}`, paddingTop: 10, lineHeight: 1.5 },
  tabRow: { display: "flex", gap: 8, borderBottom: `1px solid ${COL_LINE}` },
  tabBtn: { background: "none", border: "none", color: COL_MUTED, fontSize: 14, fontWeight: 600, padding: "8px 4px 12px", cursor: "pointer", borderBottom: "2px solid transparent" },
  tabBtnActive: { color: COL_SAND, borderBottom: `2px solid ${COL_ORANGE}` },
  seanceGrid: { display: "flex", flexDirection: "column", gap: 12 },
  seanceCard: { background: COL_BG2, border: `1px solid ${COL_LINE}`, borderRadius: 14, padding: "16px 18px" },
  seanceCardSport: { borderColor: COL_LIME },
  seanceTitle: { fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 700, fontSize: 15.5, marginBottom: 10 },
  exList: { listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 },
  exItem: { display: "flex", justifyContent: "space-between", gap: 10, fontSize: 13.5, borderTop: `1px solid ${COL_LINE}`, paddingTop: 8 },
  exNote: { color: COL_MUTED },
  exSeries: { color: COL_ORANGE, fontWeight: 700, whiteSpace: "nowrap" },
  nutriGrid: { display: "flex", flexDirection: "column", gap: 12 },
  nutriCard: { background: COL_BG2, border: `1px solid ${COL_LINE}`, borderRadius: 14, padding: "16px 18px" },
  nutriTitle: { fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 700, fontSize: 15, marginBottom: 8, color: COL_LIME },
  nutriList: { margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 5 },
  nutriItem: { fontSize: 13.5, color: COL_SAND },
  nutriNote: { fontSize: 13, color: COL_MUTED, lineHeight: 1.6, padding: "4px 2px" },
  pricingTeaser: {
    display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14,
    background: "linear-gradient(135deg, #22301F, #1B2A23)", border: `1px solid ${COL_LINE}`,
    borderRadius: 14, padding: "18px 20px", marginTop: 8,
  },
  pricingEyebrow: { fontSize: 11, textTransform: "uppercase", letterSpacing: 1, color: COL_LIME, fontWeight: 700, marginBottom: 4 },
  pricingText: { fontSize: 13.5, color: COL_SAND, maxWidth: 320, lineHeight: 1.5 },
};

export default GbachiApp;
