const assert = require('assert');
const fazerLogin = require('../src/login');

describe('Função fazerLogin', function () {
    it('deve realizar login com sucesso', function () {
        const resultado = fazerLogin('bruno@email.com', 'senha123');

        assert.strictEqual(resultado, 'Login realizado com sucesso');
    });

    it('deve lançar erro quando a credencial estiver expirada', function () {
        assert.throws(
            () => fazerLogin('expirado@email.com', 'senha123'),
            {
                message: 'Renove suas credenciais'
            }
        );
    });

    it('deve lançar erro quando o usuário não existir', function () {
        assert.throws(
            () => fazerLogin('naoexiste@email.com', 'senha123'),
            {
                message: 'Credenciais incorretas'
            }
        );
    });

    it('deve lançar erro quando a senha estiver incorreta', function () {
        assert.throws(
            () => fazerLogin('bruno@email.com', 'senhaErrada'),
            {
                message: 'Credenciais incorretas'
            }
        );
    });
});