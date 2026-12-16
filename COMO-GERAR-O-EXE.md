# Como gerar o Prospectly.exe (instalador + portátil, já com a logo)

Você NÃO precisa rodar nada no seu computador. O GitHub monta tudo na nuvem, num Windows de verdade.

1. Crie uma conta em github.com e um repositório novo (pode ser privado). Nome sugerido: prospectly.
2. Envie para o repositório TODO o conteúdo desta pasta (inclusive a pasta oculta .github). Dica: no site do GitHub, "Add file > Upload files" e arraste tudo.
3. Vá na aba "Actions" > "Build Windows app" > botão "Run workflow". Espere uns 3 a 5 minutos.
4. Quando terminar, abra a execução e baixe "Prospectly-Windows" no fim da página: lá estão o Prospectly-Setup.exe (instalador) e o Prospectly.exe (portátil).

## Para lançar uma versão (e deixar um link público de download)
- No repositório, crie uma "tag" que começa com v (ex.: v1.0.0). O GitHub gera os arquivos e publica em "Releases", com um link de download que você pode colocar no X.
- Para atualizar: mude o app, aumente o número da versão em package.json (ex.: 1.1.0), crie a tag v1.1.0. A pessoa só baixa o arquivo novo.

## Os dados da pessoa não se perdem
Tudo fica salvo em %APPDATA%\Prospectly (no computador dela). A versão portátil e a instalada usam o mesmo lugar, então atualizar é só baixar o arquivo novo.
