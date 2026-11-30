/**
 * CONFIGURATION — les données propres à l'hôtel, utilisées par le JavaScript.
 * Pour un nouveau client, c'est ce fichier qu'on modifie (avec tokens.css et
 * les textes de index.html). La logique des modules ne change pas.
 */
export const config = {
  hotelName: 'Anany Hotel',

  // Format international : indicatif pays + numéro, sans "+", espaces ni tirets.
  // NUMÉRO DE DÉMONSTRATION. Pour un client, remplacer aussi l'ancien numéro dans
  // index.html (Ctrl + Maj + H dans VS Code) : les liens y servent de secours sans JS.
  whatsappNumber: '2250172085678',

  // Messages pré-remplis des boutons (attribut data-whatsapp dans le HTML).
  // {room} est remplacé par la valeur de data-room.
  messages: {
    booking: "Bonjour Anany Hotel, je souhaite réserver un séjour. Pouvez-vous m'indiquer vos disponibilités ?",
    room: 'Bonjour Anany Hotel, je suis intéressé(e) par la {room}. Est-elle disponible pour les dates suivantes : ',
    question: "Bonjour Anany Hotel, j'ai une question concernant l'hôtel : ",
  },

  // Modèles des formulaires (attribut data-whatsapp-form dans le HTML).
  // Chaque {cle} est remplacée par le champ dont l'attribut name vaut "cle".
  forms: {
    booking: 'Bonjour Anany Hotel, je souhaite réserver : {room}, du {arrival} au {departure}, pour {guests} personne(s). Nom : {name}.',
    event: "Bonjour Anany Hotel, je souhaite un devis pour : {type}, le {date}, pour environ {guests} invités. Nom : {name}.{message}",
  },

  // Texte ajouté devant un champ facultatif, seulement s'il est rempli.
  optionalPrefixes: {
    message: ' Précisions : ',
  },

  // Laisser vide ('') masque le lien correspondant dans le footer.
  social: {
    instagram: '',
    facebook: '',
    tiktok: '',
  },

  // Vidéo du hero : ordinateur uniquement, chargée après la page.
  // Laisser src vide ('') pour n'afficher que la photo.
  heroVideo: {
    src: 'assets/video/hero-loop.mp4', // 7,5 s en boucle, moins de 3 Mo, sans son
    minWidth: '64em',        // en dessous, pas de vidéo (mobile, tablette)
  },
};
