# G&D Construção e Reformas

Site institucional estático em português. Requer Node.js 18 ou posterior para gerar o HTML. O visitante recebe HTML, CSS, JavaScript e fotografias WebP locais.

## Executar e publicar

Execute `npm run build` e depois `npm start` (Python 3) para abrir http://localhost:8080. Vercel e Netlify podem usar diretamente os arquivos de configuração incluídos. Configure SITE_URL com a origem HTTPS definitiva antes do build. A saída publicável está em dist.

## Manutenção

config.mjs reúne contatos, responsável, cidade, rede social, seguidores, serviços e galeria. build.mjs reúne textos e blocos da página. public/style.css define o sistema visual e as regras responsivas. public/app.js controla a navegação, os filtros, as ampliações e o formulário. O formulário prepara uma conversa no WhatsApp no dispositivo do visitante. Nenhuma solicitação é armazenada pela aplicação.

As licenças e os créditos fotográficos constam em FOTOGRAFIAS.md. Para trocar uma foto, substitua os arquivos em public/img, incluindo a variante de 640px, e ajuste o texto alternativo. A marca compacta e o favicon usam um desenho vetorial baseado na referência enviada.

## Validar com a empresa

Confirmar o recebimento no WhatsApp 556296471196, o fluxo de quatro etapas, a contagem aproximada de seguidores, o símbolo compacto e o domínio definitivo. Fotos de obras executadas e pares antes/depois podem substituir as referências mediante autorização.
