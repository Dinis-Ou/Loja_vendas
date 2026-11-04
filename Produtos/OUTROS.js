/* =========================================================
   PRODUTOS DA CATEGORIA: OUTROS   (código 16)
   - A categoria "OUTROS" é aplicada automaticamente a todos os produtos deste ficheiro.
   - "num" é o número do produto DENTRO desta categoria (1, 2, 3...) e não pode repetir-se neste ficheiro.
     O site cria sozinho o ID final de 10 dígitos: código da categoria (16) + num com 8 dígitos.
     Ex.: num 1  ->  "1600000001".
   - "marca": o id da marca definida em categorias.js.
   - imagem: caminho da foto, ex.: "imagens/NOME_DA_PASTA/produto.jpg"
   ========================================================= */
registarProdutos("OUTROS", [
  /* Exemplo (copia, cola e muda os dados):
  { num: 1, marca: "outros", preco: 0.00, imagem: "imagens/NOME_DA_PASTA/produto.jpg",
    nome: { pt: "Nome do produto", zh: "商品名称" },
    descricao: { pt: "Descrição do produto.", zh: "商品描述。" } },
  */
   { id: 1108, categoria: "OUTROS", marca: "San Ignacio", preco: 10.00, imagem: "imagens/CACEROLA CON TAPA SAN IGNACIO.jpeg",
    nome: { pt: "CACEROLA CON TAPA 20*2.2L SAN IGNACIO", zh: "CACEROLA CON TAPA SAN IGNACIO" },
    descricao: { pt: "Descrição do produto.", zh: "商品描述。" } },
  { id: 1109, categoria: "OUTROS", marca: "San Ignacio", preco: 10.00, imagem: "imagens/CAZO SAN IGNACIO.jpeg",
    nome: { pt: "CAZO 16 CM SAN IGNACIO", zh: "CAZO SAN IGNACIO" },
    descricao: { pt: "Descrição do produto.", zh: "商品描述。" } },

]);
