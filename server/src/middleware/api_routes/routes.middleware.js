import apiRoutes from "#constant/routes.constant";
import notesRoutes from "#routes/notes/notes.route";

const { BASE_URL } = apiRoutes;

function setupRoutesMiddleware(app) {
 app.use(BASE_URL, notesRoutes);
}

export default setupRoutesMiddleware; 