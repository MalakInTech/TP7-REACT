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

<img width="730" height="668" alt="Capture d&#39;écran 2026-03-19 105811" src="https://github.com/user-attachments/assets/074cd4ac-9bb2-4509-acc8-87d692894135" />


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

<img width="491" height="379" alt="Capture d&#39;écran 2026-03-19 100848" src="https://github.com/user-attachments/assets/b74e6a03-709b-4e54-a111-ed452dfdea66" />

---

### 📌 HOC

<img width="478" height="246" alt="Capture d&#39;écran 2026-03-19 101724" src="https://github.com/user-attachments/assets/71587e00-1320-488e-a9d9-8edf3d44c26e" />

<img width="697" height="352" alt="Capture d&#39;écran 2026-03-19 101730" src="https://github.com/user-attachments/assets/a062976d-bfdb-4aaf-b6be-2def1a8a6ebe" />

---

### 📌 Render Props

<img width="745" height="356" alt="Capture d&#39;écran 2026-03-19 105306" src="https://github.com/user-attachments/assets/a2af78c4-0d48-4ade-bdea-01be4acd731d" />

---

### 📌 Tests

<img width="572" height="451" alt="Capture d&#39;écran 2026-03-19 104653" src="https://github.com/user-attachments/assets/c4978111-04bb-46c3-887a-841dd976ab54" />


---

## Auteur
- Nom : Malak El Mallouky
- Filliere : SIR
