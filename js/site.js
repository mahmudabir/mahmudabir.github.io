function getElementValueById(id) {
    return document.getElementById(id).value;
}

function toggleVisibility(id) {
    document.getElementById(id).toggleAttribute('hidden');
}

function getElementById(id) {
    return document.getElementById(id);
}

function setCredentialsInLocalStorage(username, credentials) {
    if (username != undefined && credentials != undefined) {
        localStorage.username = username;
        localStorage.credentials = credentials;
        console.log(username);
        console.log(credentials);
    } else {
        console.log(username);
        console.log(credentials);
    }
}

function removeCredentialsInLocalStorage(id) {
    return document.getElementById(id);
}
