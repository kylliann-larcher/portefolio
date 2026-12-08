// Glossaire : définition courte + liens pour comprendre et pratiquer
const GLOSSARY = {
  perceptron: {
    title: 'Perceptron',
    def: "Le neurone artificiel le plus simple : il additionne ses entrées pondérées et répond oui ou non. Il apprend en corrigeant ses poids à chaque erreur, mais ne sait tracer qu'une frontière droite.",
    links: [['Wikipédia : perceptron', 'https://fr.wikipedia.org/wiki/Perceptron']],
  },
  pca: {
    title: 'PCA (analyse en composantes principales)',
    def: "Résume beaucoup de variables en quelques nouvelles variables qui gardent l'essentiel de l'information. Ici, 10 composantes conservent 95 % de la variance de 30 mesures.",
    links: [['Wikipédia : analyse en composantes principales', 'https://fr.wikipedia.org/wiki/Analyse_en_composantes_principales']],
  },
  'flot-max': {
    title: 'Flot maximum',
    def: "Combien d'unités peut-on faire passer d'un point à un autre dans un réseau aux passages limités ? Ici, les unités sont des fourmis et chaque salle n'en accepte qu'un nombre donné à la fois.",
    links: [['Wikipédia : problème de flot maximum', 'https://fr.wikipedia.org/wiki/Probl%C3%A8me_de_flot_maximum']],
  },
  accuracy: {
    title: 'Accuracy (exactitude)',
    def: "Part des prédictions justes sur l'ensemble des cas. Trompeuse quand une classe est rare : un modèle qui répond toujours « normal » atteint 99 % s'il n'y a que 1 % d'anomalies.",
    links: [
      ['Google : accuracy, précision, rappel', 'https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=fr'],
      ['Wikipédia : matrice de confusion', 'https://fr.wikipedia.org/wiki/Matrice_de_confusion'],
    ],
  },
  rappel: {
    title: 'Rappel (recall)',
    def: "Part des vrais cas positifs que le modèle retrouve. Un rappel de 83 % sur des anomalies veut dire que 83 % d'entre elles sont détectées.",
    links: [
      ['Wikipédia : précision et rappel', 'https://fr.wikipedia.org/wiki/Pr%C3%A9cision_et_rappel'],
      ['Google : calculer le rappel', 'https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=fr'],
    ],
  },
  rag: {
    title: 'RAG',
    def: "Génération augmentée par récupération : avant de répondre, le système cherche les documents utiles et s'appuie dessus. Ça limite les réponses inventées.",
    links: [
      ['Wikipédia : génération augmentée par récupération', 'https://fr.wikipedia.org/wiki/G%C3%A9n%C3%A9ration_augment%C3%A9e_par_r%C3%A9cup%C3%A9ration'],
      ['IBM : comprendre le RAG', 'https://www.ibm.com/fr-fr/think/topics/retrieval-augmented-generation'],
    ],
  },
  recallk: {
    title: 'recall@k',
    def: "Pour une question, le bon document figure-t-il parmi les k premiers résultats de la recherche ? On en fait la moyenne sur toutes les questions.",
    links: [['Mesures d’évaluation en recherche d’information (EN)', 'https://en.wikipedia.org/wiki/Evaluation_measures_(information_retrieval)']],
  },
  mrr: {
    title: 'MRR (Mean Reciprocal Rank)',
    def: "Mesure à quel rang arrive le bon document : 1 s'il est premier, 1/2 s'il est deuxième, 1/3 s'il est troisième… puis moyenne sur les questions.",
    links: [['Wikipédia : Mean reciprocal rank (EN)', 'https://en.wikipedia.org/wiki/Mean_reciprocal_rank']],
  },
  regression: {
    title: 'Régression (test)',
    def: "Une question qui marchait dans la version précédente et qui ne marche plus. On les repère en comparant deux versions question par question.",
    links: [['Wikipédia : test de régression', 'https://fr.wikipedia.org/wiki/Test_de_r%C3%A9gression']],
  },
  kappa: {
    title: 'Kappa de Cohen',
    def: "Mesure l'accord entre deux juges en retirant la part due au hasard. 0 = accord dû au hasard, 1 = accord parfait. 0,83 est un accord fort.",
    links: [['Wikipédia : kappa de Cohen', 'https://fr.wikipedia.org/wiki/Kappa_de_Cohen']],
  },
  'juge-llm': {
    title: 'Juge LLM',
    def: "Un modèle de langage chargé de noter les réponses d'un autre système. Pratique, mais il faut vérifier son accord avec des annotations humaines avant de lui faire confiance.",
    links: [['Hugging Face : utiliser un LLM comme juge', 'https://huggingface.co/learn/cookbook/fr/llm_judge']],
  },
  llm: {
    title: 'LLM',
    def: "Grand modèle de langage : un modèle entraîné sur d'énormes quantités de texte pour comprendre et générer du langage (GPT, Claude, Mistral…).",
    links: [['Wikipédia : grand modèle de langage', 'https://fr.wikipedia.org/wiki/Grand_mod%C3%A8le_de_langage']],
  },
  'test-unitaire': {
    title: 'Test unitaire',
    def: "Petit test automatique qui vérifie une seule fonction ou un seul composant, isolé du reste de l'application.",
    links: [['Wikipédia : test unitaire', 'https://fr.wikipedia.org/wiki/Test_unitaire']],
  },
  'firestore-rules': {
    title: 'Règles de sécurité Firestore',
    def: "Règles côté serveur qui décident qui peut lire ou modifier chaque donnée de la base. On les teste sur des émulateurs locaux avant de déployer.",
    links: [['Firebase : premiers pas avec les règles', 'https://firebase.google.com/docs/firestore/security/get-started?hl=fr']],
  },
  e2e: {
    title: 'Test de bout en bout',
    def: "Un robot pilote un vrai navigateur et rejoue un parcours complet d'utilisateur : inscription, recherche, réservation…",
    links: [['Playwright : bien démarrer (EN)', 'https://playwright.dev/docs/intro']],
  },
  'cloud-functions': {
    title: 'Cloud Functions',
    def: "Du code serveur qui s'exécute à la demande dans le cloud, sans gérer de machine : envoi d'e-mails, traitements après une réservation…",
    links: [['Firebase : Cloud Functions', 'https://firebase.google.com/docs/functions?hl=fr']],
  },
  'multi-agents': {
    title: 'Système multi-agents',
    def: "Plusieurs IA, chacune avec un rôle précis, qui collaborent pour accomplir une tâche trop large pour une seule.",
    links: [['Wikipédia : système multi-agents', 'https://fr.wikipedia.org/wiki/Syst%C3%A8me_multi-agents']],
  },
  pubsub: {
    title: 'Publish/subscribe',
    def: "Les composants ne s'appellent pas directement : ils publient des messages sur un bus, et ceux qui sont abonnés au sujet les reçoivent.",
    links: [['Wikipédia : publish-subscribe', 'https://fr.wikipedia.org/wiki/Publish-subscribe']],
  },
  fastapi: {
    title: 'FastAPI',
    def: "Framework Python pour créer des API web rapides, avec validation des données et documentation générées automatiquement.",
    links: [['Documentation FastAPI (FR)', 'https://fastapi.tiangolo.com/fr/']],
  },
  websocket: {
    title: 'WebSocket',
    def: "Connexion qui reste ouverte entre le navigateur et le serveur, pour envoyer les réponses au fil de l'eau au lieu d'attendre la fin.",
    links: [['MDN : API WebSockets', 'https://developer.mozilla.org/fr/docs/Web/API/WebSockets_API']],
  },
  vectoriel: {
    title: 'Recherche vectorielle',
    def: "Chaque texte est transformé en vecteur de nombres qui résume son sens. On retrouve ainsi les documents proches par le sens, même sans les mêmes mots.",
    links: [['Wikipédia : base de données vectorielle', 'https://fr.wikipedia.org/wiki/Base_de_donn%C3%A9es_vectorielle']],
  },
  litellm: {
    title: 'LiteLLM',
    def: "Bibliothèque qui donne une seule façon d'appeler plus de 100 fournisseurs de LLM. Changer de modèle devient une ligne de configuration.",
    links: [['Documentation LiteLLM (EN)', 'https://docs.litellm.ai/']],
  },
  dfs: {
    title: 'DFS (parcours en profondeur)',
    def: "On avance le plus loin possible dans une direction, puis on revient en arrière pour essayer les autres. Donne des labyrinthes longs et sinueux.",
    links: [['Wikipédia : parcours en profondeur', 'https://fr.wikipedia.org/wiki/Algorithme_de_parcours_en_profondeur']],
  },
  kruskal: {
    title: 'Algorithme de Kruskal',
    def: "Construit un arbre couvrant en ajoutant des liaisons au hasard sans jamais créer de boucle. Donne des labyrinthes plus équilibrés.",
    links: [['Wikipédia : algorithme de Kruskal', 'https://fr.wikipedia.org/wiki/Algorithme_de_Kruskal']],
  },
  astar: {
    title: 'A* (A étoile)',
    def: "Recherche de chemin guidée par une estimation de la distance restante. Trouve le plus court chemin en explorant moins de cases.",
    links: [['Wikipédia : algorithme A*', 'https://fr.wikipedia.org/wiki/Algorithme_A*']],
  },
  genetique: {
    title: 'Algorithme génétique',
    def: "Imite l'évolution : une population de solutions est évaluée, les meilleures se croisent et mutent, et la population s'améliore à chaque génération.",
    links: [['Wikipédia : algorithme génétique', 'https://fr.wikipedia.org/wiki/Algorithme_g%C3%A9n%C3%A9tique']],
  },
  'force-brute': {
    title: 'Force brute',
    def: "Essayer toutes les combinaisons possibles jusqu'à trouver la bonne. Simple et sûr, mais très lent dès que le problème grandit.",
    links: [['Wikipédia : recherche exhaustive', 'https://fr.wikipedia.org/wiki/Recherche_exhaustive']],
  },
  backtracking: {
    title: 'Backtracking (retour sur trace)',
    def: "On construit la solution case par case et on revient en arrière dès qu'un choix mène à une impasse. Bien plus rapide que la force brute.",
    links: [['Wikipédia : retour sur trace', 'https://fr.wikipedia.org/wiki/Retour_sur_trace']],
  },
  poo: {
    title: 'Programmation orientée objet',
    def: "Organiser le code en objets qui regroupent des données et les actions possibles dessus (une grille, une case…). Rend le code plus lisible et réutilisable.",
    links: [['Wikipédia : programmation orientée objet', 'https://fr.wikipedia.org/wiki/Programmation_orient%C3%A9e_objet']],
  },
  'serie-convergente': {
    title: 'Série convergente',
    def: "Une somme infinie dont le total reste fini, comme 1/2 + 1/4 + 1/8 + … = 1. C'est la clé du paradoxe d'Achille et de la tortue.",
    links: [
      ['Wikipédia : série convergente', 'https://fr.wikipedia.org/wiki/S%C3%A9rie_convergente'],
      ['Wikipédia : paradoxes de Zénon', 'https://fr.wikipedia.org/wiki/Paradoxes_de_Z%C3%A9non'],
    ],
  },
  'gradient-boosting': {
    title: 'Gradient boosting',
    def: "Combine des centaines de petits arbres de décision : chaque nouvel arbre corrige les erreurs des précédents. Très performant sur les données en tableau.",
    links: [['Wikipédia : gradient boosting', 'https://fr.wikipedia.org/wiki/Gradient_boosting']],
  },
  flask: {
    title: 'Flask',
    def: "Petit framework Python pour créer des sites et des API web. Idéal pour mettre un modèle de machine learning derrière une page web.",
    links: [['Wikipédia : Flask', 'https://fr.wikipedia.org/wiki/Flask_(framework)'], ['Documentation Flask (EN)', 'https://flask.palletsprojects.com/']],
  },
  graphes: {
    title: 'Théorie des graphes',
    def: "Représenter un problème par des points (sommets) reliés par des liens (arêtes) : salles d'une fourmilière, villes d'une tournée, pages web…",
    links: [['Wikipédia : théorie des graphes', 'https://fr.wikipedia.org/wiki/Th%C3%A9orie_des_graphes']],
  },
  tsp: {
    title: 'Problème du voyageur de commerce',
    def: "Trouver le plus court circuit qui passe une seule fois par chaque ville. Le nombre de trajets possibles explose avec le nombre de villes.",
    links: [['Wikipédia : voyageur de commerce', 'https://fr.wikipedia.org/wiki/Probl%C3%A8me_du_voyageur_de_commerce']],
  },
  christofides: {
    title: 'Algorithme de Christofides',
    def: "Méthode qui garantit un circuit au plus 1,5 fois plus long que le meilleur possible, en un temps raisonnable.",
    links: [['Wikipédia : algorithme de Christofides', 'https://fr.wikipedia.org/wiki/Algorithme_de_Christofides']],
  },
  nlp: {
    title: 'NLP (traitement du langage)',
    def: "Faire comprendre du texte à une machine : le nettoyer, le transformer en nombres, puis entraîner un modèle à le classer ou à le générer.",
    links: [['Wikipédia : traitement automatique des langues', 'https://fr.wikipedia.org/wiki/Traitement_automatique_des_langues']],
  },
  clustering: {
    title: 'Clustering',
    def: "Regrouper automatiquement des éléments qui se ressemblent, sans étiquette au départ. Sert par exemple à découvrir des profils de clients.",
    links: [['Wikipédia : partitionnement de données', 'https://fr.wikipedia.org/wiki/Partitionnement_de_donn%C3%A9es'], ['scikit-learn : clustering (EN)', 'https://scikit-learn.org/stable/modules/clustering.html']],
  },
  kmeans: {
    title: 'K-Means',
    def: "Algorithme de clustering : on place k centres, chaque point rejoint le centre le plus proche, puis les centres se recalculent jusqu'à se stabiliser.",
    links: [['Wikipédia : k-moyennes', 'https://fr.wikipedia.org/wiki/K-moyennes']],
  },
  reglog: {
    title: 'Régression logistique',
    def: "Modèle qui estime une probabilité entre 0 et 1 (malade ou non, achète ou non) à partir de plusieurs variables. Simple et facile à interpréter.",
    links: [['Google : régression logistique', 'https://developers.google.com/machine-learning/crash-course/logistic-regression?hl=fr'], ['Wikipédia : régression logistique', 'https://fr.wikipedia.org/wiki/R%C3%A9gression_logistique']],
  },
  dash: {
    title: 'Dash',
    def: "Framework Python de Plotly pour créer des tableaux de bord web interactifs sans écrire de JavaScript.",
    links: [['Documentation Dash (EN)', 'https://dash.plotly.com/']],
  },
  shiny: {
    title: 'Shiny',
    def: "L'équivalent de Dash pour le langage R : des applications web interactives construites directement depuis des analyses R.",
    links: [['Site officiel Shiny (EN)', 'https://shiny.posit.co/']],
  },
  pycaret: {
    title: 'PyCaret',
    def: "Bibliothèque d'AutoML : elle entraîne et compare des dizaines de modèles en quelques lignes, pour trouver vite le plus adapté.",
    links: [['Documentation PyCaret (EN)', 'https://pycaret.gitbook.io/docs']],
  },
  sokoban: {
    title: 'Sokoban',
    def: "Jeu de réflexion où l'on pousse des caisses sur des cibles dans un labyrinthe. Un terrain classique pour tester les algorithmes de recherche.",
    links: [['Wikipédia : Sokoban', 'https://fr.wikipedia.org/wiki/Sokoban']],
  },
  bfs: {
    title: 'BFS (parcours en largeur)',
    def: "Explore toutes les positions à 1 coup, puis à 2 coups, et ainsi de suite. Garantit la solution la plus courte, mais consomme beaucoup de mémoire.",
    links: [['Wikipédia : parcours en largeur', 'https://fr.wikipedia.org/wiki/Algorithme_de_parcours_en_largeur']],
  },
  mvc: {
    title: 'Architecture MVC',
    def: "Séparer le code en trois parties : le Modèle (les données), la Vue (l'affichage) et le Contrôleur (la logique qui relie les deux).",
    links: [['Wikipédia : modèle-vue-contrôleur', 'https://fr.wikipedia.org/wiki/Mod%C3%A8le-vue-contr%C3%B4leur']],
  },
};

// ---------- Infobulle ----------
(function () {
  const terms = document.querySelectorAll('.term[data-term]');
  if (!terms.length) return;

  const tip = document.createElement('div');
  tip.className = 'tooltip';
  tip.id = 'tooltip';
  tip.setAttribute('role', 'tooltip');
  document.body.appendChild(tip);

  let current = null, hideTimer = null;
  const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

  function show(term) {
    const entry = GLOSSARY[term.dataset.term];
    if (!entry) return;
    clearTimeout(hideTimer);
    if (current && current !== term) current.classList.remove('is-open');
    current = term;
    term.classList.add('is-open');
    term.setAttribute('aria-describedby', 'tooltip');
    tip.innerHTML =
      '<p class="tooltip-title">' + esc(entry.title) + '</p>' +
      '<p>' + esc(entry.def) + '</p>' +
      '<div class="tooltip-links">' +
      entry.links.map(([label, url]) => '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + '</a>').join('') +
      '</div>';
    place(term);
    tip.classList.add('is-visible');
  }

  function place(term) {
    const r = term.getBoundingClientRect();
    const w = tip.offsetWidth, h = tip.offsetHeight, gap = 12;
    let left = r.left + r.width / 2 - w / 2;
    left = Math.max(16, Math.min(left, document.documentElement.clientWidth - w - 16));
    const above = r.top - h - gap > 70; // place au-dessus si possible (sous le header)
    const top = above ? r.top - h - gap : r.bottom + gap;
    tip.dataset.side = above ? 'top' : 'bottom';
    tip.style.left = left + window.scrollX + 'px';
    tip.style.top = top + window.scrollY + 'px';
    tip.style.setProperty('--arrow', Math.max(18, Math.min(r.left + r.width / 2 - left, w - 18)) + 'px');
  }

  function hide(delay = 150) {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      tip.classList.remove('is-visible');
      if (current) { current.classList.remove('is-open'); current.removeAttribute('aria-describedby'); }
      current = null;
    }, delay);
  }

  terms.forEach((term) => {
    term.setAttribute('role', 'button');
    term.addEventListener('mouseenter', () => show(term));
    term.addEventListener('mouseleave', () => hide());
    term.addEventListener('focus', () => show(term));
    term.addEventListener('blur', (e) => { if (!tip.contains(e.relatedTarget)) hide(); });
    term.addEventListener('click', (e) => {
      // sur mobile : un appui ouvre/ferme, sans déclencher le lien de la carte
      e.preventDefault(); e.stopPropagation();
      current === term && tip.classList.contains('is-visible') ? hide(0) : show(term);
    });
    term.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(term); tip.querySelector('a')?.focus(); }
    });
  });

  tip.addEventListener('mouseenter', () => clearTimeout(hideTimer));
  tip.addEventListener('mouseleave', () => hide());
  tip.addEventListener('focusout', (e) => { if (!tip.contains(e.relatedTarget) && e.relatedTarget !== current) hide(); });
  document.addEventListener('click', (e) => { if (!tip.contains(e.target)) hide(0); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && current) { const t = current; hide(0); t.focus(); } });
  window.addEventListener('resize', () => current && place(current));
})();
