document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (user) {
        document.querySelector('.btn-login').textContent = `Bonjour, ${user.name}`;
        document.querySelector('.btn-login').href = 'mon compte.html';
        if (user.role === 'admin') {
            document.getElementById('admin-panel').style.display = 'block';
            document.getElementById('add-coach-btn').style.display = 'block';
            document.getElementById('add-session-btn').style.display = 'block';
        }
    }
    loadCoaches();
    loadSessions();

    // Event listeners for forms
    document.getElementById('add-coach-form').addEventListener('submit', (e) => {
        e.preventDefault();
        addCoach();
        closeModal('add-coach-modal');
    });

    document.getElementById('add-session-form').addEventListener('submit', (e) => {
        e.preventDefault();
        addSession();
        closeModal('add-session-modal');
    });

    document.getElementById('edit-contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        editContact();
        closeModal('edit-contact-modal');
    });

    document.getElementById('add-coach-btn').addEventListener('click', () => {
        openModal('add-coach-modal');
    });

    document.getElementById('add-session-btn').addEventListener('click', () => {
        openModal('add-session-modal');
    });

    document.getElementById('edit-contact-btn').addEventListener('click', () => {
        openModal('edit-contact-modal');
        // Pre-fill the form
        document.getElementById('edit-phone').value = document.getElementById('phone').textContent;
        document.getElementById('edit-email').value = document.getElementById('email').textContent;
        document.getElementById('edit-address').value = document.getElementById('address').textContent;
    });

    // Toggle buttons for coaches and sessions
    document.getElementById('view-coaches-btn').addEventListener('click', () => {
        const container = document.getElementById('coaches-container');
        container.style.display = container.style.display === 'none' ? 'flex' : 'none';
    });

    document.getElementById('view-sessions-btn').addEventListener('click', () => {
        const container = document.getElementById('sessions-container');
        container.style.display = container.style.display === 'none' ? 'flex' : 'none';
    });
});

function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function loadCoaches() {
    let coaches = JSON.parse(localStorage.getItem('coaches'));
    if (!coaches) {
        coaches = [
            {
                img: 'image/walid.jpg',
                name: 'Walid Guenanou',
                stars: '★★★★★',
                desc: 'Coach fitness / self-défense qui travaille à Oran et propose des entraînements variés incluant du fitness, renforcement et condition physique, ce qui est très proche ou complémentaire à l’esprit du CrossFit.'
            },
            {
                img: 'image/yoga-coach.jpg',
                name: 'Yoga Canastal',
                stars: '★★★★☆',
                desc: 'Coach de yoga à Oran. Elle propose des séances de yoga axées sur la relaxation, la respiration et la souplesse, adaptées aux débutants comme aux pratiquants réguliers, pour améliorer le bien-être physique et mental.'
            },
            {
                img: 'image/natation-coach.jpg',
                name: 'Faiz Mohamed Amin Ouarghi',
                stars: '★★★☆☆',
                desc: 'Coach de natation à Oran, spécialisé dans l’enseignement des techniques de nage pour débutants et la sécurité aquatique.'
            }
        ];
        localStorage.setItem('coaches', JSON.stringify(coaches));
    }
    const container = document.getElementById('coaches-container');
    container.innerHTML = '';
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const isAdmin = user && user.role === 'admin';
    coaches.forEach((coach, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${coach.img}" alt="${coach.name}" onerror="this.src='https://via.placeholder.com/300x200?text=Coach+${coach.name.split(' ')[0]}'">
            <h3>${coach.name}</h3>
            <p class="stars">${coach.stars}</p>
            <p>${coach.desc}</p>
            ${isAdmin ? `<div class="admin-buttons">
                <button onclick="editCoach(${index})">Modif</button>
                <button onclick="deleteCoach(${index})">Supp</button>
            </div>` : ''}
        `;
        container.appendChild(card);
    });
}

function loadSessions() {
    let sessions = JSON.parse(localStorage.getItem('sessions'));
    if (!sessions) {
        sessions = [
            {
                img: 'image/yoga.jpg',
                title: 'YOGA',
                desc: 'Relaxation, renforcement musculaire et mobilité.'
            },
            {
                img: 'image/crossfit.jpg',
                title: 'Crossfit / Renfo',
                desc: 'Séances dynamiques pour force et cardio.'
            },
            {
                img: 'image/natation.jpg',
                title: 'Natation',
                desc: 'Une glisse silencieuse qui libère le corps dans son élément.'
            }
        ];
        localStorage.setItem('sessions', JSON.stringify(sessions));
    }
    const container = document.getElementById('sessions-container');
    container.innerHTML = '';
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const isAdmin = user && user.role === 'admin';
    sessions.forEach((session, index) => {
        const sess = document.createElement('div');
        sess.className = 'session';
        sess.innerHTML = `
            <img src="${session.img}" alt="Séance de ${session.title}" onerror="this.src='https://via.placeholder.com/120x120?text=${session.title}'">
            <div>
                <h3>${session.title}</h3>
                <p>${session.desc}</p>
            </div>
            ${isAdmin ? `<div class="admin-buttons">
                <button onclick="editSession(${index})">Modif</button>
                <button onclick="deleteSession(${index})">Supp</button>
            </div>` : ''}
        `;
        container.appendChild(sess);
    });
}

function editCoach(index) {
    const coaches = JSON.parse(localStorage.getItem('coaches'));
    const coach = coaches[index];
    const name = prompt('Nom du coach :', coach.name);
    const stars = prompt('Étoiles :', coach.stars);
    const desc = prompt('Description :', coach.desc);
    const img = prompt('Image URL :', coach.img);
    if (name && stars && desc && img) {
        coaches[index] = { name, stars, desc, img };
        localStorage.setItem('coaches', JSON.stringify(coaches));
        loadCoaches();
    }
}

function deleteCoach(index) {
    if (confirm('Supprimer ce coach ?')) {
        const coaches = JSON.parse(localStorage.getItem('coaches'));
        coaches.splice(index, 1);
        localStorage.setItem('coaches', JSON.stringify(coaches));
        loadCoaches();
    }
}

function editSession(index) {
    const sessions = JSON.parse(localStorage.getItem('sessions'));
    const session = sessions[index];
    const title = prompt('Titre de la séance :', session.title);
    const desc = prompt('Description :', session.desc);
    const img = prompt('Image URL :', session.img);
    if (title && desc && img) {
        sessions[index] = { title, desc, img };
        localStorage.setItem('sessions', JSON.stringify(sessions));
        loadSessions();
    }
}

function deleteSession(index) {
    if (confirm('Supprimer cette séance ?')) {
        const sessions = JSON.parse(localStorage.getItem('sessions'));
        sessions.splice(index, 1);
        localStorage.setItem('sessions', JSON.stringify(sessions));
        loadSessions();
    }
}

function addCoach() {
    const name = document.getElementById('coach-name').value;
    const stars = document.getElementById('coach-stars').value;
    const desc = document.getElementById('coach-desc').value;
    const img = document.getElementById('coach-img').value || 'https://via.placeholder.com/300x200?text=Coach';
    if (name && stars && desc) {
        const coaches = JSON.parse(localStorage.getItem('coaches')) || [];
        coaches.push({ name, stars, desc, img });
        localStorage.setItem('coaches', JSON.stringify(coaches));
        loadCoaches();
        document.getElementById('add-coach-form').reset();
    }
}

function addSession() {
    const title = document.getElementById('session-title').value;
    const desc = document.getElementById('session-desc').value;
    const img = document.getElementById('session-img').value;
    if (title && desc && img) {
        const sessions = JSON.parse(localStorage.getItem('sessions')) || [];
        sessions.push({ title, desc, img });
        localStorage.setItem('sessions', JSON.stringify(sessions));
        loadSessions();
        document.getElementById('add-session-form').reset();
    }
}

function editContact() {
    const phone = document.getElementById('edit-phone').value;
    const email = document.getElementById('edit-email').value;
    const address = document.getElementById('edit-address').value;
    if (phone && email && address) {
        document.getElementById('phone').textContent = phone;
        document.getElementById('email').textContent = email;
        document.getElementById('address').textContent = address;
        localStorage.setItem('contact', JSON.stringify({ phone, email, address }));
        document.getElementById('edit-contact-form').reset();
    }
}