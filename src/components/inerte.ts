// React 18 não tipa o atributo "inert"; ele tira o trecho escondido do foco e do leitor de tela.
export const inerte = (ativo: boolean) => (ativo ? ({ inert: "" } as Record<string, string>) : {});
