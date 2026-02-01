/* ======================
   VERIFICATION CONNEXION
====================== */
document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        alert('Veuillez vous connecter pour accéder au planning.');
        window.location.href = 'connexion.html';
        return;
    }

    // Mettre à jour les boutons déjà réservés
    updateReservedButtons();

    // Pour coach/admin, ajouter boutons de gestion
    if (user.role === 'coach' || user.role === 'admin') {
        addManagementButtons();
    }
});

/* ======================
   POPUP
====================== */
function togglePopup(id) {
    document.querySelectorAll('.popup').forEach(p => {
        if (p.id !== id) {
            p.classList.remove('show');
        }
    });

    const popup = document.getElementById(id);
    if (popup) {
        popup.classList.toggle('show');
    }
}

/* ======================
   RESERVATION
====================== */
function reserve(activity, time, location, coach, popupId) {
    let user = JSON.parse(localStorage.getItem('currentUser'));

    if (!user) {
        alert('Veuillez vous connecter.');
        return;
    }

    if (!Array.isArray(user.reservations)) {
        user.reservations = [];
    }

    console.log('Tentative de réservation pour:', activity, time);
    console.log('Réservations existantes:', user.reservations);

    const exists = user.reservations.find(
        r => r.activity === activity && r.time === time
    );

    if (exists) {
        alert('Séance déjà réservée.');
        return;
    }

    const reservation = { activity, time, location, coach, status: 'Confirmée' };
    user.reservations.push(reservation);
    localStorage.setItem('currentUser', JSON.stringify(user));

    // Mettre à jour la liste globale des utilisateurs
    let users = JSON.parse(localStorage.getItem('users')) || [];
    const index = users.findIndex(u => u.email === user.email);
    if (index !== -1) {
        users[index] = user;
        localStorage.setItem('users', JSON.stringify(users));
    }

    console.log('Réservation ajoutée:', reservation);
    alert('Réservation réussie ✅');

    if (popupId) {
        document.getElementById(popupId).classList.remove('show');
    }

    // Mettre à jour le bouton pour qu'il devienne désactivé
    updateReservedButtons();
}

/* ======================
   METTRE À JOUR LES BOUTONS
====================== */
function updateReservedButtons() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user || !Array.isArray(user.reservations)) return;

    document.querySelectorAll('.popup').forEach(popup => {
        const btn = popup.querySelector('.reserve');
        if (!btn) return;

        const activityName = popup.querySelector('h3')?.textContent.trim();
               const time = popup.querySelector('p')?.textContent.trim();  // Premier <p> = horaire

        console.log('Vérification popup:', popup.id, 'activité:', activityName, 'horaire:', time);
        console.log('Réservations utilisateur:', user.reservations);

        const alreadyReserved = user.reservations.find(
            r => r.activity === activityName && r.time === time
        );

        if (alreadyReserved) {
            console.log('Déjà réservé détecté pour:', activityName, time);
            btn.textContent = 'Déjà réservé';
            btn.disabled = true;
            btn.style.background = '#999';
            btn.style.cursor = 'not-allowed';
        } else {
            console.log('Pas réservé pour:', activityName, time);
            btn.textContent = 'Réserver';
            btn.disabled = false;
            btn.style.background = '#4CAF50';
            btn.style.cursor = 'pointer';
        }
    });
}

// Fonction pour ajouter boutons de gestion pour coach/admin
function addManagementButtons() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    document.querySelectorAll('.activity').forEach(activity => {
        const popup = activity.querySelector('.popup');
        if (popup) {
            const coachName = popup.querySelector('p:nth-child(3)')?.textContent.replace('Coach : ', '').trim();
            if (user.role === 'admin' || (user.role === 'coach' && coachName === user.name)) {
                const manageBtn = document.createElement('button');
                manageBtn.textContent = 'Gérer';
                manageBtn.className = 'manage-btn';
                manageBtn.onclick = () => manageSession(popup.id);
                popup.appendChild(manageBtn);
            }
        }
    });
}

function manageSession(popupId) {
    // Simulation de gestion (modifier/annuler séance)
    const action = prompt('Que voulez-vous faire ? (modifier/annuler)');
    if (action === 'modifier') {
        alert('Séance modifiée (simulation)');
    } else if (action === 'annuler') {
        alert('Séance annulée (simulation)');
    }
}

// Exposer reserve() au scope global
window.reserve = reserve;