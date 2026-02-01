const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');

signUpButton.addEventListener('click', () => {
    container.classList.add("right-panel-active");
});

signInButton.addEventListener('click', () => {
    container.classList.remove("right-panel-active");
});

// Gestion de l'inscription
document.getElementById('signUpForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signUpName').value;
    const email = document.getElementById('signUpEmail').value;
    const password = document.getElementById('signUpPassword').value;

    if (name && email && password) {
        let users = JSON.parse(localStorage.getItem('users')) || [];
        if (users.find(u => u.email === email)) {
            alert('Utilisateur déjà existant !');
            return;
        }
        users.push({ name, email, password, reservations: [] });
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify({ name, email, reservations: [] }));
        alert('Inscription réussie !');
        window.location.href = 'planning.html';
    } else {
        alert('Veuillez remplir tous les champs.');
    }
});

// Gestion de la connexion
document.getElementById('signInForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('signInEmail').value;
    const password = document.getElementById('signInPassword').value;

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        alert('Connexion réussie !');
        window.location.href = 'planning.html';
    } else {
        alert('Email ou mot de passe incorrect.');
    }
});
// Ajout de rôles par défaut
document.getElementById('signUpForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signUpName').value;
    const email = document.getElementById('signUpEmail').value;
    const password = document.getElementById('signUpPassword').value;

    if (name && email && password) {
        let users = JSON.parse(localStorage.getItem('users')) || [];
        if (users.find(u => u.email === email)) {
            alert('Utilisateur déjà existant !');
            return;
        }
        const role = 'user'; // Par défaut
        users.push({ name, email, password, role, reservations: [] });
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify({ name, email, role, reservations: [] }));
        alert('Inscription réussie !');
        window.location.href = 'planning.html';
    } else {
        alert('Veuillez remplir tous les champs.');
    }
});

// Gestion de la connexion avec rôles codés en dur pour tests
document.getElementById('signInForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('signInEmail').value;
    const password = document.getElementById('signInPassword').value;

    let users = JSON.parse(localStorage.getItem('users')) || [];
    let user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        // Rôles codés en dur pour tests
        if (email === 'admin@moveclub.com' && password === 'admin123') {
            user = { name: 'Admin', email, password, role: 'admin', reservations: [] };
        } else if (email === 'coach@moveclub.com' && password === 'coach123') {
            user = { name: 'Coach Test', email, password, role: 'coach', reservations: [] };
        }
    }
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        alert('Connexion réussie !');
        window.location.href = 'planning.html';
    } else {
        alert('Email ou mot de passe incorrect.');
    }
});