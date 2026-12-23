/* Profil, articles et tuiles de support — généré à partir de https://github.com/Connacri */
window.PORTFOLIO_DATA = {
  profile: {
    name: 'S.M. Ramzi Guedouar',
    firstName: 'RAMZI',
    lastName: 'GUEDOUAR',
    location: 'Oran, DZ',
    timeZone: 'Africa/Algiers',
    jobTitle: 'Fondateur Forslog SARL · Flutter, TypeScript & Rust',
    knowsAbout: ['Flutter', 'Dart', 'TypeScript', 'Rust', 'Firebase Firestore', 'Supabase', 'ObjectBox', 'WebRTC', 'CCTV'],
    githubUsername: 'Connacri',
    contactEmail: 'ramzi.guedouar@gmail.com'
  },

  stories: {
    intro: {
      article: [
        'Je conçois des applications terrain qui tiennent la route même quand le réseau coupe — du POS de caisse à la planification hospitalière, jusqu’au P2P chiffré en Rust.',
        'Basé à Bir El Djir (Oran), je dirige Forslog SARL depuis 2013 : ingénierie cybernétique, vidéosurveillance CCTV, contrôle d’accès, télécoms et développement logiciel cross-platform.',
        'Sur GitHub (@Connacri), j’entretiens 58 dépôts publics — dont 51 projets propres — mêlant Flutter/Dart, TypeScript (React 19, Vite, PWA) et Rust (Tauri v2, libp2p, CLI Android).',
        'Commencez par Projets clés pour explorer LotusDate, MultiProjects et MARKETPOS, ouvrez GitHub pour les derniers dépôts en direct, ou testez les démos interactives intégrées.'
      ],
      blocks: [
        { type: 'title', text: 'Ramzi.' },
        { type: 'photo', src: 'art/avatar.png', alt: 'Ramzi Guedouar' },
        { type: 'topic', label: 'Projets clés', to: 'work' },
        { type: 'fact', text: 'Oran, Algérie' },
        { type: 'topic', label: 'Parcours', to: 'years' },
        { type: 'topic', label: 'Contact', to: 'hello' },
        { type: 'wave', f: 5 },
        { type: 'fact', text: 'Forslog SARL' },
        { type: 'photo', src: 'art/p3.jpg', alt: 'Câble télécom orange' }
      ]
    },

    about: {
      article: [
        'Avant d’écrire des apps mobiles et des outils CLI en Rust, j’ai installé des baies réseau, des caméras CCTV IP et des standards télécoms sur le terrain à Oran.',
        'Cette double casquette — matériel et logiciel — guide tout ce que je livre : une application de caisse doit tourner en magasin, un planning d’hôpital doit survivre hors ligne, un outil de sécurité doit être net.',
        'Avec Forslog SARL (agréé Ministère de l’Intérieur Type 1 depuis avril 2016), j’accompagne des hôtels, entreprises et institutions publiques de la conception au SAV.',
        'Côté code, j’ai publié des applications Flutter sur Google Play Store (1K+ téléchargements, 4,5★) et j’automatise mes builds Android & Windows via GitHub Actions.'
      ],
      blocks: [
        { type: 'title', text: 'Terrain & code' },
        { type: 'photo', src: 'art/p3.jpg', alt: 'Câble et connecteur RF' },
        { type: 'fact', text: '58 dépôts' },
        { type: 'topic', label: 'GitHub', to: 'github' },
        { type: 'wave', f: 5 },
        { type: 'topic', label: 'Hors écran', to: 'off' },
        { type: 'photo', src: 'art/avatar.png', alt: 'Ramzi Guedouar' },
        { type: 'fact', text: 'Depuis 2013' },
        { type: 'fact', text: 'Bir El Djir' }
      ]
    },

    craft: {
      article: [
        'Mon approche part toujours du besoin réel sur le terrain : zéro sur-ingénierie, un premier build exécutable vite, et un mode hors ligne pensé dès le schéma de données.',
        'Offline-first & synchronisation|J’associe ObjectBox ODM et SQLite en local à Firebase Firestore ou Supabase pour le cloud temps réel, avec des règles de sécurité explicites.',
        'CI/CD & multi-plateformes|Chaque projet clé vise Android (APK), Windows Desktop (installer) et le Web (GitHub Pages / PWA) grâce à des workflows GitHub Actions reproductibles.',
        'Agents & automatisation|Avec android-cli-agent en Rust, je structure des commandes déterministes (--json, codes d’erreur stables, confirmations explicites) utilisables par humains et agents IA.'
      ],
      blocks: [
        { type: 'title', text: 'Méthode' },
        { type: 'photo', src: 'art/p1.jpg', alt: 'Synthétiseur portable' },
        { type: 'topic', label: 'Ma stack', to: 'stack' },
        { type: 'fact', text: 'Offline-first' },
        { type: 'topic', label: 'Notes tech', to: 'notes' },
        { type: 'topic', label: 'Projets clés', to: 'work' },
        { type: 'wave', f: 5 },
        { type: 'fact', text: 'CI/CD Actions' },
        { type: 'photo', src: 'art/avatar.png', alt: 'Ramzi Guedouar' }
      ]
    },

    tape: {
      article: [
        'Une parenthèse audio interactive héritée du studio de ce portfolio : un séquenceur huit pas qui tourne intégralement dans le navigateur via Web Audio.',
        'Les sons sont des sinus purs synthétisés à la volée — aucun fichier externe, démarrage instantané. Coupez le pas 4 et activez le pas 5 pour décaler le groove d’une croche.',
        'Modifiez le tempo en cours de lecture et observez la barre blanche glisser sous les pads. Comme dans mes outils temps réel, l’horloge audio reste séparée de l’affichage.',
        'Côté GitHub, retrouvez aussi mes projets audio & média : Sound-Drop (TypeScript) et News (geo-podcasting multilingue).'
      ],
      blocks: [
        { type: 'title', text: 'Pocket Tape' },
        { type: 'control', kind: 'buttons' },
        { type: 'control', kind: 'play' },
        { type: 'stepper', kind: 'tempo' },
        { type: 'photo', src: 'art/p1.jpg', alt: 'Synthétiseur portable' },
        { type: 'topic', label: 'Comment ça marche', to: 'notes' },
        { type: 'fact', text: 'Web Audio' },
        { type: 'topic', label: 'Projets clés', to: 'work' },
        { type: 'wave', f: 5 }
      ]
    },

    wave: {
      article: [
        'Signal est un banc d’essai visuel de 52 barres SVG pilotées par une formule paramétrique : un sinus rapide modulé par un cosinus plus lent.',
        'Augmentez le nombre de cycles pour resserrer les ondulations tout en conservant l’enveloppe globale. Chaque barre est calculée proprement sans recharger le DOM.',
        'Dans un véritable éditeur audio, je conserverais la crête maximale par tranche pour ne manquer aucune transitoire brève entre deux échantillons.'
      ],
      blocks: [
        { type: 'title', text: 'Signal' },
        { type: 'control', kind: 'signal' },
        { type: 'stepper', kind: 'cycles' },
        { type: 'fact', text: '52 barres' },
        { type: 'topic', label: 'Projets clés', to: 'work' },
        { type: 'topic', label: 'Kickflip', to: 'skate' },
        { type: 'code', text: 'sin(x × cycles)' },
        { type: 'topic', label: 'Pocket Tape', to: 'tape' },
        { type: 'fact', text: 'SVG live' }
      ]
    },

    work: {
      article: [
        'Six projets phares sélectionnés parmi mes 58 dépôts publics sur github.com/Connacri.',
        'LotusDate · Rust · 2026|Application de rencontre P2P sans serveur ni tiers : chat éphémère Double Ratchet en RAM, découverte DHT par geohash, WebRTC (<300 ms) et mode hors ligne Wi-Fi Direct via rust-libp2p, libsodium et Tauri v2.',
        'MultiProjects · Dart · 2026|Medical Staff Planning : gestion et planification du personnel hospitalier (Flutter, ObjectBox, Provider, Material 3), distribué en APK Android et installateur Windows (v2.0.0-rc.1.281).',
        'MARKETPOS · TypeScript · 2026|POS Module Pro : caisse enregistreuse, stocks, facturation et synchro cloud multi-postes (React 19, TypeScript, Vite 6, Tailwind v4).',
        'android-cli-agent · Rust · 2026|CLI native pour agents IA et développeurs : inspecter et automatiser Android via ADB (USB/Wi-Fi, enveloppe --json, codes d’erreur stables).',
        'CargoLink & Pulseclub · 2026|CargoLink (Dart) relie micro-importateurs et acheteurs ; Pulseclub (React 19 + Firebase Enterprise PWA) gère des clubs multidisciplinaires hors ligne.'
      ],
      blocks: [
        { type: 'title', text: 'Projets clés' },
        { type: 'external', label: 'LotusDate', href: 'https://github.com/Connacri/LotusDate' },
        { type: 'external', label: 'MultiProjects', href: 'https://github.com/Connacri/MultiProjects' },
        { type: 'external', label: 'MARKETPOS', href: 'https://connacri.github.io/MARKETPOS/' },
        { type: 'external', label: 'android-cli', href: 'https://github.com/Connacri/android-cli-agent' },
        { type: 'external', label: 'CargoLink', href: 'https://connacri.github.io/CargoLink/' },
        { type: 'external', label: 'Pulseclub', href: 'https://connacri.github.io/Pulseclub/' },
        { type: 'external', label: 'AnatomyZ', href: 'https://connacri.github.io/AnatomyZ/' },
        { type: 'topic', label: 'GitHub live', to: 'github' }
      ]
    },

    skate: {
      article: [
        'Une étude de mouvement interactive : chaque saut reste exactement 480 millisecondes en l’air ; seule l’énergie conservée à l’impact varie selon l’amortissement.',
        'Comparez Souple, Moyen et Ferme pour voir comment une exponentielle décroissante transforme la sensation de poids sans changer la durée de vol.',
        'C’est le même principe d’animation calibrée que j’applique aux transitions tactiles dans mes interfaces Flutter et React.'
      ],
      blocks: [
        { type: 'title', text: 'Kickflip' },
        { type: 'control', kind: 'board' },
        { type: 'control', kind: 'jump' },
        { type: 'control', kind: 'landings' },
        { type: 'photo', src: 'art/p2.jpg', alt: 'Architecture géométrique à Oran' },
        { type: 'topic', label: 'Lire la note', to: 'spring' },
        { type: 'fact', text: '480 ms' },
        { type: 'topic', label: 'Projets clés', to: 'work' },
        { type: 'code', text: 'exp(−d × t)' }
      ]
    },

    stack: {
      article: [
        'Répartition calculée directement sur mes 51 dépôts publics propres (hors forks) hébergés sur github.com/Connacri.',
        'Dart / Flutter · 46%|21 dépôts propres (50% du volume de code des 22 projets actifs). Applications Android, Windows et Web avec ObjectBox ODM, Provider et Material 3.',
        'TypeScript · 33%|15 dépôts propres (38,5% en octets). React 19, Vite, Tailwind v4, PWA hors ligne, outils métier (MARKETPOS, Pulseclub, AutoPost Studio, CCTV-Autorisation).',
        'HTML / JS · 15% et Rust / Python · 6%|Interfaces web légères, automatisation et deux projets système majeurs en Rust : LotusDate (P2P chiffré) et android-cli-agent (ADB agent-native).'
      ],
      blocks: [
        { type: 'title', text: 'Ma stack' },
        { type: 'meter', value: 46, label: 'Dart / Flutter' },
        { type: 'meter', value: 33, label: 'TypeScript' },
        { type: 'meter', value: 15, label: 'HTML & JS' },
        { type: 'meter', value: 6, label: 'Rust & Python' },
        { type: 'topic', label: 'GitHub', to: 'github' },
        { type: 'topic', label: 'Projets clés', to: 'work' },
        { type: 'wave', f: 5 },
        { type: 'fact', text: '51 projets' }
      ]
    },

    notes: {
      article: [
        'Rythme stable dans le navigateur',
        'À 120 battements par minute, une croche dure 125 millisecondes. Un simple timer JavaScript dérive dès que la page redessine un élément ou que la fenêtre est déplacée.',
        'Pocket Tape interroge le moteur toutes les 25 ms et consulte l’horloge matérielle Web Audio avec une fenêtre d’avance de 110 ms : le son reste précis à l’échantillon près pendant que le visuel suit au prochain frame libre.',
        'Même règle pour mes apps métier offline-first : ne jamais bloquer le retour utilisateur sur le thread principal ni sur une requête réseau incertaine.'
      ],
      blocks: [
        { type: 'title', text: 'Temps réel' },
        { type: 'photo', src: 'art/p1.jpg', alt: 'Synthétiseur portable' },
        { type: 'fact', text: '125 ms' },
        { type: 'topic', label: 'Tester', to: 'tape' },
        { type: 'wave', f: 5 },
        { type: 'topic', label: 'Note 02', to: 'spring' },
        { type: 'fact', text: '110 ms avance' },
        { type: 'fact', text: '01 / 02' },
        { type: 'topic', label: 'Projets', to: 'work' }
      ]
    },

    spring: {
      article: [
        'Amorti net & architecture hors ligne',
        'Dans Kickflip, la courbe est scindée à l’atterrissage : un demi-sinus en l’air, puis une décroissance exponentielle après impact. Régler l’amorti donne immédiatement un ressenti ferme sans raccourcir le vol.',
        'En architecture logicielle, j’applique la même séparation franche : dans android-cli-agent, chaque commande retourne une enveloppe JSON uniforme et des codes d’erreur stables (E_DEVICE_OFFLINE, E_CONFIRM_DECLINED) avec porte de confirmation humaine avant toute action destructive.',
        'Et dans LotusDate, aucune dépendance à un serveur central : l’état éphémère vit en RAM et la découverte passe par geohash sur DHT.'
      ],
      blocks: [
        { type: 'title', text: 'Amorti & P2P' },
        { type: 'photo', src: 'art/p2.jpg', alt: 'Architecture moderne Oran' },
        { type: 'fact', text: '480 ms' },
        { type: 'topic', label: 'Essayer', to: 'skate' },
        { type: 'code', text: 'exp(−d × t)' },
        { type: 'topic', label: 'Note 01', to: 'notes' },
        { type: 'fact', text: '02 / 02' },
        { type: 'topic', label: 'Projets', to: 'work' },
        { type: 'wave', f: 5 }
      ]
    },

    github: {
      article: [
        'Dépôts open-source et applications actives sur github.com/Connacri — 58 dépôts publics, actif depuis décembre 2021.',
        'Parmi mes projets récemment mis à jour : Pulseclub (multi-clubs PWA), LotusDate (P2P Rust), android-cli-agent (CLI ADB), Appointment, Sound-Drop et CCTV-Autorisation.',
        'Les liens ci-contre interrogent l’API publique GitHub en direct et basculent automatiquement sur ma sélection phare si la limite d’appels est atteinte.'
      ],
      blocks: [
        { type: 'title', text: 'GitHub' },
        { type: 'external', label: 'LotusDate', href: 'https://github.com/Connacri/LotusDate' },
        { type: 'external', label: 'MultiProjects', href: 'https://github.com/Connacri/MultiProjects' },
        { type: 'external', label: 'android-cli-agent', href: 'https://github.com/Connacri/android-cli-agent' },
        { type: 'topic', label: 'Ma stack', to: 'stack' },
        { type: 'topic', label: 'Projets clés', to: 'work' },
        { type: 'fact', text: '58 dépôts' },
        { type: 'photo', src: 'art/avatar.png', alt: 'Ramzi Guedouar' },
        { type: 'fact', text: 'Oran, DZ' }
      ],
      configured: {
        article: [
          'Mes dépôts publics mis à jour le plus récemment sur github.com/Connacri (58 dépôts publics · 51 projets propres · 8 abonnés).',
          'Chaque carte ouvre directement le code source sur GitHub. Explorez aussi Projets clés pour accéder aux applications déployées sur GitHub Pages et Firebase.',
          'Stack dominante : Dart / Flutter, TypeScript (React 19, Vite, PWA), Rust (Tauri v2, libp2p, ADB CLI), Firebase Firestore, Supabase et ObjectBox.'
        ],
        blocks: [
          { type: 'title', text: 'GitHub' },
          { type: 'repos' },
          { type: 'wave', f: 5 },
          { type: 'topic', label: 'Ma stack', to: 'stack' },
          { type: 'topic', label: 'Projets clés', to: 'work' },
          { type: 'topic', label: 'Contact', to: 'hello' },
          { type: 'fact', text: '58 dépôts' },
          { type: 'photo', src: 'art/avatar.png', alt: 'Ramzi Guedouar' },
          { type: 'fact', text: 'Oran, DZ' }
        ]
      }
    },

    years: {
      article: [
        'Dix-huit ans à la croisée des systèmes électroniques, des télécoms et du logiciel métier à Oran.',
        '2013–26 · Fondateur & Gérant — Forslog SARL|Ingénierie Cybernétique et Technologies Avancées (Oran). Agréé Ministère de l’Intérieur Type 1 (avril 2016) : CCTV IP/HD, contrôle d’accès, serrures hôtelières RFID, PABX/IPBX, visiophones et développement Flutter/Dart, Windows & Web.',
        '2008–11 · Spécialiste Web, CCTV IP & Contrôle d’Accès — ECRN|Développement d’applications web internes, supervision CCTV IP, contrôle d’accès (badges, biométrie, portiques) et administration réseau à Oran.',
        '2021–26 · Open source & apps produit|58 dépôts publics sur GitHub (@Connacri), applications publiées sur Google Play Store (1K+ téléchargements, 4,5★) et outils web déployés en continu.'
      ],
      blocks: [
        { type: 'title', text: '08—26' },
        { type: 'photo', src: 'art/avatar.png', alt: 'Ramzi Guedouar' },
        { type: 'fact', text: 'Forslog SARL' },
        { type: 'topic', label: 'Projets clés', to: 'work' },
        { type: 'photo', src: 'art/p2.jpg', alt: 'Oran' },
        { type: 'topic', label: 'Me contacter', to: 'hello' },
        { type: 'fact', text: 'Oran, Algérie' },
        { type: 'topic', label: 'Ma stack', to: 'stack' },
        { type: 'wave', f: 5 }
      ]
    },

    off: {
      article: [
        'Loin de l’éditeur de code, mes projets prennent racine dans l’équipement concret et les réalités locales algériennes.',
        'Sécurité & CCTV|Conception, importation, installation et maintenance de systèmes CCTV IP/HD, contrôle d’accès et serrures RFID pour hôtels et entreprises.',
        'Outils locaux utiles|jaradp (Journal Officiel Algérie), CCTV-Autorisation (dossier réglementaire DRAG en arabe pour les 69 wilayas) et CargoLink (mise en relation micro-importation).',
        'Exploration système|Expérimentations sur ESP8266/NodeMCU (OS-Access-Control), automatisation Android via ADB (android-cli-agent) et réseaux P2P chiffrés.'
      ],
      blocks: [
        { type: 'title', text: 'Terrain' },
        { type: 'photo', src: 'art/p3.jpg', alt: 'Câble télécom orange' },
        { type: 'fact', text: '69 wilayas' },
        { type: 'topic', label: 'CCTV-DRAG', to: 'work' },
        { type: 'wave', f: 5 },
        { type: 'topic', label: 'À propos', to: 'about' },
        { type: 'photo', src: 'art/p1.jpg', alt: 'Synthétiseur portable' },
        { type: 'fact', text: 'RFID & IPBX' },
        { type: 'photo', src: 'art/avatar.png', alt: 'Ramzi Guedouar' }
      ]
    },

    hello: {
      article: [
        'Parlez-moi de votre projet : application mobile Flutter, outil métier POS/hospitalier, plateforme web PWA ou système sécurité & télécoms.',
        'Précisez les plateformes visées (Android, Windows, Web), vos contraintes hors ligne ou matérielles et l’échéance souhaitée.',
        'Basé à Bir El Djir, Oran (Algérie) — disponible via Forslog SARL pour des prototypes ciblés comme pour des développements complets.',
        'E-mail direct : ramzi.guedouar@gmail.com · GitHub : github.com/Connacri · CV : connacri.github.io/CV.'
      ],
      blocks: [
        { type: 'title', text: 'Contact' },
        { type: 'field', kind: 'email' },
        { type: 'field', kind: 'message' },
        { type: 'submit' },
        { type: 'status' },
        { type: 'external', label: 'Voir le CV', href: 'https://connacri.github.io/CV' },
        { type: 'fact', text: 'Oran, Algérie' },
        { type: 'photo', src: 'art/avatar.png', alt: 'Ramzi Guedouar' },
        { type: 'wave', f: 5 }
      ]
    }
  }
};
