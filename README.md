# TP React - JSX, HOC et Testing

## 📌 Description

Ce projet est une application développée avec **React.js** pour explorer :

- Le fonctionnement de JSX et sa transformation en JavaScript pur
- La création de composants réutilisables
- L’utilisation de Higher-Order Components (HOC)
- Le pattern Render Props
- L’écriture de tests unitaires et d’intégration avec React Testing Library

---

## 🛠 Technologies utilisées

- React.js
- JavaScript (ES6)
- Node.js
- npm
- Jest
- @testing-library/react
- @testing-library/jest-dom

---

## 📂 Structure du projet

- `App.js` : composant principal
- `JSXDemo.js` : démonstration JSX vs JavaScript pur
- `withLogging.js` : HOC pour logging des props
- `Button.js` : composant bouton simple
- `ButtonWithLogging.js` : bouton enveloppé par HOC
- `DataLoader.js` : composant utilisant Render Props
- `Greeting.js` : composant pour tests unitaires
- `Counter.js` : composant pour tests d’intégration
- `Greeting.test.js` : test unitaire
- `Counter.test.js` : test d’intégration

---

## ▶️ Exécution du projet

1. Installer les dépendances :

```bash
npm install
```

2. Lancer l’application :

```bash
npm start
```

3. Ouvrir dans le navigateur :

http://localhost:3000

---

## 🧪 Fonctionnement des composants

### 1. JSXDemo
- Compare **JSX** et `React.createElement()`
- Affiche deux titres pour montrer la transformation de JSX

### 2. HOC - withLogging
- `withLogging` affiche les props reçues dans la console
- Exemple : `ButtonWithLogging`

### 3. Render Props - DataLoader
- Le composant reçoit une fonction `render` qui génère le JSX
- Exemple : affichage d’une liste de noms dynamiquement

### 4. Tests unitaires
- Composant `Greeting` testé pour vérifier l’affichage correct du texte

### 5. Tests d’intégration
- Composant `Counter` testé pour vérifier l’incrémentation au clic

---

## 📸 Captures d’écran suggérées

### 📌 JSXDemo


### 📌 HOC
- Console affichant les props de ButtonWithLogging

### 📌 Render Props
- Liste des noms rendue dynamiquement par DataLoader

### 📌 Tests
- Exécution des tests dans le terminal montrant tous les tests passés

---

## Auteur
- Nom : Malak El Mallouky
- Filliere : SIR