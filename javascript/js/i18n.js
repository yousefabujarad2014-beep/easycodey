/* EasyCodey meertaligheid: Nederlands (standaard), Engels en Frans.
   De sleutels zijn de bestaande Nederlandse teksten. Zo blijft de app ook
   zonder vertaling werken: onbekende teksten blijven gewoon Nederlands. */

import { UI_PAIRS } from "../data/ui-i18n.js";

const STORE_KEY = "easycodey.locale.v1";
export const LOCALES = ["nl", "en", "fr"];
export const LOCALE_NAMES = {
  nl: "Nederlands",
  en: "English",
  fr: "Français"
};

/* [English, Français] per Nederlandse sleutel. */
const PAIRS = {
  /* --- algemeen / navigatie --- */
  "Sluiten": ["Close", "Fermer"],
  "Annuleren": ["Cancel", "Annuler"],
  "Ja": ["Yes", "Oui"],
  "Nee": ["No", "Non"],
  "OK": ["OK", "OK"],
  "Terug": ["Back", "Retour"],
  "Verder": ["Continue", "Continuer"],
  "Volgende": ["Next", "Suivant"],
  "Vorige": ["Previous", "Précédent"],
  "Klaar": ["Done", "Terminé"],
  "Klaar.": ["Done.", "Terminé."],
  "Ga verder": ["Continue", "Continuer"],
  "Begin nu": ["Start now", "Commencer"],
  "Open": ["Open", "Ouvrir"],
  "Bekijk": ["View", "Voir"],
  "Kopieer": ["Copy", "Copier"],
  "Kopiëren lukte niet.": ["Copying failed.", "La copie a échoué."],
  "Code gekopieerd.": ["Code copied.", "Code copié."],
  "Alle projectcode gekopieerd.": ["All project code copied.", "Tout le code du projet a été copié."],
  "Deeltekst gekopieerd. Plak hem in WhatsApp, e-mail of een bericht.": ["Text copied. Paste it into WhatsApp, email or a message.", "Texte copié. Collez-le dans WhatsApp, un e-mail ou un message."],
  "Kopieer IBAN": ["Copy IBAN", "Copier l'IBAN"],
  "Kopieer gegevens": ["Copy details", "Copier les informations"],
  "IBAN gekopieerd.": ["IBAN copied.", "IBAN copié."],
  "Betaalgegevens gekopieerd.": ["Payment details copied.", "Informations de paiement copiées."],
  "Betaal met PayPal": ["Pay with PayPal", "Payer avec PayPal"],
  "Betaal direct met PayPal": ["Pay directly with PayPal", "Payer directement avec PayPal"],
  "Betaal met PayPal of je bankapp": ["Pay with PayPal or your bank app", "Paie avec PayPal ou ton application bancaire"],
  "Betaal direct met PayPal, of scan de QR met je bankapp. Daarna vraag je je code aan.": [
    "Pay directly with PayPal, or scan the QR with your bank app. Then request your code.",
    "Paie directement avec PayPal ou scanne le QR avec ton application bancaire. Demande ensuite ton code."
  ],
  "Na je betaling vraag je hieronder je code aan.": ["After paying, request your code below.", "Après le paiement, demande ton code ci-dessous."],
  "PayPal": ["PayPal", "PayPal"],
  "Bankapp": ["Bank app", "Application bancaire"],
  "Betaalmethode": ["Payment method", "Moyen de paiement"],
  "Gekozen": ["Selected", "Sélectionné"],
  "Stap 1: kies je plan": ["Step 1: choose your plan", "Étape 1 : choisis ta formule"],
  "Stap 2: betalen": ["Step 2: payment", "Étape 2 : paiement"],
  "Stap 3: je code": ["Step 3: your code", "Étape 3 : ton code"],
  "Hoe wil je betalen?": ["How do you want to pay?", "Comment veux-tu payer ?"],
  "Je koos": ["You chose", "Tu as choisi"],
  "Kies PayPal of je bankapp.": ["Choose PayPal or your bank app.", "Choisis PayPal ou ton application bancaire."],
  "Betaal met je bankapp.": ["Pay with your bank app.", "Paie avec ton application bancaire."],
  "Daarna vraag je je code aan.": ["Then request your code.", "Demande ensuite ton code."],
  "Kopieer betaalgegevens": ["Copy payment details", "Copier les informations de paiement"],
  "Betaald? Vraag je code aan": ["Paid? Request your code", "Payé ? Demande ton code"],
  "Plan": ["Plan", "Formule"],
  "Waarom krijg ik de code niet meteen?": [
    "Why don't I get the code right away?",
    "Pourquoi ne reçois-je pas le code tout de suite ?"
  ],
  "We controleren eerst of je betaling echt is gedaan. Daarna sturen we je code per e-mail. Zo blijft Pro eerlijk voor iedereen.": [
    "We first check that your payment really went through. Then we email your code. That keeps Pro fair for everyone.",
    "Nous vérifions d'abord que ton paiement a bien eu lieu. Ensuite nous t'envoyons ton code par e-mail. Ainsi Pro reste juste pour tout le monde."
  ],
  "PayPal wordt geladen…": ["Loading PayPal…", "Chargement de PayPal…"],
  "PayPal is nu niet beschikbaar. Kies de bankapp of mail ons.": [
    "PayPal is unavailable right now. Choose the bank app or email us.",
    "PayPal est indisponible pour le moment. Choisis l'application bancaire ou envoie-nous un e-mail."
  ],
  "Doneer met PayPal": ["Donate with PayPal", "Faire un don avec PayPal"],
  "Kies je bedrag in PayPal. Bedankt voor je steun!": ["Choose your amount in PayPal. Thank you for your support!", "Choisis ton montant dans PayPal. Merci pour ton soutien !"],
  "Kies je bedrag in PayPal. Daarna is je donatie klaar.": ["Choose your amount in PayPal. Your donation is then complete.", "Choisis ton montant dans PayPal. Ton don est ensuite terminé."],
  "Alles": ["All", "Tout"],
  "Alle projecten": ["All projects", "Tous les projets"],
  "Alle projecten — EasyCodey": ["All projects — EasyCodey", "Tous les projets — EasyCodey"],
  "Alle JavaScript-projecten": ["All JavaScript projects", "Tous les projets JavaScript"],
  "Home": ["Home", "Accueil"],
  "Startpagina": ["Home", "Accueil"],
  "Profiel": ["Profile", "Profil"],
  "Mijn profiel": ["My profile", "Mon profil"],
  "Mijn profiel — EasyCodey": ["My profile — EasyCodey", "Mon profil — EasyCodey"],
  "Voortgang": ["Progress", "Progression"],
  "Jouw voortgang": ["Your progress", "Votre progression"],
  "Jouw voortgang — EasyCodey": ["Your progress — EasyCodey", "Votre progression — EasyCodey"],
  "Mijn EasyCodey-voortgang": ["My EasyCodey progress", "Ma progression EasyCodey"],
  "Diploma": ["Diploma", "Diplôme"],
  "Diploma — EasyCodey": ["Diploma — EasyCodey", "Diplôme — EasyCodey"],
  "Bekijk je diploma": ["View your diploma", "Voir votre diplôme"],
  "Mijn ideeën": ["My ideas", "Mes idées"],
  "Mijn ideeën — EasyCodey": ["My ideas — EasyCodey", "Mes idées — EasyCodey"],
  "Instellingen": ["Settings", "Paramètres"],
  "Instellingen opgeslagen.": ["Settings saved.", "Paramètres enregistrés."],
  "Taal": ["Language", "Langue"],
  "Taalkeuze": ["Language", "Choix de la langue"],
  "Op dit apparaat bewaard.": ["Saved on this device.", "Enregistré sur cet appareil."],
  "Doneren": ["Donate", "Faire un don"],
  "Doneer aan EasyCodey": ["Donate to EasyCodey", "Faire un don à EasyCodey"],
  "Steun EasyCodey": ["Support EasyCodey", "Soutenir EasyCodey"],
  "Steun maandelijks": ["Support monthly", "Soutenir chaque mois"],
  "Rechtstreeks overschrijven": ["Bank transfer", "Virement bancaire"],
  "Meer over steunen": ["More about supporting", "En savoir plus sur le soutien"],
  "Kopieer IBAN": ["Copy IBAN", "Copier l'IBAN"],
  "Zoek een project": ["Search a project", "Rechercher un projet"],
  "Zoeken": ["Search", "Rechercher"],
  "Zoekfunctie": ["Search", "Recherche"],
  "Filter": ["Filter", "Filtre"],
  "Filters": ["Filters", "Filtres"],
  "Filter op tijdsduur": ["Filter by duration", "Filtrer par durée"],
  "Sorteer projecten": ["Sort projects", "Trier les projets"],
  "Sorteren": ["Sort", "Trier"],
  "Wis filters": ["Clear filters", "Effacer les filtres"],
  "Meer laden": ["Load more", "Charger plus"],
  "Categorie": ["Category", "Catégorie"],
  "Niveau": ["Level", "Niveau"],
  "Tijdsduur": ["Duration", "Durée"],
  "Beginner": ["Beginner", "Débutant"],
  "Gemiddeld": ["Intermediate", "Intermédiaire"],
  "Gevorderd": ["Advanced", "Avancé"],
  "Aanbevolen": ["Recommended", "Recommandé"],
  "Kortste duur": ["Shortest duration", "Durée la plus courte"],
  "Moeilijkheid": ["Difficulty", "Difficulté"],
  "2 uur": ["2 hours", "2 heures"],
  "Nieuwste": ["Newest", "Plus récents"],
  "Naam (A-Z)": ["Name (A-Z)", "Nom (A-Z)"],
  "Kort": ["Short", "Court"],
  "Moeilijk": ["Hard", "Difficile"],
  "Alle niveaus": ["All levels", "Tous les niveaux"],
  "Alle categorieën": ["All categories", "Toutes les catégories"],
  "Alle tijden": ["All durations", "Toutes les durées"],

  /* --- home / projecten --- */
  "161 JavaScript-projecten, stap voor stap uitgelegd. Met voortgang, een programmeer-editor en een AI-coach.": ["161 JavaScript projects explained step by step. With progress, a code editor and an AI coach.", "161 projets JavaScript expliqués étape par étape. Avec progression, un éditeur de code et un coach IA."],
  "161 JavaScript-projecten, stap voor stap uitgelegd. Programmeer direct in je browser.": ["161 JavaScript projects explained step by step. Code right in your browser.", "161 projets JavaScript expliqués étape par étape. Codez directement dans votre navigateur."],
  "Leer gratis JavaScript met 161 projecten op EasyCodey.": ["Learn JavaScript for free with 161 projects on EasyCodey.", "Apprenez JavaScript gratuitement avec 161 projets sur EasyCodey."],
  "Nieuw hier?": ["New here?", "Nouveau ici ?"],
  "Begin met één klein project.": ["Start with one small project.", "Commencez par un petit projet."],
  "Begin met een project": ["Start with a project", "Commencez par un projet"],
  "Ik leg elke stap uit.": ["I explain every step.", "J'explique chaque étape."],
  "korte stappen.": ["short steps.", "étapes courtes."],
  "Later": ["Later", "Plus tard"],
  "Verder waar je was": ["Continue where you were", "Reprendre là où vous étiez"],
  "Verder waar je was": ["Continue where you were", "Reprendre là où vous étiez"],
  "Bekijk project": ["View project", "Voir le projet"],
  "Je hebt dit project al afgerond. Bekijk het nog eens of kies iets nieuws.": ["You have already finished this project. Review it or choose something new.", "Vous avez déjà terminé ce projet. Revoyez-le ou choisissez autre chose."],
  "stappen klaar. Ga gewoon verder.": ["steps done. Just carry on.", "étapes terminées. Continuez simplement."],
  "van": ["of", "sur"],
  "Projecten met voortgang": ["Projects with progress", "Projets avec progression"],
  "nog niet afgerond": ["not finished yet", "pas encore terminé"],
  "✓ Afgerond": ["✓ Completed", "✓ Terminé"],
  "Geen projecten gevonden": ["No projects found", "Aucun projet trouvé"],
  "Geen projecten in deze categorie": ["No projects in this category", "Aucun projet dans cette catégorie"],
  "Geen projecten in deze selectie.": ["No projects in this selection.", "Aucun projet dans cette sélection."],
  "Geen geldige projecten gevonden.": ["No valid projects found.", "Aucun projet valide trouvé."],
  "Kies een andere categorie.": ["Choose another category.", "Choisissez une autre catégorie."],
  "Pas je filters aan of vraag de AI om een project op maat.": ["Adjust your filters or ask the AI for a custom project.", "Ajustez vos filtres ou demandez à l'IA un projet sur mesure."],
  "Bedoelde je …?": ["Did you mean …?", "Vouliez-vous dire … ?"],
  "Kleine typfout? Misschien bedoelde je een van deze:": ["Small typo? Maybe you meant one of these:", "Petite faute ? Vouliez-vous dire l'un de ceux-ci :"],
  "Geen projecten gevonden": ["No projects found", "Aucun projet trouvé"],
  "Deze pagina bestaat niet": ["This page does not exist", "Cette page n'existe pas"],
  "Project niet gevonden": ["Project not found", "Projet introuvable"],
  "Dit project bestaat niet meer of de link is oud.": ["This project no longer exists or the link is old.", "Ce projet n'existe plus ou le lien est ancien."],
  "Ga terug naar de projectbibliotheek en kies een project.": ["Go back to the project library and choose a project.", "Revenez à la bibliothèque de projets et choisissez-en un."],
  "Project afgerond! 🎉": ["Project completed! 🎉", "Projet terminé ! 🎉"],
  "Project afgerond. Goed bezig!": ["Project completed. Well done!", "Projet terminé. Bravo !"],
  "Markeer als afgerond": ["Mark as completed", "Marquer comme terminé"],
  "Vink een stap af zodra je code werkt.": ["Tick a step as soon as your code works.", "Cochez une étape dès que votre code fonctionne."],
  "Test je code na elke stap.": ["Test your code after every step.", "Testez votre code après chaque étape."],
  "Bewaar een werkende versie voordat je verder bouwt.": ["Save a working version before building further.", "Enregistrez une version fonctionnelle avant de continuer."],
  "Kijk naar de genoemde regel en de regel erboven. Vaak ontbreekt een dubbele punt, haakje of aanhalingsteken.": ["Look at the mentioned line and the one above it. Often a colon, bracket or quote is missing.", "Regardez la ligne indiquée et celle du dessus. Il manque souvent un deux-points, un crochet ou un guillemet."],

  /* --- detail / code --- */
  "👀 Bekijk de demo": ["👀 View the demo", "👀 Voir la démo"],
  "📖 Bekijk de code": ["📖 View the code", "📖 Voir le code"],
  "🚀 Gebruik de code": ["🚀 Use the code", "🚀 Utiliser le code"],
  "🚀 Voer uit": ["🚀 Run", "🚀 Exécuter"],
  "JavaScript-uitvoer": ["JavaScript output", "Sortie JavaScript"],
  "JavaScript-ruimte": ["JavaScript playground", "Espace JavaScript"],
  "Code-kleuren konden niet worden getekend.": ["Code colours could not be rendered.", "Les couleurs du code n'ont pas pu être affichées."],
  "Uitvoer verschijnt hier.": ["Output appears here.", "La sortie apparaît ici."],
  "Uitdaging (zelf proberen)": ["Challenge (try it yourself)", "Défi (à essayer toi-même)"],
  "Geen kant-en-klare oplossing: probeer dit zelf te bouwen.": ["No ready-made solution: try to build this yourself.", "Pas de solution toute faite : essaie de le construire toi-même."],
  "Voeg iets extra's toe, zoals een score, teller of nieuw level.": ["Add something extra, like a score, counter, or new level.", "Ajoute quelque chose en plus, comme un score, un compteur ou un nouveau niveau."],
  "Verander de teksten, kleuren of regels en maak je eigen versie.": ["Change the texts, colors, or rules and make your own version.", "Modifie les textes, les couleurs ou les règles et crée ta propre version."],
  "Bedenk één nieuwe functie en test stap voor stap of die werkt.": ["Think of one new feature and test step by step that it works.", "Imagine une nouvelle fonctionnalité et teste étape par étape qu'elle fonctionne."],
  "Pas de code aan en voer hem uit. Er zit precies één fout in.": ["Edit the code and run it. There is exactly one bug.", "Modifiez le code et exécutez-le. Il y a exactement une erreur."],
  "Bug-code bewerken": ["Edit bug code", "Modifier le code du bogue"],
  "Reset": ["Reset", "Réinitialiser"],
  "(geen uitvoer)": ["(no output)", "(aucune sortie)"],
  "Typ eerst wat code.": ["Type some code first.", "Tapez d'abord du code."],
  "Voer eerst je code uit. Daarna kan ik de fout uitleggen.": ["Run your code first. Then I can explain the error.", "Exécutez d'abord votre code. Je pourrai ensuite expliquer l'erreur."],
  "De foutregel is niet meer beschikbaar. Voer de code opnieuw uit.": ["The error line is no longer available. Run the code again.", "La ligne d'erreur n'est plus disponible. Exécutez à nouveau le code."],
  "Er ging iets mis. Lees de uitleg onder de uitvoer.": ["Something went wrong. Read the explanation below the output.", "Une erreur s'est produite. Lisez l'explication sous la sortie."],
  "Wat je kunt doen:": ["What you can do:", "Ce que vous pouvez faire :"],
  "Technische foutmelding (voor gevorderden):": ["Technical error (for advanced users):", "Erreur technique (pour les utilisateurs avancés) :"],
  "Kopieer alle code": ["Copy all code", "Copier tout le code"],
  "Regel": ["Line", "Ligne"],
  "kolom": ["column", "colonne"],
  "Projectcode opnieuw geladen.": ["Project code reloaded.", "Code du projet rechargé."],
  "Projectcode opnieuw laden? Je aanpassingen in de editor worden vervangen.": ["Reload project code? Your editor changes will be replaced.", "Recharger le code du projet ? Vos modifications seront remplacées."],
  "De demo kon niet laden. Je ziet nu de volledige code.": ["The demo could not load. You now see the full code.", "La démo n'a pas pu se charger. Vous voyez maintenant le code complet."],
  "Preview-module niet geladen, code-weergave blijft werken.": ["Preview module not loaded, code view still works.", "Module d'aperçu non chargé, la vue code fonctionne toujours."],
  "Er is nog geen code om te downloaden.": ["There is no code to download yet.", "Il n'y a pas encore de code à télécharger."],
  "Je code is gedownload.": ["Your code has been downloaded.", "Votre code a été téléchargé."],
  "Downloaden lukte niet. Controleer je internet en probeer opnieuw.": ["Download failed. Check your internet and try again.", "Échec du téléchargement. Vérifiez votre connexion et réessayez."],

  /* --- javascript / editor --- */
  "JavaScript-uitvoer": ["JavaScript output", "Sortie JavaScript"],
  "JavaScript-ruimte": ["JavaScript playground", "Espace JavaScript"],
  "JavaScript wordt gedownload (eenmalig, ±10 MB)…": ["JavaScript is downloading (once, ~10 MB)…", "Téléchargement de JavaScript (une fois, ~10 Mo)…"],
  "JavaScript laden (eenmalig, ±10 MB)…": ["Loading JavaScript (once, ~10 MB)…", "Chargement de JavaScript (une fois, ~10 Mo)…"],
  "JavaScript kon niet worden gedownload. Probeer het later opnieuw.": ["JavaScript could not be downloaded. Try again later.", "JavaScript n'a pas pu être téléchargé. Réessayez plus tard."],
  "JavaScript kon niet worden geladen.": ["JavaScript could not be loaded.", "JavaScript n'a pas pu être chargé."],
  "JavaScript kon niet worden geladen. Controleer je internetverbinding.": ["JavaScript could not be loaded. Check your internet connection.", "JavaScript n'a pas pu être chargé. Vérifiez votre connexion Internet."],
  "JavaScript is klaar voor offline gebruik.": ["JavaScript is ready for offline use.", "JavaScript est prêt pour une utilisation hors ligne."],
  "JavaScript is al klaar voor offline gebruik.": ["JavaScript is already ready for offline use.", "JavaScript est déjà prêt pour une utilisation hors ligne."],
  "Klaar: JavaScript werkt nu ook zonder internet.": ["Done: JavaScript now works offline too.", "Terminé : JavaScript fonctionne aussi hors ligne."],
  "Sneltoetsen voor code": ["Keyboard shortcuts for code", "Raccourcis clavier pour le code"],
  "Tekens in je editor": ["Characters in your editor", "Caractères dans votre éditeur"],
  "Weet je zeker dat je je code wilt wissen?": ["Are you sure you want to clear your code?", "Voulez-vous vraiment effacer votre code ?"],
  "Toon wachtwoord": ["Show password", "Afficher le mot de passe"],
  "Verberg wachtwoord": ["Hide password", "Masquer le mot de passe"],
  "Code of wachtwoord": ["Code or password", "Code ou mot de passe"],

  /* --- profiel / account --- */
  "Jouw naam": ["Your name", "Votre nom"],
  "Jouw wachtwoord": ["Your password", "Votre mot de passe"],
  "Bijv. Yousef": ["e.g. Yousef", "ex. Yousef"],
  "Kies je account": ["Choose your account", "Choisissez votre compte"],
  "Kies een naam, een sterk wachtwoord en een e-mailadres of telefoonnummer. Je voortgang blijft op dit apparaat.": ["Choose a name, a strong password and an email address or phone number. Your progress stays on this device.", "Choisissez un nom, un mot de passe solide et une adresse e-mail ou un numéro de téléphone. Votre progression reste sur cet appareil."],
  "Profielen op dit toestel": ["Profiles on this device", "Profils sur cet appareil"],
  "Gast": ["Guest", "Invité"],
  "Account niet gevonden.": ["Account not found.", "Compte introuvable."],
  "Geen account met deze naam. Maak er eerst een aan.": ["No account with this name. Create one first.", "Aucun compte avec ce nom. Créez-en un d'abord."],
  "Er bestaat al een account met deze naam.": ["An account with this name already exists.", "Un compte avec ce nom existe déjà."],
  "Dat wachtwoord klopt niet.": ["That password is incorrect.", "Ce mot de passe est incorrect."],
  "Dat wachtwoord klopt niet. Probeer opnieuw.": ["That password is incorrect. Try again.", "Ce mot de passe est incorrect. Réessayez."],
  "Die code of dat wachtwoord klopt niet. Probeer opnieuw.": ["That code or password is incorrect. Try again.", "Ce code ou mot de passe est incorrect. Réessayez."],
  "Profiel niet gevonden.": ["Profile not found.", "Profil introuvable."],
  "Account verwijderd.": ["Account deleted.", "Compte supprimé."],
  "Het eigenaarsaccount kan niet verwijderd worden.": ["The owner account cannot be deleted.", "Le compte propriétaire ne peut pas être supprimé."],
  "Deze naam is voorbehouden voor de eigenaar van EasyCodey.": ["This name is reserved for the owner of EasyCodey.", "Ce nom est réservé au propriétaire d'EasyCodey."],
  "Vul je naam in.": ["Enter your name.", "Saisissez votre nom."],
  "Kies een naam van minstens 2 tekens.": ["Choose a name of at least 2 characters.", "Choisissez un nom d'au moins 2 caractères."],
  "Kies een wachtwoord van minstens 4 tekens.": ["Choose a password of at least 4 characters.", "Choisissez un mot de passe d'au moins 4 caractères."],
  "Kies een wachtwoord van minstens 8 tekens.": ["Choose a password of at least 8 characters.", "Choisissez un mot de passe d'au moins 8 caractères."],
  "Gebruik ook letters en cijfers in je wachtwoord.": ["Use letters and numbers in your password.", "Utilisez des lettres et des chiffres dans votre mot de passe."],
  "Kies een wachtwoord van maximaal 64 tekens.": ["Choose a password of at most 64 characters.", "Choisissez un mot de passe de 64 caractères maximum."],
  "Naam mag niet leeg zijn.": ["Name cannot be empty.", "Le nom ne peut pas être vide."],
  "Welkom terug": ["Welcome back", "Bon retour"],
  "Test je code na elke stap.": ["Test your code after every step.", "Testez votre code après chaque étape."],

  /* --- veilige aanmelding --- */
  "Nieuw account": ["New account", "Nouveau compte"],
  "Naam": ["Name", "Nom"],
  "Wachtwoord": ["Password", "Mot de passe"],
  "Doe mee": ["Join", "Rejoindre"],
  "Maak mijn account": ["Create my account", "Créer mon compte"],
  "Neem mijn huidige voortgang mee": ["Include my current progress", "Inclure ma progression actuelle"],
  "Uitloggen": ["Log out", "Se déconnecter"],
  "Naam, wachtwoord en e-mail of telefoon. Klaar.": ["Name, password and email or phone. Done.", "Nom, mot de passe et e-mail ou téléphone. C'est prêt."],
  "Minstens 8 tekens, letters en cijfers": ["At least 8 characters, letters and numbers", "Au moins 8 caractères, lettres et chiffres"],
  "E-mailadres": ["Email address", "Adresse e-mail"],
  "of telefoon": ["or phone", "ou téléphone"],
  "naam@voorbeeld.be": ["name@example.com", "nom@exemple.be"],
  "Telefoonnummer": ["Phone number", "Numéro de téléphone"],
  "of e-mail": ["or email", "ou e-mail"],
  "+32 466 47 66 52": ["+32 466 47 66 52", "+32 466 47 66 52"],
  "Minstens 8 tekens met letters en cijfers. Vul een e-mailadres óf een telefoonnummer in — bij voorkeur beide.": ["At least 8 characters with letters and numbers. Enter an email address or a phone number — preferably both.", "Au moins 8 caractères avec lettres et chiffres. Saisissez une adresse e-mail ou un numéro de téléphone — de préférence les deux."],
  "Online account op de server": ["Online account on the server", "Compte en ligne sur le serveur"],
  "Online account op de server (met verificatiecode)": ["Online account on the server (with verification code)", "Compte en ligne sur le serveur (avec code de vérification)"],
  "Verificatiecode": ["Verification code", "Code de vérification"],
  "6 cijfers": ["6 digits", "6 chiffres"],
  "De code verschijnt in de serverlog of wordt naar de ingestelde webhook gestuurd.": ["The code appears in the server log or is sent to the configured webhook.", "Le code apparaît dans le journal du serveur ou est envoyé au webhook configuré."],
  "Bevestig mijn account": ["Verify my account", "Vérifier mon compte"],
  "Account aangemaakt. Vul nu de verificatiecode in.": ["Account created. Enter the verification code now.", "Compte créé. Saisissez maintenant le code de vérification."],
  "✓ E-mail of telefoon nodig": ["✓ Email or phone required", "✓ E-mail ou téléphone requis"],
  "E-mail of telefoon nodig": ["Email or phone required", "E-mail ou téléphone requis"],
  "Vul een e-mailadres of telefoonnummer in.": ["Enter an email address or phone number.", "Saisissez une adresse e-mail ou un numéro de téléphone."],
  "Vul een geldig e-mailadres in, bijvoorbeeld naam@voorbeeld.be.": ["Enter a valid email address, for example name@example.com.", "Saisissez une adresse e-mail valide, par exemple nom@exemple.be."],
  "Vul een geldig telefoonnummer in, bijvoorbeeld +32 466 47 66 52.": ["Enter a valid phone number, for example +32 466 47 66 52.", "Saisissez un numéro de téléphone valide, par exemple +32 466 47 66 52."],
  "Die naam, dat e-mailadres of dat nummer is al geregistreerd.": ["That name, email address or number is already registered.", "Ce nom, cette adresse e-mail ou ce numéro est déjà enregistré."],
  "Bevestig eerst je account met de verificatiecode.": ["Verify your account first with the verification code.", "Vérifiez d'abord votre compte avec le code de vérification."],
  "De code is verlopen. Maak opnieuw een account aan.": ["The code has expired. Create the account again.", "Le code a expiré. Créez à nouveau le compte."],
  "De server is nu niet bereikbaar.": ["The server is unavailable right now.", "Le serveur n'est pas disponible pour le moment."],

  /* --- voortgang / streak / diploma --- */
  "Dagelijkse leerserie": ["Daily learning streak", "Série d'apprentissage quotidienne"],
  "Je leerserie: dagen op rij geoefend": ["Your streak: days practised in a row", "Votre série : jours d'entraînement consécutifs"],
  "dag": ["day", "jour"],
  "dagen": ["days", "jours"],
  "op rij": ["in a row", "d'affilée"],
  "beste:": ["best:", "record :"],
  "beste serie": ["best streak", "meilleure série"],
  "dagen geoefend": ["days practised", "jours d'entraînement"],
  "Vandaag is de eerste dag van je serie. Kom morgen terug om hem te verlengen.": ["Today is the first day of your streak. Come back tomorrow to extend it.", "Aujourd'hui est le premier jour de votre série. Revenez demain pour la prolonger."],
  "Je hebt vandaag al geoefend. Mooi bezig — je serie blijft groeien!": ["You have already practised today. Well done — your streak keeps growing!", "Vous vous êtes déjà entraîné aujourd'hui. Bravo — votre série continue de grandir !"],
  "Oefen vandaag om je serie te verlengen.": ["Practise today to extend your streak.", "Entraînez-vous aujourd'hui pour prolonger votre série."],
  "Op weg naar je diploma": ["On your way to your diploma", "En route vers votre diplôme"],
  "Groot EasyCodey-diploma": ["Large EasyCodey diploma", "Grand diplôme EasyCodey"],
  "Je grote diploma is klaar om te printen.": ["Your large diploma is ready to print.", "Votre grand diplôme est prêt à imprimer."],
  "Voor de oprichter en eigenaar van EasyCodey: voor het bouwen, beheren en blijven verbeteren van een gratis leerplek voor iedereen.": ["For the founder and owner of EasyCodey: for building, managing and continuously improving a free learning place for everyone.", "Pour le fondateur et propriétaire d'EasyCodey : pour construire, gérer et améliorer sans cesse un lieu d'apprentissage gratuit pour tous."],
  "Je hebt 10 JavaScript-projecten helemaal afgerond en laten zien dat je stap voor stap kunt bouwen, testen en verbeteren.": ["You have completed 10 JavaScript projects and shown that you can build, test and improve step by step.", "Vous avez terminé 10 projets JavaScript et montré que vous savez construire, tester et améliorer étape par étape."],
  "Diploma Bedrijfseigenaar": ["Business Owner Diploma", "Diplôme de propriétaire d'entreprise"],
  "EasyCodey-diploma": ["EasyCodey diploma", "Diplôme EasyCodey"],
  "Voortgang gewist.": ["Progress cleared.", "Progression effacée."],
  "Voortgang gereset.": ["Progress reset.", "Progression réinitialisée."],
  "Alles is gewist. Je begint met een lege app.": ["Everything has been cleared. You start with an empty app.", "Tout a été effacé. Vous partez d'une application vide."],
  "Niets gewist. Typ precies WISSEN om te bevestigen.": ["Nothing cleared. Type WISSEN exactly to confirm.", "Rien n'a été effacé. Tapez exactement WISSEN pour confirmer."],
  "Typ WISSEN (met hoofdletters) om alles te verwijderen:": ["Type WISSEN (in capitals) to delete everything:", "Tapez WISSEN (en majuscules) pour tout supprimer :"],
  "Bezig met opruimen…": ["Cleaning up…", "Nettoyage en cours…"],

  /* --- tellers --- */
  "unieke bezoekers": ["unique visitors", "visiteurs uniques"],
  "unieke installaties": ["unique installs", "installations uniques"],
  "actieve apps": ["active apps", "applications actives"],
  "bezoeken": ["visits", "visites"],
  "APK-downloads": ["APK downloads", "téléchargements APK"],
  "bezoek": ["visit", "visite"],
  "installatie": ["install", "installation"],
  "installaties": ["installs", "installations"],
  "downloads": ["downloads", "téléchargements"],
  "vandaag": ["today", "aujourd'hui"],
  "week": ["week", "semaine"],
  "maand": ["month", "mois"],
  "Cijfers worden opgehaald…": ["Fetching figures…", "Récupération des chiffres…"],
  "De teller is nu niet bereikbaar. Probeer het later opnieuw met de knop hierboven.": ["The counter is currently unavailable. Try again later with the button above.", "Le compteur est momentanément indisponible. Réessayez plus tard avec le bouton ci-dessus."],
  "De teller antwoordt even niet. Dit zijn de laatst bekende cijfers. Probeer het zo opnieuw met de knop hierboven.": ["The counter is not responding. These are the last known figures. Try again shortly with the button above.", "Le compteur ne répond pas. Voici les derniers chiffres connus. Réessayez bientôt avec le bouton ci-dessus."],
  "De teller antwoordt (gecontroleerd om": ["The counter responded (checked at", "Le compteur a répondu (vérifié à"],
  "Alle cijfers staan op 0 omdat er nog geen bezoek is dat meetelt. Jouw eigen toestel en tests tellen nooit mee.": ["All figures are 0 because there is no counted visit yet. Your own device and tests never count.", "Tous les chiffres sont à 0 car aucune visite n'a encore été comptée. Votre propre appareil et les tests ne comptent jamais."],
  "Deze vergelijking groeit terwijl je het paneel vaker opent. Alleen op dit toestel bewaard.": ["This comparison grows as you open the panel more often. Saved on this device only.", "Cette comparaison grandit à mesure que vous ouvrez le panneau. Enregistré uniquement sur cet appareil."],
  "Nog geen vergelijking. Open het paneel later opnieuw om het verschil te zien.": ["No comparison yet. Open the panel again later to see the difference.", "Aucune comparaison pour l'instant. Rouvrez le panneau plus tard pour voir la différence."],

  /* --- AI-coach --- */
  "AI-coach": ["AI coach", "Coach IA"],
  "Chat met EasyCoach": ["Chat with EasyCoach", "Discuter avec EasyCoach"],
  "Berichten in je AI-gesprek": ["Messages in your AI conversation", "Messages dans votre conversation IA"],
  "Typ je antwoord in het venster bovenaan…": ["Type your answer in the box above…", "Tapez votre réponse dans le champ ci-dessus…"],
  "Gesprek wissen": ["Clear conversation", "Effacer la conversation"],
  "Context wissen": ["Clear context", "Effacer le contexte"],
  "Verstuur bericht": ["Send message", "Envoyer le message"],
  "Sluit AI-coach": ["Close AI coach", "Fermer le coach IA"],
  "AI-instellingen": ["AI settings", "Paramètres IA"],
  "Spreek antwoorden uit": ["Read replies aloud", "Lire les réponses à voix haute"],
  "Spreek antwoorden niet meer uit": ["Stop reading replies", "Arrêter la lecture des réponses"],
  "Praat je bericht in": ["Dictate your message", "Dictez votre message"],
  "Microfoon uitzetten": ["Turn off microphone", "Couper le micro"],
  "Ik luister…": ["I'm listening…", "J'écoute…"],
  "Antwoord opnieuw afspelen": ["Replay answer", "Réécouter la réponse"],
  "Antwoorden worden voorgelezen.": ["Replies will be read aloud.", "Les réponses seront lues à voix haute."],
  "Antwoorden worden niet meer voorgelezen.": ["Replies will no longer be read aloud.", "Les réponses ne seront plus lues à voix haute."],
  "Spraak invoer wordt niet ondersteund door deze browser.": ["Voice input is not supported in this browser.", "La saisie vocale n'est pas prise en charge par ce navigateur."],
  "Spraak uitvoer wordt niet ondersteund door deze browser.": ["Voice output is not supported in this browser.", "La lecture vocale n'est pas prise en charge par ce navigateur."],
  "De microfoon is niet toegestaan. Controleer je browserinstellingen.": ["Microphone access is not allowed. Check your browser settings.", "L'accès au micro n'est pas autorisé. Vérifiez les paramètres de votre navigateur."],
  "Ik kon niets horen. Probeer het opnieuw.": ["I couldn't hear you. Please try again.", "Je ne vous ai pas entendu. Réessayez."],
  "Spraakherkenning is even niet bereikbaar. Probeer het later opnieuw.": ["Voice recognition is temporarily unavailable. Try again later.", "La reconnaissance vocale est momentanément indisponible. Réessayez plus tard."],
  "Ik kon de microfoon niet openen.": ["I couldn't open the microphone.", "Je n'ai pas pu ouvrir le micro."],
  "Spraak invoer werkte even niet. Probeer het opnieuw.": ["Voice input did not work just now. Please try again.", "La saisie vocale n'a pas fonctionné. Réessayez."],
  "AI-coach gratis online": ["AI coach free online", "Coach IA gratuit en ligne"],
  "AI-coach met jouw sleutel": ["AI coach with your key", "Coach IA avec votre clé"],
  "AI-coach online": ["AI coach online", "Coach IA en ligne"],
  "offline coach": ["offline coach", "coach hors ligne"],
  "De online AI-coach staat uit.": ["The online AI coach is off.", "Le coach IA en ligne est désactivé."],
  "De AI is niet bereikbaar.": ["The AI is unavailable.", "L'IA est indisponible."],
  "De AI gaf geen JSON terug.": ["The AI returned no JSON.", "L'IA n'a renvoyé aucun JSON."],
  "De AI gaf te weinig stappen terug.": ["The AI returned too few steps.", "L'IA a renvoyé trop peu d'étapes."],
  "Leeg antwoord van de AI.": ["Empty reply from the AI.", "Réponse vide de l'IA."],
  "Op de server staat al een sleutel. Laat dit leeg om die te gebruiken.": ["The server already has a key. Leave this empty to use it.", "Le serveur possède déjà une clé. Laissez ce champ vide pour l'utiliser."],
  "Alleen nodig als de server erom vraagt": ["Only needed if the server asks for it", "Uniquement si le serveur le demande"],
  "Leg deze stap simpeler uit.": ["Explain this step more simply.", "Expliquez cette étape plus simplement."],
  "Leg dit simpeler uit.": ["Explain this more simply.", "Expliquez cela plus simplement."],
  "Leg uit hoe ik een begin maak met JavaScript en wat ik nodig heb.": ["Explain how to get started with JavaScript and what I need.", "Expliquez comment débuter avec JavaScript et ce dont j'ai besoin."],
  "Waarom werkt deze code?": ["Why does this code work?", "Pourquoi ce code fonctionne-t-il ?"],
  "Waar moet ik op letten bij dit project?": ["What should I watch out for in this project?", "À quoi dois-je faire attention dans ce projet ?"],
  "Ik bedoelde iets anders.": ["I meant something else.", "Je voulais dire autre chose."],
  "Ik begrijp een begrip niet goed. Leg het me stap voor stap uit met een klein voorbeeld.": ["I don't understand a concept well. Explain it step by step with a small example.", "Je ne comprends pas bien un concept. Expliquez-le étape par étape avec un petit exemple."],
  "Mijn code geeft een foutmelding. Help me stap voor stap met debuggen.": ["My code gives an error. Help me debug step by step.", "Mon code affiche une erreur. Aidez-moi à déboguer étape par étape."],
  "Mijn code werkt niet. Ik plak zo mijn code en de foutmelding.": ["My code doesn't work. I'll paste my code and the error.", "Mon code ne fonctionne pas. Je vais coller mon code et l'erreur."],
  "Ik heb nog geen idee. Stel me drie vragen om een project te kiezen dat bij me past.": ["I have no idea yet. Ask me three questions to choose a project that suits me.", "Je n'ai pas encore d'idée. Posez-moi trois questions pour choisir un projet qui me convient."],
  "Ik wil iets maken, maar ik heb nog geen code. Help me eerst mijn doel kiezen.": ["I want to build something but have no code yet. Help me choose a goal first.", "Je veux créer quelque chose mais n'ai pas encore de code. Aidez-moi d'abord à choisir un objectif."],
  "Kies samen met mij een project dat past bij mijn niveau en de tijd die ik heb.": ["Help me choose a project that fits my level and the time I have.", "Aidez-moi à choisir un projet adapté à mon niveau et au temps dont je dispose."],
  "Goede vraag": ["Good question", "Bonne question"],

  /* --- editor / generator / import --- */
  "Beschrijf je idee en laat EasyCoach er een compleet stappenplan van maken.": ["Describe your idea and let EasyCoach make a complete step-by-step plan.", "Décrivez votre idée et laissez EasyCoach créer un plan complet étape par étape."],
  "bijv. een budget-app, een game of een weer-dashboard": ["e.g. a budget app, a game or a weather dashboard", "ex. une application de budget, un jeu ou un tableau de bord météo"],
  "Voeg een actie toe": ["Add an action", "Ajouter une action"],
  "Dit bestand is geen geldige JSON.": ["This file is not valid JSON.", "Ce fichier n'est pas un JSON valide."],
  "Dit bestand kon niet worden geïmporteerd.": ["This file could not be imported.", "Ce fichier n'a pas pu être importé."],
  "Dit bestand lijkt geen EasyCodey-back-up.": ["This file does not look like an EasyCodey backup.", "Ce fichier ne semble pas être une sauvegarde EasyCodey."],
  "Je eigen projecten zijn geëxporteerd.": ["Your own projects have been exported.", "Vos propres projets ont été exportés."],
  "Lokale gegevens gedownload.": ["Local data downloaded.", "Données locales téléchargées."],

  /* --- installatie / netwerk --- */
  "Installeer als app": ["Install as app", "Installer comme application"],
  "Installeer EasyCodey als app": ["Install EasyCodey as app", "Installer EasyCodey comme application"],
  "📲 Zo installeer je": ["📲 How to install", "📲 Comment installer"],
  "EasyCodey als app": ["EasyCodey as an app", "EasyCodey comme application"],
  "EasyCodey staat als app op je apparaat.": ["EasyCodey is installed as an app on your device.", "EasyCodey est installé comme application sur votre appareil."],
  "Ja! EasyCodey staat als app op je apparaat.": ["Yes! EasyCodey is installed as an app on your device.", "Oui ! EasyCodey est installé comme application sur votre appareil."],
  "Mooi! Je hebt bevestigd dat EasyCodey als app op je apparaat staat.": ["Great! You confirmed EasyCodey is installed as an app on your device.", "Super ! Vous avez confirmé que EasyCodey est installé comme application sur votre appareil."],
  "EasyCodey wordt geïnstalleerd.": ["EasyCodey is being installed.", "EasyCodey est en cours d'installation."],
  "Installatie geannuleerd. Je kunt het later opnieuw proberen.": ["Installation cancelled. You can try again later.", "Installation annulée. Vous pouvez réessayer plus tard."],
  "Je browser toont geen installatievenster. Volg de stappen hierboven of open de uitleg.": ["Your browser does not show an install prompt. Follow the steps above or open the guide.", "Votre navigateur n'affiche pas d'invite d'installation. Suivez les étapes ci-dessus ou ouvrez le guide."],
  "iPhone of iPad": ["iPhone or iPad", "iPhone ou iPad"],
  "Bekijk de EasyCodey-website": ["Visit the EasyCodey website", "Visiter le site EasyCodey"],
  "Bekijk de website ↗": ["Visit the website ↗", "Visiter le site ↗"],
  "Open de website ↗": ["Open the website ↗", "Ouvrir le site ↗"],
  "Open EasyCodey in je browser": ["Open EasyCodey in your browser", "Ouvrez EasyCodey dans votre navigateur"],
  "App-info en website": ["App info and website", "Infos sur l'application et site web"],
  "App-info en website openen": ["Open app info and website", "Ouvrir les infos et le site web"],
  "Je bent weer online.": ["You are back online.", "Vous êtes de nouveau en ligne."],
  "Je toestel lijkt offline. Zet wifi of mobiele data aan en probeer opnieuw.": ["Your device seems offline. Turn on Wi-Fi or mobile data and try again.", "Votre appareil semble hors ligne. Activez le Wi-Fi ou les données mobiles et réessayez."],
  "Je bekijkt de lokale versie. De live app gebruikt HTTPS.": ["You are viewing the local version. The live app uses HTTPS.", "Vous consultez la version locale. L'application en ligne utilise HTTPS."],
  "Beveiligde HTTPS-verbinding": ["Secure HTTPS connection", "Connexion HTTPS sécurisée"],
  "Je verbinding met EasyCodey is versleuteld.": ["Your connection to EasyCodey is encrypted.", "Votre connexion à EasyCodey est chiffrée."],
  "Nieuwe versie gevonden. De app wordt bijgewerkt…": ["New version found. The app is updating…", "Nouvelle version trouvée. Mise à jour de l'application…"],
  "Anonieme statistieken staan aan.": ["Anonymous statistics are on.", "Les statistiques anonymes sont activées."],
  "Anonieme statistieken staan uit.": ["Anonymous statistics are off.", "Les statistiques anonymes sont désactivées."],
  "De app-bestanden zijn niet volledig binnengehaald. Meestal helpt opnieuw laden of een schone start.": ["The app files were not fully downloaded. Reloading or a clean start usually helps.", "Les fichiers de l'application n'ont pas été entièrement téléchargés. Un rechargement ou un démarrage propre aide généralement."],
  "Deze functie is niet beschikbaar in deze browser.": ["This feature is not available in this browser.", "Cette fonctionnalité n'est pas disponible dans ce navigateur."],
  "Delen lukt hier niet. Kopieer de link uit de adresbalk.": ["Sharing is not available here. Copy the link from the address bar.", "Le partage n'est pas disponible ici. Copiez le lien dans la barre d'adresse."],
  "Deel je voortgang": ["Share your progress", "Partagez votre progression"],
  "Deel je diploma": ["Share your diploma", "Partagez votre diplôme"],
  "Doe mee met EasyCodey.": ["Join EasyCodey.", "Rejoignez EasyCodey."],
  "EasyCodey — Leer JavaScript door te bouwen": ["EasyCodey — Learn JavaScript by building", "EasyCodey — Apprenez JavaScript en créant"],
  "Je voortgang, eigen projecten en editor-code staan klaar. Je coach is één tik weg.": ["Your progress, own projects and editor code are ready. Your coach is one tap away.", "Votre progression, vos projets et votre code sont prêts. Votre coach est à un clic."],
  "Rekenen en variabelen": ["Arithmetic and variables", "Calculs et variables"],
  "Arrays en sorteren": ["Lists and sorting", "Listes et tri"],
  "Herhalen met een loop": ["Repeating with a loop", "Répéter avec une boucle"],
  "Een functie maken": ["Making a function", "Créer une fonction"],
  "Combineer functies, bestanden en externe bibliotheken.": ["Combine functions, files and external libraries.", "Combinez fonctions, fichiers et bibliothèques externes."],
  "Werk aan grotere projecten met architectuur, data en foutafhandeling.": ["Work on larger projects with architecture, data and error handling.", "Travaillez sur des projets plus grands avec architecture, données et gestion des erreurs."],
  "Raad het getal (zonder input)": ["Guess the number (without input)", "Devinez le nombre (sans saisie)"],
  "een spel maken": ["make a game", "créer un jeu"],
  "een verrassend beginnersproject": ["a surprising beginner project", "un projet débutant surprenant"],
  "Toon wachtwoord": ["Show password", "Afficher le mot de passe"],

  /* --- foutmeldingen javascript --- */
  "Er ging iets mis": ["Something went wrong", "Une erreur s'est produite"],
  "De code is niet geldig (SyntaxError)": ["The code is not valid (SyntaxError)", "Le code n'est pas valide (SyntaxError)"],
  "De regel is geen geldige JavaScript (SyntaxError)": ["The line is not valid JavaScript (SyntaxError)", "La ligne n'est pas du JavaScript valide (SyntaxError)"],
  "Haakje of aanhalingsteken vergeten (SyntaxError)": ["Missing bracket or quote (SyntaxError)", "Parenthèse ou guillemet manquant (SyntaxError)"],
  "De inspringing klopt niet (IndentationError)": ["The indentation is wrong (IndentationError)", "L'indentation est incorrecte (IndentationError)"],
  "Te veel inspringing (IndentationError)": ["Too much indentation (IndentationError)", "Trop d'indentation (IndentationError)"],
  "Deze regel staat verder naar rechts dan JavaScript verwacht.": ["This line is further right than JavaScript expects.", "Cette ligne est plus à droite que prévu par JavaScript."],
  "Zet de regel eronder 4 spaties naar rechts. Gebruik spaties, geen tabs.": ["Indent the line below by 4 spaces. Use spaces, not tabs.", "Décalez la ligne suivante de 4 espaces. Utilisez des espaces, pas des tabulations."],
  "Gebruik altijd 4 spaties per niveau en meng geen tabs met spaties.": ["Always use 4 spaces per level and don't mix tabs with spaces.", "Utilisez toujours 4 espaces par niveau et ne mélangez pas tabulations et espaces."],
  "Haal de extra spaties weg, zodat de regel op dezelfde hoogte staat als de code eromheen.": ["Remove the extra spaces so the line lines up with the surrounding code.", "Supprimez les espaces supplémentaires pour aligner la ligne avec le code environnant."],
  "Zet een : achter de regel en zet de code eronder 4 spaties naar rechts.": ["Put a : after the line and indent the code below by 4 spaces.", "Ajoutez un : après la ligne et décalez le code suivant de 4 espaces."],
  "Controleer dubbele punten, komma's, haakjes en aanhalingstekens. Let ook op een Nederlandse komma in plaats van een punt.": ["Check colons, commas, brackets and quotes. Also watch for a comma instead of a decimal point.", "Vérifiez les deux-points, virgules, crochets et guillemets. Attention aussi à une virgule à la place d'un point décimal."],
  "Tel de haakjes en aanhalingstekens op de genoemde regel. Elk haakje dat opengaat, moet ook weer dicht.": ["Count the brackets and quotes on the mentioned line. Every opening bracket must close again.", "Comptez les parenthèses et guillemets sur la ligne indiquée. Chaque ouverture doit être refermée."],
  "Kijk naar de regel die genoemd wordt en naar de regel erboven. Test daarna opnieuw.": ["Look at the mentioned line and the one above it. Then test again.", "Regardez la ligne indiquée et celle du dessus. Testez ensuite à nouveau."],
  "Lees de laatste regel van de foutmelding. Daar staat meestal wat JavaScript niet begrijpt.": ["Read the last line of the error. It usually says what JavaScript does not understand.", "Lisez la dernière ligne de l'erreur. Elle indique généralement ce que JavaScript ne comprend pas."],
  "Lees de laatste regel van de technische foutmelding. Kijk naar de genoemde regel en test daarna opnieuw.": ["Read the last line of the technical error. Look at the mentioned line and test again.", "Lisez la dernière ligne de l'erreur technique. Regardez la ligne indiquée et testez à nouveau."],
  "JavaScript kan deze regel niet lezen.": ["JavaScript cannot read this line.", "JavaScript ne peut pas lire cette ligne."],
  "Er staat een teken of woord dat JavaScript op deze plek niet verwacht. Kijk naar de regel zelf en naar de regel erboven.": ["There is a character or word JavaScript does not expect here. Look at the line itself and the one above it.", "Il y a un caractère ou un mot que JavaScript n'attend pas ici. Regardez la ligne et celle du dessus."],
  "De soorten waarden kloppen niet (TypeError)": ["The value types do not match (TypeError)", "Les types de valeurs ne correspondent pas (TypeError)"],
  "Twee soorten waarden passen niet bij elkaar (TypeError)": ["Two kinds of values do not go together (TypeError)", "Deux types de valeurs ne vont pas ensemble (TypeError)"],
  "Tekst en getal opgeteld (TypeError)": ["Text and number added together (TypeError)", "Texte et nombre additionnés (TypeError)"],
  "Je plakt tekst en een getal aan elkaar met +. JavaScript wil dan aan beide kanten tekst.": ["You join text and a number with +. JavaScript wants text on both sides.", "Vous concaténez du texte et un nombre avec +. JavaScript veut du texte des deux côtés."],
  "Dit is geen functie (TypeError)": ["This is not a function (TypeError)", "Ceci n'est pas une fonction (TypeError)"],
  "Deze functie hoort niet bij dit soort waarde (TypeError)": ["This function does not belong to this kind of value (TypeError)", "Cette fonction ne convient pas à ce type de valeur (TypeError)"],
  "Je gebruikt een functie die niet bij dit soort waarde hoort.": ["You are using a function that does not belong to this kind of value.", "Vous utilisez une fonction qui ne convient pas à ce type de valeur."],
  "Je kunt hier geen [ ] gebruiken (TypeError)": ["You cannot use [ ] here (TypeError)", "Vous ne pouvez pas utiliser [ ] ici (TypeError)"],
  "Een functie mist een argument (TypeError)": ["A function is missing an argument (TypeError)", "Il manque un argument à une fonction (TypeError)"],
  "Je geeft meer waarden aan een functie dan de functie verwacht.": ["You pass more values to a function than it expects.", "Vous passez plus de valeurs à une fonction qu'elle n'en attend."],
  "Te veel waarden meegegeven (TypeError)": ["Too many values passed (TypeError)", "Trop de valeurs transmises (TypeError)"],
  "De waarde klopt niet (ValueError)": ["The value is wrong (ValueError)", "La valeur est incorrecte (ValueError)"],
  "Dit is geen getal (ValueError)": ["This is not a number (ValueError)", "Ceci n'est pas un nombre (ValueError)"],
  "Dit is geen kommagetal (ValueError)": ["This is not a decimal number (ValueError)", "Ceci n'est pas un nombre décimal (ValueError)"],
  "JavaScript kon de tekst niet omzetten naar een getal met float().": ["JavaScript could not convert the text to a number with float().", "JavaScript n'a pas pu convertir le texte en nombre avec float()."],
  "Gebruik een punt in plaats van een komma, bijvoorbeeld `1.5`, of vervang eerst de komma door een punt.": ["Use a point instead of a comma, e.g. `1.5`, or replace the comma with a point first.", "Utilisez un point au lieu d'une virgule, par exemple `1.5`, ou remplacez d'abord la virgule par un point."],
  "Controleer wat de gebruiker invult of wat er in de variabele zit. Gebruik zo nodig try en except ValueError.": ["Check what the user enters or what is in the variable. Use try and except ValueError if needed.", "Vérifiez ce que l'utilisateur saisit ou ce que contient la variable. Utilisez try et except ValueError si nécessaire."],
  "Vraag alleen om een getal, of vang de fout op met try en except ValueError.": ["Only ask for a number, or catch the error with try and except ValueError.", "Demandez uniquement un nombre, ou interceptez l'erreur avec try et except ValueError."],
  "Te veel waarden om te verdelen (ValueError)": ["Too many values to unpack (ValueError)", "Trop de valeurs à décompresser (ValueError)"],
  "Je probeert meer waarden in variabelen te stoppen dan er beschikbaar zijn.": ["You are trying to put more values into variables than are available.", "Vous essayez d'affecter plus de valeurs à des variables qu'il n'y en a."],
  "Naam nog geen waarde (UnboundLocalError)": ["Name has no value yet (UnboundLocalError)", "Le nom n'a pas encore de valeur (UnboundLocalError)"],
  "Je gebruikt een variabele in een functie voordat je hem daar een waarde geeft.": ["You use a variable in a function before giving it a value there.", "Vous utilisez une variable dans une fonction avant de lui donner une valeur."],
  "Deze naam is voorbehouden voor de eigenaar van EasyCodey.": ["This name is reserved for the owner of EasyCodey.", "Ce nom est réservé au propriétaire d'EasyCodey."],
  "Niet aan deze naam toewijzen (SyntaxError)": ["Cannot assign to this name (SyntaxError)", "Impossible d'assigner ce nom (SyntaxError)"],
  "Deze sleutel staat niet in de object (KeyError)": ["This key is not in the object (KeyError)", "Cette clé n'est pas dans le dictionnaire (KeyError)"],
  "Je zoekt een sleutel op die niet in de object staat.": ["You are looking up a key that is not in the object.", "Vous cherchez une clé qui n'est pas dans le dictionnaire."],
  "Controleer de spelling. Bij een array hoort `.append()`, bij tekst hoort bijvoorbeeld `.upper()`. Vraag EasyCoach als je twijfelt.": ["Check the spelling. A list uses `.append()`, text uses e.g. `.upper()`. Ask EasyCoach if in doubt.", "Vérifiez l'orthographe. Une liste utilise `.append()`, un texte utilise par exemple `.upper()`. Demandez à EasyCoach en cas de doute."],
  "Deze functie bestaat niet voor dit soort waarde (AttributeError)": ["This function does not exist for this kind of value (AttributeError)", "Cette fonction n'existe pas pour ce type de valeur (AttributeError)"],
  "Controleer de spelling. Bij een array hoort `.append()`, bij tekst bijvoorbeeld `.upper()`.": ["Check the spelling. A list uses `.append()`, text e.g. `.upper()`.", "Vérifiez l'orthographe. Une liste utilise `.append()`, un texte par exemple `.upper()`."],
  "Die plek bestaat niet (IndexError)": ["That position does not exist (IndexError)", "Cette position n'existe pas (IndexError)"],
  "Je vraagt een plek in een tekst of array die niet bestaat.": ["You ask for a position in a text or list that does not exist.", "Vous demandez une position dans un texte ou une liste qui n'existe pas."],
  "Je vraagt een plek in een array die niet bestaat. Een array met 3 items heeft de plekken 0, 1 en 2.": ["You ask for a position in a list that does not exist. A list with 3 items has positions 0, 1 and 2.", "Vous demandez une position dans une liste qui n'existe pas. Une liste de 3 éléments a les positions 0, 1 et 2."],
  "Gebruik `len(array)` om te zien hoeveel items er zijn. De hoogste plek is `len(array) - 1`.": ["Use `len(list)` to see how many items there are. The highest position is `len(list) - 1`.", "Utilisez `len(liste)` pour voir le nombre d'éléments. La position maximale est `len(liste) - 1`."],
  "De functie roept zichzelf te vaak aan (RecursionError)": ["The function calls itself too often (RecursionError)", "La fonction s'appelle trop souvent (RecursionError)"],
  "Een functie blijft zichzelf aanroepen en stopt nooit.": ["A function keeps calling itself and never stops.", "Une fonction continue de s'appeler elle-même et ne s'arrête jamais."],
  "Deze module is niet gevonden (ModuleNotFoundError)": ["This module was not found (ModuleNotFoundError)", "Ce module est introuvable (ModuleNotFoundError)"],
  "JavaScript vindt een module of onderdeel niet.": ["JavaScript cannot find a module or part of one.", "JavaScript ne trouve pas un module ou une de ses parties."],
  "Het bestand is niet gevonden (FileNotFoundError)": ["The file was not found (FileNotFoundError)", "Le fichier est introuvable (FileNotFoundError)"],
  "Het bestand staat niet op de plek die je opgeeft.": ["The file is not at the location you specify.", "Le fichier n'est pas à l'emplacement indiqué."],
  "Het bestand staat niet op de plek die je opgeeft. Controleer de naam, de map en of je het bestand eerst hebt gemaakt.": ["The file is not at the location you specify. Check the name, folder and whether you created the file first.", "Le fichier n'est pas à l'emplacement indiqué. Vérifiez le nom, le dossier et si vous avez d'abord créé le fichier."],
  "Controleer de naam en de map. In de browser heb je meestal geen echte bestanden: gebruik invoer of een array in je code.": ["Check the name and folder. In the browser you usually have no real files: use input or a list in your code.", "Vérifiez le nom et le dossier. Dans le navigateur, il n'y a généralement pas de vrais fichiers : utilisez une saisie ou une liste."],
  "Je deelt een getal door 0. Dat kan in de wiskunde niet.": ["You divide a number by 0. That is not possible in maths.", "Vous divisez un nombre par 0. C'est impossible en mathématiques."],
  "Je deelt door nul. Dat kan niet. Controleer de deler voordat je deelt.": ["You divide by zero. That is not possible. Check the divisor before dividing.", "Vous divisez par zéro. C'est impossible. Vérifiez le diviseur avant de diviser."],
  "Delen door nul kan niet (ZeroDivisionError)": ["Division by zero is not possible (ZeroDivisionError)", "La division par zéro est impossible (ZeroDivisionError)"],
  "Het programma gebruikt te veel geheugen (MemoryError)": ["The program uses too much memory (MemoryError)", "Le programme utilise trop de mémoire (MemoryError)"],
  "Je maakt iets heel groots, bijvoorbeeld een array die steeds maar blijft groeien.": ["You are making something very large, e.g. a list that keeps growing.", "Vous créez quelque chose de très grand, par exemple une liste qui grossit sans cesse."],
  "Maak de array kleiner of stop met herhalen zodra je klaar bent.": ["Make the list smaller or stop repeating once you are done.", "Réduisez la liste ou arrêtez de répéter une fois terminé."],
  "JavaScript stopte met een fout die niet in een standaardcategorie past.": ["JavaScript stopped with an error that does not fit a standard category.", "JavaScript s'est arrêté avec une erreur qui ne correspond à aucune catégorie standard."],
  "Controleer of je de juiste functienaam gebruikt en of je geen variabele dezelfde naam hebt gegeven.": ["Check that you use the right function name and that no variable has the same name.", "Vérifiez que vous utilisez le bon nom de fonction et qu'aucune variable ne porte le même nom."],
  "Controleer de spelling en zet de regel waarin je de variabele maakt boven de regel waar je hem gebruikt.": ["Check the spelling and put the line where you create the variable above the line where you use it.", "Vérifiez l'orthographe et placez la ligne de création de la variable avant celle où vous l'utilisez."],
  "JavaScript kent een naam in je code nog niet. Meestal staat er een typfout, of je gebruikt de variabele te vroeg.": ["JavaScript does not yet know a name in your code. Usually there is a typo or you use the variable too early.", "JavaScript ne connaît pas encore un nom dans votre code. Il y a souvent une faute ou vous utilisez la variable trop tôt."],
  "JavaScript kent een naam niet. Meestal is de variabele nog niet gemaakt, staat er een typfout, of gebruik je hem vóór de regel waarin je hem maakt.": ["JavaScript does not know a name. Usually the variable was not created yet, there is a typo, or you use it before the line that creates it.", "JavaScript ne connaît pas un nom. Généralement, la variable n'a pas encore été créée, il y a une faute, ou vous l'utilisez avant sa création."],

  /* --- eigenaar --- */
  "eigenaar": ["owner", "propriétaire"],
  "Eigenaar": ["Owner", "Propriétaire"],
  "Eigenaarspaneel": ["Owner panel", "Panneau propriétaire"],
  "Eigenaarsdiploma": ["Owner diploma", "Diplôme propriétaire"],
  "Beheer": ["Manage", "Gérer"],
  "Code of wachtwoord": ["Code or password", "Code ou mot de passe"],
  "Weet je zeker dat je dit eigen project wilt verwijderen?": ["Are you sure you want to delete this own project?", "Voulez-vous vraiment supprimer ce projet personnel ?"],
  "Project verwijderd.": ["Project deleted.", "Projet supprimé."],

  /* --- index.html chrome --- */
  "Hoofdnavigatie": ["Main navigation", "Navigation principale"],
  "Leerpad": ["Learning path", "Parcours d'apprentissage"],
  "Programmeren": ["Coding", "Programmer"],
  "Contact": ["Contact", "Contact"],
  "Wissel licht/donker thema": ["Switch light/dark theme", "Changer le thème clair/sombre"],
  "Taal wisselen": ["Switch language", "Changer de langue"],
  "EasyCodey — leren door te bouwen. Optioneel account, geen reclame.": ["EasyCodey — learn by building. Optional account, no ads.", "EasyCodey — apprenez en créant. Compte facultatif, pas de publicité."],
  "Je voortgang en eigen projecten worden lokaal in je browser opgeslagen.": ["Your progress and own projects are stored locally in your browser.", "Votre progression et vos projets sont enregistrés localement dans votre navigateur."],
  "Beveiligde verbinding": ["Secure connection", "Connexion sécurisée"],
  "Geen advertenties of trackers": ["No ads or trackers", "Pas de publicité ni de traceurs"],
  "Je gegevens blijven op dit apparaat": ["Your data stays on this device", "Vos données restent sur cet appareil"],
  "⌨ Programmeer zelf": ["⌨ Code yourself", "⌨ Codez vous-même"],
  "▶ Probeer JavaScript": ["▶ Try JavaScript", "▶ Essayez JavaScript"],
  "⬇ Android-app": ["⬇ Android app", "⬇ Application Android"],
  "✉ Contact": ["✉ Contact", "✉ Contact"],
  "🔒 Privacy": ["🔒 Privacy", "🔒 Confidentialité"],
  "🔑 Beheer": ["🔑 Manage", "🔑 Gérer"],
  "Chat": ["Chat", "Discussion"],
  "De offline coach staat aan. Die geeft je een algemeen stappenplan.": ["The offline coach is on. It gives you a general step-by-step plan.", "Le coach hors ligne est activé. Il vous donne un plan général étape par étape."],
  "Wil je duidelijke antwoorden op jouw vraag? Zet de online AI-coach aan. Dat is gratis en je hebt geen account nodig.": ["Want clear answers to your question? Turn on the online AI coach. It is free and you need no account.", "Vous voulez des réponses claires ? Activez le coach IA en ligne. C'est gratuit et aucun compte n'est nécessaire."],
  "Online AI aanzetten": ["Turn on online AI", "Activer l'IA en ligne"],
  "Geen idee?": ["No idea?", "Aucune idée ?"],
  "Ik ben nieuw": ["I am new", "Je suis nouveau"],
  "Foutmelding": ["Error", "Erreur"],
  "✦ Eigen idee": ["✦ Own idea", "✦ Ma propre idée"],
  "Waar heb je hulp bij nodig?": ["What do you need help with?", "De quelle aide avez-vous besoin ?"],
  "Iets maken": ["Make something", "Créer quelque chose"],
  "Code werkt niet": ["Code doesn't work", "Le code ne fonctionne pas"],
  "Begrip uitleggen": ["Explain a concept", "Expliquer un concept"],
  "Project kiezen": ["Choose a project", "Choisir un projet"],
  "Beschrijf je idee of stel een vraag…": ["Describe your idea or ask a question…", "Décrivez votre idée ou posez une question…"],
  "Praat of typ je bericht…": ["Speak or type your message…", "Parlez ou tapez votre message…"],
  "Bericht aan AI-coach": ["Message to AI coach", "Message au coach IA"],
  "EasyCoach vat eerst samen wat je bedoelt en stelt vragen als iets ontbreekt. AI kan fouten maken. Test je code altijd zelf. Je bericht gaat alleen naar de AI-dienst als de online coach aan staat.": ["EasyCoach first summarises what you mean and asks questions if something is missing. AI can make mistakes. Always test your code yourself. Your message is only sent to the AI service when the online coach is on.", "EasyCoach résume d'abord votre demande et pose des questions si quelque chose manque. L'IA peut faire des erreurs. Testez toujours votre code vous-même. Votre message n'est envoyé au service IA que lorsque le coach en ligne est activé."],
  "De AI-coach werkt standaard met een gratis online AI-dienst. Je hebt geen account en geen sleutel nodig. Alleen je vraag en de context van het project worden verstuurd, nooit je voortgang of je account.": ["The AI coach uses a free online AI service by default. You need no account and no key. Only your question and the project context are sent, never your progress or account.", "Le coach IA utilise par défaut un service IA en ligne gratuit. Aucun compte ni clé requis. Seules votre question et le contexte du projet sont envoyés, jamais votre progression ou votre compte."],
  "Online AI-coach gebruiken": ["Use online AI coach", "Utiliser le coach IA en ligne"],
  "duidelijkere antwoorden op jouw vraag": ["clearer answers to your question", "des réponses plus claires à votre question"],
  "Tekstgrootte": ["Text size", "Taille du texte"],
  "Normaal": ["Normal", "Normal"],
  "Groot": ["Large", "Grand"],
  "Extra groot": ["Extra large", "Très grand"],
  "Grotere letters zijn prettig op een telefoon of als je minder goed ziet.": ["Larger letters are nicer on a phone or if you see less well.", "Des lettres plus grandes sont plus agréables sur un téléphone ou si vous voyez moins bien."],
  "De taal van de app-interface. Projectlessen blijven in het Nederlands.": ["The language of the app interface. Project lessons stay in Dutch.", "La langue de l'interface. Les leçons des projets restent en néerlandais."],
  "Eigen OpenAI-sleutel (optioneel)": ["Your own OpenAI key (optional)", "Votre propre clé OpenAI (facultatif)"],
  "Leeg laten = gratis online AI-coach gebruiken.": ["Leave empty = use the free online AI coach.", "Laissez vide = utiliser le coach IA en ligne gratuit."],
  "Model": ["Model", "Modèle"],
  "API-basis-URL": ["API base URL", "URL de base de l'API"],
  "Toegangscode (optioneel)": ["Access code (optional)", "Code d'accès (facultatif)"],
  "De beheerder kan de AI achter een toegangscode zetten.": ["The admin can put the AI behind an access code.", "L'administrateur peut protéger l'IA par un code d'accès."],
  "Opslaan": ["Save", "Enregistrer"],
  "Jouw gegevens op dit toestel": ["Your data on this device", "Vos données sur cet appareil"],
  "EasyCodey bewaart je voortgang, je code, je gesprek en je account alleen in deze browser. Er is geen server die meeleest. Hieronder zie je precies wat er staat.": ["EasyCodey stores your progress, code, conversation and account only in this browser. No server is reading along. Below you see exactly what is stored.", "EasyCodey enregistre votre progression, votre code, votre conversation et votre compte uniquement dans ce navigateur. Aucun serveur ne lit ces données. Vous voyez ci-dessous exactement ce qui est enregistré."],
  "Overzicht laden…": ["Loading overview…", "Chargement de l'aperçu…"],
  "🧹 Al mijn gegevens wissen": ["🧹 Clear all my data", "🧹 Effacer toutes mes données"],
  "Lees het privacybeleid": ["Read the privacy policy", "Lire la politique de confidentialité"],
  "Je eigen sleutel wordt alleen in deze browser bewaard. Zet de online coach uit als je liever volledig offline werkt. Op een gedeelde computer kun je de sleutel beter via een .env-bestand op de server zetten. Zie de README.": ["Your own key is only stored in this browser. Turn off the online coach if you prefer to work fully offline. On a shared computer it is better to set the key via a .env file on the server. See the README.", "Votre propre clé n'est enregistrée que dans ce navigateur. Désactivez le coach en ligne si vous préférez travailler entièrement hors ligne. Sur un ordinateur partagé, mieux vaut définir la clé via un fichier .env sur le serveur. Consultez le README."],
  "AI-idee maken": ["Create an AI idea", "Créer une idée IA"],
  "Beschrijf kort wat je wilt maken. EasyCoach maakt een compleet project met uitleg, code en stappen. Het project wordt daarna in je eigen array opgeslagen.": ["Briefly describe what you want to make. EasyCoach creates a complete project with explanation, code and steps. It is then saved in your own list.", "Décrivez brièvement ce que vous voulez créer. EasyCoach crée un projet complet avec explication, code et étapes. Il est ensuite enregistré dans votre liste."],
  "Wat wil je maken?": ["What do you want to make?", "Que voulez-vous créer ?"],
  "Beschikbare tijd": ["Available time", "Temps disponible"],
  "Project maken": ["Create project", "Créer le projet"],
  "Nog geen eigen projecten": ["No own projects yet", "Aucun projet personnel pour l'instant"],
  "Geen array met ideeën.": ["No list of ideas.", "Aucune liste d'idées."],
  "Project gemaakt met AI.": ["Project created with AI.", "Projet créé avec l'IA."],
  "Project gemaakt met de offline coach.": ["Project created with the offline coach.", "Projet créé avec le coach hors ligne."],
  "EasyCoach schrijft het stappenplan…": ["EasyCoach is writing the step-by-step plan…", "EasyCoach rédige le plan étape par étape…"],
  "Deze functie is niet beschikbaar in deze browser.": ["This feature is not available in this browser.", "Cette fonctionnalité n'est pas disponible dans ce navigateur."],

  /* --- dynamische JS-teksten --- */
  "programmeren": ["coding", "programmer"],
  "Opgeslagen": ["Saved", "Enregistré"],
  "Bezig…": ["Working…", "En cours…"],
  "Bezig.": ["Working.", "En cours."],
  "Gekopieerd!": ["Copied!", "Copié !"],
  "Verberg": ["Hide", "Masquer"],
  "Toon": ["Show", "Afficher"],
  "Niet gevonden — EasyCodey": ["Not found — EasyCodey", "Introuvable — EasyCodey"],
  "Beheer — EasyCodey": ["Manage — EasyCodey", "Gérer — EasyCodey"],
  "Leerpad — EasyCodey": ["Learning path — EasyCodey", "Parcours d'apprentissage — EasyCodey"],
  "Programmeren — EasyCodey": ["Coding — EasyCodey", "Programmation — EasyCodey"],
  "Mededeling sluiten": ["Dismiss notice", "Fermer la notification"],
  "Naar alle projecten": ["Go to all projects", "Voir tous les projets"],

  /* --- AI-coach --- */
  "Project kiezen": ["Choose a project", "Choisir un projet"],
  "Leg basis uit": ["Explain the basics", "Expliquer les bases"],
  "Fout oplossen": ["Fix an error", "Corriger une erreur"],
  "Weekplan": ["Week plan", "Plan de la semaine"],
  "Verbeterde chatassistent": ["Improved chat assistant", "Assistant chat amélioré"],
  "Stel een vraag": ["Ask a question", "Poser une question"],
  "Ik zit vast": ["I'm stuck", "Je suis bloqué"],
  "Leg het eenvoudig uit": ["Explain it simply", "Explique simplement"],
  "Maak een plan": ["Make a plan", "Faire un plan"],
  "Leg deze stap simpeler uit.": ["Explain this step more simply.", "Explique cette étape plus simplement."],
  "Waarom werkt deze code?": ["Why does this code work?", "Pourquoi ce code fonctionne-t-il ?"],
  "Wat kan ik nu proberen?": ["What can I try now?", "Que puis-je essayer maintenant ?"],
  "Geef een voorbeeld.": ["Give an example.", "Donne un exemple."],
  "Maak een kort plan.": ["Make a short plan.", "Fais un plan court."],
  "Leg dit simpeler uit.": ["Explain this more simply.", "Explique ça plus simplement."],
  "Waarom gaat dit mis?": ["Why is this going wrong?", "Pourquoi est-ce que ça ne marche pas ?"],
  "Geef de kleinste fix.": ["Give the smallest fix.", "Donne la correction minimale."],
  "EasyCoach praat met je mee, geeft eerst antwoord in gewone taal en kijkt mee met je project, stap en code. Spraak gaat via je browser; EasyCodey slaat je stem niet op. AI kan fouten maken. Test je code altijd zelf. Je bericht gaat alleen naar de AI-dienst als de online coach aan staat.": [
    "EasyCoach chats with you, answers in plain language first and follows your project, step and code. Speech goes through your browser; EasyCodey does not store your voice. AI can make mistakes. Always test your code. Your message is only sent to the AI service when the online coach is on.",
    "EasyCoach discute avec toi, répond d'abord en langage clair et suit ton projet, ton étape et ton code. La voix passe par ton navigateur ; EasyCodey ne stocke pas ta voix. L'IA peut se tromper. Teste toujours ton code. Ton message n'est envoyé au service IA que lorsque le coach en ligne est actif."
  ],

  /* --- gericht oefenen / slimme herhaling --- */
  "Slimme herhaling": ["Smart review", "Révision intelligente"],
  "Gericht oefenen": ["Focused practice", "Entraînement ciblé"],
  "Oefen precies de stappen die jij lastig vond. Elke goede herhaling schuift de volgende keer verder omhoog.": [
    "Practise exactly the steps you found hard. Each correct repetition moves the next one further away.",
    "Entraîne-toi exactement sur les étapes que tu as trouvées difficiles. Chaque bonne répétition repousse la suivante."
  ],
  "Terug naar voortgang": ["Back to progress", "Retour à la progression"],
  "Naar je voortgang": ["To your progress", "Vers ta progression"],
  "Kies een project": ["Choose a project", "Choisir un projet"],
  "Bekijk alle lastige stappen": ["View all difficult steps", "Voir toutes les étapes difficiles"],
  "Niets te oefenen op dit moment": ["Nothing to practise right now", "Rien à pratiquer pour le moment"],
  "Je lastige stappen zijn nog even niet aan de beurt. Kom later terug of bekijk ze allemaal.": [
    "Your difficult steps are not due yet. Come back later or view them all.",
    "Tes étapes difficiles ne sont pas encore dues. Reviens plus tard ou vois-les toutes."
  ],
  "Er zijn nog geen lastige stappen. Voer code uit in de JavaScript-ruimte; als een stap fout gaat, komt hij hier terecht.": [
    "There are no difficult steps yet. Run code in the JavaScript space; if a step fails, it will appear here.",
    "Il n'y a pas encore d'étapes difficiles. Exécute du code dans l'espace JavaScript ; si une étape échoue, elle apparaîtra ici."
  ],
  "EasyCodey · gericht oefenen": ["EasyCodey · focused practice", "EasyCodey · entraînement ciblé"],
  "Voortgang van deze oefensessie": ["Progress in this session", "Progression de cette séance"],
  "stappen in deze sessie": ["steps in this session", "étapes dans cette séance"],
  "Nu aan de beurt": ["Up next", "À toi de jouer"],
  "Lastige stap": ["Difficult step", "Étape difficile"],
  "Bekijk de demo": ["View the demo", "Voir la démo"],
  "Dit was lastig": ["This was hard", "C'était difficile"],
  "Markeer als klaar": ["Mark as done", "Marquer comme terminée"],
  "Stop met oefenen": ["Stop practising", "Arrêter l'entraînement"],
  "Tip": ["Tip", "Astuce"],
  "Voer de code uit. Gaat iets mis? Dan zet EasyCoach deze stap meteen bij je lastige stappen.": [
    "Run the code. If something goes wrong, EasyCoach adds this step to your difficult steps right away.",
    "Exécute le code. Si quelque chose ne va pas, EasyCoach ajoute tout de suite cette étape à tes étapes difficiles."
  ],
  "Deze sessie": ["This session", "Cette séance"],
  "Stap": ["Step", "Étape"],
  "stap": ["step", "étape"],
  "stappen": ["steps", "étapes"],
  "Stappen": ["Steps", "Étapes"],
  "geen code bij deze stap": ["no code for this step", "pas de code pour cette étape"],
  "Nog geen lastige stappen om te exporteren.": ["No difficult steps to export yet.", "Aucune étape difficile à exporter."],
  "later": ["later", "plus tard"],
  "lastig": ["hard", "difficile"],
  "Lastige stappen gedownload.": ["Difficult steps downloaded.", "Étapes difficiles téléchargées."],
  "Lastige stap overwonnen! Hij verdwijnt uit je array.": ["Difficult step conquered! It is removed from your list.", "Étape difficile vaincue ! Elle est retirée de ta liste."],
  "Goed gedaan! Deze stap komt later nog eens terug.": ["Well done! This step will return later.", "Bien joué ! Cette étape reviendra plus tard."],
  "Deze stap staat nu bij je lastige stappen.": ["This step is now in your difficult steps.", "Cette étape est maintenant dans tes étapes difficiles."],
  "Array met lastige stappen gewist.": ["Difficult steps list cleared.", "Liste des étapes difficiles effacée."],
  "🎯 Oefen dit project": ["🎯 Practise this project", "🎯 Entraîne-toi sur ce projet"],
  "Voortgang per concept": ["Progress per concept", "Progression par concept"],
  "Zo zie je welke onderdelen van JavaScript al goed gaan en welke nog aandacht nodig hebben.": [
    "See which JavaScript topics are going well and which ones still need attention.",
    "Vois quels sujets JavaScript vont bien et lesquels nécessitent encore de l'attention."
  ],
  "Nog geen concepten gemeten. Begin met een project en vink stappen af.": [
    "No concepts measured yet. Start a project and tick off steps.",
    "Aucun concept mesuré. Commence un projet et coche des étapes."
  ],
  "Lastige stappen": ["Difficult steps", "Étapes difficiles"],
  "nu te oefenen": ["due now", "à pratiquer maintenant"],
  "morgen": ["tomorrow", "demain"],
  "stap staat": ["step is", "étape est"],
  "stappen staan": ["steps are", "étapes sont"],
  "nu klaar om te herhalen": ["ready to review now", "prêtes à réviser maintenant"],
  "Alles wat lastig was, is nu even niet aan de beurt. Goed bezig!": [
    "Everything that was hard is not due right now. Nice work!",
    "Tout ce qui était difficile n'est pas à revoir maintenant. Bravo !"
  ],
  "Nog geen lastige stappen. Voer code uit in de JavaScript-ruimte; een foutmelding zet de stap hier automatisch bij.": [
    "No difficult steps yet. Run code in the JavaScript space; an error adds the step here automatically.",
    "Aucune étape difficile. Exécute du code dans l'espace JavaScript ; une erreur ajoute l'étape ici automatiquement."
  ],
  "Oefen nu": ["Practise now", "Entraîne-toi maintenant"],
  "Exporteer array": ["Export list", "Exporter la liste"],
  "Array wissen": ["Clear list", "Effacer la liste"],

  /* --- korte sessie, twee richtingen en samenvatting --- */
  "Tijd over in deze sessie": ["Time left in this session", "Temps restant dans cette séance"],
  "minuten over": ["minutes left", "minutes restantes"],
  "Kies een oefenrichting": ["Choose a practice direction", "Choisis un sens d'entraînement"],
  "Code → uitleg": ["Code → explanation", "Code → explication"],
  "Uitleg → code": ["Explanation → code", "Explication → code"],
  "Wat doet deze code?": ["What does this code do?", "Que fait ce code ?"],
  "Schrijf de code bij deze uitleg.": ["Write the code for this explanation.", "Écris le code correspondant à cette explication."],
  "Lees de uitleg en probeer de stap zelf.": ["Read the explanation and try the step yourself.", "Lis l'explication et essaie l'étape toi-même."],
  "Deze stap heeft geen apart codevoorbeeld.": ["This step has no separate code example.", "Cette étape n'a pas d'exemple de code séparé."],
  "Toon de uitleg": ["Show the explanation", "Voir l'explication"],
  "Toon de code": ["Show the code", "Voir le code"],
  "Antwoord": ["Answer", "Réponse"],
  "Sessie afsluiten": ["Finish session", "Terminer la séance"],
  "EasyCodey · sessie klaar": ["EasyCodey · session complete", "EasyCodey · séance terminée"],
  "Mooi gewerkt!": ["Nice work!", "Bravo !"],
  "Je hebt weer een paar stappen geoefend. Elke korte sessie helpt.": [
    "You practised a few more steps. Every short session helps.",
    "Tu as pratiqué quelques étapes de plus. Chaque courte séance aide."
  ],
  "stappen bekeken": ["steps reviewed", "étapes vues"],
  "goed afgerond": ["completed well", "bien terminées"],
  "nog lastig": ["still hard", "encore difficiles"],
  "minuten gewerkt": ["minutes worked", "minutes travaillées"],
  "Nog vijf minuten": ["Five more minutes", "Cinq minutes de plus"],
  "Opnieuw oefenen": ["Practise again", "Pratiquer à nouveau"],
  "Sessie klaar": ["Session complete", "Séance terminée"],
  "Verder waar je bleef": ["Continue where you left off", "Reprendre là où tu t'es arrêté"],
  "Alle lastige stappen": ["All difficult steps", "Toutes les étapes difficiles"],

  /* --- losse zinnen met vaste getallen of voorbeelden --- */
  "Ik denk aan een getal tussen 1 en 100.": ["I'm thinking of a number between 1 and 100.", "Je pense à un nombre entre 1 et 100."],
  "Tip: begin in het midden (50) en halveer steeds.": ["Tip: start in the middle (50) and keep halving.", "Astuce : commencez au milieu (50) et divisez par deux à chaque fois."],
  "in je browser. De eerste keer wordt ongeveer 10 MB geladen.": ["in your browser. The first time, about 10 MB is loaded.", "dans votre navigateur. La première fois, environ 10 Mo sont chargés."],
  ". De eerste keer wordt JavaScript in je browser geladen\n        (ongeveer 10 MB). Je code wordt niet naar een server gestuurd.": [". The first time, JavaScript is loaded in your browser (about 10 MB). Your code is not sent to a server.", ". La première fois, JavaScript est chargé dans votre navigateur (environ 10 Mo). Votre code n'est pas envoyé à un serveur."],
  "Bouw het echt.": ["Build it for real.", "Construisez-le pour de vrai."],
  "# Jij kiest, wij leggen uit.": ["# You choose, we explain.", "# Vous choisissez, nous expliquons."],

  /* --- dagelijkse JavaScript-uitdaging --- */
  "Dagelijkse JavaScript-uitdaging": ["Daily JavaScript challenge", "Défi JavaScript du jour"],
  "Elke dag één kleine puzzel. Antwoord en je leerserie groeit.": [
    "One small puzzle every day. Answer it and your streak grows.",
    "Une petite énigme chaque jour. Réponds et ta série grandit."
  ],
  "Kies je antwoord": ["Choose your answer", "Choisis ta réponse"],
  "Je leerserie": ["Your learning streak", "Ta série d'apprentissage"],
  "Juist!": ["Correct!", "Correct !"],
  "Nog niet juist.": ["Not correct yet.", "Pas encore correct."],
  "Morgen krijg je hier een nieuwe puzzel. Je antwoord blijft op dit toestel bewaard.": [
    "Tomorrow you get a new puzzle here. Your answer stays on this device.",
    "Demain, tu recevras une nouvelle énigme ici. Ta réponse reste sur cet appareil."
  ],
  "Goed! Je reeks groeit.": ["Correct! Your streak grows.", "Correct ! Ta série grandit."],
  "Bijna! Lees de uitleg. Morgen staat er een nieuwe puzzel klaar.": [
    "Almost! Read the explanation. A new puzzle is ready tomorrow.",
    "Presque ! Lis l'explication. Une nouvelle énigme t'attend demain."
  ],
  "Wat verschijnt er?": ["What appears?", "Qu'affiche le programme ?"],
  "Foutmelding": ["Error message", "Message d'erreur"],
  "Niets": ["Nothing", "Rien"],
  "Eindeloos 0": ["Endless 0", "0 à l'infini"],
  "0 en 1": ["0 and 1", "0 et 1"],
  "1 en 2": ["1 and 2", "1 et 2"],

  /* --- dagelijkse puzzels: titels --- */
  "Rekenvolgorde": ["Order of operations", "Ordre des opérations"],
  "Tekst aan elkaar": ["Joining text", "Coller du texte"],
  "Tellen met range": ["Counting with range", "Compter avec range"],
  "Hoe lang is de tekst?": ["How long is the text?", "Quelle est la longueur du texte ?"],
  "Kies uit een array": ["Pick from a list", "Choisir dans une liste"],
  "Als het groter is": ["If it is bigger", "Si c'est plus grand"],
  "De while-lus": ["The while loop", "La boucle while"],
  "Opzoeken in een object": ["Looking up in a object", "Chercher dans un dictionnaire"],
  "Machten": ["Powers", "Puissances"],
  "Delen zonder rest": ["Division without remainder", "Division sans reste"],
  "Een functie met return": ["A function with return", "Une fonction avec return"],
  "En, of": ["And, or", "Et, ou"],
  "Iets toevoegen aan een array": ["Adding to a list", "Ajouter à une liste"],
  "Alles in hoofdletters": ["All in capitals", "Tout en majuscules"],
  "Een array sorteren": ["Sorting a list", "Trier une liste"],
  "Een template literal": ["An template literal", "Une template literal"],
  "De rest na delen": ["The remainder", "Le reste"],
  "Commentaar": ["Comments", "Commentaires"],

  /* --- dagelijkse puzzels: uitleg --- */
  "JavaScript doet eerst 3 * 4 = 12 en telt daarna 2 op. Het antwoord is 14.": [
    "JavaScript first does 3 * 4 = 12, then adds 2. The answer is 14.",
    "JavaScript fait d'abord 3 * 4 = 12, puis ajoute 2. La réponse est 14."
  ],
  "Met + plak je twee teksten aan elkaar. Samen wordt dat JavaScript.": [
    "With + you glue two texts together. Together they become JavaScript.",
    "Avec +, tu colles deux textes ensemble. Ensemble, ils forment JavaScript."
  ],
  "range(3) geeft 0, 1 en 2. Het getal 3 zelf zit er niet bij.": [
    "range(3) gives 0, 1 and 2. The number 3 itself is not included.",
    "range(3) donne 0, 1 et 2. Le nombre 3 lui-même n'est pas inclus."
  ],
  "len() telt de tekens. c, o, d en e zijn samen 4 tekens.": [
    "len() counts the characters. c, o, d and e are 4 characters together.",
    "len() compte les caractères. c, o, d et e font ensemble 4 caractères."
  ],
  "Een array begint bij index 0. Index 1 is dus het tweede element: groen.": [
    "A list starts at index 0. Index 1 is therefore the second item: groen.",
    "Une liste commence à l'index 0. L'index 1 est donc le deuxième élément : groen."
  ],
  "7 is groter dan 5, dus de code binnen de if wordt uitgevoerd.": [
    "7 is greater than 5, so the code inside the if runs.",
    "7 est plus grand que 5, donc le code dans le if s'exécute."
  ],
  "De lus begint bij 0, print 0, wordt 1, print 1 en stopt daarna.": [
    "The loop starts at 0, prints 0, becomes 1, prints 1 and then stops.",
    "La boucle commence à 0, affiche 0, devient 1, affiche 1 puis s'arrête."
  ],
  "Met de sleutel \"Mila\" vraag je de waarde op. Die waarde is 11.": [
    "With the key \"Mila\" you look up the value. That value is 11.",
    "Avec la clé \"Mila\", tu cherches la valeur. Cette valeur est 11."
  ],
  "** betekent tot de macht. 2 * 2 * 2 = 8.": [
    "** means to the power of. 2 * 2 * 2 = 8.",
    "** signifie puissance. 2 * 2 * 2 = 8."
  ],
  "// deelt en gooit de rest weg. 7 // 2 is 3.": [
    "// divides and throws away the remainder. 7 // 2 is 3.",
    "// divise et jette le reste. 7 // 2 vaut 3."
  ],
  "De functie krijgt 4, doet 4 * 2 en geeft 8 terug.": [
    "The function receives 4, does 4 * 2 and returns 8.",
    "La fonction reçoit 4, fait 4 * 2 et renvoie 8."
  ],
  "5 > 3 klopt, maar 2 > 4 niet. Met and moet allebei kloppen, dus False.": [
    "5 > 3 is true, but 2 > 4 is not. With and both must be true, so False.",
    "5 > 3 est vrai, mais 2 > 4 ne l'est pas. Avec and, les deux doivent être vrais, donc False."
  ],
  "append(2) voegt er één getal aan toe. De array heeft daarna 2 elementen.": [
    "append(2) adds one number. The list then has 2 items.",
    "append(2) ajoute un nombre. La liste a alors 2 éléments."
  ],
  "upper() maakt alle letters hoofdletters: EASY.": [
    "upper() turns all letters into capitals: EASY.",
    "upper() met toutes les lettres en majuscules : EASY."
  ],
  "sorted() zet de getallen van klein naar groot: [1, 2, 3].": [
    "sorted() puts the numbers from small to large: [1, 2, 3].",
    "sorted() range les nombres du plus petit au plus grand : [1, 2, 3]."
  ],
  "De f voor de tekst zorgt dat {naam} wordt vervangen door Sam.": [
    "The f before the text makes {naam} be replaced by Sam.",
    "Le f devant le texte fait remplacer {naam} par Sam."
  ],
  "% geeft de rest. 10 gedeeld door 3 is 3 met rest 1.": [
    "% gives the remainder. 10 divided by 3 is 3 with remainder 1.",
    "% donne le reste. 10 divisé par 3 donne 3 avec un reste de 1."
  ],
  "Een regel die met # begint is commentaar. JavaScript slaat hem over.": [
    "A line starting with # is a comment. JavaScript skips it.",
    "Une ligne qui commence par # est un commentaire. JavaScript l'ignore."
  ],

  /* --- XP, levels en badges --- */
  "XP en badges": ["XP and badges", "XP et badges"],
  "Jouw XP en badges": ["Your XP and badges", "Tes XP et badges"],
  "Level": ["Level", "Niveau"],
  "Voortgang naar het volgende level": ["Progress to the next level", "Progression vers le niveau suivant"],
  "naar level": ["to level", "vers le niveau"],
  "badges": ["badges", "badges"],
  "daguitdagingen": ["daily challenges", "défis du jour"],
  "daguitdagingen juist": ["daily challenges correct", "défis du jour réussis"],
  "duels": ["duels", "duels"],
  "duels gespeeld": ["duels played", "duels joués"],
  "XP verzamel je met projecten, bugs, quizzen, uitdagingen en duels.": [
    "You earn XP with projects, bugs, quizzes, challenges and duels.",
    "Tu gagnes de l'XP avec des projets, des bugs, des quiz, des défis et des duels."
  ],
  "XP verzamel je met projecten, stappen, bugs, quizzen, daguitdagingen en duels. Alles blijft op dit toestel.": [
    "You earn XP with projects, steps, bugs, quizzes, daily challenges and duels. Everything stays on this device.",
    "Tu gagnes de l'XP avec des projets, des étapes, des bugs, des quiz, des défis du jour et des duels. Tout reste sur cet appareil."
  ],
  "Starter": ["Starter", "Débutant"],
  "Ontdekker": ["Explorer", "Explorateur"],
  "Bouwer": ["Builder", "Bâtisseur"],
  "Speurder": ["Detective", "Enquêteur"],
  "Maker": ["Maker", "Créateur"],
  "Codeheld": ["Code hero", "Héros du code"],
  "Meester": ["Master", "Maître"],
  "Legende": ["Legend", "Légende"],
  "Eerste stap": ["First step", "Premier pas"],
  "Je hebt je eerste stap in een project gezet.": [
    "You took your first step in a project.",
    "Tu as fait ton premier pas dans un projet."
  ],
  "Eerste project": ["First project", "Premier projet"],
  "Je hebt een heel project afgerond.": [
    "You completed a whole project.",
    "Tu as terminé un projet complet."
  ],
  "Vijf projecten afgerond.": ["Five projects completed.", "Cinq projets terminés."],
  "Tien keer klaar": ["Ten times done", "Dix fois terminé"],
  "Tien projecten afgerond.": ["Ten projects completed.", "Dix projets terminés."],
  "Bug-jager": ["Bug hunter", "Chasseur de bugs"],
  "Je eerste bug gevonden en opgelost.": [
    "You found and fixed your first bug.",
    "Tu as trouvé et corrigé ton premier bug."
  ],
  "Bug-meester": ["Bug master", "Maître des bugs"],
  "Je hebt alle bugs van Bug-jacht opgelost.": [
    "You solved every bug in Bug hunt.",
    "Tu as résolu tous les bugs de la chasse aux bugs."
  ],
  "Quiz-starter": ["Quiz starter", "Débutant du quiz"],
  "Je eerste mini-quiz gehaald.": ["You passed your first mini quiz.", "Tu as réussi ton premier mini-quiz."],
  "Quiz-kampioen": ["Quiz champion", "Champion du quiz"],
  "Vijf mini-quizzen gehaald.": ["Five mini quizzes passed.", "Cinq mini-quiz réussis."],
  "Drie dagen op rij": ["Three days in a row", "Trois jours de suite"],
  "Drie dagen na elkaar geoefend.": ["Practised three days in a row.", "Tu t'es entraîné trois jours de suite."],
  "Een week volgehouden": ["A full week", "Une semaine entière"],
  "Zeven dagen na elkaar geoefend.": ["Practised seven days in a row.", "Tu t'es entraîné sept jours de suite."],
  "Vijf uitdagingen": ["Five challenges", "Cinq défis"],
  "Vijf dagelijkse JavaScript-uitdagingen opgelost.": [
    "Five daily JavaScript challenges solved.",
    "Cinq défis JavaScript du jour résolus."
  ],
  "Twintig uitdagingen": ["Twenty challenges", "Vingt défis"],
  "Twintig dagelijkse JavaScript-uitdagingen opgelost.": [
    "Twenty daily JavaScript challenges solved.",
    "Vingt défis JavaScript du jour résolus."
  ],
  "Eerste duel": ["First duel", "Premier duel"],
  "Je eerste snelheidsduel gespeeld.": ["You played your first speed duel.", "Tu as joué ton premier duel de vitesse."],
  "Duel-winnaar": ["Duel winner", "Vainqueur du duel"],
  "Vijf snelheidsduels gespeeld.": ["Five speed duels played.", "Cinq duels de vitesse joués."],
  "Ster aan de hemel": ["Star in the sky", "Étoile dans le ciel"],
  "Samen 250 XP verzameld.": ["250 XP collected together.", "250 XP collectés ensemble."],
  "Duizendpoot": ["Centipede", "Mille-pattes"],
  "Samen 1000 XP verzameld.": ["1000 XP collected together.", "1000 XP collectés ensemble."],

  /* --- code-uitleg --- */
  "Uitleg van je code": ["Explanation of your code", "Explication de ton code"],
  "Je uitleg gaat over de geselecteerde regels.": [
    "Your explanation covers the selected lines.",
    "Ton explication porte sur les lignes sélectionnées."
  ],
  "Je uitleg gaat over je hele code.": [
    "Your explanation covers your whole code.",
    "Ton explication porte sur tout ton code."
  ],
  "Regel voor regel": ["Line by line", "Ligne par ligne"],
  "De uitleg stopt na 80 regels.": [
    "The explanation stops after 80 lines.",
    "L'explication s'arrête après 80 lignes."
  ],
  "EasyCoach legt het nog eens uit": ["EasyCoach explains it again", "EasyCoach explique encore une fois"],
  "Je AI-vragen voor vandaag zijn op. De uitleg hierboven blijft beschikbaar.": [
    "Your AI questions for today are used up. The explanation above stays available.",
    "Tes questions IA du jour sont épuisées. L'explication ci-dessus reste disponible."
  ],
  "De online uitleg lukte niet. De uitleg hierboven werkt altijd.": [
    "The online explanation did not work. The explanation above always works.",
    "L'explication en ligne n'a pas fonctionné. L'explication ci-dessus fonctionne toujours."
  ],
  "Schrijf eerst een stukje code.": ["Write a little code first.", "Écris d'abord un peu de code."],
  "EasyCoach denkt na…": ["EasyCoach is thinking…", "EasyCoach réfléchit…"],

  /* --- betalen, Pro en doneren --- */
  "Betaal met je bankapp": ["Pay with your banking app", "Payer avec ton app bancaire"],
  "Scan de QR met je bankapp. Bedrag en mededeling staan al klaar.": [
    "Scan the QR code with your banking app. The amount and message are already filled in.",
    "Scanne le QR avec ton app bancaire. Le montant et la communication sont déjà remplis."
  ],
  "Scan de QR en betaal het juiste bedrag in je bankapp.": [
    "Scan the QR code and pay the correct amount in your banking app.",
    "Scanne le QR et paie le bon montant dans ton app bancaire."
  ],
  "Mail ons je naam, het bedrag en de mededeling. Gebruik de knop onder de QR.": [
    "Email us your name, the amount and the message. Use the button under the QR code.",
    "Envoie-nous ton nom, le montant et la communication. Utilise le bouton sous le QR."
  ],
  "Je krijgt je toegangscode per e-mail, meestal binnen 1 werkdag.": [
    "You receive your access code by email, usually within 1 working day.",
    "Tu recevras ton code d'accès par e-mail, généralement dans un délai d'un jour ouvrable."
  ],
  "Vul de code hieronder in bij Toegangscode activeren. Daarna is Pro meteen open.": [
    "Enter the code below under Activate access code. Pro then opens right away.",
    "Saisis le code ci-dessous sous Activer un code d'accès. Pro s'ouvre alors immédiatement."
  ],
  "Liever eerst uitleg of een vraag? Mail ons op": [
    "Would you like an explanation or have a question first? Email us at",
    "Tu veux d'abord une explication ou tu as une question ? Écris-nous à"
  ],
  "Ik heb betaald, mail mij de code": ["I have paid, email me the code", "J'ai payé, envoie-moi le code"],
  "Na je betaling: mail ons je naam en de mededeling. Je krijgt je toegangscode per e-mail.": [
    "After payment: email us your name and the message. You receive your access code by email.",
    "Après le paiement : envoie-nous ton nom et la communication. Tu recevras ton code d'accès par e-mail."
  ],
  "Scan de QR of mail ons voor een code.": ["Scan the QR code or email us for a code.", "Scanne le QR ou écris-nous pour un code."],
  "De QR kon niet geladen worden. Mail ons voor een code.": [
    "The QR code could not be loaded. Email us for a code.",
    "Le QR n'a pas pu être chargé. Écris-nous pour un code."
  ],
  "Betaal-QR voor EasyCodey Pro": ["Payment QR for EasyCodey Pro", "QR de paiement pour EasyCodey Pro"],
  "Doneer-QR voor EasyCodey": ["Donation QR for EasyCodey", "QR de don pour EasyCodey"],
  "Scan met je bankapp": ["Scan with your banking app", "Scanne avec ton app bancaire"],
  "De QR kon niet geladen worden. Gebruik de doneerknop.": [
    "The QR code could not be loaded. Use the donate button.",
    "Le QR n'a pas pu être chargé. Utilise le bouton de don."
  ],
  "Meer over doneren": ["More about donating", "En savoir plus sur les dons"],
  "Steun EasyCodey": ["Support EasyCodey", "Soutenir EasyCodey"],
  "EasyCodey blijft gratis voor iedereen. Een donatie helpt om de site online te houden en nieuwe projecten te maken.": [
    "EasyCodey stays free for everyone. A donation helps keep the site online and create new projects.",
    "EasyCodey reste gratuit pour tous. Un don aide à garder le site en ligne et à créer de nouveaux projets."
  ],
  "Naam": ["Name", "Nom"],
  "IBAN": ["IBAN", "IBAN"],
  "Bedrag": ["Amount", "Montant"],
  "Mededeling": ["Message", "Communication"],
  "EasyCodey Pro maand": ["EasyCodey Pro monthly", "EasyCodey Pro mensuel"],
  "EasyCodey Pro jaar": ["EasyCodey Pro yearly", "EasyCodey Pro annuel"],
  "EasyCodey Pro levenslang": ["EasyCodey Pro lifetime", "EasyCodey Pro à vie"],
  "Toegangscode activeren": ["Activate access code", "Activer un code d'accès"],
  "Heb je al een code gekregen? Vul hem hier in. De code begint met ECY.": [
    "Already received a code? Enter it here. The code starts with ECY.",
    "Tu as déjà reçu un code ? Saisis-le ici. Le code commence par ECY."
  ],
  "Activeer": ["Activate", "Activer"],
  "Geen code? Mail ons via de knop hierboven. Je ontvangt een code zodra de betaling in orde is.": [
    "No code yet? Email us with the button above. You receive a code as soon as the payment is complete.",
    "Pas encore de code ? Écris-nous via le bouton ci-dessus. Tu recevras un code dès que le paiement sera réglé."
  ],
  "Vraag een schoolpakket aan": ["Request a school package", "Demander un forfait scolaire"],
  "Mail ons met je schoolnaam en het aantal leerlingen.": [
    "Email us with your school name and the number of students.",
    "Écris-nous avec le nom de ton école et le nombre d'élèves."
  ],
  "voor 2 schooljaren": ["for 2 school years", "pour 2 années scolaires"],
  "Onbeperkt aantal leerlingen": ["Unlimited number of students", "Nombre illimité d'élèves"],
  "Alle 161 projecten en de offline editor": [
    "All 161 projects and the offline editor",
    "Les 161 projets et l'éditeur hors ligne"
  ],
  "Pro-certificaat voor elke leerling": [
    "Pro certificate for every student",
    "Certificat Pro pour chaque élève"
  ],
  "Voor scholen en klassen": ["For schools and classes", "Pour les écoles et les classes"],
  "Een schoolpakket voor je hele school: alle 161 projecten, de AI-coach en het Pro-certificaat. Twee schooljaren lang.": [
    "A school package for your whole school: all 161 projects, the AI coach and the Pro certificate. For two school years.",
    "Un forfait scolaire pour toute ton école : les 161 projets, le coach IA et le certificat Pro. Pendant deux années scolaires."
  ],
  "Eén keer kiezen. Geen advertenties, geen verplicht abonnement en je gegevens blijven van jou.": [
    "Choose once. No ads, no forced subscription and your data stays yours.",
    "Choisis une fois. Sans publicité, sans abonnement obligatoire et tes données restent à toi."
  ],
  "Ook de projecten na de eerste 50, met alle uitleg, code en stappen.": [
    "Including the projects after the first 50, with all explanations, code and steps.",
    "Y compris les projets après les 50 premiers, avec toutes les explications, le code et les étapes."
  ],
  "Stel meer vragen aan EasyCoach. De offline coach blijft altijd gratis.": [
    "Ask EasyCoach more questions. The offline coach always stays free.",
    "Pose plus de questions à EasyCoach. Le coach hors ligne reste toujours gratuit."
  ],
  "Gebruik dezelfde toegangscode op maximaal 3 toestellen.": [
    "Use the same access code on up to 3 devices.",
    "Utilise le même code d'accès sur 3 appareils maximum."
  ],
  "Gebruik dezelfde toegangscode op maximaal 3 profielen. De app toont of je code al gebruikt is.": [
    "Use the same access code on up to 3 profiles. The app shows whether your code has already been used.",
    "Utilise le même code d'accès sur 3 profils maximum. L'app indique si ton code a déjà été utilisé."
  ],
  "Met maximaal 3 personen. De app telt hoeveel profielen je code al gebruiken en toont meteen of je code al gebruikt is.": [
    "Up to 3 people. The app counts how many profiles already use your code and shows right away whether it has been used.",
    "Jusqu'à 3 personnes. L'app compte combien de profils utilisent déjà ton code et indique tout de suite s'il a été utilisé."
  ],
  "Een persoonlijk certificaat dat je kunt printen of delen.": [
    "A personal certificate you can print or share.",
    "Un certificat personnel que tu peux imprimer ou partager."
  ],
  "De editor en JavaScript in je browser blijven gratis, ook zonder Pro.": [
    "The editor and JavaScript in your browser stay free, even without Pro.",
    "L'éditeur et JavaScript dans ton navigateur restent gratuits, même sans Pro."
  ],
  "De online betaalknop wordt binnenkort toegevoegd. Scan de QR of mail ons voor een persoonlijke toegangscode.": [
    "The online payment button is coming soon. Scan the QR code or email us for a personal access code.",
    "Le bouton de paiement en ligne arrive bientôt. Scanne le QR ou écris-nous pour un code d'accès personnel."
  ],
  "Pro is voor 3 personen.": ["Pro is for 3 people.", "Pro est pour 3 personnes."],
  "Nodig je vrienden uit": ["Invite your friends", "Invite tes amis"],
  "Alle 161 projecten": ["All 161 projects", "Les 161 projets"],
  "100 AI-vragen per dag": ["100 AI questions per day", "100 questions IA par jour"],
  "Voor 3 personen": ["For 3 people", "Pour 3 personnes"],
  "Pro-certificaat": ["Pro certificate", "Certificat Pro"],
  "Offline editor": ["Offline editor", "Éditeur hors ligne"],
  "Kies een jaar of levenslang. Er wordt niets automatisch afgeschreven.": [
    "Choose a year or lifetime. Nothing is charged automatically.",
    "Choisis un an ou à vie. Rien n'est débité automatiquement."
  ],
  "Met maximaal 3 personen. Je gebruikt dezelfde toegangscode op maximaal 3 toestellen.": [
    "With up to 3 people. You use the same access code on up to 3 devices.",
    "Avec 3 personnes maximum. Tu utilises le même code d'accès sur 3 appareils maximum."
  ],
  "Ja. Voor scholen is er een schoolpakket van € 299,99 voor 2 schooljaren en een onbeperkt aantal leerlingen. Mail ons voor een offerte op maat.": [
    "Yes. For schools there is a school package of € 299.99 for 2 school years and an unlimited number of students. Email us for a custom quote.",
    "Oui. Pour les écoles, il existe un forfait scolaire de 299,99 € pour 2 années scolaires et un nombre illimité d'élèves. Écris-nous pour un devis sur mesure."
  ],

  /* --- directe code na betaling --- */
  "Betaal hieronder met de QR en toon daarna meteen je code.": [
    "Pay below with the QR code and show your code right away.",
    "Paie ci-dessous avec le QR et affiche ton code tout de suite."
  ],
  "Kom terug naar deze pagina en klik op Ik heb betaald.": [
    "Come back to this page and click I have paid.",
    "Reviens sur cette page et clique sur J'ai payé."
  ],
  "Je code verschijnt meteen op je scherm en Pro is direct open.": [
    "Your code appears on screen right away and Pro opens immediately.",
    "Ton code s'affiche immédiatement et Pro s'ouvre directement."
  ],
  "Stuur de bevestigingsmail die op je scherm verschijnt, zodat we je betaling kunnen controleren.": [
    "Send the confirmation email that appears on your screen so we can check your payment.",
    "Envoie l'e-mail de confirmation qui apparaît à l'écran pour que nous puissions vérifier ton paiement."
  ],
  "Betaling gelukt 🎉": ["Payment successful 🎉", "Paiement réussi 🎉"],
  "Je code staat hieronder en Pro is meteen actief. Bewaar de code goed: je kunt hem later opnieuw invoeren.": [
    "Your code is below and Pro is active right away. Keep the code safe: you can enter it again later.",
    "Ton code est ci-dessous et Pro est actif tout de suite. Conserve bien le code : tu pourras le saisir à nouveau plus tard."
  ],
  "Stuur nu de bevestiging naar EasyCodey met deze knop. Dan weten we dat je betaling gelukt is.": [
    "Now send the confirmation to EasyCodey with this button. That way we know your payment succeeded.",
    "Envoie maintenant la confirmation à EasyCodey avec ce bouton. Ainsi nous savons que ton paiement a réussi."
  ],
  "Wij ontvangen je bevestiging automatisch. Je hoeft niets te doen.": [
    "We receive your confirmation automatically. You don't need to do anything.",
    "Nous recevons ta confirmation automatiquement. Tu n'as rien à faire."
  ],
  "We sturen je bevestiging automatisch. Je hoeft niets te doen.": [
    "We send your confirmation automatically. You don't need to do anything.",
    "Nous envoyons ta confirmation automatiquement. Tu n'as rien à faire."
  ],
  "Bevestiging wordt automatisch verstuurd…": [
    "Confirmation is being sent automatically…",
    "La confirmation est envoyée automatiquement…"
  ],
  "Bevestiging automatisch verstuurd. Je hoeft niets te doen.": [
    "Confirmation sent automatically. You don't need to do anything.",
    "Confirmation envoyée automatiquement. Tu n'as rien à faire."
  ],
  "Automatisch versturen lukte niet. Je code is wel actief.": [
    "Automatic sending failed. Your code is still active.",
    "L'envoi automatique a échoué. Ton code reste actif."
  ],
  "Automatisch versturen lukte niet. Gebruik de mailknop of kopieer je aanvraag.": [
    "Automatic sending failed. Use the email button or copy your request.",
    "L'envoi automatique a échoué. Utilise le bouton e-mail ou copie ta demande."
  ],
  "Kopieer aanvraag": ["Copy request", "Copier la demande"],
  "Aanvraag gekopieerd.": ["Request copied.", "Demande copiée."],
  "Referentie:": ["Reference:", "Référence :"],
  "Mail ons als de bevestiging niet aankomt": [
    "Email us if the confirmation doesn't arrive",
    "Écris-nous si la confirmation n'arrive pas"
  ],
  "Betaling gelukt. Je code staat klaar en we sturen de bevestiging automatisch.": [
    "Payment successful. Your code is ready and we send the confirmation automatically.",
    "Paiement réussi. Ton code est prêt et nous envoyons la confirmation automatiquement."
  ],
  "Bij een Pro-aankoop sturen we je code, plan, datum en e-mailadres automatisch naar de eigenaar om de betaling te controleren en je code te sturen. Je voortgang wordt niet meegestuurd.": [
    "For a Pro purchase we automatically send your code, plan, date and email address to the owner to check the payment and send your code. Your progress is not included.",
    "Lors d'un achat Pro, nous envoyons automatiquement ton code, le plan, la date et ton adresse e-mail au propriétaire pour vérifier le paiement et t'envoyer ton code. Ta progression n'est pas transmise."
  ],
  "Betaal hieronder met de QR. Je code komt per e-mail na controle.": [
    "Pay below with the QR code. Your code arrives by email after verification.",
    "Paie ci-dessous avec le QR. Ton code arrive par e-mail après vérification."
  ],
  "Kies dit plan en betaal met de QR. Je code komt per e-mail na controle.": [
    "Choose this plan and pay with the QR code. Your code arrives by email after verification.",
    "Choisis ce plan et paie avec le QR. Ton code arrive par e-mail après vérification."
  ],
  "Scan de QR, betaal en vraag daarna je code aan. Je code komt per e-mail zodra we de betaling zien.": [
    "Scan the QR code, pay and then request your code. Your code arrives by email as soon as we see the payment.",
    "Scanne le QR, paie puis demande ton code. Ton code arrive par e-mail dès que nous voyons le paiement."
  ],
  "Kom terug, vul je e-mailadres in en klik op Ik heb betaald.": [
    "Come back, enter your email address and click I have paid.",
    "Reviens, saisis ton adresse e-mail et clique sur J'ai payé."
  ],
  "Wij controleren je betaling en sturen je code per e-mail.": [
    "We check your payment and send your code by email.",
    "Nous vérifions ton paiement et t'envoyons ton code par e-mail."
  ],
  "Heb je je code al? Vul hem bovenaan in bij Ik heb een code.": [
    "Already have your code? Enter it at the top under I have a code.",
    "Tu as déjà ton code ? Saisis-le en haut sous J'ai un code."
  ],
  "Je e-mailadres (voor je code)": [
    "Your email address (for your code)",
    "Ton adresse e-mail (pour ton code)"
  ],
  "Ik heb betaald — vraag mijn code": [
    "I have paid — request my code",
    "J'ai payé — demander mon code"
  ],
  "Je code komt per e-mail zodra we je betaling zien. Er wordt niets automatisch verlengd.": [
    "Your code arrives by email as soon as we see your payment. Nothing renews automatically.",
    "Ton code arrive par e-mail dès que nous voyons ton paiement. Rien ne se renouvelle automatiquement."
  ],
  "Vul je e-mailadres in, dan sturen we je code.": [
    "Enter your email address and we will send you the code.",
    "Saisis ton adresse e-mail et nous t'enverrons le code."
  ],
  "Je aanvraag wordt verstuurd…": [
    "Sending your request…",
    "Envoi de ta demande…"
  ],
  "Bedankt! We controleren je betaling en sturen je code naar": [
    "Thank you! We check your payment and send your code to",
    "Merci ! Nous vérifions ton paiement et envoyons ton code à"
  ],
  "Aanvraag verstuurd. Je code komt per e-mail.": [
    "Request sent. Your code arrives by email.",
    "Demande envoyée. Ton code arrive par e-mail."
  ],
  "Versturen lukte niet. Probeer het opnieuw of mail ons.": [
    "Sending failed. Try again or email us.",
    "L'envoi a échoué. Réessaie ou écris-nous."
  ],
  "Mail ons met mijn betaling": [
    "Email us with my payment",
    "Écris-nous avec mon paiement"
  ],
  "Deze code is nog niet gebruikt. Je kunt hem nu activeren.": [
    "This code has not been used yet. You can activate it now.",
    "Ce code n'a pas encore été utilisé. Tu peux l'activer maintenant."
  ],
  "Deze code is al op 3 profielen gebruikt. Vraag een nieuwe code.": [
    "This code is already used on 3 profiles. Request a new code.",
    "Ce code est déjà utilisé sur 3 profils. Demande un nouveau code."
  ],
  "Heb je net betaald? Vraag je code aan bij Betalen. Je code komt per e-mail en werkt op maximaal 3 profielen.": [
    "Just paid? Request your code under Pay. Your code arrives by email and works on up to 3 profiles.",
    "Tu viens de payer ? Demande ton code sous Payer. Ton code arrive par e-mail et fonctionne sur 3 profils maximum."
  ],
  "Stuur betaalbevestiging": ["Send payment confirmation", "Envoyer la confirmation de paiement"],
  "De QR kon niet geladen worden. Herlaad de pagina of mail ons.": [
    "The QR code could not be loaded. Reload the page or email us.",
    "Le QR n'a pas pu être chargé. Recharge la page ou écris-nous."
  ],
  "Ik heb betaald — toon mijn code": ["I have paid — show my code", "J'ai payé — afficher mon code"],
  "Je code verschijnt meteen na het klikken. Er wordt niets automatisch verlengd.": [
    "Your code appears right after clicking. Nothing renews automatically.",
    "Ton code apparaît juste après le clic. Rien ne se renouvelle automatiquement."
  ],
  "Scan de QR, betaal en klik daarna op Ik heb betaald. Je code verschijnt meteen.": [
    "Scan the QR code, pay and then click I have paid. Your code appears right away.",
    "Scanne le QR, paie puis clique sur J'ai payé. Ton code apparaît tout de suite."
  ],
  "Heb je net betaald? Klik bij Betalen op Ik heb betaald — toon mijn code. De code verschijnt meteen op je scherm.": [
    "Just paid? Under Payment, click I have paid — show my code. The code appears on screen right away.",
    "Tu viens de payer ? Sous Paiement, clique sur J'ai payé — afficher mon code. Le code s'affiche immédiatement."
  ],
  "Betaling gelukt. Stuur nu de bevestiging en bewaar je code.": [
    "Payment successful. Now send the confirmation and keep your code.",
    "Paiement réussi. Envoie maintenant la confirmation et conserve ton code."
  ],
  "Code gekopieerd.": ["Code copied.", "Code copié."],

  /* --- vrienden --- */
  "Vrienden": ["Friends", "Amis"],
  "Leer samen. Daag elkaar uit.": ["Learn together. Challenge each other.", "Apprends ensemble. Défiez-vous."],
  "Voeg vrienden toe met een korte code. Daarna spelen jullie dezelfde drie bugs en wint wie de fouten het snelst vindt.": [
    "Add friends with a short code. Then you play the same three bugs and whoever finds the mistakes fastest wins.",
    "Ajoute des amis avec un code court. Ensuite, vous jouez les trois mêmes bugs et celui qui trouve les erreurs le plus vite gagne."
  ],
  "Maak eerst een account": ["Create an account first", "Crée d'abord un compte"],
  "Vrienden horen bij je profiel. Zo blijven je vrienden en duels van jou.": [
    "Friends belong to your profile. That keeps your friends and duels yours.",
    "Les amis font partie de ton profil. Ainsi, tes amis et tes duels restent à toi."
  ],
  "Naar mijn profiel": ["Go to my profile", "Vers mon profil"],
  "Naar vrienden": ["Go to friends", "Vers les amis"],
  "Jouw vriendcode": ["Your friend code", "Ton code d'ami"],
  "Je vriend vult jouw code in bij Vrienden. Daarna kan die je uitdagen.": [
    "Your friend enters your code under Friends. Then they can challenge you.",
    "Ton ami saisit ton code dans Amis. Ensuite, il peut te défier."
  ],
  "Vriend toevoegen": ["Add a friend", "Ajouter un ami"],
  "Vraag de vriendcode van je vriend en vul hem hier in.": [
    "Ask your friend for their friend code and enter it here.",
    "Demande le code d'ami de ton ami et saisis-le ici."
  ],
  "Vriendcode": ["Friend code", "Code d'ami"],
  "optioneel": ["optional", "facultatif"],
  "Bijv. Mila": ["E.g. Mila", "Ex. Mila"],
  "Voeg toe": ["Add", "Ajouter"],
  "Mijn vrienden": ["My friends", "Mes amis"],
  "Recente duels": ["Recent duels", "Duels récents"],
  "Bekijk alle bugs": ["View all bugs", "Voir tous les bugs"],
  "Nog geen vrienden. Deel je code of voeg de code van je vriend toe.": [
    "No friends yet. Share your code or add your friend's code.",
    "Pas encore d'amis. Partage ton code ou ajoute le code de ton ami."
  ],
  "Nog geen duels. Daag een vriend uit en speel dezelfde drie bugs.": [
    "No duels yet. Challenge a friend and play the same three bugs.",
    "Pas encore de duels. Défie un ami et joue les trois mêmes bugs."
  ],
  "Vrienden en uitslagen worden op dit toestel bewaard. Er is nog geen server die live bijhoudt wie eerst klaar is; daarom deel je je uitslag met een link of code.": [
    "Friends and results are stored on this device. There is no server yet that tracks live who finishes first, so you share your result with a link or code.",
    "Les amis et les résultats sont conservés sur cet appareil. Il n'y a pas encore de serveur qui suit en direct qui termine en premier ; c'est pourquoi tu partages ton résultat avec un lien ou un code."
  ],
  "Al toegevoegd": ["Already added", "Déjà ajouté"],
  "Daag uit": ["Challenge", "Défier"],
  "Verwijder": ["Remove", "Supprimer"],
  "Een vriend": ["A friend", "Un ami"],
  "Je vriend": ["Your friend", "Ton ami"],
  "Deze vriend": ["This friend", "Cet ami"],
  "Vriend toegevoegd.": ["Friend added.", "Ami ajouté."],
  "Vriend verwijderd.": ["Friend removed.", "Ami supprimé."],
  "Deze vriend stond al in je array.": ["This friend was already in your list.", "Cet ami était déjà dans ta liste."],
  "Vriendcode gekopieerd.": ["Friend code copied.", "Code d'ami copié."],
  "Vriendcode:": ["Friend code:", "Code d'ami :"],
  "Kopieer code": ["Copy code", "Copier le code"],
  "Deel uitnodiging": ["Share invite", "Partager l'invitation"],
  "Daag een vriend uit": ["Challenge a friend", "Défie un ami"],
  "vrienden": ["friends", "amis"],
  "jouw code:": ["your code:", "ton code :"],
  "Jouw code:": ["Your code:", "Ton code :"],
  "Maak eerst een account. Vrienden horen bij je profiel.": [
    "Create an account first. Friends belong to your profile.",
    "Crée d'abord un compte. Les amis font partie de ton profil."
  ],
  "Die vriendcode klopt niet. Hij begint met ECY-F.": [
    "That friend code is not valid. It starts with ECY-F.",
    "Ce code d'ami n'est pas valide. Il commence par ECY-F."
  ],
  "Die vriendcode klopt niet. Hij begint met ECYF.": [
    "That friend code is not valid. It starts with ECYF.",
    "Ce code d'ami n'est pas valide. Il commence par ECYF."
  ],
  "Dat is je eigen vriendcode.": ["That is your own friend code.", "C'est ton propre code d'ami."],
  "Je vriendenlijst is vol.": ["Your friends list is full.", "Ta liste d'amis est pleine."],

  /* --- snelheidsduel --- */
  "Snelheidsduel": ["Speed duel", "Duel de vitesse"],
  "Wie vindt de fout het eerst?": ["Who finds the mistake first?", "Qui trouve l'erreur en premier ?"],
  "Jullie krijgen dezelfde drie bugs. Klik telkens de juiste fout aan. Hoe sneller je antwoordt, hoe meer punten je krijgt.": [
    "You both get the same three bugs. Tap the correct mistake each time. The faster you answer, the more points you score.",
    "Vous recevez les trois mêmes bugs. Clique à chaque fois sur la bonne erreur. Plus tu réponds vite, plus tu marques de points."
  ],
  "Snel antwoorden = bonuspunten": ["Fast answers = bonus points", "Réponses rapides = points bonus"],
  "Eerste klik telt": ["First click counts", "Le premier clic compte"],
  "Hoogste score wint, daarna de snelste tijd": [
    "Highest score wins, then the fastest time",
    "Le score le plus élevé gagne, puis le temps le plus rapide"
  ],
  "Jouw vorige uitslag:": ["Your previous result:", "Ton résultat précédent :"],
  "Je vriend opent dezelfde link en speelt exact dezelfde drie bugs.": [
    "Your friend opens the same link and plays exactly the same three bugs.",
    "Ton ami ouvre le même lien et joue exactement les trois mêmes bugs."
  ],
  "Start het duel": ["Start the duel", "Commencer le duel"],
  "Speel opnieuw": ["Play again", "Rejouer"],
  "Deel de uitdaging": ["Share the challenge", "Partager le défi"],
  "Vind de fout zo snel als je kunt.": ["Find the mistake as fast as you can.", "Trouve l'erreur aussi vite que possible."],
  "Kies de fout": ["Choose the mistake", "Choisis l'erreur"],
  "Vraag": ["Question", "Question"],
  "Stop": ["Stop", "Arrêter"],
  "Tegen": ["Versus", "Contre"],
  "De fout:": ["The mistake:", "L'erreur :"],
  "Goed!": ["Correct!", "Correct !"],
  "Deze uitdaging bestaat niet": ["This challenge does not exist", "Ce défi n'existe pas"],
  "Vraag je vriend om de link opnieuw te delen.": [
    "Ask your friend to share the link again.",
    "Demande à ton ami de partager à nouveau le lien."
  ],
  "Probeer het opnieuw.": ["Try again.", "Réessaie."],
  "Duel klaar! Deel je uitslag.": ["Duel finished! Share your result.", "Duel terminé ! Partage ton résultat."],
  "Uitslag": ["Result", "Résultat"],
  "Jij wint! 🎉": ["You win! 🎉", "Tu gagnes ! 🎉"],
  "Je vriend was sneller of nauwkeuriger.": [
    "Your friend was faster or more accurate.",
    "Ton ami a été plus rapide ou plus précis."
  ],
  "Gelijkspel!": ["A draw!", "Match nul !"],
  "Gelijkspel.": ["A draw.", "Match nul."],
  "Goed gespeeld!": ["Well played!", "Bien joué !"],
  "Jij won deze ronde.": ["You won this round.", "Tu as gagné cette manche."],
  "Je vriend won deze ronde.": ["Your friend won this round.", "Ton ami a gagné cette manche."],
  "Je vriend wint deze ronde.": ["Your friend wins this round.", "Ton ami gagne cette manche."],
  "Speel nu zelf en vergelijk.": ["Play now yourself and compare.", "Joue maintenant et compare."],
  "punten": ["points", "points"],
  "juist": ["correct", "correctes"],
  "tijd": ["time", "temps"],
  "Jouw uitslagcode": ["Your result code", "Ton code de résultat"],
  "Deel mijn uitslag": ["Share my result", "Partager mon résultat"],
  "Uitslagcode gekopieerd.": ["Result code copied.", "Code de résultat copié."],
  "Stuur je uitslag naar je vriend. Die opent de link, speelt dezelfde drie bugs en ziet meteen wie won.": [
    "Send your result to your friend. They open the link, play the same three bugs and see right away who won.",
    "Envoie ton résultat à ton ami. Il ouvre le lien, joue les trois mêmes bugs et voit tout de suite qui a gagné."
  ],
  "Vergelijk met je vriend": ["Compare with your friend", "Comparer avec ton ami"],
  "Plak de uitslagcode of de link van je vriend.": [
    "Paste your friend's result code or link.",
    "Colle le code de résultat ou le lien de ton ami."
  ],
  "Vergelijk": ["Compare", "Comparer"],
  "Uitslagcode van je vriend": ["Your friend's result code", "Code de résultat de ton ami"],
  "Die uitslagcode hoort niet bij dit duel.": [
    "That result code does not belong to this duel.",
    "Ce code de résultat ne correspond pas à ce duel."
  ],
  "Kopiëren lukte niet. Selecteer de code en kopieer hem zelf.": [
    "Copying failed. Select the code and copy it yourself.",
    "La copie a échoué. Sélectionne le code et copie-le toi-même."
  ],

  /* --- volledige zinnen met variabelen --- */
  "{name} wil je toevoegen": ["{name} wants to add you", "{name} veut t'ajouter"],
  "Weet je zeker dat je {name} wilt verwijderen?": [
    "Are you sure you want to remove {name}?",
    "Veux-tu vraiment supprimer {name} ?"
  ],
  "Deed deze uitdaging in {time} en haalde {score} punten.": [
    "Did this challenge in {time} and scored {score} points.",
    "A fait ce défi en {time} et a marqué {score} points."
  ],
  "{name} nodigt je uit op EasyCodey. Voeg de vriendcode toe en daag elkaar uit.": [
    "{name} invites you to EasyCodey. Add the friend code and challenge each other.",
    "{name} t'invite sur EasyCodey. Ajoute le code d'ami et défiez-vous."
  ],
  "{name} daagt je uit: wie vindt de drie fouten het snelst?": [
    "{name} challenges you: who finds the three mistakes fastest?",
    "{name} te défie : qui trouve les trois erreurs le plus vite ?"
  ],
  "{name} haalde {score} punten in {time}. Speel jij sneller?": [
    "{name} scored {score} points in {time}. Can you play faster?",
    "{name} a marqué {score} points en {time}. Peux-tu faire plus vite ?"
  ],

  /* --- paginatitels --- */
  "Vrienden — EasyCodey": ["Friends — EasyCodey", "Amis — EasyCodey"],
  "Duel — EasyCodey": ["Duel — EasyCodey", "Duel — EasyCodey"],
  "Snelheidsduel — EasyCodey": ["Speed duel — EasyCodey", "Duel de vitesse — EasyCodey"],
  "Uitslag — EasyCodey": ["Result — EasyCodey", "Résultat — EasyCodey"],
  "Instellingen — EasyCodey": ["Settings — EasyCodey", "Paramètres — EasyCodey"],
  "Mini-quiz — EasyCodey": ["Mini quiz — EasyCodey", "Mini-quiz — EasyCodey"],
  "Diploma — EasyCodey": ["Certificate — EasyCodey", "Diplôme — EasyCodey"],
  "badges": ["badges", "badges"],

  /* --- bug-jacht: duelvragen --- */
  "Wat is de fout?": ["What is the mistake?", "Quelle est l'erreur ?"],
  "Het getal wordt niet omgezet naar tekst.": [
    "The number is not converted to text.",
    "Le nombre n'est pas converti en texte."
  ],
  "De variabele score bestaat niet.": ["The variable score does not exist.", "La variable score n'existe pas."],
  "console.log() kan alleen getallen tonen.": ["console.log() can only show numbers.", "console.log() ne peut afficher que des nombres."],
  "range() stopt net vóór het tweede getal.": [
    "range() stops just before the second number.",
    "range() s'arrête juste avant le deuxième nombre."
  ],
  "De lus print alleen de eerste waarde.": ["The loop only prints the first value.", "La boucle n'affiche que la première valeur."],
  "Er ontbreekt een variabele in de lus.": ["A variable is missing in the loop.", "Il manque une variable dans la boucle."],
  "Er staat één = in plaats van ==.": ["There is one = instead of ==.", "Il y a un seul = au lieu de ==."],
  "De variabele score heeft de verkeerde naam.": ["The variable score has the wrong name.", "La variable score a le mauvais nom."],
  "console.log() hoort buiten de if te staan.": ["console.log() should be outside the if.", "console.log() devrait être en dehors du if."],
  "De sleutel heeft een hoofdletter: Naam in plaats van naam.": [
    "The key has a capital letter: Naam instead of naam.",
    "La clé a une majuscule : Naam au lieu de naam."
  ],
  "De object is leeg.": ["The object is empty.", "Le dictionnaire est vide."],
  "console.log() kan geen object tonen.": ["console.log() cannot show a object.", "console.log() ne peut pas afficher un dictionnaire."],
  "De functie mist return.": ["The function is missing return.", "La fonction n'a pas de return."],
  "De optelling a + b is verkeerd.": ["The addition a + b is wrong.", "L'addition a + b est incorrecte."],
  "console.log() hoort binnen de functie te staan.": [
    "console.log() should be inside the function.",
    "console.log() devrait être à l'intérieur de la fonction."
  ],
  "Index 3 bestaat niet; de array heeft indexen 0, 1 en 2.": [
    "Index 3 does not exist; the list has indexes 0, 1 and 2.",
    "L'index 3 n'existe pas ; la liste a les index 0, 1 et 2."
  ],
  "De array heeft te weinig kleuren.": ["The list has too few colours.", "La liste a trop peu de couleurs."],
  "console.log() telt vanaf 1.": ["console.log() counts from 1.", "console.log() compte à partir de 1."],
  "De regel binnen de functie is niet ingesprongen.": [
    "The line inside the function is not indented.",
    "La ligne dans la fonction n'est pas indentée."
  ],
  "De functienaam hallo is gereserveerd.": ["The function name hallo is reserved.", "Le nom de fonction hallo est réservé."],
  "Er ontbreekt een dubbele punt.": ["A colon is missing.", "Il manque deux-points."],
  "De methode heet upper(), niet uppercase().": [
    "The method is called upper(), not uppercase().",
    "La méthode s'appelle upper(), pas uppercase()."
  ],
  "Tekst kan niet in hoofdletters.": ["Text cannot be capitalised.", "Le texte ne peut pas être mis en majuscules."],
  "Je moet console.log() vervangen.": ["You need to replace console.log().", "Tu dois remplacer console.log()."],

  /* --- instellingen, vrienden en rustiger startpagina --- */
  "Projecten": ["Projects", "Projets"],
  "Kies je project": ["Choose your project", "Choisissez votre projet"],
  "van eerste regel code tot een echt spel": [
    "from your first line of code to a real game",
    "de la première ligne de code à un vrai jeu"
  ],
  "Meer filters": ["More filters", "Plus de filtres"],
  "Verras me": ["Surprise me", "Surprenez-moi"],
  "Account": ["Account", "Compte"],
  "Uiterlijk": ["Appearance", "Apparence"],
  "Thema": ["Theme", "Thème"],
  "App en snelkoppelingen": ["App and shortcuts", "Application et raccourcis"],
  "AI-coach instellingen": ["AI coach settings", "Réglages du coach IA"],
  "Geavanceerd: eigen sleutel en model": [
    "Advanced: your own key and model",
    "Avancé : votre clé et votre modèle"
  ],
  "Alleen nodig als je een eigen AI-sleutel wilt gebruiken. Laat alles leeg voor de gratis coach.": [
    "Only needed if you want to use your own AI key. Leave everything empty for the free coach.",
    "Nécessaire uniquement si vous voulez utiliser votre propre clé IA. Laissez tout vide pour le coach gratuit."
  ],
  "De AI-coach gebruikt standaard een gratis online dienst. Je hebt geen account en geen sleutel nodig. Alleen je vraag en de projectcontext worden verstuurd, nooit je voortgang.": [
    "The AI coach uses a free online service by default. You do not need an account or a key. Only your question and the project context are sent, never your progress.",
    "Le coach IA utilise par défaut un service en ligne gratuit. Vous n'avez besoin ni d'un compte ni d'une clé. Seuls votre question et le contexte du projet sont envoyés, jamais votre progression."
  ],
  "EasyCodey blijft gratis en zonder advertenties. Een donatie helpt om nieuwe projecten en uitleg te maken.": [
    "EasyCodey stays free and ad-free. A donation helps create new projects and explanations.",
    "EasyCodey reste gratuit et sans publicité. Un don aide à créer de nouveaux projets et explications."
  ],
  "Uitnodiging laden…": ["Loading invitation…", "Chargement de l'invitation…"],
  "Account laden…": ["Loading account…", "Chargement du compte…"],
  "Kies de taal van EasyCodey. De interface en de projectlessen veranderen mee.": [
    "Choose the language of EasyCodey. The interface and project lessons change with it.",
    "Choisissez la langue d'EasyCodey. L'interface et les leçons des projets changent aussi."
  ],
  "Je gegevens blijven op dit toestel. Maak af en toe een back-up, dan ben je je voortgang nooit kwijt als je je browsergeschiedenis wist.": [
    "Your data stays on this device. Make a backup now and then, so you never lose your progress if you clear your browser history.",
    "Vos données restent sur cet appareil. Faites de temps en temps une sauvegarde pour ne jamais perdre votre progression si vous effacez l'historique de votre navigateur."
  ],
  "EasyCodey bewaart je voortgang, je code, je gesprek en je lokale account in deze browser. Hieronder zie je precies wat er op dit toestel staat.": [
    "EasyCodey saves your progress, your code, your conversation and your local account in this browser. Below you can see exactly what is on this device.",
    "EasyCodey enregistre votre progression, votre code, votre conversation et votre compte local dans ce navigateur. Ci-dessous, vous voyez exactement ce qui se trouve sur cet appareil."
  ],
  "Doneren kan binnenkort ook online. Stuur ons gerust al een bericht als je wilt helpen.": [
    "Online donations are coming soon. Feel free to send us a message if you want to help.",
    "Les dons en ligne arrivent bientôt. N'hésitez pas à nous envoyer un message si vous voulez aider."
  ],
  "Instellingen, account en app": ["Settings, account and app", "Paramètres, compte et application"],
  "☀ Licht": ["☀ Light", "☀ Clair"],
  "☾ Donker": ["☾ Dark", "☾ Sombre"],
  "♥ Doneer aan EasyCodey": ["♥ Donate to EasyCodey", "♥ Faire un don à EasyCodey"],
  "⚙ Instellingen": ["⚙ Settings", "⚙ Paramètres"],
  "💡 Mijn ideeën": ["💡 My ideas", "💡 Mes idées"],
  "Bug-jacht": ["Bug hunt", "Chasse aux bugs"],
  "🐞 Bug-jacht": ["🐞 Bug hunt", "🐞 Chasse aux bugs"],
  "✦ EasyCodey Pro": ["✦ EasyCodey Pro", "✦ EasyCodey Pro"],
  "✦ Pro": ["✦ Pro", "✦ Pro"],

  "{name} nodigt je uit op EasyCodey. Klik op de link en jullie zijn vrienden. Een account is nodig, een code niet.": [
    "{name} invites you to EasyCodey. Click the link and you are friends. An account is required, a code is not.",
    "{name} vous invite sur EasyCodey. Cliquez sur le lien et vous êtes amis. Un compte est nécessaire, pas de code."
  ],
  "AI-coach · toegangscode nodig": ["AI coach · access code needed", "Coach IA · code d'accès requis"],
  "Offline coach · geen internet": ["Offline coach · no internet", "Coach hors ligne · pas d'internet"],
  "Beheer mijn account": ["Manage my account", "Gérer mon compte"],
  "Ingelogd op dit toestel": ["Signed in on this device", "Connecté sur cet appareil"],
  "Nodig een vriend uit": ["Invite a friend", "Invitez un ami"],
  "Deel de link. Je vriend klikt één keer en jullie zijn vrienden. Een account is nodig, een code niet.": [
    "Share the link. Your friend clicks once and you are friends. An account is required, a code is not.",
    "Partagez le lien. Votre ami clique une fois et vous êtes amis. Un compte est nécessaire, pas de code."
  ],
  "Deel deze link. Je vriend maakt een account aan en jullie zijn meteen vrienden. Geen code nodig.": [
    "Share this link. Your friend creates an account and you are friends right away. No code needed.",
    "Partagez ce lien. Votre ami crée un compte et vous êtes amis tout de suite. Aucun code nécessaire."
  ],
  "Kopieer link": ["Copy link", "Copier le lien"],
  "Kopiëren lukte niet. Selecteer de link en kopieer hem zelf.": [
    "Copying failed. Select the link and copy it yourself.",
    "La copie a échoué. Sélectionnez le lien et copiez-le vous-même."
  ],
  "Uitnodigingslink gekopieerd.": ["Invite link copied.", "Lien d'invitation copié."],
  "Uitnodiging voor EasyCodey": ["Invitation to EasyCodey", "Invitation à EasyCodey"],
  "Nodig een vriend uit met één link. Je vriend maakt een account aan en jullie zijn meteen vrienden. Daarna spelen jullie dezelfde drie bugs en wint wie de fouten het snelst vindt.": [
    "Invite a friend with one link. Your friend creates an account and you are friends right away. Then you both play the same three bugs and whoever finds the mistakes fastest wins.",
    "Invitez un ami avec un seul lien. Votre ami crée un compte et vous êtes amis tout de suite. Ensuite, vous jouez aux mêmes trois bugs et celui qui trouve les erreurs le plus vite gagne."
  ],
  "Klik op Voeg toe. Je hoeft geen code te typen.": [
    "Click Add. You do not need to type a code.",
    "Cliquez sur Ajouter. Vous n'avez pas besoin de saisir un code."
  ],
  "Ja, voeg toe": ["Yes, add", "Oui, ajouter"],
  "Liever een code?": ["Prefer a code?", "Vous préférez un code ?"],
  "Heb je toch een vriendcode?": ["Do you have a friend code anyway?", "Vous avez quand même un code ami ?"],
  "Je vriend vult deze code in bij Vrienden. Daarna kan die je uitdagen.": [
    "Your friend enters this code under Friends. Then they can challenge you.",
    "Votre ami saisit ce code dans Amis. Ensuite, il peut vous défier."
  ],
  "Vul de code van je vriend in. Meestal is de uitnodigingslink makkelijker.": [
    "Enter your friend's code. Usually the invite link is easier.",
    "Saisissez le code de votre ami. Le lien d'invitation est généralement plus simple."
  ],
  "Maak een account": ["Create an account", "Créer un compte"],
  "Maak eerst een account. Daarna ben je meteen vrienden. Je hoeft geen code te typen.": [
    "Create an account first. Then you are friends right away. You do not need to type a code.",
    "Créez d'abord un compte. Ensuite, vous êtes amis tout de suite. Vous n'avez pas besoin de saisir un code."
  ],
  "Maak eerst een account. Daarna kun je vrienden uitnodigen.": [
    "Create an account first. Then you can invite friends.",
    "Créez d'abord un compte. Ensuite, vous pourrez inviter des amis."
  ],
  "Nog geen account. Maak er een aan om je voortgang te bewaren en vrienden uit te nodigen.": [
    "No account yet. Create one to save your progress and invite friends.",
    "Pas encore de compte. Créez-en un pour sauvegarder votre progression et inviter des amis."
  ],
  "Vrienden en duels horen bij je account. Maak eerst een account aan.": [
    "Friends and duels belong to your account. Create an account first.",
    "Les amis et les duels font partie de votre compte. Créez d'abord un compte."
  ],
  "Vrienden en duels horen bij je account. Nodig iemand uit met één link. Je vriend hoeft geen code te typen: één klik en jullie zijn vrienden.": [
    "Friends and duels belong to your account. Invite someone with one link. Your friend does not need to type a code: one click and you are friends.",
    "Les amis et les duels font partie de votre compte. Invitez quelqu'un avec un seul lien. Votre ami n'a pas besoin de saisir un code : un clic et vous êtes amis."
  ],
  "Licht thema aan.": ["Light theme on.", "Thème clair activé."],
  "Donker thema aan.": ["Dark theme on.", "Thème sombre activé."]
};

const ALL_PAIRS = { ...UI_PAIRS, ...PAIRS };

const DICT = {
  nl: {},
  en: Object.fromEntries(Object.entries(ALL_PAIRS).map(([key, values]) => [key, values[0]])),
  fr: Object.fromEntries(Object.entries(ALL_PAIRS).map(([key, values]) => [key, values[1]]))
};

/* Patronen voor teksten met variabelen erin. */
const PATTERNS = [
  { re: /^(\d+) van (\d+) stappen klaar\. Ga gewoon verder\.$/, en: "$1 of $2 steps done. Just keep going.", fr: "$1 étapes sur $2 terminées. Continuez comme ça." },
  { re: /^(\d+) van (\d+) stappen klaar\.$/, en: "$1 of $2 steps done.", fr: "$1 étapes sur $2 terminées." },
  { re: /^(\d+) van (\d+) stappen$/, en: "$1 of $2 steps", fr: "$1 sur $2 étapes" },
  { re: /^(\d+) van (\d+) projecten afgerond\.$/, en: "$1 of $2 projects completed.", fr: "$1 projets sur $2 terminés." },
  { re: /^(\d+) van (\d+) klaar · nog (\d+)$/, en: "$1 of $2 done · $3 to go", fr: "$1 sur $2 terminés · encore $3" },
  { re: /^·?\s*(\d+)\/(\d+) stappen$/, en: "· $1/$2 steps", fr: "· $1/$2 étapes" },
  { re: /^Stap (\d+)$/, en: "Step $1", fr: "Étape $1" },
  { re: /^Nog (\d+) projecten in Beginner tot dit diploma\.$/, en: "$1 more projects in Beginner until this diploma.", fr: "Encore $1 projets en Débutant avant ce diplôme." },
  { re: /^Nog (\d+) projecten in Gemiddeld tot dit diploma\.$/, en: "$1 more projects in Intermediate until this diploma.", fr: "Encore $1 projets en Intermédiaire avant ce diplôme." },
  { re: /^Nog (\d+) projecten in Gevorderd tot dit diploma\.$/, en: "$1 more projects in Advanced until this diploma.", fr: "Encore $1 projets en Avancé avant ce diplôme." },
  { re: /^Nog (\d+) projecten tot je grote diploma\.$/, en: "$1 more projects until your big diploma.", fr: "Encore $1 projets avant votre grand diplôme." },
  { re: /^Meer laden \((\d+) van (\d+)\)$/, en: "Load more ($1 of $2)", fr: "Charger plus ($1 sur $2)" },
  { re: /^Verder waar je was · (.+)$/, en: "Continue where you were · $1", fr: "Reprendre où vous étiez · $1" },
  { re: /^⏱ (\d+) uur$/, en: "⏱ $1 hours", fr: "⏱ $1 heures" },
  { re: /^(\d+) uur$/, en: "$1 hours", fr: "$1 heures" },
  { re: /^(\d+) spaties$/, en: "$1 spaces", fr: "$1 espaces" },
  { re: /^(\d+) projecten helemaal afronden\.$/, en: "Complete $1 projects.", fr: "Terminez $1 projets." },
  { re: /^(\d+) projecten in hetzelfde niveau afronden\.$/, en: "Complete $1 projects at the same level.", fr: "Terminez $1 projets du même niveau." },
  { re: /^Rond (\d+) projecten in hetzelfde niveau af\.$/, en: "Complete $1 projects at the same level.", fr: "Réalisez $1 projets du même niveau." },
  { re: /^(\d+) JavaScript-projecten met uitleg, code en een stappenplan\.\s+Bewaar je voortgang, programmeer zelf in de browser en vraag de AI-coach om hulp\.$/, en: "$1 JavaScript projects with explanations, code and a step-by-step plan. Save your progress, code yourself in the browser and ask the AI coach for help.", fr: "$1 projets JavaScript avec des explications, du code et un plan étape par étape. Enregistrez votre progression, codez vous-même dans le navigateur et demandez de l'aide au coach IA." },
  { re: /^(\d+) stappen$/, en: "$1 steps", fr: "$1 étapes" },
  { re: /^(\d+) projecten$/, en: "$1 projects", fr: "$1 projets" },
  { re: /^(\d+) keer$/, en: "$1 times", fr: "$1 fois" },
  { re: /^(\d+) dagen op rij$/, en: "$1 days in a row", fr: "$1 jours d'affilée" },
  { re: /^(\d+) dag op rij$/, en: "$1 day in a row", fr: "$1 jour d'affilée" },
  { re: /^Regel (\d+), kolom (\d+)$/, en: "Line $1, column $2", fr: "Ligne $1, colonne $2" },
  { re: /^(\d+) projecten geïndexeerd$/, en: "$1 projects indexed", fr: "$1 projets indexés" },
  { re: /^Er staat een (.+) zonder bijpassend openingshaakje\. Controleer je haakjes\.$/, en: "There is a $1 without a matching opening bracket. Check your brackets.", fr: "Il y a un $1 sans parenthèse d'ouverture correspondante. Vérifiez vos parenthèses." },
  { re: /^Dit haakje \((.+)\) wordt niet meer gesloten\. Tel je haakjes per regel\.$/, en: "This bracket ($1) is never closed. Count your brackets per line.", fr: "Cette parenthèse ($1) n'est jamais fermée. Comptez vos parenthèses par ligne." },
  { re: /^Na (.+) hoort een dubbele punt aan het einde van de regel\.$/, en: "After $1 there should be a colon at the end of the line.", fr: "Après $1, il faut un deux-points à la fin de la ligne." },
  { re: /^Deze code is al gebruikt op (\d+) van (\d+) profielen op dit toestel\.$/, en: "This code is already used on $1 of $2 profiles on this device.", fr: "Ce code est déjà utilisé sur $1 profils sur $2 sur cet appareil." },
  { re: /^Nog (\d+) plek\(ken\) vrij op dit toestel\.$/, en: "$1 more profile(s) allowed on this device.", fr: "Encore $1 profil(s) autorisé(s) sur cet appareil." }
];

let locale = detectLocale();
let observer = null;
const originals = new WeakMap();
const trackedNodes = new Set();

function detectLocale() {
  try {
    const stored = localStorage.getItem(STORE_KEY);
    if (LOCALES.includes(stored)) return stored;
  } catch {}
  const language = String(navigator.language || "").toLowerCase();
  if (language.startsWith("fr")) return "fr";
  if (language.startsWith("en")) return "en";
  return "nl";
}

export function getLocale() {
  return locale;
}

export function t(text) {
  const value = String(text ?? "");
  if (locale === "nl") return value;
  const key = value.trim();
  if (!key) return value;
  const dict = DICT[locale];
  let translatedText = dict[key];
  if (!translatedText) {
    for (const pattern of PATTERNS) {
      const match = key.match(pattern.re);
      if (match) {
        translatedText = key.replace(pattern.re, pattern[locale]);
        break;
      }
    }
  }
  if (!translatedText) return value;
  return value.replace(key, translatedText);
}

/* Vertaalt een volledige zin en vult daarna {placeholders} in. Zo blijft de
   woordvolgorde per taal kloppen; losse stukjes aan elkaar plakken werkt in
   het Engels en Frans vaak niet. De waarden worden niet ontsnapt, dus geef
   alleen tekst mee die al veilig is. */
export function tFull(template, values = {}) {
  const translated = t(template);
  return String(translated).replace(/\{(\w+)\}/g, (match, key) =>
    Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match
  );
}

function translateTextNode(node) {
  if (!node.nodeValue || !node.nodeValue.trim()) return;
  const original = originals.get(node) ?? node.nodeValue;
  const result = t(original);
  if (result !== node.nodeValue) {
    node.nodeValue = result;
    originals.set(node, original);
    trackedNodes.add(node);
  }
}

const ATTRIBUTES = ["title", "placeholder", "aria-label", "alt", "aria-description"];

function translateElement(element) {
  if (element.nodeType !== 1) return;
  if (element.hasAttribute("data-no-translate") || element.getAttribute("translate") === "no") return;
  if (["SCRIPT", "STYLE", "CODE", "PRE", "TEXTAREA"].includes(element.tagName)) return;
  for (const attr of ATTRIBUTES) {
    const value = element.getAttribute(attr);
    const original = originals.get(element) || {};
    const source = original[attr] ?? value;
    if (!source || !source.trim()) continue;
    const result = t(source);
    if (result !== value) {
      element.setAttribute(attr, result);
      original[attr] = source;
      originals.set(element, original);
      trackedNodes.add(element);
    }
  }
}

function restoreOriginals() {
  for (const node of trackedNodes) {
    if (node.nodeType === 3) {
      const original = originals.get(node);
      if (original !== undefined && node.nodeValue !== original) node.nodeValue = original;
    } else if (node.nodeType === 1) {
      const values = originals.get(node);
      if (!values) continue;
      for (const [attr, value] of Object.entries(values)) {
        if (node.getAttribute(attr) !== value) node.setAttribute(attr, value);
      }
    }
  }
}

function translateTree(root) {
  if (!root) return;
  if (root.nodeType === 3) {
    translateTextNode(root);
    return;
  }
  if (root.nodeType !== 1) return;
  if (root.hasAttribute("data-no-translate") || root.getAttribute("translate") === "no") return;
  translateElement(root);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
    acceptNode(node) {
      if (node.nodeType === 1) {
        if (node.hasAttribute("data-no-translate") || node.getAttribute("translate") === "no") return NodeFilter.FILTER_REJECT;
        if (["SCRIPT", "STYLE", "CODE", "PRE"].includes(node.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    if (node.nodeType === 3) translateTextNode(node);
    else translateElement(node);
  }
}

function watch() {
  if (observer || typeof MutationObserver === "undefined") return;
  observer = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) translateTree(node);
      if (record.type === "characterData") translateTextNode(record.target);
    }
  });
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
}

function updateDocumentLanguage() {
  document.documentElement.lang = locale;
  const meta = document.querySelector('meta[property="og:locale"]');
  if (meta) meta.setAttribute("content", locale === "nl" ? "nl_NL" : locale === "en" ? "en_US" : "fr_FR");
  document.querySelectorAll('script[type="application/ld+json"]').forEach((script) => {
    try {
      const data = JSON.parse(script.textContent);
      const visit = (value) => {
        if (!value || typeof value !== "object") return;
        if ("inLanguage" in value) value.inLanguage = locale === "nl" ? "nl-NL" : locale === "en" ? "en" : "fr";
        Object.values(value).forEach(visit);
      };
      visit(data);
      script.textContent = JSON.stringify(data);
    } catch {}
  });
}

export function setLocale(next) {
  if (!LOCALES.includes(next) || next === locale) return;
  locale = next;
  try {
    localStorage.setItem(STORE_KEY, locale);
  } catch {}
  updateDocumentLanguage();
  restoreOriginals();
  translateTree(document.body);
  window.dispatchEvent(new CustomEvent("easycodey:localechange", { detail: { locale } }));
}

export function initI18n() {
  updateDocumentLanguage();
  translateTree(document.body);
  watch();
}
