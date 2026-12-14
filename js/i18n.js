/* ============================================
   PORTFOLIO — i18n FR / EN
   ============================================ */
(function () {
  "use strict";

  const dict = {
    fr: {
      "meta.title": "MAMINIRINA Cinthia Sevigne — Ingénieure Systèmes, Réseaux & Sécurité",
      "meta.desc": "Portfolio de MAMINIRINA Cinthia Sevigne — Ingénieure en systèmes, réseaux et sécurité. Cybersécurité, infrastructures réseau, SIEM.",
      "brand.role": "Ingénieure systèmes, réseaux & sécurité",
      "nav.home": "Accueil",
      "nav.about": "À propos",
      "nav.exp": "Parcours",
      "nav.projects": "Projets",
      "nav.skills": "Compétences",
      "nav.contact": "Contact",
      "theme.light": "Mode clair",
      "theme.dark": "Mode sombre",
      "theme.toLight": "Passer en mode clair",
      "theme.toDark": "Passer en mode sombre",
      "lang.label": "Changer de langue",
      "lang.current": "Langue actuelle",
      "hero.kicker": "Administration des systèmes, réseaux & sécurité",
      "hero.role": "Cybersécurité — réseaux — supervision",
      "hero.desc": "Ingénieure en administration des systèmes, réseaux et sécurité. Je conçois, déploie et sécurise des infrastructures IT : SIEM, pare-feus nouvelle génération et monitoring.",
      "hero.cta1": "Voir mes projets",
      "hero.cta2": "Me contacter",
      "hero.stat1": "projets présentés",
      "hero.stat2": "expériences",
      "hero.stat3": "diplômes ENI",
      "hero.status": "Disponible pour opportunités",
      "hero.portraitAlt": "Portrait de MAMINIRINA Cinthia Sevigne",
      "hero.scroll": "Défiler vers le bas",
      "about.num": "01",
      "about.title": "À propos",
      "about.kicker": "À propos de moi",
      "about.lead": "<strong>Ingénieure en Administration des Systèmes, Réseaux et Sécurité</strong>, diplômée de l'ENI de Fianarantsoa, passionnée par la <strong>sécurité des infrastructures</strong>.",
      "about.p1": "Curieuse et orientée résultats, je conçois des architectures réseau <em>robustes et sécurisées</em> et j'aime comprendre ce qui se passe vraiment sous le capot : trafic, logs, comportements anormaux. Mon objectif : transformer la complexité technique en systèmes <em>stables, observables et faciles à maintenir</em>.",
      "about.p2": "Rigoureuse et analytique, je porte une attention particulière au durcissement, au monitoring, à la détection d'intrusion et à l'automatisation des tâches récurrentes.",
      "about.fact1": "Beravina, Fianarantsoa — Madagascar",
      "about.fact2": "Master 2 en administration des systèmes, réseaux & sécurité — ENI Fianarantsoa, diplômée 2026",
      "about.fact3": "Disponible pour opportunités",
      "about.cv": "Télécharger mon CV",
      "about.sticker1": "🔐 Cybersécurité",
      "about.sticker2": "🌐 Réseaux",
      "about.sticker3": "🐧 Linux & Windows",
      "exp.num": "02",
      "exp.title": "Mon parcours",
      "exp.date1": "Juin 2026 - Oct 2026",
      "exp.badge1": "Stage de fin d'études",
      "exp.job1": "Responsable administration systèmes & réseaux",
      "exp.org1": "APMF — Agence Portuaire, Maritime et Fluviale · Antananarivo",
      "exp.desc1": "Conception et mise en place d'un système intelligent d'analyse comportementale des événements de sécurité réseau, basé sur l'apprentissage automatique, en complément d'un pare-feu de nouvelle génération (FortiGate).",
      "exp.date2": "Août 2024 - Nov 2024",
      "exp.job2": "Stage — Infrastructure réseau",
      "exp.org2": "ASECNA — Antananarivo",
      "exp.desc2": "Étude et mise en œuvre d'une infrastructure réseau MPLS avec la technologie DMVPN. Test de trafic voix sur Asterisk et analyse de réseau avec Wireshark.",
      "exp.date3": "Août 2023 - Nov 2023",
      "exp.job3": "Stage — Responsable systèmes d'information",
      "exp.org3": "FID — Fonds d'Intervention pour le Developpement · Fianarantsoa",
      "exp.desc3": "Mise en place d'un portail captif avec authentification FreeRADIUS. Participation aux tâches informatiques quotidiennes : maintenance, support utilisateur et résolution de problèmes systèmes / réseau.",
      "exp.edu": "Formation",
      "exp.edu1": "Ingénieure — Master Professionnel en Administration des Systèmes, Réseaux et Sécurité",
      "exp.edu1sub": "École Nationale d'Informatique (ENI), Fianarantsoa — Université de Fianarantsoa · Diplômée 2026",
      "exp.edu2": "Licence Professionnelle — Administration des Systèmes et Réseaux (Mention Très Bien)",
      "exp.edu2sub": "École Nationale d'Informatique (ENI), Fianarantsoa",
      "proj.num": "03",
      "proj.title": "Projets",
      "proj.featuredLabel": "Projet vedette · Mémoire de Master",
      "proj.featuredTitle": "APMF CyberShield",
      "proj.featuredDesc": "Système intelligent d'analyse comportementale des événements de sécurité réseau, basé sur l'apprentissage automatique (Random Forest + Isolation Forest), en complément d'un pare-feu de nouvelle génération FortiGate. Plateforme complète : supervision en temps réel, alertes SOC, analyse IA, recommandations, gestion des équipements et des agents, rapports PDF et journalisation.",
      "proj.point1": "Agents de collecte sur postes clients (Linux / Windows)",
      "proj.point2": "Intégration FortiGate : blocage d'IP, supervision, configuration",
      "proj.point3": "ML supervisé & non supervisé — matrice de confusion, importance des features",
      "proj.point4": "Stack : Python, Django, React, Docker, PostgreSQL",
      "proj.github": "Code GitHub →",
      "proj.doc": "Documentation →",
      "proj.p1title": "Portail captif FreeRADIUS — FID",
      "proj.p1desc": "Mise en place d'un portail captif sur pfSense avec authentification FreeRADIUS à la FID : création de la zone, comptes utilisateurs, serveur d'authentification et redirection URL.",
      "proj.p2title": "Infrastructure MPLS & DMVPN — ASECNA",
      "proj.p2desc": "Étude et implémentation d'une infrastructure réseau MPLS avec la technologie DMVPN : 3 sites, VLANs data / voix / vidéo, tunnels mGRE et IPsec, QoS, voix sur IP (Asterisk) et analyse de trafic avec Wireshark.",
      "proj.p3title": "Système SIEM de cybersécurité",
      "proj.p3desc": "Collecte et corrélation de logs de sécurité avec Elasticsearch et Kibana : brute force SSH, scans de ports, beacon C2, injection SQL, alertes classées par criticité et tableaux de bord en temps réel.",
      "proj.p4title": "Cluster haute disponibilité",
      "proj.p4desc": "Basculement automatique VRRP avec keepalived : adresse IP virtuelle flottante, panne du nœud maître, prise over par le nœud secours en quelques secondes puis reprise à chaud.",
      "proj.p5title": "Investigation numérique",
      "proj.p5desc": "Acquisition et analyse d'une image disque avec The Sleuth Kit : localisation des entrées supprimées (fls), extraction du contenu (icat) et métadonnées de preuve (istat), sans modification de la source.",
      "proj.p6title": "Stack MERN sur GCP",
      "proj.p6desc": "Déploiement d'une application MERN sur Google Cloud Platform avec Kubernetes Engine, CI/CD et scaling automatique.",
      "proj.p7title": "Monitoring réseau",
      "proj.p7desc": "Supervision en temps réel avec Prometheus et Grafana : CPU, mémoire, charge système, espace disque et trafic réseau, avec seuils d'alerte colorés et historique des métriques.",
      "proj.p8title": "Serveur de sauvegarde",
      "proj.p8desc": "Sauvegardes chiffrées et incrémentales avec restic : snapshots horodatés, restauration d'un fichier perdu après incident, rotation des versions et statistiques du dépôt.",
      "lb.shot": "capture",
      "lb.close": "Fermer la visionneuse",
      "lb.prev": "Image précédente",
      "lb.next": "Image suivante",
      "lb.label": "Capture en plein écran",
      "skills.num": "04",
      "skills.title": "Compétences",
      "skills.systems": "Systèmes",
      "skills.networks": "Réseaux",
      "skills.cyber": "Cybersécurité",
      "skills.ops": "Supervision & DevOps",
      "skills.virt": "Virtualisation",
      "skills.code": "Programmation",
      "skills.langs": "Langues",
      "skills.certs": "Certifications & formations",
      "skills.fr": "🇫🇷 Français",
      "skills.frLevel": "DELF B1 & B2",
      "skills.en": "🇬🇧 Anglais",
      "skills.enLevel": "Niveau technique · attestation",
      "skills.listen": "Compréhension orale",
      "skills.read": "Lecture",
      "skills.write": "Écrit",
      "skills.speak": "Expression orale",
      "skills.lvl.vg": "Très bien",
      "skills.lvl.g": "Bien",
      "skills.lvl.f": "Assez bien",
      "skills.chip.technicalEn": "Anglais technique (attestation)",
      "skills.chip.multimedia": "Formation multimédia",
      "skills.chip.leadership": "Leadership",
      "skills.chip.advancedIT": "Informatique avancée",
      "skills.chip.secretary": "Secrétariat bureautique",
      "skills.chip.socialOrg": "Organisation sociale",
      "skills.chip.access": "Microsoft Access",
      "contact.num": "05",
      "contact.title": "Contact",
      "contact.lead": "Un projet, une opportunité, une envie de collaborer ? <strong>Écrivez-moi !</strong> Je réponds généralement sous 48h.",
      "contact.role": "Ingénieure systèmes, réseaux & sécurité",
      "contact.name": "MAMINIRINA Cinthia Sevigne",
      "contact.form.name": "Nom",
      "contact.form.namePh": "Votre nom",
      "contact.form.email": "Email",
      "contact.form.emailPh": "vous@exemple.com",
      "contact.form.msg": "Message",
      "contact.form.msgPh": "Votre message...",
      "contact.form.send": "Envoyer le message",
      "contact.form.err": "Merci de remplir correctement tous les champs.",
      "contact.form.ok": "Message envoyé — merci ! Je vous réponds vite. ✨",
      "contact.form.sending": "Envoi en cours…",
      "contact.form.fail": "Échec de l'envoi. Réessayez ou écrivez à maminirinacinthiasevigne@gmail.com",
      "contact.form.needActivation": "Formulaire à activer : ouvrez l'email FormSubmit et cliquez sur « Activate Form ». Vérifiez Spam et Promotions.",
      "footer.status": "Disponible pour opportunités",
      "footer.invite": "Un projet en tête ? <a href=\"#contact\">Discutons-en</a>",
      "footer.cv": "CV",
      "footer.github": "GitHub",
      "footer.linkedin": "LinkedIn",
      "footer.email": "Email",
      "footer.top": "↑ Haut de page",
      "footer.copy": "© {year} MAMINIRINA Cinthia Sevigne — Fait avec ❤️ et beaucoup de café.",
      "footer.role": "Ingénieure systèmes, réseaux & sécurité",
      "marquee.cyber": "Cybersécurité",
      "tag.portail": "Portail captif"
    },
    en: {
      "meta.title": "MAMINIRINA Cinthia Sevigne — Systems, Networks & Security Engineer",
      "meta.desc": "Portfolio of MAMINIRINA Cinthia Sevigne — Systems, networks and security engineer. Cybersecurity, network infrastructure, SIEM.",
      "brand.role": "Systems, networks & security engineer",
      "nav.home": "Home",
      "nav.about": "About",
      "nav.exp": "Journey",
      "nav.projects": "Projects",
      "nav.skills": "Skills",
      "nav.contact": "Contact",
      "theme.light": "Light mode",
      "theme.dark": "Dark mode",
      "theme.toLight": "Switch to light mode",
      "theme.toDark": "Switch to dark mode",
      "lang.label": "Change language",
      "lang.current": "Current language",
      "hero.kicker": "Systems, networks & security administration",
      "hero.role": "Cybersecurity — networks — monitoring",
      "hero.desc": "Engineer in systems, networks and security administration. I design, deploy and secure IT infrastructure: SIEM, next-generation firewalls and monitoring.",
      "hero.cta1": "View my projects",
      "hero.cta2": "Contact me",
      "hero.stat1": "projects featured",
      "hero.stat2": "experiences",
      "hero.stat3": "ENI degrees",
      "hero.status": "Open to opportunities",
      "hero.portraitAlt": "Portrait of MAMINIRINA Cinthia Sevigne",
      "hero.scroll": "Scroll down",
      "about.num": "01",
      "about.title": "About",
      "about.kicker": "About me",
      "about.lead": "<strong>Engineer in Systems, Networks and Security Administration</strong>, graduate of ENI Fianarantsoa, passionate about <strong>infrastructure security</strong>.",
      "about.p1": "Curious and results-oriented, I design <em>robust and secure</em> network architectures and I love understanding what really happens under the hood: traffic, logs, anomalous behaviours. My goal: turn technical complexity into <em>stable, observable and easy-to-maintain</em> systems.",
      "about.p2": "Rigorous and analytical, I pay close attention to hardening, monitoring, intrusion detection and automation of recurring tasks.",
      "about.fact1": "Beravina, Fianarantsoa — Madagascar",
      "about.fact2": "MSc in systems, networks & security administration — ENI Fianarantsoa, graduated 2026",
      "about.fact3": "Open to opportunities",
      "about.cv": "Download my CV",
      "about.sticker1": "🔐 Cybersecurity",
      "about.sticker2": "🌐 Networks",
      "about.sticker3": "🐧 Linux & Windows",
      "exp.num": "02",
      "exp.title": "My journey",
      "exp.date1": "Jun 2026 - Oct 2026",
      "exp.badge1": "Final internship",
      "exp.job1": "Systems & networks administration lead",
      "exp.org1": "APMF — Port, Maritime and River Agency · Antananarivo",
      "exp.desc1": "Design and implementation of an intelligent behavioural analysis system for network security events, based on machine learning, complementing a next-generation firewall (FortiGate).",
      "exp.date2": "Aug 2024 - Nov 2024",
      "exp.job2": "Internship — Network infrastructure",
      "exp.org2": "ASECNA — Antananarivo",
      "exp.desc2": "Study and implementation of an MPLS network infrastructure with DMVPN technology. Voice traffic testing on Asterisk and network analysis with Wireshark.",
      "exp.date3": "Aug 2023 - Nov 2023",
      "exp.job3": "Internship — Information systems officer",
      "exp.org3": "FID — Intervention Fund for Development · Fianarantsoa",
      "exp.desc3": "Setup of a captive portal with FreeRADIUS authentication. Participation in daily IT tasks: maintenance, user support and system/network troubleshooting.",
      "exp.edu": "Education",
      "exp.edu1": "Engineer — Professional Master's in Systems, Networks and Security Administration",
      "exp.edu1sub": "National School of Computer Science (ENI), Fianarantsoa — University of Fianarantsoa · Graduated 2026",
      "exp.edu2": "Bachelor's — Systems and Networks Administration (Highest Honours)",
      "exp.edu2sub": "National School of Computer Science (ENI), Fianarantsoa",
      "proj.num": "03",
      "proj.title": "Projects",
      "proj.featuredLabel": "Featured project · Master's thesis",
      "proj.featuredTitle": "APMF CyberShield",
      "proj.featuredDesc": "Intelligent behavioural analysis system for network security events, based on machine learning (Random Forest + Isolation Forest), complementing a FortiGate next-generation firewall. Complete platform: real-time monitoring, SOC alerts, AI analysis, recommendations, equipment and agent management, PDF reports and logging.",
      "proj.point1": "Collection agents on client workstations (Linux / Windows)",
      "proj.point2": "FortiGate integration: IP blocking, monitoring, configuration",
      "proj.point3": "Supervised & unsupervised ML — confusion matrix, feature importance",
      "proj.point4": "Stack: Python, Django, React, Docker, PostgreSQL",
      "proj.github": "GitHub Code →",
      "proj.doc": "Documentation →",
      "proj.p1title": "FreeRADIUS Captive Portal — FID",
      "proj.p1desc": "Setup of a captive portal on pfSense with FreeRADIUS authentication at FID: zone creation, user accounts, authentication server and URL redirection.",
      "proj.p2title": "MPLS & DMVPN Infrastructure — ASECNA",
      "proj.p2desc": "Study and implementation of an MPLS network infrastructure with DMVPN technology: 3 sites, data / voice / video VLANs, mGRE and IPsec tunnels, QoS, VoIP (Asterisk) and traffic analysis with Wireshark.",
      "proj.p3title": "Cybersecurity SIEM System",
      "proj.p3desc": "Security log collection and correlation with Elasticsearch and Kibana: SSH brute force, port scans, C2 beacons, SQL injection, alerts ranked by severity and real-time dashboards.",
      "proj.p4title": "High Availability Cluster",
      "proj.p4desc": "Automatic VRRP failover with keepalived: floating virtual IP, master node failure, takeover by the standby node within seconds and hot recovery.",
      "proj.p5title": "Digital Forensics",
      "proj.p5desc": "Acquisition and analysis of a disk image with The Sleuth Kit: locating deleted entries (fls), extracting content (icat) and evidence metadata (istat), without altering the source.",
      "proj.p6title": "MERN Stack on GCP",
      "proj.p6desc": "Deployment of a MERN application on Google Cloud Platform with Kubernetes Engine, CI/CD and automatic scaling.",
      "proj.p7title": "Network Monitoring",
      "proj.p7desc": "Real-time monitoring with Prometheus and Grafana: CPU, memory, system load, disk space and network traffic, with colour-coded alert thresholds and metrics history.",
      "proj.p8title": "Backup Server",
      "proj.p8desc": "Encrypted incremental backups with restic: timestamped snapshots, recovery of a lost file after an incident, version rotation and repository statistics.",
      "lb.shot": "screenshot",
      "lb.close": "Close viewer",
      "lb.prev": "Previous image",
      "lb.next": "Next image",
      "lb.label": "Fullscreen screenshot",
      "skills.num": "04",
      "skills.title": "Skills",
      "skills.systems": "Systems",
      "skills.networks": "Networks",
      "skills.cyber": "Cybersecurity",
      "skills.ops": "Monitoring & DevOps",
      "skills.virt": "Virtualisation",
      "skills.code": "Programming",
      "skills.langs": "Languages",
      "skills.certs": "Certifications & training",
      "skills.fr": "🇫🇷 French",
      "skills.frLevel": "DELF B1 & B2",
      "skills.en": "🇬🇧 English",
      "skills.enLevel": "Technical level · certificate",
      "skills.listen": "Listening",
      "skills.read": "Reading",
      "skills.write": "Writing",
      "skills.speak": "Speaking",
      "skills.lvl.vg": "Very good",
      "skills.lvl.g": "Good",
      "skills.lvl.f": "Fair",
      "skills.chip.technicalEn": "Technical English (certificate)",
      "skills.chip.multimedia": "Multimedia training",
      "skills.chip.leadership": "Leadership",
      "skills.chip.advancedIT": "Advanced IT",
      "skills.chip.secretary": "Office secretarial",
      "skills.chip.socialOrg": "Social organisation",
      "skills.chip.access": "Microsoft Access",
      "contact.num": "05",
      "contact.title": "Contact",
      "contact.lead": "A project, an opportunity, a desire to collaborate? <strong>Write to me!</strong> I usually reply within 48h.",
      "contact.role": "Systems, networks & security engineer",
      "contact.name": "MAMINIRINA Cinthia Sevigne",
      "contact.form.name": "Name",
      "contact.form.namePh": "Your name",
      "contact.form.email": "Email",
      "contact.form.emailPh": "you@example.com",
      "contact.form.msg": "Message",
      "contact.form.msgPh": "Your message...",
      "contact.form.send": "Send message",
      "contact.form.err": "Please fill in all fields correctly.",
      "contact.form.ok": "Message sent — thank you! I'll reply soon. ✨",
      "contact.form.sending": "Sending…",
      "contact.form.fail": "Failed to send. Please retry or email maminirinacinthiasevigne@gmail.com",
      "contact.form.needActivation": "Form needs activation: open the FormSubmit email and click « Activate Form ». Check Spam and Promotions.",
      "footer.status": "Open to opportunities",
      "footer.invite": "Got a project in mind? <a href=\"#contact\">Let's talk</a>",
      "footer.cv": "CV",
      "footer.github": "GitHub",
      "footer.linkedin": "LinkedIn",
      "footer.email": "Email",
      "footer.top": "↑ Back to top",
      "footer.copy": "© {year} MAMINIRINA Cinthia Sevigne — Made with ❤️ and lots of coffee.",
      "footer.role": "Systems, networks & security engineer",
      "marquee.cyber": "Cybersecurity",
      "tag.portail": "Captive portal"
    }
  };

  let lang = "fr";
  try {
    lang = localStorage.getItem("portfolio-lang") === "en" ? "en" : "fr";
  } catch (e) {}

  const t = (key) => (dict[lang] && dict[lang][key]) || dict.fr[key] || key;

  const applyLang = (next, persist) => {
    lang = next === "en" ? "en" : "fr";
    if (persist) {
      try { localStorage.setItem("portfolio-lang", lang); } catch (e) {}
    }
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      let val = t(key);
      if (key === "footer.copy") {
        val = val.replace("{year}", String(new Date().getFullYear()));
      }
      if (el.hasAttribute("data-i18n-html")) el.innerHTML = val;
      else el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      el.placeholder = t(el.getAttribute("data-i18n-ph"));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      el.title = t(el.getAttribute("data-i18n-title"));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      el.alt = t(el.getAttribute("data-i18n-alt"));
    });

    const titleEl = document.querySelector("title");
    if (titleEl) titleEl.textContent = t("meta.title");
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute("content", t("meta.desc"));

    const yearEl = document.getElementById("year");
    if (yearEl && !yearEl.dataset.fixed) {
      /* year filled by main.js */
    }

    const langBtn = document.getElementById("langToggle");
    if (langBtn) {
      langBtn.setAttribute("aria-label", t("lang.label"));
      langBtn.title = t("lang.label");
      langBtn.querySelector(".lang-code").textContent = lang.toUpperCase();
      langBtn.dataset.lang = lang;
    }

    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
  };

  window.I18N = { t, applyLang, get lang() { return lang; } };
})();
