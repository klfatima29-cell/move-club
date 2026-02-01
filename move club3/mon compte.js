document.addEventListener('DOMContentLoaded', () => {
    console.log('Chargement de la page Mon compte');
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        alert('Veuillez vous connecter pour accéder à votre compte.');
        window.location.href = 'connexion.html';
        return;
    }
    console.log('Utilisateur connecté :', user.name);
    // Remplir le formulaire avec les données actuelles
    document.getElementById('name').value = user.name;
    document.getElementById('email').value = user.email;

    // Calculer les statistiques
    const total = user.reservations ? user.reservations.length : 0;
    const confirmed = user.reservations ? user.reservations.filter(r => r.status === 'Confirmée').length : 0;
    document.getElementById('totalReservations').textContent = total;
    document.getElementById('confirmedReservations').textContent = confirmed;

    // Afficher panneaux selon rôle
    if (user.role === 'coach') {
        document.getElementById('coach-panel').style.display = 'flex';
    } else if (user.role === 'admin') {
        document.getElementById('admin-panel').style.display = 'flex';
    }

    // Ajoutez cet écouteur pour le bouton logout
    document.querySelector('.logout-btn').addEventListener('click', logout);
});

// Gestion de la sauvegarde du profil
document.getElementById('profileForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const newName = document.getElementById('name').value;
    const newEmail = document.getElementById('email').value;
    const newPassword = document.getElementById('password').value;

    if (newName && newEmail) {
        user.name = newName;
        user.email = newEmail;
        if (newPassword) user.password = newPassword;
        localStorage.setItem('currentUser', JSON.stringify(user));
        // Mettre à jour la liste des utilisateurs
        let users = JSON.parse(localStorage.getItem('users')) || [];
        const index = users.findIndex(u => u.email === user.email);
        if (index !== -1) {
            users[index] = user;
            localStorage.setItem('users', JSON.stringify(users));
        }
        alert('Profil mis à jour avec succès !');
        console.log('Profil mis à jour :', user);
    } else {
        alert('Veuillez remplir tous les champs obligatoires.');
    }
});

// Boutons coach
document.getElementById('modify-session-btn').addEventListener('click', () => {
    // Simuler modification de séance (en vrai, ouvrir un modal ou rediriger)
    alert('Fonctionnalité de modification de séance (simulation)');
});

document.getElementById('cancel-session-btn').addEventListener('click', () => {
    alert('Fonctionnalité d\'annulation de séance (simulation)');
});

// Boutons admin
document.getElementById('manage-sessions-btn').addEventListener('click', () => {
    alert('Fonctionnalité de gestion des séances (simulation)');
});

document.getElementById('view-all-reservations-btn').addEventListener('click', () => {
    window.location.href = 'liste-resarvation.html'; // Rediriger vers la page des réservations
});

function logout() {
    localStorage.removeItem('currentUser');
    alert('Déconnexion réussie.');
    window.location.href = 'index.html';
}