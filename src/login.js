const usuarios = require('./usuarios');

function fazerLogin(email, senha) {
    const usuario = usuarios.find(usuario => usuario.email === email);

    if (!usuario) {
        throw new Error('Credenciais incorretas');
    }

    if (usuario.senha !== senha) {
        throw new Error('Credenciais incorretas');
    }

    if (usuario.expirado) {
        throw new Error('Renove suas credenciais');
    }

    return 'Login realizado com sucesso';
}

module.exports = fazerLogin;