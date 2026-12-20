/* MPR Lexique — aide lexicale pour les personnes aphasiques.
   Vocabulaire de médecine physique et de réadaptation (MPR), organisé en arbre :
   catégorie › sous-catégorie › mots. Aucune donnée n'est envoyée à un serveur ;
   les favoris sont gardés dans le navigateur (localStorage). */
(function () {
  "use strict";

  // Chaque sous-catégorie liste ses mots séparés par « | ».
  var LEXIQUE = [
    { id: "corps", titre: "Corps et anatomie", desc: "Membres, rachis, système nerveux", sous: [
      { titre: "Membre supérieur", mots: "épaule|bras|coude|avant-bras|poignet|main|doigt|pouce|index|paume|omoplate|clavicule|biceps|triceps|coiffe des rotateurs" },
      { titre: "Membre inférieur", mots: "hanche|cuisse|genou|jambe|cheville|pied|orteil|talon|mollet|quadriceps|ischio-jambiers|fessiers|rotule|tendon d’Achille|voûte plantaire" },
      { titre: "Tronc et rachis", mots: "colonne vertébrale|vertèbre|cervicales|dorsales|lombaires|sacrum|coccyx|bassin|disque intervertébral|abdominaux|thorax|côte|nuque|dos|périnée" },
      { titre: "Système nerveux", mots: "cerveau|moelle épinière|nerf|hémisphère gauche|hémisphère droit|cervelet|tronc cérébral|neurone|nerf sciatique|nerf médian|nerf radial|nerf ulnaire|plexus brachial|racine nerveuse" },
      { titre: "Articulations et tissus", mots: "articulation|muscle|tendon|ligament|cartilage|os|ménisque|capsule articulaire|bourse séreuse|fascia|peau|graisse" }
    ]},
    { id: "patho", titre: "Pathologies", desc: "Maladies et lésions fréquentes en MPR", sous: [
      { titre: "Neurologiques", mots: "AVC|accident vasculaire cérébral|hémiplégie|hémiparésie|paraplégie|tétraplégie|sclérose en plaques|maladie de Parkinson|traumatisme crânien|blessé médullaire|neuropathie|syndrome de Guillain-Barré|SLA|paralysie cérébrale|aphasie|tumeur cérébrale" },
      { titre: "Orthopédiques et traumatiques", mots: "fracture|entorse|luxation|tendinite|rupture du ligament croisé|prothèse de hanche|prothèse de genou|arthrose|lombalgie|cervicalgie|hernie discale|scoliose|amputation|capsulite rétractile|ostéoporose|polytraumatisme" },
      { titre: "Douleurs", mots: "douleur aiguë|douleur chronique|douleur neuropathique|fibromyalgie|syndrome douloureux régional complexe|algodystrophie|sciatique|névralgie|céphalée|douleur du membre fantôme|crampe|brûlure" },
      { titre: "Cardio-respiratoires", mots: "insuffisance cardiaque|infarctus|BPCO|insuffisance respiratoire|essoufflement|réadaptation cardiaque|hypertension|embolie pulmonaire|déconditionnement|asthme" },
      { titre: "Complications", mots: "escarre|phlébite|thrombose|chute|infection urinaire|constipation|dénutrition|rétraction|ankylose|ossification|œdème|syndrome de l’épaule douloureuse|fausse route|dépression" }
    ]},
    { id: "symptomes", titre: "Symptômes et signes", desc: "Ce que l’on observe ou ressent", sous: [
      { titre: "Moteurs", mots: "faiblesse|paralysie|spasticité|raideur|contracture|tremblement|clonus|fatigue musculaire|amyotrophie|trouble de l’équilibre|trouble de la marche|incoordination|ataxie|dystonie|pied tombant|steppage" },
      { titre: "Sensitifs", mots: "engourdissement|fourmillements|perte de sensibilité|hypersensibilité|picotements|sensation de froid|sensation de chaleur|décharge électrique|allodynie|trouble proprioceptif" },
      { titre: "Cognitifs et langage", mots: "trouble de la mémoire|trouble de l’attention|manque du mot|trouble de la compréhension|dysarthrie|négligence spatiale|apraxie|lenteur|fatigabilité|désorientation|trouble des fonctions exécutives|trouble de la déglutition|trouble de la lecture|trouble de l’écriture" },
      { titre: "Généraux", mots: "fatigue|douleur|fièvre|vertiges|nausées|insomnie|anxiété|tristesse|perte d’appétit|incontinence|rétention urinaire|gonflement|malaise|perte de poids" }
    ]},
    { id: "evaluation", titre: "Évaluation et examen", desc: "Examen clinique, échelles, examens", sous: [
      { titre: "Examen clinique", mots: "examen clinique|testing musculaire|amplitude articulaire|goniométrie|réflexes|tonus|sensibilité|équilibre assis|équilibre debout|périmètre de marche|palpation|inspection|bilan|réévaluation" },
      { titre: "Échelles et tests", mots: "échelle de Barthel|MIF|mesure d’indépendance fonctionnelle|échelle d’Ashworth|score de Rankin|test de marche de 6 minutes|Timed Up and Go|échelle de Berg|EVA|échelle visuelle analogique|MMSE|MoCA|NIHSS|test de Tinetti" },
      { titre: "Imagerie et explorations", mots: "radiographie|IRM|scanner|échographie|électromyogramme|EMG|bilan urodynamique|densitométrie|analyse quantifiée de la marche|prise de sang|électrocardiogramme|épreuve d’effort|doppler" }
    ]},
    { id: "reeducation", titre: "Rééducation et traitements", desc: "Kiné, ergo, orthophonie, soins", sous: [
      { titre: "Kinésithérapie", mots: "kinésithérapie|renforcement musculaire|étirement|mobilisation passive|mobilisation active|travail de l’équilibre|rééducation à la marche|balnéothérapie|massage|drainage lymphatique|exercices respiratoires|vélo|tapis de marche|proprioception|réentraînement à l’effort" },
      { titre: "Ergothérapie", mots: "ergothérapie|activités de la vie quotidienne|toilette|habillage|repas|écriture|motricité fine|préhension|aménagement du domicile|visite à domicile|conduite automobile|retour au travail" },
      { titre: "Orthophonie", mots: "orthophonie|rééducation du langage|dénomination|répétition|compréhension orale|expression écrite|lecture|déglutition|articulation des sons|communication alternative|tableau de communication|mélodie|thérapie par intonation" },
      { titre: "Traitements médicaux", mots: "antalgique|anti-inflammatoire|myorelaxant|toxine botulique|infiltration|baclofène|anticoagulant|antidépresseur|bloc nerveux|pompe à baclofène|chirurgie|ordonnance|posologie" },
      { titre: "Techniques et appareils", mots: "électrostimulation|TENS|ondes de choc|ultrasons|cryothérapie|thermothérapie|biofeedback|robot de rééducation|réalité virtuelle|contrainte induite|thérapie miroir|stimulation magnétique transcrânienne" }
    ]},
    { id: "aides", titre: "Aides techniques et appareillage", desc: "Fauteuil, orthèses, aides du quotidien", sous: [
      { titre: "Déplacement", mots: "fauteuil roulant|fauteuil électrique|déambulateur|rollator|canne|canne anglaise|béquilles|tripode|verticalisateur|lève-personne|planche de transfert|scooter" },
      { titre: "Orthèses et prothèses", mots: "orthèse|attelle|releveur|corset|minerve|semelles orthopédiques|chaussures orthopédiques|prothèse|emboîture|manchon|genouillère|orthèse de repos|orthèse de posture" },
      { titre: "Vie quotidienne", mots: "barre d’appui|rehausseur de toilettes|siège de douche|enfile-bas|pince de préhension|couverts adaptés|lit médicalisé|matelas anti-escarre|coussin anti-escarre|téléalarme|tablette de communication" }
    ]},
    { id: "mouvements", titre: "Mouvements et positions", desc: "Bouger, se tenir, se transférer", sous: [
      { titre: "Mouvements", mots: "flexion|extension|abduction|adduction|rotation interne|rotation externe|pronation|supination|élévation|inclinaison|dorsiflexion|flexion plantaire|serrer|ouvrir la main|lever le bras|plier le genou" },
      { titre: "Positions", mots: "assis|debout|couché|allongé sur le dos|allongé sur le ventre|sur le côté|position semi-assise|à genoux|accroupi|position de sécurité|appui unipodal|bras le long du corps" },
      { titre: "Transferts et activités", mots: "transfert lit-fauteuil|se lever|s’asseoir|se retourner|monter les escaliers|descendre les escaliers|marcher|se relever du sol|se pencher|porter une charge|se redresser|faire un pas" }
    ]},
    { id: "equipe", titre: "Équipe et lieux de soins", desc: "Qui fait quoi, et où", sous: [
      { titre: "Professionnels", mots: "médecin MPR|médecin rééducateur|kinésithérapeute|ergothérapeute|orthophoniste|neuropsychologue|psychologue|infirmier|aide-soignant|orthoprothésiste|podologue|assistant social|diététicien|enseignant APA|neurologue|chirurgien orthopédiste" },
      { titre: "Lieux et services", mots: "service de MPR|centre de rééducation|hôpital de jour|hospitalisation complète|plateau technique|salle de kiné|gymnase|balnéo|consultation|urgences|chambre|accueil|cabinet libéral" },
      { titre: "Organisation des soins", mots: "staff|réunion d’équipe|projet de soins|projet de rééducation|objectifs|admission|sortie|compte rendu|dossier médical|transmission|rendez-vous|planning|séance|synthèse" }
    ]},
    { id: "admin", titre: "Social et administratif", desc: "Droits, travail, démarches", sous: [
      { titre: "Démarches et droits", mots: "MDPH|RQTH|carte mobilité inclusion|AAH|PCH|allocation|arrêt de travail|accident du travail|invalidité|ALD|mutuelle|certificat médical|prise en charge|transport sanitaire" },
      { titre: "Travail et retour à la vie", mots: "reprise du travail|temps partiel thérapeutique|médecine du travail|aménagement de poste|reclassement|aidant|famille|domicile|autonomie|loisirs|sport adapté|permis de conduire" }
    ]},
    { id: "phrases", titre: "Phrases utiles", desc: "Expressions prêtes à dire", sous: [
      { titre: "Avec le patient", mots: "Bonjour, je suis votre médecin.|Où avez-vous mal ?|Montrez-moi où ça fait mal.|Depuis quand ?|Pouvez-vous serrer ma main ?|Levez le bras, s’il vous plaît.|Essayez de marcher jusqu’à moi.|Avez-vous des questions ?|Nous allons faire un bilan.|C’est normal, c’est la rééducation.|On se revoit la semaine prochaine.|Prenez votre temps." },
      { titre: "Avec l’équipe", mots: "Comment va le patient ?|Il faut prévoir une séance de kiné.|Pouvez-vous faire le bilan ?|Le patient peut sortir.|Il faut adapter le traitement.|On en parle au staff.|Je vais prescrire une orthèse.|Le patient a fait une chute.|Merci pour votre aide.|Pouvez-vous m’envoyer le compte rendu ?" },
      { titre: "Pour expliquer mon aphasie", mots: "J’ai une aphasie.|Je cherche mes mots.|Laissez-moi un peu de temps.|Pouvez-vous répéter ?|Parlez plus lentement, s’il vous plaît.|Je comprends, mais j’ai du mal à parler.|Je vais vous montrer le mot.|Pouvez-vous l’écrire ?|Oui.|Non.|Je ne sais pas.|Un instant, s’il vous plaît." }
    ]}
  ];

  // ---------- Données dérivées ----------
  var ALL = [];
  LEXIQUE.forEach(function (cat, ci) {
    cat.sous.forEach(function (sub, si) {
      sub.liste = sub.mots.split("|").map(function (m) {
        var w = { mot: m.trim(), cat: ci, sub: si };
        w.cle = norm(w.mot);
        ALL.push(w);
        return w;
      });
    });
  });

  function norm(s) {
    return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[’']/g, " ").replace(/[^a-z0-9 -]/g, " ").replace(/\s+/g, " ").trim();
  }
  function metaOf(w) { return LEXIQUE[w.cat].titre + " › " + LEXIQUE[w.cat].sous[w.sub].titre; }

  // ---------- État ----------
  var FAV_KEY = "mpr-lexique-favoris";
  var state = { path: [], favMode: false, selected: null, query: "" };
  var favs = loadFavs();

  function loadFavs() {
    try { var a = JSON.parse(localStorage.getItem(FAV_KEY) || "[]"); return Array.isArray(a) ? a : []; }
    catch (e) { return []; }
  }
  function saveFavs() {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(favs)); } catch (e) { /* stockage indisponible */ }
  }
  function isFav(mot) { return favs.indexOf(mot) !== -1; }
  function toggleFav(mot) {
    var i = favs.indexOf(mot);
    if (i === -1) favs.push(mot); else favs.splice(i, 1);
    saveFavs();
  }

  // ---------- Éléments ----------
  var $ = function (id) { return document.getElementById(id); };
  var el = {
    search: $("search"), clear: $("clear"), crumbs: $("breadcrumbs"), content: $("content"),
    selected: $("selected"), selWord: $("selectedWord"), selMeta: $("selectedMeta"),
    speak: $("speak"), copy: $("copy"), star: $("star"), favToggle: $("favToggle"), favCount: $("favCount")
  };

  function make(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  // ---------- Rendu ----------
  function render() {
    renderCrumbs();
    el.content.innerHTML = "";
    el.favCount.textContent = favs.length;
    el.favToggle.setAttribute("aria-pressed", String(state.favMode));
    el.favToggle.firstChild.nodeValue = (state.favMode ? "★" : "☆") + " Favoris ";

    if (state.query) return renderResults();
    if (state.favMode) return renderFavs();
    if (state.path.length === 0) return renderTiles("Choisissez un thème", LEXIQUE.map(function (c, i) {
      var n = c.sous.reduce(function (t, s) { return t + s.liste.length; }, 0);
      return { label: c.titre, small: c.desc + " · " + n + " mots", go: [i] };
    }));
    var cat = LEXIQUE[state.path[0]];
    if (state.path.length === 1) return renderTiles(cat.titre, cat.sous.map(function (s, i) {
      return { label: s.titre, small: s.liste.length + " mots", go: [state.path[0], i] };
    }));
    var sub = cat.sous[state.path[1]];
    renderWords(sub.titre, sub.liste);
  }

  function renderCrumbs() {
    el.crumbs.innerHTML = "";
    var home = make("button", null, "Accueil");
    home.setAttribute("data-home", "");
    home.addEventListener("click", goHome);
    el.crumbs.appendChild(home);
    var parts = [];
    if (state.query) parts.push({ label: "Recherche" });
    else if (state.favMode) parts.push({ label: "Favoris" });
    else {
      if (state.path.length > 0) parts.push({ label: LEXIQUE[state.path[0]].titre, go: [state.path[0]] });
      if (state.path.length > 1) parts.push({ label: LEXIQUE[state.path[0]].sous[state.path[1]].titre });
    }
    parts.forEach(function (p, i) {
      el.crumbs.appendChild(make("span", null, "›")).setAttribute("aria-hidden", "true");
      var last = i === parts.length - 1;
      var b = make("button", null, p.label);
      if (last) b.setAttribute("aria-current", "page");
      else b.addEventListener("click", function () { state.path = p.go; render(); });
      el.crumbs.appendChild(b);
    });
  }

  function renderTiles(title, items) {
    el.content.appendChild(make("h2", null, title));
    var grid = make("div", "tiles");
    items.forEach(function (it) {
      var b = make("button", "tile");
      b.appendChild(make("span", null, it.label));
      b.appendChild(make("small", null, it.small));
      b.addEventListener("click", function () { state.path = it.go; render(); focusFirst(); });
      grid.appendChild(b);
    });
    el.content.appendChild(grid);
  }

  function renderWords(title, list, emptyText) {
    el.content.appendChild(make("h2", null, title));
    if (!list.length) { el.content.appendChild(make("p", "hint", emptyText || "Aucun mot.")); return; }
    var grid = make("div", "words");
    list.forEach(function (w) {
      var b = make("button", "word");
      b.appendChild(make("span", null, w.mot));
      if (isFav(w.mot)) { var s = make("em", null, "★"); s.setAttribute("aria-label", "favori"); b.appendChild(s); }
      if (state.selected === w) b.setAttribute("aria-pressed", "true");
      b.title = metaOf(w);
      b.addEventListener("click", function () { select(w); });
      grid.appendChild(b);
    });
    el.content.appendChild(grid);
  }

  function renderResults() {
    var q = norm(state.query);
    var words = q.split(" ").filter(Boolean);
    var scored = [];
    ALL.forEach(function (w) {
      if (!words.every(function (p) { return w.cle.indexOf(p) !== -1; })) return;
      var score = w.cle === q ? 0 : w.cle.indexOf(q) === 0 ? 1 : (" " + w.cle).indexOf(" " + q) !== -1 ? 2 : 3;
      scored.push({ w: w, s: score });
    });
    scored.sort(function (a, b) { return a.s - b.s || a.w.mot.length - b.w.mot.length; });
    var list = scored.slice(0, 60).map(function (x) { return x.w; });
    var title = scored.length ? scored.length + (scored.length > 1 ? " résultats" : " résultat") : "Résultats";
    renderWords(title, list, "Aucun mot trouvé. Essayez avec le début du mot, ou parcourez les thèmes depuis l’accueil.");
  }

  function renderFavs() {
    var list = favs.map(function (m) { return ALL.filter(function (w) { return w.mot === m; })[0]; }).filter(Boolean);
    renderWords("Mes favoris", list, "Aucun favori pour l’instant. Sélectionnez un mot puis « Ajouter aux favoris ».");
  }

  function renderSelected() {
    var w = state.selected;
    if (!w) { el.selected.classList.add("hidden"); return; }
    el.selected.classList.remove("hidden");
    el.selWord.textContent = w.mot;
    el.selMeta.textContent = metaOf(w);
    el.star.textContent = isFav(w.mot) ? "★ Retirer des favoris" : "☆ Ajouter aux favoris";
  }

  function focusFirst() {
    var b = el.content.querySelector("button");
    if (b) b.focus({ preventScroll: true });
  }

  // ---------- Actions ----------
  function goHome() {
    state.path = []; state.favMode = false; state.query = ""; el.search.value = "";
    render();
  }

  function select(w) {
    state.selected = w;
    render();
    renderSelected();
    if (window.matchMedia("(max-width: 620px)").matches) el.selected.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  var frVoice = null;
  function pickVoice() {
    if (!("speechSynthesis" in window)) return;
    var voices = speechSynthesis.getVoices();
    frVoice = voices.filter(function (v) { return /^fr(-|_|$)/i.test(v.lang); })
      .sort(function (a, b) { return (b.lang === "fr-FR") - (a.lang === "fr-FR") || (b.localService - a.localService); })[0] || null;
  }
  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = "fr-FR";
    if (frVoice) u.voice = frVoice;
    u.rate = 0.85;
    speechSynthesis.speak(u);
  }

  function flash(btn, text) {
    var old = btn.textContent;
    btn.textContent = text;
    setTimeout(function () { btn.textContent = old; }, 1400);
  }
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { flash(el.copy, "Copié ✓"); }, fallback);
    } else fallback();
    function fallback() {
      var t = document.createElement("textarea");
      t.value = text; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); flash(el.copy, "Copié ✓"); } catch (e) { flash(el.copy, "Copie impossible"); }
      document.body.removeChild(t);
    }
  }

  // ---------- Événements ----------
  el.search.addEventListener("input", function () { state.query = el.search.value.trim(); render(); });
  el.search.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { el.search.value = ""; state.query = ""; render(); }
    if (e.key === "Enter") { var first = el.content.querySelector(".word"); if (first) first.click(); }
  });
  el.clear.addEventListener("click", function () { el.search.value = ""; state.query = ""; render(); el.search.focus(); });
  el.favToggle.addEventListener("click", function () {
    state.favMode = !state.favMode; state.query = ""; el.search.value = ""; render();
  });
  el.speak.addEventListener("click", function () { if (state.selected) speak(state.selected.mot); });
  el.copy.addEventListener("click", function () { if (state.selected) copy(state.selected.mot); });
  el.star.addEventListener("click", function () {
    if (!state.selected) return;
    toggleFav(state.selected.mot); render(); renderSelected();
  });

  if ("speechSynthesis" in window) {
    pickVoice();
    speechSynthesis.addEventListener ? speechSynthesis.addEventListener("voiceschanged", pickVoice) : (speechSynthesis.onvoiceschanged = pickVoice);
  } else {
    el.speak.disabled = true;
    el.speak.title = "La synthèse vocale n’est pas disponible dans ce navigateur.";
  }

  render();
})();
