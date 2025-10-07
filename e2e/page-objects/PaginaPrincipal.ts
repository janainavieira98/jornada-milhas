import { Page, Locator, expect } from "@playwright/test";

export default class PaginaPrincipal {
    private readonly page: Page;
    private readonly buttonIdaVolta: Locator;
    private readonly buttonSomenteIda: Locator;
    private readonly buttonQtdePassageiros: Locator;
    private readonly adicaoQtdeAdultos: Locator;
    private readonly adicaoQtdeCriancas: Locator;
    private readonly adicaoQtdeBebes: Locator;
    private readonly selecionarExecutiva: Locator;
    private readonly campoDropdownOrigem: Locator;
    private readonly campoDropdownDestino: Locator;
    private readonly campoDataIda: Locator;
    private readonly campoDataVolta: Locator;
    private readonly botaoFecharModalPassageiros: Locator;
    private readonly buttonBuscarPassagens: Locator;
    private readonly textoIdaEVolta: Locator;
    private readonly containerOrigem: Locator;
    private readonly containerDestino: Locator;
    private readonly botaoComprar: Locator;

    constructor(page: Page) {
        this.page = page;

        this.buttonIdaVolta = page
            .getByRole('button', { name: 'IDA E VOLTA' });

        this.buttonSomenteIda = page
            .getByRole('button', { name: 'SOMENTE IDA' });

        this.buttonQtdePassageiros = page
            .getByText('check 1 adulto');

        this.adicaoQtdeAdultos = page
            .getByTestId('seletor-passageiro-adultos')
            .getByRole('button', { name: 'Ícone do operador de adição' });

        this.adicaoQtdeCriancas = page
            .getByTestId('seletor-passageiro-criancas').getByRole('button', { name: 'Ícone do operador de adição' });

        this.adicaoQtdeBebes = page
            .getByTestId('seletor-passageiro-bebes').getByRole('button', { name: 'Ícone do operador de adição' });

        this.selecionarExecutiva = page
            .getByRole('option', { name: 'Executiva' });

         this.botaoFecharModalPassageiros = page
            .getByTestId('fechar-modal-passageiros');

        this.campoDropdownOrigem = page
            .getByTestId('campo-dropdown-origem')
            .getByLabel('Origem');

        this.campoDropdownDestino = page
            .getByTestId('campo-dropdown-destino')
            .getByLabel('Destino');

        this.campoDataIda = page
            .getByTestId('campo-data-ida');

        this.campoDataVolta = page
            .getByRole('textbox', { name: 'Data da volta' });
            
        this.buttonBuscarPassagens = page
            .getByTestId('botao-buscar-passagens');

        this.textoIdaEVolta = page
            .getByTestId('texto-ida-volta');

        this.containerOrigem = page
            .getByTestId('container-origem');

        this.containerDestino = page
            .getByTestId('container-destino');

        this.botaoComprar = page
            .getByTestId('botao-comprar');
    }

    

    async visitar(){
        await this.page.goto('/');
    }

    async definirSomenteIda(){
        await this.buttonSomenteIda.click()
    }
    
    async abrirModal(){
        this.buttonQtdePassageiros.click();
    }

    async definirPassageirosAdultos(quantidade: number){
        for (let i = 1; i < quantidade; i++) {
            await this.adicaoQtdeAdultos.click();
        }
    }

    async definirPassageirosCriancas(quantidade: number){
        for (let i = 0; i < quantidade; i++) {
            await this.adicaoQtdeCriancas.click();
        }
    }

    async definirPassageirosBebes(quantidade: number){
        for (let i = 0; i < quantidade; i++) {
            await this.adicaoQtdeBebes.click();
        }
    }

    async fecharModalPassageiros(){
        await this.botaoFecharModalPassageiros.click();
    }

    async definirOrigemEDestino(origem: string, destino: string){
        await this.campoDropdownOrigem.fill(origem);
        await this.campoDropdownOrigem.press('Enter');
        await this.campoDropdownDestino.fill(destino);
        await this.campoDropdownOrigem.press('Enter');
    }

    async definirDataIda(data: Date){
        const dataFormatada = data.toLocaleString('en-US', {dateStyle: 'short'});
        await this.campoDataIda.fill(dataFormatada);
    }

    async buscarPassagens(){
        await this.buttonBuscarPassagens.click();
    }

    async estaMostrandoPassagem(
        tipoTrajeto: 'Somente ida' | 'Ida e volta',
        origem: string,
        destino: string
        ) {
            await expect(this.textoIdaEVolta).toHaveText(tipoTrajeto);
            await expect(this.containerOrigem).toContainText(origem);
            await expect(this.containerDestino).toContainText(destino);
            await expect(this.botaoComprar).toBeVisible();
        }
}