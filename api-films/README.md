# Movies API – Mini-Project React.js

### GLSI 2 – Academic Year 2026–2027

## 1. Lancer l'API

Dans le dossier de l'API, exécutez :

```bash
npm install
npm start
```

Vérifiez que l'API fonctionne en ouvrant :

http://localhost:3000/movies

**Important :** gardez ce terminal ouvert et lancez React dans un deuxième terminal avec `npm run dev`.

Pour restaurer les données initiales :

```bash
npm run reset
```

## 2. Les endpoints disponibles

| Action            | Méthode     | URL         |
| ----------------- | ----------- | ----------- |
| Liste des films   | GET         | `/movies`   |
| Détails d'un film | GET         | `/movies/1` |
| Ajouter un film   | POST        | `/movies`   |
| Modifier un film  | PUT / PATCH | `/movies/1` |
| Supprimer un film | DELETE      | `/movies/1` |

Adresse de base :

```js
const API = "http://localhost:3000/movies";
```

## 3. Structure d'un film

```json
{
  "id": 1,
  "titre": "Inception",
  "realisateur": "Christopher Nolan",
  "genre": "Science-fiction",
  "annee": 2010,
  "duree": 148,
  "note": 8.8,
  "affiche": "https://placehold.co/300x450?text=Inception"
}
```

**Remarque :** l'ID est généré automatiquement lors de l'ajout.

## 4. Exemple avec Fetch

```js
// GET
const response = await fetch(API);
const movies = await response.json();

// POST
await fetch(API, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(newMovie),
});

// PUT
await fetch(`${API}/1`, {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(updatedMovie),
});

// DELETE
await fetch(`${API}/1`, { method: "DELETE" });
```

## 5. Validation et erreurs

- Les champs texte sont obligatoires.
- L'année, la durée et la note doivent être numériques.
- La note doit être comprise entre 0 et 10.
- La durée doit être supérieure à 0.

| Code HTTP | Signification     |
| --------- | ----------------- |
| 200       | Succès            |
| 201       | Film ajouté       |
| 400       | Données invalides |
| 404       | Film introuvable  |

## 6. Bonus : filtres et recherche

```text
/movies?genre=Drame
/movies?q=nolan
/movies?_sort=note&_order=desc
```
