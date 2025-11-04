export function isEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

export function matchPasswords(password1, password2) {
    return password1 == password2
}