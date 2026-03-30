# Restaurant 2026 - Système de Gestion

Un système moderne de gestion de restaurant développé en HTML, CSS et JavaScript pur.

## Fonctionnalités

### 🏠 Tableau de Bord
- Vue d'ensemble des statistiques du restaurant
- Nombre de réservations du jour
- Articles disponibles au menu
- Commandes actives

### 🍽️ Gestion du Menu
- Affichage des plats avec catégories
- Prix et descriptions
- Interface responsive

### 📅 Gestion des Réservations
- Ajout de nouvelles réservations
- Formulaire de validation
- Tableau des réservations existantes
- Validation des dates (pas de réservations pour dates passées)

### 🛒 Gestion des Commandes
- Section préparée pour futures fonctionnalités

## Technologies Utilisées

- **HTML5** - Structure sémantique
- **CSS3** - Design moderne avec Flexbox et Grid
- **JavaScript (ES6+)** - Logique interactive
- **Font Awesome** - Icônes professionnelles

## Structure du Projet

```
restaurant-2026/
├── index.html          # Page principale
├── styles.css          # Styles CSS
├── script.js           # Logique JavaScript
├── README.md           # Documentation
└── package.json        # Configuration (legacy)
```

## Comment Utiliser

1. **Ouvrir le projet**
   ```bash
   # Ouvrir simplement le fichier index.html dans votre navigateur
   ```

2. **Navigation**
   - Utilisez les onglets en haut pour naviguer entre les sections
   - Accueil: Vue d'ensemble et statistiques
   - Menu: Gestion des plats
   - Réservations: Ajouter et voir les réservations
   - Commandes: Section de gestion des commandes

3. **Ajouter une réservation**
   - Allez dans la section "Réservations"
   - Remplissez le formulaire avec les informations du client
   - Cliquez sur "Ajouter Réservation"
   - La réservation apparaîtra dans le tableau ci-dessous

## Caractéristiques Techniques

### Design Responsive
- Adaptatif pour mobile, tablette et desktop
- Utilisation de CSS Grid et Flexbox
- Points de rupture optimisés

### Interactivité
- Navigation par onglets sans rechargement
- Animations fluides
- Messages de notification
- Validation de formulaires en temps réel

### Accessibilité
- Structure sémantique HTML5
- Navigation au clavier
- Contrastes optimisés

## Personnalisation

### Modifier le Menu
Éditez le tableau `menuItems` dans `script.js`:

```javascript
let menuItems = [
    { 
        id: 1, 
        name: 'Votre Plat', 
        price: 19.99, 
        category: 'Principal', 
        description: 'Description de votre plat' 
    },
    // Ajoutez d'autres plats...
];
```

### Changer les Couleurs
Modifiez les variables de couleur dans `styles.css`:

```css
:root {
    --primary-color: #dc2626;  /* Rouge principal */
    --primary-hover: #b91c1c;  /* Rouge au survol */
    --text-primary: #111827;   /* Texte principal */
    --text-secondary: #6b7280; /* Texte secondaire */
}
```

## Fonctionnalités Futures

- [ ] Système complet de gestion des commandes
- [ ] Base de données locale (localStorage)
- [ ] Export des réservations en PDF
- [ ] Notifications par email
- [ ] Interface d'administration
- [ ] Gestion des stocks
- [ ] Statistiques avancées

## Compatibilité Navigateur

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Licence

Ce projet est open source et disponible sous la licence MIT.

---

**Développé avec ❤️ pour Restaurant 2026**
