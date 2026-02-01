document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        alert('Veuillez vous connecter.');
        window.location.href = 'connexion.html';
        return;
    }
    if (user.role === 'coach') {
        // Pour coach, afficher seulement les réservations pour ses séances
        loadCoachReservations(user);
    } else if (user.role === 'admin') {
        // Admin voit toutes les réservations
        loadAllReservations();
    } else {
        loadReservations(user.reservations);
    }
});

function loadCoachReservations(coach) {
    const allUsers = JSON.parse(localStorage.getItem('users')) || [];
    let coachReservations = [];
    allUsers.forEach(u => {
        if (u.reservations) {
            u.reservations.forEach(r => {
                if (r.coach === coach.name) coachReservations.push({ ...r, user: u.name });
            });
        }
    });
    loadReservations(coachReservations);
}

function loadAllReservations() {
    const allUsers = JSON.parse(localStorage.getItem('users')) || [];
    let allRes = [];
    allUsers.forEach(u => {
        if (u.reservations) {
            u.reservations.forEach(r => {
                allRes.push({ ...r, user: u.name });
            });
        }
    });
    loadReservations(allRes);
}

// Reste du code inchangé, mais adapter loadReservations pour afficher le nom d'utilisateur si admin/coach
function loadReservations(reservations) {
    const list = document.getElementById('reservations-list');
    list.innerHTML = '';
    if (reservations.length === 0) {
        list.innerHTML = '<p>Aucune réservation trouvée.</p>';
        return;
    }
    reservations.forEach((res, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="image/${res.activity.toLowerCase()}.jpg" alt="${res.activity}" onerror="this.src='https://via.placeholder.com/200x120?text=${res.activity}'">
            <div class="card-content">
                <h2>${res.activity}</h2>
                <p>${res.time}</p>
                <span class="location">📍 ${res.location}</span>
                ${res.user ? `<p>Utilisateur: ${res.user}</p>` : ''}
            </div>
            <div class="card-actions">
                <span class="status ${res.status.toLowerCase()}">${res.status}</span>
                <button class="cancel-btn" onclick="cancelReservation(${index})">Annuler</button>
            </div>
        `;
        list.appendChild(card);
    });
}