/* =========================================================
   PRODUTOS DA CATEGORIA: CEREAIS   (código 08)
   - A categoria "CEREAIS" é aplicada automaticamente a todos os produtos deste ficheiro.
   - "num" é o número do produto DENTRO desta categoria (1, 2, 3...) e não pode repetir-se neste ficheiro.
     O site cria sozinho o ID final de 10 dígitos: código da categoria (08) + num com 8 dígitos.
     Ex.: num 1  ->  "0800000001".
   - "marca": o id da marca definida em categorias.js.
   - imagem: caminho da foto, ex.: "imagens/NOME_DA_PASTA/produto.jpg"
   ========================================================= */
registarProdutos("CEREAIS", [
  /* Exemplo (copia, cola e muda os dados):
  { num: 1, marca: "outros", preco: 0.00, imagem: "imagens/NOME_DA_PASTA/produto.jpg",
    nome: { pt: "Nome do produto", zh: "商品名称" },
    descricao: { pt: "Descrição do produto.", zh: "商品描述。" } },
  */
   { id: 543, categoria: "CEREAIS", marca: "Chooks", preco: 14.04, imagem: "imagens/CEREAIS/CEREALES CHOOKS.jpeg",
    nome: { pt: "CEREALES CHOOKS NACIONAL 300GR*12U", zh: "CEREALES CHOOKS" },
    descricao: { pt: "Descrição do produto.", zh: "商品描述。" } },
  { id: 544, categoria: "CEREAIS", marca: "Cookiez", preco: 15.60, imagem: "imagens/CEREAIS/CEREALES COOKIEZ.jpeg",
    nome: { pt: "CEREALES COOKIEZ NACIONAL 300GR*12U", zh: "CEREALES COOKIEZ" },
    descricao: { pt: "Descrição do produto.", zh: "商品描述。" } },
  { id: 545, categoria: "CEREAIS", marca: "Powerz", preco: 15.60, imagem: "imagens/CEREAIS/CEREALES POWERZ.jpeg",
    nome: { pt: "CEREALES POWERZ NACIONAL 300GR*12U", zh: "CEREALES POWERZ" },
    descricao: { pt: "Descrição do produto.", zh: "商品描述。" } },
  { id: 546, categoria: "CEREAIS", marca: "Puffers", preco: 19.80, imagem: "imagens/CEREAIS/CEREALES PUFFERS RELLENOS DE LECHE.jpeg",
    nome: { pt: "NACIONAL CEREALES PUFFERS RELLENOS DE LECHE 140GR*12U", zh: "CEREALES PUFFERS RELLENOS DE LECHE" },
    descricao: { pt: "Descrição do produto.", zh: "商品描述。" } },
  { id: 547, categoria: "CEREAIS", marca: "Starz", preco: 12.84, imagem: "imagens/CEREAIS/CEREALES STARZ.jpeg",
    nome: { pt: "CEREALES STARZ NACIONAL 300GR*12U", zh: "CEREALES STARZ" },
    descricao: { pt: "Descrição do produto.", zh: "商品描述。" } },
  { id: 548, categoria: "CEREAIS", marca: "outros", preco: 6.16, imagem: "imagens/CEREAIS/CHOCO FLAKES DUO.jpeg",
    nome: { pt: "CHOCO FLAKES DUO 1.40€ 120GR*7U", zh: "CHOCO FLAKES DUO" },
    descricao: { pt: "Descrição do produto.", zh: "商品描述。" } },
  { id: 549, categoria: "CEREAIS", marca: "outros", preco: 6.16, imagem: "imagens/CEREAIS/CHOCO FLAKES.jpeg",
    nome: { pt: "CHOCO FLAKES 1.40€ 120GR*7U", zh: "CHOCO FLAKES" },
    descricao: { pt: "Descrição do produto.", zh: "商品描述。" } },
  { id: 550, categoria: "CEREAIS", marca: "Nestum", preco: 24.50, imagem: "imagens/CEREAIS/NESTUM 5 CEREALES.jpeg",
    nome: { pt: "NESTUM 5 CEREALES 250GR*14U", zh: "NESTUM 5 CEREALES" },
    descricao: { pt: "Descrição do produto.", zh: "商品描述。" } },
  { id: 551, categoria: "CEREAIS", marca: "Nestum", preco: 24.50, imagem: "imagens/CEREAIS/NESTUM CHOCOLATE.jpeg",
    nome: { pt: "NESTUM CHOCOLATE 250GR*14U", zh: "NESTUM CHOCOLATE" },
    descricao: { pt: "Descrição do produto.", zh: "商品描述。" } },
  { id: 552, categoria: "CEREAIS", marca: "Nestum", preco: 24.50, imagem: "imagens/CEREAIS/NESTUM GALLETA MAR脥A.jpeg",
    nome: { pt: "NESTUM GALLETA MARIA 250GR*14U", zh: "NESTUM GALLETA MAR脥A" },
    descricao: { pt: "Descrição do produto.", zh: "商品描述。" } },
  { id: 553, categoria: "CEREAIS", marca: "Nestum", preco: 24.50, imagem: "imagens/CEREAIS/NESTUM MIEL CEREALES INTEGRALES.jpeg",
    nome: { pt: "NESTUM MIEL CEREALES INTEGRALES 250GR*14U", zh: "NESTUM MIEL CEREALES INTEGRALES" },
    descricao: { pt: "Descrição do produto.", zh: "商品描述。" } },
  { id: 554, categoria: "CEREAIS", marca: "Nestum", preco: 26.04, imagem: "imagens/CEREAIS/NESTUM MIEL.jpeg",
    nome: { pt: "NESTUM MIEL 3000GR*14U", zh: "NESTUM MIEL" },
    descricao: { pt: "Descrição do produto.", zh: "商品描述。" } },


]);
