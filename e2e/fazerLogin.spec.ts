import { test } from './page-objects/PaginalLogin';
import PaginaLogin from "./page-objects/PaginalLogin";

test.describe("Página de Login", () => {
    test("Deve conseguir fazer login om email e senha válidos", async ( { paginaLogin } ) => {
        await paginaLogin.fazerLogin('antonio.evaldo@alura.com', '123456');
        await paginaLogin.loginFeitoComSucesso();
    });

    test("Não deve conseguir fazer login com email inválido", async( { paginaLogin } ) => {
        await paginaLogin.fazerLogin('alana@alura.com', '123');
        await paginaLogin.estaExibindoMensagemDeErro('Você não está autorizado a acessar este recurso');
    })

    test("Digitar campo email incorreto ao fazer login", async( { paginaLogin } ) => {
        await paginaLogin.digitarCampoEmailIncorreto('jana.com', '123', 'E-mail inválido');
    })
});