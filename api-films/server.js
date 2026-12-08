// Contains the REST API server code.
const jsonServer = require("json-server");

const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults(); // CORS, logs, static files
const PORT = process.env.PORT || 3000;

server.use(middlewares);
server.use(jsonServer.bodyParser);

// Data validation for POST / PUT / PATCH requests on /movies
server.use("/movies", (req, res, next) => {
  if (!["POST", "PUT", "PATCH"].includes(req.method)) return next();

  const body = req.body || {};
  const isComplete = req.method !== "PATCH";
  const errors = [];

  // Check if a field contains non-empty text
  const isValidText = (field) =>
    typeof body[field] === "string" && body[field].trim() !== "";

  // Check if a field contains a valid number
  const isValidNumber = (field) =>
    body[field] !== "" && body[field] !== null && !isNaN(Number(body[field]));

  // Validate required text fields
  for (const field of ["titre", "realisateur", "genre", "affiche"]) {
    if (field in body || isComplete) {
      if (!isValidText(field)) {
        errors.push(`The field "${field}" is required.`);
      }
    }
  }

  // Validate numeric fields
  for (const field of ["annee", "duree", "note"]) {
    if (field in body || isComplete) {
      if (!isValidNumber(field)) {
        errors.push(`The field "${field}" must be a number.`);
      }
    }
  }

  // Validate movie rating (between 0 and 10)
  if (
    isValidNumber("note") &&
    (Number(body.note) < 0 || Number(body.note) > 10)
  ) {
    errors.push("The rating must be between 0 and 10.");
  }

  // Validate movie release year
  if (
    isValidNumber("annee") &&
    (Number(body.annee) < 1888 ||
      Number(body.annee) > new Date().getFullYear() + 5)
  ) {
    errors.push("The release year is invalid.");
  }

  // Validate movie duration
  if (isValidNumber("duree") && Number(body.duree) <= 0) {
    errors.push("The duration must be greater than 0.");
  }

  // Return validation errors if any
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  // Convert numeric fields from strings to numbers
  for (const field of ["annee", "duree", "note"]) {
    if (field in body) {
      body[field] = Number(body[field]);
    }
  }

  next();
});

// Register the API routes
server.use(router);

// Start the server
server.listen(PORT, "0.0.0.0", () => {
  console.log(`Movies API is available at http://localhost:${PORT}/movies`);
});
