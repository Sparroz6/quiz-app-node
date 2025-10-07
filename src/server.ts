import app from './app';
import { connectDB } from './config/database';
const PORT = process.env.PORT || 3000;
connectDB();
app.listen(PORT, () => console.log(`Serveur démarré sur http://localhost:${PORT}/auth-html`));
