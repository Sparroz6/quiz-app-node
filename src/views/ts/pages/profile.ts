// Vérifie si l'utilisateur est connecté
function checkAuth() {
  const token = localStorage.getItem("token");

  if (!token) {
    // Redirige vers la page de connexion si aucun token
    window.location.href = "/login";
  }
}

// Gère l'affichage des liens Connexion / Déconnexion
function setupAuthLinks() {
  const loginLink = document.getElementById("loginLink");
  const logoutLink = document.getElementById("logoutLink");

  const token = localStorage.getItem("token");

  if (token) {
    if (loginLink) loginLink.style.display = "none";
    if (logoutLink) logoutLink.style.display = "inline";

    logoutLink?.addEventListener("click", () => {
      localStorage.removeItem("token");
      window.location.href = "/login";
    });
  } else {
    if (loginLink) loginLink.style.display = "inline";
    if (logoutLink) logoutLink.style.display = "none";
  }
}

//Récupère les infos du profil depuis ton backend
async function loadProfile() {
  const token = localStorage.getItem("token");
  if (!token) return;

  try {
    const res = await fetch("/api/auth/profile", {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) {
      throw new Error("Token invalide ou expiré");
    }

    const data = await res.json();

    // Affiche les infos utilisateur dans la page
    const profileContainer = document.getElementById("profileInfo");
    if (profileContainer) {
      profileContainer.innerHTML = `
        <h2>Profil</h2>
        <p><strong>Email :</strong> ${data.user.email}</p>
        <p><strong>Rôle :</strong> ${data.user.role}</p>
      `;
    }
  } catch (error) {
    console.error(error);
    localStorage.removeItem("token");
    window.location.href = "/login";
  }
}

//Initialisation au chargement de la page
window.addEventListener("DOMContentLoaded", () => {
  checkAuth();
  setupAuthLinks();
  loadProfile();
});
