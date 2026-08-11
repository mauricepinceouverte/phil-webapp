import type { QuizChapter } from '@/lib/quiz-types';

export const SGS_CHAPTERS: QuizChapter[] = [
  {
    "id": "ch1",
    "num": "1",
    "title": "Politique de sécurité et organisation",
    "range": "§1.1–1.7",
    "accent": "#4FD1C5",
    "questions": [
      {
        "ref": "§1.1",
        "q": "Qui détient la responsabilité finale de toutes les questions relatives à la sécurité ?",
        "options": [
          "Le Directeur Sécurité des Vols et Conformité",
          "Le dirigeant responsable",
          "Le Responsable Désigné Opérations de Vol (RDOV)",
          "La DSAC"
        ],
        "correct": 1,
        "exp": "« Le dirigeant responsable a la responsabilité finale de toutes les questions relatives à la sécurité. » Il définit la politique de sécurité qu'il s'engage à respecter."
      },
      {
        "ref": "§1.1",
        "q": "L'engagement du dirigeant responsable porte notamment sur :",
        "options": [
          "La mise en place d'un environnement de travail non punitif",
          "La définition des programmes de formation PNT",
          "La rédaction du Manuel de crise",
          "La validation des ASR"
        ],
        "correct": 0,
        "exp": "L'engagement porte sur l'environnement non punitif, les chaînes de responsabilité sécurité, les ressources humaines/financières, et la conformité à la législation."
      },
      {
        "ref": "§1.1",
        "q": "À quelle occasion l'engagement du dirigeant responsable est-il passé en revue ?",
        "options": [
          "À chaque audit DSAC",
          "À chaque revue mensuelle SGS",
          "À chaque revue de Direction Qualité/Sécurité",
          "Uniquement lors d'un changement de dirigeant"
        ],
        "correct": 2,
        "exp": "« Il est passé en revue à chaque revue de Direction Qualité/Sécurité. »"
      },
      {
        "ref": "§1.2",
        "q": "Le plan d'action stratégique du PSE couvre une période de :",
        "options": [
          "1 an",
          "3 ans",
          "5 ans, avec mise à jour annuelle",
          "10 ans, avec mise à jour tous les 5 ans"
        ],
        "correct": 2,
        "exp": "« Ce plan d'action stratégique couvre une période de 5 ans à compter de sa signature, et fait l'objet d'une version remise à jour tous les ans. »"
      },
      {
        "ref": "§1.2",
        "q": "Quel est le rôle de la compagnie vis-à-vis du PSE ?",
        "options": [
          "Elle le rédige pour le compte de la DSAC",
          "Elle en prend connaissance, intègre les éléments pertinents et contribue à sa réactualisation",
          "Elle est uniquement destinataire du rapport annuel",
          "Elle n'a aucune obligation, le PSE ne concernant que les autorités"
        ],
        "correct": 1,
        "exp": "La compagnie prend connaissance du PSE, en tient compte, et apporte sa contribution à sa réactualisation."
      },
      {
        "ref": "§1.3.2-1.3.3",
        "q": "Dans le Manuel SGS, quel est le « carburant » principal du SGS ?",
        "options": [
          "Les audits de conformité",
          "Les remontées d'information",
          "Les données FDM",
          "Les revues de direction"
        ],
        "correct": 1,
        "exp": "Les remontées d'information sont qualifiées de « carburant » principal du SGS ; elles identifient dangers, menaces et erreurs."
      },
      {
        "ref": "§1.3.2",
        "q": "Laquelle fait partie des 8 principes de sécurité applicables à tous les collaborateurs ?",
        "options": [
          "Dans le doute, privilégier la ponctualité",
          "Ne signaler que les événements majeurs",
          "Exprimer le moindre doute",
          "Déléguer sa responsabilité individuelle à sa hiérarchie"
        ],
        "correct": 2,
        "exp": "Parmi les 8 principes : exprimer le moindre doute, dans le doute privilégier la sécurité, juste responsabilité individuelle, transparence..."
      },
      {
        "ref": "§1.3.4",
        "q": "Selon la Culture Juste, une erreur (acte involontaire) est d'abord considérée comme :",
        "options": [
          "Une faute professionnelle",
          "Une opportunité d'améliorer le SGS",
          "Un motif de sanction systématique",
          "Un événement à traiter exclusivement par la DSAC"
        ],
        "correct": 1,
        "exp": "« Une erreur est d'abord vue comme une opportunité d'améliorer le SGS. »"
      },
      {
        "ref": "§1.3.4",
        "q": "L'auteur d'une erreur ou déviation révélée de manière spontanée est :",
        "options": [
          "Protégé de toute sanction disciplinaire",
          "Sanctionné de façon proportionnée",
          "Systématiquement convoqué au Conseil Sécurité des Vols",
          "Exclu du programme de soutien pilotes"
        ],
        "correct": 0,
        "exp": "« L'auteur d'une erreur/déviation révélée de manière spontanée est protégé de toute sanction disciplinaire. »"
      },
      {
        "ref": "§1.3.4",
        "q": "Qu'est-ce qui n'entre PAS dans le champ du droit à l'erreur ?",
        "options": [
          "Une erreur de saisie signalée spontanément",
          "Un oubli involontaire notifié par ASR",
          "Une violation (acte volontaire) ou une erreur répétée",
          "Une erreur commise par un sous-traitant"
        ],
        "correct": 2,
        "exp": "« Une violation (acte volontaire) ou une erreur répétée n'entre pas dans le champ du droit à l'erreur. »"
      },
      {
        "ref": "§1.3.5",
        "q": "Le programme de support des pilotes s'appuie sur deux entités :",
        "options": [
          "GAIN et CIRP",
          "SAG et RMS",
          "CAE et CAS",
          "FDM et FDA"
        ],
        "correct": 0,
        "exp": "Le programme s'appuie sur le CIRP (Critical Incident Response Programme) et le GAIN (Gestion Accompagnement Individuel Des Navigants)."
      },
      {
        "ref": "§1.3.5",
        "q": "Quel est l'objectif global du programme de support des pilotes ?",
        "options": [
          "Contrôler l'aptitude médicale des équipages",
          "Offrir un espace confidentiel et un climat de confiance pour identifier et résoudre une difficulté affectant la capacité à voler",
          "Évaluer la performance technique en simulateur",
          "Gérer les sanctions disciplinaires des navigants"
        ],
        "correct": 1,
        "exp": "Programme proactif et non punitif visant un espace confidentiel de confiance pour les pilotes."
      },
      {
        "ref": "§1.4.1.1",
        "q": "Quelle est la différence entre un sous-traitant et un tiers ?",
        "options": [
          "Le sous-traitant réalise une tâche sous contrat pour la compagnie ; le tiers travaille sur la plate-forme avec un impact possible sur l'activité",
          "Le sous-traitant est étranger, le tiers est français",
          "Le tiers est audité, le sous-traitant ne l'est pas",
          "Il n'y a aucune différence réglementaire"
        ],
        "correct": 0,
        "exp": "Sous-traitant = contrat pour une tâche (handling, dégivrage...) ; tiers = activité impactante sans contrat direct (exploitant d'aérodrome...)."
      },
      {
        "ref": "§1.4.1.1",
        "q": "Concernant les activités sous-traitées, la compagnie :",
        "options": [
          "Transfère intégralement sa responsabilité au sous-traitant",
          "Reste responsable des tâches sous-traitées et les intègre à son SGS",
          "N'a d'obligation que si le sous-traitant n'a pas de SGS",
          "Se limite à un contrôle documentaire annuel"
        ],
        "correct": 1,
        "exp": "« La compagnie reste responsable des tâches qu'elle sous-traite, ainsi, elle intègre les activités sous-traitées à son SGS. »"
      },
      {
        "ref": "§1.4.1.3.1",
        "q": "Les exploitants d'aérodrome français certifiés doivent mettre en place un SGS conformément à :",
        "options": [
          "L'arrêté du 30 novembre 2006",
          "Le règlement (CE) n° 2096/2005",
          "L'ORO.AOC.135",
          "Le règlement EU 1178/2011"
        ],
        "correct": 0,
        "exp": "L'arrêté du 30 novembre 2006 (art. 17) impose un SGS coordonné avec les tiers intervenant sur l'aéroport."
      },
      {
        "ref": "§1.4.1.3.3",
        "q": "La coordination entre le SGS de la compagnie et ceux des aéroports/navigation aérienne porte notamment sur :",
        "options": [
          "La tarification des redevances aéroportuaires",
          "La notification/analyse des événements, la gestion des risques et des changements aux interfaces",
          "Le recrutement des personnels d'escale",
          "La programmation des vols"
        ],
        "correct": 1,
        "exp": "Coordination sur notification/analyse d'événements, gestion des risques et gestion des changements aux interfaces d'activités."
      },
      {
        "ref": "§1.5.1.1",
        "q": "Qui est désigné Cadre Responsable au sens réglementaire dans la compagnie ?",
        "options": [
          "Le Directeur Sécurité des Vols et Conformité",
          "Le Responsable Gestion des Risques",
          "Le DGA Exploitation, également Président Directeur Général",
          "Le Responsable Désigné Opérations de Vol"
        ],
        "correct": 2,
        "exp": "« La Direction Exploitation est placée sous l'autorité du DGA Exploitation, désigné comme le Cadre Responsable... également le président directeur général. »"
      },
      {
        "ref": "§1.5.1.2",
        "q": "Conformément à quelle exigence réglementaire la compagnie nomme-t-elle des Responsables Désignés ?",
        "options": [
          "ORO.GEN.200",
          "ORO.AOC.135",
          "ORO.AOC.130",
          "Part-CAMO"
        ],
        "correct": 1,
        "exp": "« Conformément à l'ORO.AOC.135, la compagnie nomme des personnes chargées de la gestion et de la supervision » des domaines réglementés."
      },
      {
        "ref": "§1.5.1.2",
        "q": "Lequel ne fait PAS l'objet d'un Responsable Désigné cité au §1.5.1.2 ?",
        "options": [
          "Opérations de vol (RDOV)",
          "Formation des équipages (RDFE)",
          "Maintien de la navigabilité (RDMN)",
          "Gestion de crise (RDGC)"
        ],
        "correct": 3,
        "exp": "Les RD nommés : RDOV, RDFE, RDOS, RDMN, RE. La gestion de crise relève du Manuel de crise (§1.8), pas d'un RD."
      },
      {
        "ref": "§1.5.1.2",
        "q": "Parmi les responsabilités SGS des cadres d'exploitation figure :",
        "options": [
          "La validation du budget de la DSVC",
          "L'identification des causes racines des non-conformités détectées, en qualité comme en sécurité",
          "La présidence du SAG",
          "La signature du CTA"
        ],
        "correct": 1,
        "exp": "Les cadres d'exploitation doivent identifier les causes racines des non-conformités, en qualité comme en sécurité."
      },
      {
        "ref": "§1.6.1.1",
        "q": "Qui est le Responsable Sécurité (RS) de la compagnie ?",
        "options": [
          "Le Cadre Responsable",
          "Le Directeur Sécurité des Vols et Conformité",
          "Le Responsable Gestion des Risques",
          "Le Directeur adjoint sécurité des vols"
        ],
        "correct": 1,
        "exp": "« Le Responsable Sécurité est le Directeur Sécurité des vols et Conformité. » C'est la fonction réglementaire de Safety Manager."
      },
      {
        "ref": "§1.6.1.1",
        "q": "Quelle caractéristique définit la position du Responsable Sécurité dans l'organisation ?",
        "options": [
          "Il est rattaché à la Direction des Opérations Aériennes",
          "Il occupe une fonction indépendante et reporte directement au Cadre Responsable",
          "Il reporte au RDOV",
          "Il est placé sous l'autorité de la DSAC"
        ],
        "correct": 1,
        "exp": "« Il occupe une fonction indépendante et reporte directement au cadre responsable. »"
      },
      {
        "ref": "§1.6.1.2",
        "q": "Le pôle Sécurité des vols Opérations Aériennes est sous la responsabilité :",
        "options": [
          "D'un ingénieur SGS senior",
          "Du Directeur adjoint sécurité des vols, CDB en fonction, qui assure la suppléance du Directeur SVC",
          "Du Responsable Sécurité Maintenance",
          "Du RDFE"
        ],
        "correct": 1,
        "exp": "Le Directeur adjoint sécurité des vols, CDB en fonction, assure la suppléance du Directeur SVC notamment pour la fonction Responsable SGS."
      },
      {
        "ref": "§1.6.1.2",
        "q": "La gestion et l'analyse des paramètres de vol enregistrés (FDA) est définie par :",
        "options": [
          "ORO.AOC.130",
          "ORO.AOC.135",
          "ORO.GEN.200",
          "L'arrêté du 30 novembre 2006"
        ],
        "correct": 0,
        "exp": "« La gestion et l'analyse des paramètres de vol enregistrés (FDA) tel que défini en ORO.AOC.130. »"
      },
      {
        "ref": "§1.6.1.4",
        "q": "Parmi les responsabilités du Responsable Gestion des Risques figure :",
        "options": [
          "La gestion de l'équipe d'ingénieurs SGS Maintenance",
          "Le développement et déploiement de la cartographie des risques au sein des entités opérationnelles",
          "La rédaction du Manuel de crise",
          "La délivrance des licences PNT"
        ],
        "correct": 1,
        "exp": "Le Responsable Gestion des Risques développe et déploie la cartographie des risques ; il gère l'équipe SGS OPS (pas Maintenance)."
      },
      {
        "ref": "§1.6.3.1-1.6.3.2",
        "q": "Quelle est la fréquence des revues de direction annuelle et trimestrielles ?",
        "options": [
          "Annuelle : 1×/an ; trimestrielles : 4×/an",
          "Annuelle : 1×/an ; trimestrielles : 3×/an, celle du T4 remplacée par l'annuelle",
          "Annuelle : 2×/an ; trimestrielles : 3×/an",
          "Les deux sont semestrielles"
        ],
        "correct": 1,
        "exp": "Revue annuelle : 1×/an. Trimestrielle : 3×/an, celle du T4 étant remplacée par la revue annuelle."
      },
      {
        "ref": "§1.6.3.2",
        "q": "Que formalise la revue de direction trimestrielle et la diffusion de son compte rendu ?",
        "options": [
          "La clôture des audits DSAC",
          "L'acceptation du risque identifié, dans le processus de maîtrise des risques",
          "La validation du budget annuel de la DSVC",
          "La nomination des Responsables Désignés"
        ],
        "correct": 1,
        "exp": "La tenue et diffusion du compte rendu formalisent l'acceptation du risque identifié (cf. §2.6.4.1)."
      },
      {
        "ref": "§1.6.3.5",
        "q": "Le SAG, communément appelé « RMS » :",
        "options": [
          "Se tient tous les mois, présidé par le Cadre Responsable",
          "Se tient toutes les deux semaines, présidé par le responsable gestion des risques",
          "Se tient chaque trimestre sous présidence DSAC",
          "Se tient chaque semaine sous présidence du RDOV"
        ],
        "correct": 1,
        "exp": "Le SAG/RMS se tient toutes les deux semaines et est présidé par le responsable gestion des risques (ou son représentant)."
      },
      {
        "ref": "§1.6.3.5",
        "q": "Dans la RMS Flight Ops, en cas d'absence de consensus lors de l'analyse événementielle (CAE) :",
        "options": [
          "Le sujet est automatiquement transmis à la DSAC",
          "L'événement est clôturé sans décision",
          "L'arbitrage revient au président de la RMS, mentionné au compte rendu",
          "Les organisations syndicales tranchent"
        ],
        "correct": 2,
        "exp": "« En l'absence de consensus, l'arbitrage revient au président de la RMS (représentant de la Gestion des Risques). Ce fait est mentionné au compte rendu. »"
      },
      {
        "ref": "§1.7.2.1",
        "q": "Dans quel outil l'ensemble des événements de sécurité est-il enregistré ?",
        "options": [
          "Une base de sécurité unique : iQSMS",
          "La GED documentaire Vistair",
          "Le registre papier du bureau sécurité",
          "Le portail E5X de la DSAC"
        ],
        "correct": 0,
        "exp": "« L'ensemble des évènements de sécurité est enregistré dans une base de sécurité unique (iQSMS). »"
      }
    ]
  },
  {
    "id": "ch2",
    "num": "2",
    "title": "Gestion des risques",
    "range": "§2.1–2.6",
    "accent": "#F5A623",
    "questions": [
      {
        "ref": "§2.1",
        "q": "Selon le Manuel SGS, une compagnie qui rend ses opérations « résistantes » aux erreurs humaines et défaillances techniques est qualifiée de :",
        "options": [
          "Conforme",
          "Résiliente",
          "Proactive",
          "Auditée"
        ],
        "correct": 1,
        "exp": "« On dit alors qu'elle maîtrise sa sécurité, qu'elle est \"résiliente\". »"
      },
      {
        "ref": "§2.1",
        "q": "Quels sont les trois piliers essentiels de la gestion du risque ?",
        "options": [
          "Notification, analyse, sanction",
          "Identification des dangers, évaluation des risques, contrôle des risques",
          "Formation, communication, audit",
          "Prévention, détection, réparation"
        ],
        "correct": 1,
        "exp": "Les trois piliers : identification des dangers, évaluation des risques associés, contrôle des risques (acceptabilité)."
      },
      {
        "ref": "§2.1.1",
        "q": "Le périmètre de la démarche de gestion des risques s'appuie sur la définition de l'accident aérien de :",
        "options": [
          "L'ORO.GEN.200",
          "L'Annexe 13 de l'OACI",
          "Le règlement (UE) 376/2014",
          "L'arrêté du 30 novembre 2006"
        ],
        "correct": 1,
        "exp": "« La démarche de gestion des risques est délimitée par la définition de l'accident aérien de l'Annexe 13 de l'OACI. »"
      },
      {
        "ref": "§2.1.2",
        "q": "Qui a la charge de l'harmonisation du modèle de sécurité, de la cartographie des risques et de la méthode d'évaluation de risque ?",
        "options": [
          "Le Cadre Responsable",
          "La Direction Sécurité des vols et Conformité",
          "Le Safety Action Group",
          "La DSAC"
        ],
        "correct": 1,
        "exp": "La DSVC a la charge de la cohérence et de l'harmonisation de ces éléments, ensuite partagés avec le SAG."
      },
      {
        "ref": "§2.1.3.1",
        "q": "Quel principe de gestion des risques permet de traiter les écarts détectés par le suivi quotidien des opérations ?",
        "options": [
          "Le principe prédictif",
          "Le principe proactif",
          "Le principe réactif",
          "Le principe correctif"
        ],
        "correct": 2,
        "exp": "Le principe réactif : le suivi quotidien révèle des écarts auxquels la compagnie réagit pour assurer un niveau de sécurité acceptable."
      },
      {
        "ref": "§2.1.3.2",
        "q": "Quel principe vise à révéler l'impact des menaces et défaillances systémiques en évaluant le risque d'un scénario d'accident ?",
        "options": [
          "Le principe réactif",
          "Le principe proactif",
          "Le principe prédictif",
          "Le principe correctif"
        ],
        "correct": 1,
        "exp": "L'approche proactive évalue le risque d'un scénario d'accident à partir d'enquêtes, d'événements significatifs ou de dérives d'indicateurs."
      },
      {
        "ref": "§2.1.3.3",
        "q": "Quel principe est associé à la gestion des changements ?",
        "options": [
          "Le principe réactif",
          "Le principe proactif",
          "Le principe prédictif",
          "Le principe systémique"
        ],
        "correct": 2,
        "exp": "L'approche prédictive permet d'évaluer le risque dans le changement et de proposer les actions préventives nécessaires."
      },
      {
        "ref": "§2.3",
        "q": "Quel modèle de risque la compagnie a-t-elle choisi ?",
        "options": [
          "Le modèle SHELL",
          "Le modèle Bowtie (nœud papillon)",
          "Le modèle ISSO",
          "La matrice ERC"
        ],
        "correct": 1,
        "exp": "« La compagnie a choisi le modèle de risque du bowtie (nœud papillon). »"
      },
      {
        "ref": "§2.3.1.1",
        "q": "Dans le modèle Bowtie, comment est défini l'Évènement Indésirable (« Top Event ») ?",
        "options": [
          "Un accident avéré avec dommages corporels",
          "Un état caractérisé par la défaillance de toutes les barrières de maîtrise associées",
          "Une menace externe non maîtrisée",
          "Un signal faible enregistré dans iQSMS"
        ],
        "correct": 1,
        "exp": "Le Top Event représente la « perte de maîtrise » d'une fonction de sécurité, point intermédiaire avant la séquence accidentelle."
      },
      {
        "ref": "§2.3.1.2",
        "q": "Quels sont les deux types de barrières identifiés dans le modèle Bowtie ?",
        "options": [
          "Barrières internes et externes",
          "Barrières de Maîtrise (Élimination/Prévention) et de Récupération (Contrôle/Mitigation)",
          "Barrières humaines et techniques",
          "Barrières réactives et proactives"
        ],
        "correct": 1,
        "exp": "Barrières de Maîtrise = prévenir l'occurrence ; Barrières de Récupération = prévenir l'accident ou limiter sa gravité après l'événement."
      },
      {
        "ref": "§2.3.1.3",
        "q": "Que représente une « Menace » dans le modèle Bowtie ?",
        "options": [
          "Un accident déjà survenu",
          "Un état réel ou potentiel qui affecte au moins une des barrières existantes",
          "Une non-conformité détectée en audit",
          "Un indicateur de gravité de l'accident"
        ],
        "correct": 1,
        "exp": "La menace est un état réel ou potentiel affectant une barrière (de maîtrise ou de récupération) ou pouvant déclencher un scénario d'accident."
      },
      {
        "ref": "§2.3.1.3",
        "q": "Le Top Event doit-il être considéré comme un indicateur de gravité ?",
        "options": [
          "Oui, toujours",
          "Non : des Top Events peuvent être connectés à des accidents de gravité différente",
          "Oui, uniquement pour les événements catastrophiques",
          "Cela dépend du type d'avion"
        ],
        "correct": 1,
        "exp": "« Dès lors, le Top Event ne doit pas être considéré comme un indicateur de gravité. »"
      },
      {
        "ref": "§2.3.2",
        "q": "La cartographie du modèle de risque de la compagnie comporte environ :",
        "options": [
          "10 évènements indésirables et 50 menaces",
          "51 évènements indésirables, environ 220 menaces et une soixantaine de conséquences",
          "100 évènements indésirables et 500 menaces",
          "5 familles d'accidents uniquement"
        ],
        "correct": 1,
        "exp": "« La cartographie du modèle de risque de la compagnie comporte ainsi : 51 évènements indésirables, environ 220 menaces et une soixantaine de conséquences. »"
      },
      {
        "ref": "§2.4",
        "q": "Comment le Manuel SGS définit-il un « danger » ?",
        "options": [
          "Un accident en cours de développement",
          "Une « énergie » potentielle qui reste à l'état latent tant qu'un élément déclencheur n'est pas effectif",
          "Une non-conformité réglementaire",
          "Un événement enregistré dans iQSMS"
        ],
        "correct": 1,
        "exp": "Le danger reste latent jusqu'à ce qu'une menace (élément déclencheur) le fasse « s'exprimer » (exemple de la piste courte)."
      },
      {
        "ref": "§2.4.3",
        "q": "Quelles méthodes reconnues permettent d'analyser les menaces et erreurs ou de passer en revue les éléments en interaction avec l'opérateur humain ?",
        "options": [
          "Bowtie et ERC",
          "TEM et SHELL",
          "SIRA et EDR",
          "GAIN et CIRP"
        ],
        "correct": 1,
        "exp": "TEM (Threat and Error Management) et SHELL sont des méthodes reconnues, complémentaires, utilisées dans l'analyse des événements."
      },
      {
        "ref": "§2.4.4",
        "q": "Que signifie l'acronyme du modèle ISSO ?",
        "options": [
          "Individu, Situation de Travail, Supervision et Organisation",
          "Incident, Sécurité, Sûreté, Organisation",
          "Investigation, Suivi, Solution, Objectif",
          "Individu, Sécurité, Système, Opération"
        ],
        "correct": 0,
        "exp": "ISSO = Individu, Situation de Travail, Supervision et Organisation : modèle d'analyse des facteurs organisationnels et humains."
      },
      {
        "ref": "§2.4.5",
        "q": "Le risque lié à la fatigue est géré par :",
        "options": [
          "Le modèle Bowtie",
          "Un Système de Gestion du Risque Fatigue (SGRF), objet d'un manuel SGS-RF spécifique",
          "La matrice ERC",
          "La revue mensuelle FDM uniquement"
        ],
        "correct": 1,
        "exp": "Le SGRF vise à suivre en continu le risque fatigue et à le maintenir aussi faible que raisonnablement possible ; il fait l'objet d'un manuel SGS-RF dédié."
      },
      {
        "ref": "§2.5.1",
        "q": "Quels sont les deux types de rapports mis en place dans le système de collecte ?",
        "options": [
          "Internes et externes",
          "Réglementaires/obligatoires et spontanés (volontaires)",
          "Écrits et oraux",
          "PNT et PNC uniquement"
        ],
        "correct": 1,
        "exp": "Le système distingue les rapports réglementaires et obligatoires des rapports spontanés sur tout évènement jugé pertinent."
      },
      {
        "ref": "§2.5.1",
        "q": "Quel type de rapport correspond au reporting sécurité obligatoire pour le PNT ?",
        "options": [
          "CSR",
          "MSR",
          "ASR",
          "GSR"
        ],
        "correct": 2,
        "exp": "PNT : ASR (obligatoire et spontané), régi par la PR-QSV-A07 – Système de reporting sécurité PNT."
      },
      {
        "ref": "§2.5.2.1",
        "q": "Dans quelle base chaque évènement est-il enregistré puis classé selon la cartographie des risques ?",
        "options": [
          "SharePoint DSVC",
          "iQSMS",
          "GED documentaire",
          "Base ERC"
        ],
        "correct": 1,
        "exp": "« Chaque évènement est enregistré dans une base de sécurité (iQSMS) puis classé par domaine opérationnel selon la cartographie des risques. »"
      },
      {
        "ref": "§2.5.2.2",
        "q": "Quel outil est utilisé pour l'évaluation du risque d'un évènement individuel ?",
        "options": [
          "La matrice SIRA",
          "La matrice ERC (Event Risk Classification)",
          "Le modèle Bowtie",
          "Le modèle ISSO"
        ],
        "correct": 1,
        "exp": "L'évaluation du risque de l'évènement utilise la matrice ERC ; la matrice SIRA sert pour les sujets de sécurité systémiques (§2.6.1.2)."
      },
      {
        "ref": "§2.5.2.3",
        "q": "En cas d'accident ou d'incident grave, un contact immédiat est établi avec :",
        "options": [
          "La permanence du BEA et la DSAC",
          "L'OSAC uniquement",
          "Le COMEX exclusivement",
          "Le Ministère des Transports"
        ],
        "correct": 0,
        "exp": "Contact immédiat avec la permanence du BEA et la DSAC, directement par la Direction Qualité/Sécurité ou via la cellule de crise."
      },
      {
        "ref": "§2.5.2.3.1",
        "q": "Un évènement classé « High Risk » selon la matrice ERC implique notamment :",
        "options": [
          "Un simple enregistrement en base de données",
          "Une notification à la DSAC et au BEA sous 72h et l'ouverture possible d'une enquête interne",
          "Un traitement différé sous 3 mois",
          "Aucune action si le risque reste isolé"
        ],
        "correct": 1,
        "exp": "High Risk : investigations immédiates, notification au RD et au DR, information DSAC/BEA sous 72h, passage en SAG, plan d'actions ASAP."
      },
      {
        "ref": "§2.5.2.4",
        "q": "Quel est l'objectif d'une enquête interne selon le Manuel SGS ?",
        "options": [
          "Établir des fautes et évaluer les responsabilités individuelles",
          "Tirer le maximum d'enseignements de l'évènement pour prévenir de futurs incidents ou accidents",
          "Sanctionner les acteurs impliqués",
          "Clore administrativement l'évènement dans iQSMS"
        ],
        "correct": 1,
        "exp": "« Le but d'une enquête n'est pas d'établir des \"fautes\" ou d'évaluer des responsabilités... cette tâche est du ressort du management. »"
      },
      {
        "ref": "§2.5.2.4",
        "q": "Qui peut décider du lancement d'une enquête interne ?",
        "options": [
          "Uniquement le Cadre Responsable",
          "Le Directeur Sécurité des vols (ou à défaut le DGA SV), à la demande du CR, du Directeur Exploitation ou d'un RD",
          "Uniquement la DSAC",
          "Le Safety Action Group seul"
        ],
        "correct": 1,
        "exp": "La décision peut être prise à l'initiative du Directeur SV (ou DGA SV), à la demande du CR, du Directeur Exploitation ou d'un Responsable Désigné."
      },
      {
        "ref": "§2.6.1.1",
        "q": "Quelle matrice permet de différencier un risque acceptable d'un risque inacceptable pour l'entreprise ?",
        "options": [
          "La matrice ERC",
          "La matrice Probabilité / Gravité",
          "La matrice Bowtie",
          "La matrice TEM SHELL"
        ],
        "correct": 1,
        "exp": "Une matrice Probabilité/Gravité détermine le niveau de probabilité de l'accident et le niveau de gravité des conséquences."
      },
      {
        "ref": "§2.6.1.2",
        "q": "Quelle probabilité la compagnie s'est-elle fixée comme limite d'acceptabilité pour un scénario catastrophique ?",
        "options": [
          "10^-5",
          "10^-7",
          "10^-9",
          "10^-3"
        ],
        "correct": 2,
        "exp": "« La compagnie s'est fixé l'objectif d'une probabilité de 10^-9 comme limite d'acceptabilité pour chaque scénario. »"
      },
      {
        "ref": "§2.6.2.2",
        "q": "Une Étude de risque systémique (EDR-S) vise à :",
        "options": [
          "Évaluer le risque d'un sujet de sécurité dans des conditions particulières d'exploitation en présence de dangers bien identifiés",
          "Remplacer la matrice ERC",
          "Auditer un sous-traitant",
          "Former les personnels au SGS"
        ],
        "correct": 0,
        "exp": "L'EDR-S cible l'évaluation du risque d'un sujet de sécurité dans des conditions particulières, avec un périmètre précisément défini (dangers, scénarios, flotte, lieu, période...)."
      },
      {
        "ref": "§2.6.3.2",
        "q": "Une EDR-C (Étude de risque changement) est déclenchée dans le cadre de :",
        "options": [
          "Un accident déjà survenu",
          "Un projet de changement, pour maintenir un niveau de risque acceptable",
          "Une revue trimestrielle",
          "Un audit DSAC"
        ],
        "correct": 1,
        "exp": "L'EDR-C est une action prédictive qui s'assure du maintien d'un niveau de risque acceptable lors de tout changement (nouvelle ligne, nouvel appareil...)."
      },
      {
        "ref": "§2.6.4.1",
        "q": "Selon la matrice de maîtrise du risque, que signifie le niveau « STOP » ?",
        "options": [
          "Risque tolérable nécessitant une surveillance renforcée",
          "Risque inacceptable : la partie des opérations concernée doit être interrompue immédiatement",
          "Risque acceptable ne nécessitant pas d'action",
          "Risque à suivre sous 3 mois"
        ],
        "correct": 1,
        "exp": "STOP = niveau de risque inacceptable ; interruption immédiate, information du CR/RD/Directeur QS, plan d'actions immédiat, dérogation approuvée par le DR."
      }
    ]
  },
  {
    "id": "ch3",
    "num": "3",
    "title": "Assurance du maintien de la sécurité",
    "range": "§3.1–3.5",
    "accent": "#A78BFA",
    "questions": [
      {
        "ref": "§3",
        "q": "Quel est l'intitulé exact du chapitre 3 du Manuel SGS ?",
        "options": [
          "Assurance qualité des opérations",
          "Assurance du maintien de la sécurité",
          "Surveillance de la conformité",
          "Indicateurs et performance SGS"
        ],
        "correct": 1,
        "exp": "Le chapitre 3 s'intitule « Assurance du maintien de la sécurité »."
      },
      {
        "ref": "§3.1",
        "q": "Quelles sont les deux catégories d'indicateurs produits par le SGS ?",
        "options": [
          "Indicateurs internes et externes",
          "Indicateurs de maîtrise de la sécurité (conformité) et indicateurs de performance de sécurité",
          "Indicateurs réactifs et prédictifs",
          "Indicateurs quantitatifs et qualitatifs"
        ],
        "correct": 1,
        "exp": "Les indicateurs produits sont des indicateurs de maîtrise de la sécurité (comme les indicateurs de conformité) et des indicateurs de performance de sécurité."
      },
      {
        "ref": "§3.1",
        "q": "Qui valide la définition et le format des indicateurs, proposés par les directions concernées ?",
        "options": [
          "La DSAC",
          "Le Dirigeant Responsable en coordination avec les Responsables Désignés, en Revue de Direction Annuelle",
          "Le Safety Action Group seul",
          "Le Bureau Sécurité uniquement"
        ],
        "correct": 1,
        "exp": "Les indicateurs sont proposés par les directions concernées puis validés en Revue de Direction Annuelle par le Dirigeant Responsable en coordination avec les RD des entités opérationnelles."
      },
      {
        "ref": "§3.1",
        "q": "Sur quoi s'appuie la construction de plusieurs indicateurs de sécurité ?",
        "options": [
          "La gestion des évènements remontés en SAG",
          "Les entretiens annuels individuels",
          "Les audits DSAC uniquement",
          "Le Manuel de crise"
        ],
        "correct": 0,
        "exp": "« La gestion des évènements remontés en SAG permet la construction de plusieurs indicateurs. »"
      },
      {
        "ref": "§3.1",
        "q": "À quelle fréquence l'indicateur « Suivi des Top Event par famille » est-il suivi ?",
        "options": [
          "Hebdomadairement",
          "Mensuellement",
          "Trimestriellement",
          "Annuellement"
        ],
        "correct": 1,
        "exp": "« Cet indicateur est suivi mensuellement. »"
      },
      {
        "ref": "§3.1",
        "q": "Combien de tendances de risques cet indicateur permet-il d'identifier ?",
        "options": [
          "5",
          "6",
          "8",
          "12"
        ],
        "correct": 2,
        "exp": "L'indicateur « Suivi des Top Event par famille » permet l'identification de 8 tendances par rapport aux risques."
      },
      {
        "ref": "§3.1",
        "q": "Laquelle de ces familles ne figure PAS parmi les 8 tendances de risques suivies ?",
        "options": [
          "CFIT",
          "Sortie de piste",
          "Panne moteur en croisière",
          "Collision sur piste"
        ],
        "correct": 2,
        "exp": "Les 8 tendances sont : CFIT, Perte de contrôle en vol, Collision en vol, Collision sur piste, Sortie de piste, Blessures et dommages en vol, Blessures et dommages au sol, Contact anormal avec la piste. « Panne moteur en croisière » n'en fait pas partie."
      },
      {
        "ref": "§3.1",
        "q": "Quels sont les deux indicateurs de suivi de la conformité mentionnés ?",
        "options": [
          "Le nombre d'ASR et de CSR",
          "Le nombre d'audits réalisés au regard des audits planifiés, et le nombre de non-conformités non closes hors délai",
          "Le taux d'ERC High Risk et Medium Risk",
          "Le nombre d'EDR-S et d'EDR-C"
        ],
        "correct": 1,
        "exp": "Pour le suivi de la conformité : nombre d'audits réalisés au regard des audits planifiés, et nombre de non-conformités non closes hors délai."
      },
      {
        "ref": "§3.1",
        "q": "Que mesure l'ORB (Operator Ratio Board) ?",
        "options": [
          "Le taux d'écarts suite aux contrôles SANA et SAFA",
          "Le taux de disponibilité des avions",
          "Le taux d'occupation des sièges",
          "Le nombre d'événements ERC High Risk"
        ],
        "correct": 0,
        "exp": "« Le taux d'écarts (ORB - Operator Ratio Board) suite aux contrôles SANA et SAFA » est un indicateur de conformité construit à partir de sources externes."
      },
      {
        "ref": "§3.1",
        "q": "Quel autre indicateur externe de conformité est mentionné, lié aux actes de surveillance de la DSAC ?",
        "options": [
          "Le nombre d'audits réalisés, d'écarts et remarques suite aux actes de surveillance de la DSAC",
          "Le taux de satisfaction client",
          "Le nombre de vols retardés pour raison technique",
          "Le taux de rotation du personnel navigant"
        ],
        "correct": 0,
        "exp": "Second indicateur externe : le nombre d'audits réalisés, d'écarts et remarques à la suite des actes de surveillance de la DSAC."
      },
      {
        "ref": "§3.2.1",
        "q": "Quel est le principe énoncé au §3.2.1 concernant les mesures de performance opérationnelle ?",
        "options": [
          "Elles servent uniquement à la communication externe",
          "Elles valident l'efficacité de la gestion des risques mise en œuvre",
          "Elles remplacent les audits qualité",
          "Elles sont réservées aux opérations aériennes"
        ],
        "correct": 1,
        "exp": "La compagnie met en place des mesures de performance opérationnelle en sécurité pour valider l'efficacité de la gestion des risques."
      },
      {
        "ref": "§3.2.1",
        "q": "Quelles sont les trois caractéristiques attendues des indicateurs de sécurité selon §3.2.1 ?",
        "options": [
          "Pertinents, suivis et partagés, réévalués périodiquement",
          "Chiffrés, publics, permanents",
          "Simples, automatisés, confidentiels",
          "Réglementaires, obligatoires, sanctionnables"
        ],
        "correct": 0,
        "exp": "Les indicateurs de sécurité doivent être pertinents, suivis et partagés au sein de l'exploitation, et réévalués périodiquement."
      },
      {
        "ref": "§3.2.1",
        "q": "Dans quel cadre les objectifs de sécurité associés aux indicateurs sont-ils identifiés ?",
        "options": [
          "La revue mensuelle SGS",
          "La revue de direction annuelle",
          "Le SAG bi-mensuel",
          "L'audit DSAC"
        ],
        "correct": 1,
        "exp": "« Ces indicateurs de sécurité répondent à des objectifs de sécurité qui sont identifiés dans le cadre de la revue de direction annuelle. »"
      },
      {
        "ref": "§3.2.1",
        "q": "Pourquoi les objectifs de sécurité sont-ils régulièrement réévalués et ajustés ?",
        "options": [
          "Pour réduire les coûts d'exploitation",
          "En fonction de l'évolution des menaces, des changements technologiques et des retours d'expérience",
          "Sur simple demande de la DSAC",
          "Uniquement lors d'un changement de dirigeant responsable"
        ],
        "correct": 1,
        "exp": "Cela assure une adaptation continue du SGS aux besoins de l'entreprise en matière de sécurité."
      },
      {
        "ref": "§3.2.2",
        "q": "Pour 2026, les indicateurs de sécurité de la compagnie sont répartis selon combien de domaines d'activité ?",
        "options": [
          "4",
          "5",
          "6",
          "8"
        ],
        "correct": 2,
        "exp": "Six domaines : Opérations SOL, Direction Contrôle des Opérations, Direction Engineering Flotte & Maintenance, Opérations aériennes Cabine, Opérations aériennes Cockpit, Direction Sécurité des vols & Conformité."
      },
      {
        "ref": "§3.2.2",
        "q": "Lequel de ces domaines ne fait PAS partie des indicateurs sécurité 2026 listés au §3.2.2 ?",
        "options": [
          "Opérations aériennes – Cockpit",
          "Direction Engineering, Flotte & Maintenance",
          "Direction Commerciale",
          "Direction Contrôle des Opérations"
        ],
        "correct": 2,
        "exp": "La « Direction Commerciale » ne figure pas parmi les six domaines listés."
      },
      {
        "ref": "§3.2.2",
        "q": "Quand des indicateurs complémentaires plus ciblés sont définis, où font-ils l'objet d'un suivi spécifique ?",
        "options": [
          "Lors de la revue de direction trimestrielle Sécurité/Conformité",
          "Lors du SAG bi-mensuel uniquement",
          "Dans le rapport annuel du BEA",
          "Lors de l'entretien annuel individuel"
        ],
        "correct": 0,
        "exp": "Les indicateurs complémentaires ciblés sont suivis lors de la revue de direction trimestrielle Sécurité/Conformité."
      },
      {
        "ref": "§3.2.3",
        "q": "Qui assure la diffusion des indicateurs de sécurité de la compagnie ?",
        "options": [
          "La DSAC",
          "Le bureau SGS, par mail aux membres du COMEX",
          "Chaque Responsable Désigné individuellement",
          "Le service communication"
        ],
        "correct": 1,
        "exp": "« La diffusion des indicateurs de sécurité de la compagnie est assurée par le bureau SGS et est faite par mail aux membres du COMEX. »"
      },
      {
        "ref": "§3.2.3",
        "q": "Parmi les publications diffusées, laquelle n'est PAS mentionnée au §3.2.3 ?",
        "options": [
          "Bulletin mensuel des indicateurs sécurité (IMS)",
          "Bulletin mensuel des indicateurs FDM",
          "Bulletin trimestriel DSVC",
          "Bulletin hebdomadaire de conformité"
        ],
        "correct": 3,
        "exp": "Les trois publications citées sont : Bulletin mensuel IMS, Bulletin mensuel FDM, Bulletin trimestriel DSVC. Il n'existe pas de « bulletin hebdomadaire de conformité »."
      },
      {
        "ref": "§3.3",
        "q": "Dans quelle procédure le processus de gestion du changement est-il décrit ?",
        "options": [
          "PR-QSV-A09",
          "PR-QQD-A19 – Gestion du changement",
          "PR-QQD-A06",
          "PR-QSV-A08"
        ],
        "correct": 1,
        "exp": "« Ce processus fait l'objet d'une gestion particulière décrite dans la procédure PR-QQD-A19 - Gestion du changement. »"
      },
      {
        "ref": "§3.3",
        "q": "Lors d'un changement, quel outil permet d'évaluer ce changement et de mettre en place des mesures d'accompagnement ?",
        "options": [
          "Une étude de risque - changement",
          "Un audit DSAC anticipé",
          "Une revue mensuelle FDM",
          "Le modèle ISSO"
        ],
        "correct": 0,
        "exp": "« Une étude de risque - changement permet d'évaluer ce changement et de mettre en place d'éventuelles mesures d'accompagnement. »"
      },
      {
        "ref": "§3.3",
        "q": "Qui a la responsabilité de lancer les études de sécurité en rapport avec un changement envisagé ?",
        "options": [
          "Le Cadre Responsable uniquement",
          "Chaque manager",
          "Le Responsable Gestion des Risques exclusivement",
          "La Direction Qualité/Sécurité seule"
        ],
        "correct": 1,
        "exp": "« Chaque manager a la responsabilité de lancer les études de sécurité en rapport avec le changement envisagé. »"
      },
      {
        "ref": "§3.3",
        "q": "De quel dispositif relèvent les changements subis lors de situations d'urgence ?",
        "options": [
          "Le dispositif de gestion de crise",
          "Le processus PR-QQD-A19 seul",
          "La revue de direction trimestrielle",
          "Le modèle Bowtie"
        ],
        "correct": 0,
        "exp": "« Les changements subis lors de situations d'urgence relèvent du dispositif de gestion de crise. »"
      },
      {
        "ref": "§3.4",
        "q": "Que mesure-t-on lors des revues SAG dans le cadre de l'évaluation de l'efficacité du SGS ?",
        "options": [
          "Le niveau de culture de sécurité, l'efficacité des actions correctives et le suivi par les RD de leurs sujets de sécurité",
          "Uniquement le budget de la DSVC",
          "Le taux de satisfaction des passagers",
          "Le nombre de sous-traitants audités"
        ],
        "correct": 0,
        "exp": "Les revues SAG permettent de mesurer le niveau de culture de sécurité, l'efficacité des actions correctives et le suivi par les RD de leurs sujets."
      },
      {
        "ref": "§3.4",
        "q": "Que vérifie-t-on lors des Revues de Direction Qualité/Sécurité annuelles ?",
        "options": [
          "Les objectifs et les performances du SGS",
          "Uniquement les budgets alloués",
          "Le taux de rotation du personnel",
          "Les contrats avec les sous-traitants"
        ],
        "correct": 0,
        "exp": "Les objectifs et les performances du SGS sont vérifiés en Revue de Direction Qualité/Sécurité annuelle (cf. PR-QQD-A06)."
      },
      {
        "ref": "§3.4",
        "q": "Comment le SGS est-il intégré dans le système d'assurance qualité de la compagnie ?",
        "options": [
          "Audit SGS comme thème d'audit à part entière, et exigences SGS intégrées localement dans chaque thème d'audit",
          "Le SGS n'est pas intégré au système qualité",
          "Uniquement via des audits externes DSAC",
          "Par un audit SGS annuel unique et isolé"
        ],
        "correct": 0,
        "exp": "Le SGS est intégré via un audit SGS à part entière dans le planning d'audit, et des exigences SGS intégrées localement dans chaque thème d'audit (Escale, PNT, CCO, etc.)."
      },
      {
        "ref": "§3.4",
        "q": "Que visent les sondages de sécurité mentionnés au §3.4 ?",
        "options": [
          "Identifier un échantillonnage, définir les alternatives possibles attendues et déterminer le niveau d'atteinte de ces alternatives sur une période donnée",
          "Remplacer les enquêtes internes",
          "Évaluer uniquement la satisfaction des équipages",
          "Contrôler les temps de vol des pilotes"
        ],
        "correct": 0,
        "exp": "Les sondages de sécurité identifient un échantillonnage, définissent les alternatives attendues et déterminent leur niveau d'atteinte sur une période donnée."
      },
      {
        "ref": "§3.4",
        "q": "Comment la performance des individus en termes de responsabilité de sécurité est-elle évaluée ?",
        "options": [
          "À travers les entretiens annuels individuels",
          "Uniquement par le nombre d'ASR déposés",
          "Par un examen théorique annuel",
          "Elle n'est pas évaluée individuellement"
        ],
        "correct": 0,
        "exp": "« La performance des individus en termes de responsabilité de sécurité est évaluée à travers les entretiens annuels individuels. »"
      },
      {
        "ref": "§3.5",
        "q": "Que formalise le §3.5 « Interface SMQ/SGS » ?",
        "options": [
          "L'interface entre le système qualité (SMQ) et le SGS, au travers d'un schéma",
          "La fusion du SMQ et du SGS en une seule direction",
          "Le remplacement du SMQ par le SGS",
          "Un nouvel indicateur de conformité"
        ],
        "correct": 0,
        "exp": "« L'interface entre le système qualité et le SGS est formalisé au travers du schéma ci-après. »"
      },
      {
        "ref": "§3.3",
        "q": "Quels changements sont couverts par le processus décrit au §3.3 ?",
        "options": [
          "Uniquement les changements de flotte",
          "Les changements d'organisation pouvant affecter la sécurité ou ne pas être conformes aux exigences réglementaires",
          "Uniquement les changements de sous-traitants",
          "Les changements de personnel navigant exclusivement"
        ],
        "correct": 1,
        "exp": "« Ces changements d'organisation peuvent affecter la sécurité ou ne pas être conformes aux exigences réglementaires. »"
      }
    ]
  },
  {
    "id": "ch4",
    "num": "4",
    "title": "Promotion de la sécurité",
    "range": "§4.1–4.3",
    "accent": "#34D399",
    "questions": [
      {
        "ref": "§4",
        "q": "Quel est l'intitulé exact du chapitre 4 du Manuel SGS ?",
        "options": [
          "Formation et sensibilisation",
          "Promotion de la sécurité",
          "Communication et culture SGS",
          "Assurance du maintien de la sécurité"
        ],
        "correct": 1,
        "exp": "Le chapitre 4 s'intitule « Promotion de la sécurité »."
      },
      {
        "ref": "§4.1",
        "q": "Par quoi commence la Promotion de la sécurité selon §4.1 ?",
        "options": [
          "Par un audit DSAC initial",
          "Par la plus large diffusion de la Définition de la Sécurité des Vols retenue par la Compagnie",
          "Par la signature du dirigeant responsable",
          "Par la formation obligatoire des sous-traitants"
        ],
        "correct": 1,
        "exp": "« La Promotion de la sécurité commence par la plus large diffusion de la Définition de la Sécurité des Vols retenue par la Compagnie. »"
      },
      {
        "ref": "§4.1",
        "q": "Que doit garder à l'esprit chaque acteur, selon §4.1 ?",
        "options": [
          "Que la ponctualité prime sur la sécurité",
          "Que la Sécurité des Vols s'impose comme sa préoccupation première et permanente",
          "Que seuls les PNT sont concernés par la sécurité",
          "Que la sécurité est de la seule responsabilité de la DSVC"
        ],
        "correct": 1,
        "exp": "« Chaque acteur doit se l'approprier et garder à l'esprit que la Sécurité des Vols s'impose comme sa préoccupation première et permanente. »"
      },
      {
        "ref": "§4.1",
        "q": "Parmi les éléments suivants, lequel fait partie de la Promotion de la sécurité selon §4.1 ?",
        "options": [
          "La diffusion des enseignements tirés des analyses du SGS et le partage des bonnes pratiques",
          "La négociation des contrats avec les sous-traitants",
          "La définition du budget annuel de la DSVC",
          "La gestion des plannings équipages"
        ],
        "correct": 0,
        "exp": "La Promotion de la sécurité comprend la diffusion des enseignements du SGS, la formation/information aux risques, et l'amélioration globale via le partage des bonnes pratiques."
      },
      {
        "ref": "§4.1",
        "q": "Quel autre objectif la Promotion de la sécurité poursuit-elle selon §4.1 ?",
        "options": [
          "Réduire le nombre d'ASR déposés",
          "Encourager le développement d'une Culture Juste de la sécurité et garantir son maintien",
          "Remplacer les revues de direction trimestrielles",
          "Centraliser la cartographie des risques"
        ],
        "correct": 1,
        "exp": "« Elle fournit également un moyen d'encourager le développement d'une Culture Juste de la sécurité et de garantir qu'une fois installée, cette culture de sécurité sera maintenue. »"
      },
      {
        "ref": "§4.2",
        "q": "Comment la formation au SGS est-elle qualifiée au §4.2 ?",
        "options": [
          "Une formation facultative",
          "Un acte de formation réglementaire",
          "Une formation réservée aux cadres",
          "Une simple sensibilisation informelle"
        ],
        "correct": 1,
        "exp": "« La formation au SGS est un acte de formation réglementaire. Elle s'adresse à toute personne. »"
      },
      {
        "ref": "§4.2",
        "q": "Où les prérequis spécifiques à la fonction, nécessaires à la mise en œuvre du SGS, sont-ils vérifiés ?",
        "options": [
          "Uniquement lors de l'entretien annuel",
          "Dans le processus de sélection des personnels, précisés dans les appels d'offres et rappelés dans les fiches de poste",
          "Par un test DSAC obligatoire",
          "Dans le Manuel de crise"
        ],
        "correct": 1,
        "exp": "« Les prérequis sont vérifiés dans le processus de sélection des personnels, précisés dans les appels d'offres et rappelés dans les fiches de poste associées. »"
      },
      {
        "ref": "§4.2",
        "q": "Laquelle de ces catégories ne fait PAS partie des personnes distinguées au §4.2 pour la formation SGS ?",
        "options": [
          "Les personnes responsables de l'encadrement du SGS et de la conformité (DR, RD, responsables d'entités)",
          "Les personnes impliquées dans la gestion d'Enquêtes Internes Sécurité des Vols",
          "Les acteurs « Front Line »",
          "Le Responsable Communication Externe de la compagnie"
        ],
        "correct": 3,
        "exp": "Les catégories citées sont : encadrement SGS/conformité, personnes impliquées dans la gestion SV, personnes impliquées dans les enquêtes internes SV, et acteurs Front Line. Le « Responsable Communication Externe » n'est pas mentionné."
      },
      {
        "ref": "§4.2.1",
        "q": "Selon §4.2.1, la formation au système de gestion se décline selon quelles catégories de personnel ?",
        "options": [
          "PNT, PNC, personnel au sol",
          "Personnel de la Direction qualité/sécurité ; Cadre responsable et RD/RS ; Tout personnel",
          "Direction générale, encadrement intermédiaire, exécutants",
          "Personnel titulaire, personnel intérimaire, sous-traitants"
        ],
        "correct": 1,
        "exp": "Trois catégories : Personnel de la Direction qualité/sécurité, Cadre responsable et RD/RS, Tout personnel."
      },
      {
        "ref": "§4.2.1",
        "q": "Qui détient et met à jour l'ensemble des supports de formation au SGS ?",
        "options": [
          "Le SGS",
          "La DSAC",
          "Le service Formation Groupe AFKL",
          "Chaque Responsable Désigné individuellement"
        ],
        "correct": 0,
        "exp": "« L'ensemble des supports de formation est détenu et mis à jour par le SGS. »"
      },
      {
        "ref": "§4.2.2",
        "q": "Quelle procédure régit la formation du personnel du bureau sécurité ?",
        "options": [
          "PR-QSV-A13",
          "PR-QQD-A15 – Formation système de gestion",
          "PR-QQD-A16",
          "PR-EMD-A20"
        ],
        "correct": 1,
        "exp": "§4.2.2 renvoie à la PR-QQD-A15 - Formation système de gestion."
      },
      {
        "ref": "§4.2.3-4.2.4",
        "q": "Quelle procédure régit à la fois la sensibilisation du personnel d'exploitation et la formation RD/RS Exploitation ?",
        "options": [
          "PR-QQD-A15",
          "PR-QSV-A13",
          "PR-QQD-A16 – Exigences de formation communes pour les personnels du SG",
          "PR-EMD-A20"
        ],
        "correct": 2,
        "exp": "Les §4.2.3 (Sensibilisation personnelle d'exploitation) et §4.2.4 (RD/RS Exploitation) renvoient tous deux à la PR-QQD-A16."
      },
      {
        "ref": "§4.2.5",
        "q": "En cas de changement significatif du SGS et/ou de la réglementation, que fait le bureau sécurité pour le maintien des compétences ?",
        "options": [
          "Il suspend les vols concernés",
          "Il diffuse des notes SGS ou dispense une nouvelle sensibilisation de mise à jour",
          "Il déclenche automatiquement un audit DSAC",
          "Il convoque une revue de direction extraordinaire"
        ],
        "correct": 1,
        "exp": "« Le bureau sécurité diffusera des notes SGS ou cas échéant dispensera une nouvelle sensibilisation de mise à jour. »"
      },
      {
        "ref": "§4.2.6",
        "q": "Quelle procédure régit la formation du personnel du CAMO et du PART-145 ?",
        "options": [
          "PR-QQD-A16",
          "PR-EMD-A20 – Formation DT",
          "PR-QSV-A13",
          "PR-QQD-A15"
        ],
        "correct": 1,
        "exp": "§4.2.6 renvoie à la PR-EMD-A20 - Formation DT."
      },
      {
        "ref": "§4.3",
        "q": "Quelle procédure régit la communication interne en termes de sécurité ?",
        "options": [
          "PR-QQD-A19",
          "PR-QSV-A13 – Support de communication SGS",
          "PR-QQD-A06",
          "PR-QSV-A09"
        ],
        "correct": 1,
        "exp": "§4.3 renvoie à la PR-QSV-A13 - Support de communication SGS."
      }
    ]
  },
  {
    "id": "ch5",
    "num": "5",
    "title": "Annexe",
    "range": "§5.1–5.3",
    "accent": "#38BDF8",
    "questions": [
      {
        "ref": "§5",
        "q": "Quel est l'intitulé exact du chapitre 5 du Manuel SGS ?",
        "options": [
          "Documentation",
          "Annexe",
          "Procédures associées",
          "Glossaire"
        ],
        "correct": 1,
        "exp": "Le chapitre 5 s'intitule « Annexe »."
      },
      {
        "ref": "§5.1",
        "q": "Pourquoi la compagnie utilise-t-elle le modèle SHELL selon §5.1 ?",
        "options": [
          "Pour calculer l'indice ERC des évènements",
          "Pour décrire et analyser un système à multiples composantes, en particulier dans leurs relations à l'Homme",
          "Pour définir la cartographie des risques",
          "Pour remplacer le modèle Bowtie"
        ],
        "correct": 1,
        "exp": "Le modèle SHELL décrit et permet l'analyse d'un système à multiples composantes, en particulier dans leurs relations à l'Homme."
      },
      {
        "ref": "§5.1",
        "q": "Que représente le « S » du modèle SHELL ?",
        "options": [
          "Safety",
          "Software (procédures, formation, fonctions support, etc.)",
          "Supervision",
          "System"
        ],
        "correct": 1,
        "exp": "S = Software : procédures, formation, fonctions support, etc."
      },
      {
        "ref": "§5.1",
        "q": "Que représente le « H » du modèle SHELL ?",
        "options": [
          "Human factors",
          "Hierarchy",
          "Hardware (machines et équipements)",
          "Handling"
        ],
        "correct": 2,
        "exp": "H = Hardware : machines et équipements."
      },
      {
        "ref": "§5.1",
        "q": "Que représente le « E » du modèle SHELL ?",
        "options": [
          "Efficiency",
          "Emergency",
          "Environment (environnement de travail dans lequel le système L-H-S doit fonctionner)",
          "Evaluation"
        ],
        "correct": 2,
        "exp": "E = Environment : environnement de travail dans lequel le système L-H-S doit fonctionner."
      },
      {
        "ref": "§5.1",
        "q": "Que représente le « L » (Liveware) du modèle SHELL ?",
        "options": [
          "Logistics",
          "Personnels dans leur environnement de travail",
          "Leadership",
          "Licence"
        ],
        "correct": 1,
        "exp": "L (Liveware) = personnels dans leur environnement de travail."
      },
      {
        "ref": "§5.2",
        "q": "Où le modèle ISSO est-il archivé, selon §5.2 ?",
        "options": [
          "Dans le Manuel de crise",
          "Sur le SharePoint de la DSVC, dossier « enquêtes de sécurité », disponible à la demande",
          "Dans le système iQSMS",
          "Sur le site internet de la DSAC"
        ],
        "correct": 1,
        "exp": "« Le modèle ISSO est archivé sur le SharePoint de la Direction Sécurité des vols et Conformité, dans le dossier \"enquêtes de sécurité\", et disponible à la demande. »"
      },
      {
        "ref": "§5.3",
        "q": "En combien de sous-parties se divise le §5.3 « Liste des procédures associées » ?",
        "options": [
          "Une seule (Procédures SGS)",
          "Deux : Procédures SGS et Procédures Qualité",
          "Trois : SGS, Qualité, Sûreté",
          "Quatre, une par entité opérationnelle"
        ],
        "correct": 1,
        "exp": "§5.3.1 Procédures SGS et §5.3.2 Procédures Qualité."
      },
      {
        "ref": "§5.3.1",
        "q": "À quelle procédure correspond « Gestion des enquêtes et des EDR » ?",
        "options": [
          "PR-QSV-A04",
          "PR-QSV-A09",
          "PR-QSV-A24",
          "PR-QQD-A19"
        ],
        "correct": 0,
        "exp": "PR-QSV-A04 – Gestion des enquêtes et des EDR."
      },
      {
        "ref": "§5.3.1",
        "q": "À quelle procédure correspond le « Système de reporting sécurité Cabine (CSR) » ?",
        "options": [
          "PR-QSV-A07",
          "PR-QSV-A05",
          "PR-QSV-A14",
          "PR-QSV-A11"
        ],
        "correct": 1,
        "exp": "PR-QSV-A05 – Système de reporting sécurité Cabine (CSR)."
      },
      {
        "ref": "§5.3.1",
        "q": "À quelle procédure correspond le « Système de reporting sécurité PNT (ASR) » ?",
        "options": [
          "PR-QSV-A05",
          "PR-QSV-A08",
          "PR-QSV-A07",
          "PR-QSV-A20"
        ],
        "correct": 2,
        "exp": "PR-QSV-A07 – Système de reporting sécurité PNT (ASR)."
      },
      {
        "ref": "§5.3.1",
        "q": "À quelle procédure correspond la « Méthodologie de cartographie des risques » ?",
        "options": [
          "PR-QSV-A08",
          "PR-QSV-A04",
          "PR-QSV-A12",
          "PR-QSV-A29"
        ],
        "correct": 0,
        "exp": "PR-QSV-A08 – Méthodologie de cartographie des risques."
      },
      {
        "ref": "§5.3.1",
        "q": "À quelle procédure correspond « Enquête interne (FSE) » ?",
        "options": [
          "PR-QSV-A04",
          "PR-QSV-A09",
          "PR-QSV-A24",
          "PR-QSV-A10"
        ],
        "correct": 1,
        "exp": "PR-QSV-A09 – Enquête interne (FSE)."
      },
      {
        "ref": "§5.3.1",
        "q": "À quelle procédure correspond la « Veille externe sécurité des vols » ?",
        "options": [
          "PR-QSV-A11",
          "PR-QSV-A13",
          "PR-QSV-A10",
          "PR-QSV-A21"
        ],
        "correct": 2,
        "exp": "PR-QSV-A10 – Veille externe sécurité des vols."
      },
      {
        "ref": "§5.3.1",
        "q": "À quelle procédure correspond « Interface SGS – Formation PN » ?",
        "options": [
          "PR-QSV-A11",
          "PR-QSV-A14",
          "PR-QSV-A20",
          "PR-QSV-A23"
        ],
        "correct": 0,
        "exp": "PR-QSV-A11 – Interface SGS – Formation PN."
      },
      {
        "ref": "§5.3.1",
        "q": "À quelle procédure correspond le « Traitement des évènements sécurité » ?",
        "options": [
          "PR-QSV-A24",
          "PR-QSV-A12",
          "PR-QSV-A29",
          "PR-QSV-A08"
        ],
        "correct": 1,
        "exp": "PR-QSV-A12 – Traitement des évènements sécurité."
      },
      {
        "ref": "§5.3.1",
        "q": "À quelle procédure correspondent les « Supports de communication SGS » ?",
        "options": [
          "PR-QSV-A11",
          "PR-QSV-A21",
          "PR-QSV-A13",
          "PR-QSV-A05"
        ],
        "correct": 2,
        "exp": "PR-QSV-A13 – Supports de communication SGS."
      },
      {
        "ref": "§5.3.1",
        "q": "À quelle procédure correspond la « Saisie des rapports de sécurité » ?",
        "options": [
          "PR-QSV-A14",
          "PR-QSV-A07",
          "PR-QSV-A20",
          "PR-QSV-A04"
        ],
        "correct": 0,
        "exp": "PR-QSV-A14 – Saisi des rapports de sécurité."
      },
      {
        "ref": "§5.3.1",
        "q": "À quoi correspond la référence PR-QSV-A20 ?",
        "options": [
          "Enquête interne (FSE)",
          "E5X",
          "Culture juste",
          "FDM"
        ],
        "correct": 1,
        "exp": "PR-QSV-A20 – E5X."
      },
      {
        "ref": "§5.3.1",
        "q": "À quoi correspond la référence PR-QSV-A21 ?",
        "options": [
          "Programme de soutien des pilotes",
          "Traitement des évènements sécurité",
          "Veille externe sécurité des vols",
          "Gestion des recommandations de sécurité"
        ],
        "correct": 0,
        "exp": "PR-QSV-A21 – Programme de soutien des pilotes."
      },
      {
        "ref": "§5.3.1",
        "q": "À quoi correspond la référence PR-QSV-A23 ?",
        "options": [
          "Interface SGS – Formation PN",
          "Principes de culture juste",
          "Méthodologie de cartographie des risques",
          "Système de reporting sécurité Cabine"
        ],
        "correct": 1,
        "exp": "PR-QSV-A23 – Principes de culture juste."
      },
      {
        "ref": "§5.3.1",
        "q": "À quoi correspond la référence PR-QSV-A24 ?",
        "options": [
          "Gestion des enquêtes et des EDR",
          "Enquête interne (FSE)",
          "Gestion des recommandations de sécurité",
          "Saisie des rapports de sécurité"
        ],
        "correct": 2,
        "exp": "PR-QSV-A24 – Gestion des recommandations de sécurité."
      },
      {
        "ref": "§5.3.1",
        "q": "À quoi correspond la référence PR-QSV-A29 ?",
        "options": [
          "Traitement des rapports Sécurité Maintenance via IQSMS",
          "Programme de soutien des pilotes",
          "Traitement des évènements sécurité",
          "E5X"
        ],
        "correct": 0,
        "exp": "PR-QSV-A29 – Traitement des rapports Sécurité Maintenance via IQSMS."
      },
      {
        "ref": "§5.3.1",
        "q": "À quoi correspond le document DOC-QSV-A23 ?",
        "options": [
          "Manuel analyse des vols",
          "Registre des procédures FDM",
          "Modèle EDR",
          "Analyse d'impact du changement"
        ],
        "correct": 1,
        "exp": "DOC-QSV-A23 – Registre des procédures FDM."
      },
      {
        "ref": "§5.3.1",
        "q": "À quoi correspond le document DOC-QSV-A26 ?",
        "options": [
          "Registre des procédures FDM",
          "Modèle EDR",
          "Manuel analyse des vols",
          "Modèle ISSO"
        ],
        "correct": 2,
        "exp": "DOC-QSV-A26 – Manuel analyse des vols."
      },
      {
        "ref": "§5.3.2",
        "q": "À quelle procédure Qualité correspond « Maîtrise documentation » ?",
        "options": [
          "PR-QQD-A02",
          "PR-QQD-A06",
          "PR-QQD-A12",
          "PR-QQD-A19"
        ],
        "correct": 0,
        "exp": "PR-QQD-A02 – Maîtrise documentation."
      },
      {
        "ref": "§5.3.2",
        "q": "À quelle procédure Qualité correspond « Revue de direction qualité/sécurité » ?",
        "options": [
          "PR-QQD-A02",
          "PR-QQD-A06",
          "PR-QQD-A07",
          "PR-QQD-A15"
        ],
        "correct": 1,
        "exp": "PR-QQD-A06 – Revue de direction qualité/sécurité."
      },
      {
        "ref": "§5.3.2",
        "q": "À quelle procédure Qualité correspond « Maîtrise de la sous-traitance » ?",
        "options": [
          "PR-QQD-A12",
          "PR-QQD-A07",
          "PR-QQD-A19",
          "PR-QQD-A02"
        ],
        "correct": 1,
        "exp": "PR-QQD-A07 – Maîtrise de la sous-traitance."
      },
      {
        "ref": "§5.3.2",
        "q": "À quelle procédure Qualité correspond « Planification des audits et contrôles qualité » ?",
        "options": [
          "PR-QQD-A06",
          "PR-QQD-A19",
          "PR-QQD-A12",
          "PR-QQD-A07"
        ],
        "correct": 2,
        "exp": "PR-QQD-A12 – Planification des audits et contrôles qualité."
      },
      {
        "ref": "§5.3.2",
        "q": "À quelle procédure Qualité correspond « Gestion des changements » ?",
        "options": [
          "PR-QQD-A19",
          "PR-QQD-A02",
          "PR-QQD-A06",
          "PR-QQD-A12"
        ],
        "correct": 0,
        "exp": "PR-QQD-A19 – Gestion des changements."
      }
    ]
  }
];
