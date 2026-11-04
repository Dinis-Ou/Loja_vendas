/* =========================================================
   CATEGORIAS (分类) e MARCAS
   - "id": nome interno da categoria. Tem de ser igual ao usado em registarProdutos("...")
     no ficheiro de produtos dessa categoria.
   - "codigo": 2 dígitos (00 a 99) que fazem o início do ID de todos os produtos da categoria.
     Cada categoria tem um código DIFERENTE e nunca o deves mudar depois de definido.
   - Nas marcas, o "id" tem de ser igual ao campo "marca" usado nos produtos.
   - A ordem desta lista é a ordem dos botões no site.
   - Para criar uma categoria nova: acrescenta uma linha aqui (com o próximo código livre),
     cria o ficheiro dados/nome.js e junta a linha de carregamento no index.html.
   ========================================================= */
const CATEGORIAS = [
  { id: "AGUA_SUMO_BATIDOS", codigo: "00", nome: { pt: "Bebidas", zh: "酒水" },
   marcas: [ { id: "Batido Colacao", nome: "Batido Colacao" }, { id: "Coca-Cola", nome: "Coca-Cola" }, { id: "Don Simon", nome: "Don Simon" }, { id: "Enjoy", nome: "Enjoy" }, { id: "Fanta", nome: "Fanta" }, { id: "Kuyx", nome: "Kuyx" }, { id: "Maaza", nome: "Maaza" }, { id: "Maikai", nome: "Maikai" }, { id: "Monki", nome: "Monki" }, { id: "Okey", nome: "Okey" }, { id: "outros", nome: { pt: "Outras", zh: "其他" } }, { id: "Pepsi", nome: "Pepsi" }, { id: "Pocket Frosty", nome: "Pocket Frosty" }, { id: "Sabor A Mundo", nome: "Sabor A Mundo" }, { id: "Ucal", nome: "Ucal" }, { id: "Água das Pedras", nome: "Água das Pedras" } ] },

  { id: "ANIMAIS", codigo: "01", nome: { pt: "Animais", zh: "宠物用品" },
   marcas: [ { id: "Dog", nome: "Dog" }, { id: "Felix", nome: "Felix" }, { id: "Friskies", nome: "Friskies" }, { id: "Gourmet", nome: "Gourmet" }, { id: "outros", nome: { pt: "Outras", zh: "其他" } }, { id: "Pet Sana", nome: "Pet Sana" }, { id: "Shambi", nome: "Shambi" }, { id: "Whiskas", nome: "Whiskas" } ] },

  { id: "BATATA_FRITA_APERITIVOS", codigo: "02", nome: { pt: "Batatas Fritas e Aperitivos", zh: "薯片和零食" }, marcas: [ { id: "Blanca Paloma", nome: "Blanca Paloma" }, { id: "Bob Sponge", nome: "Bob Sponge" }, { id: "Churruca", nome: "Churruca" }, { id: "Grand Chips", nome: "Grand Chips" }, { id: "outros", nome: { pt: "Outras", zh: "其他" } }, { id: "Pringles", nome: "Pringles" } ] },

  { id: "BOLACHAS_BISCOITO", codigo: "03", nome: { pt: "Bolachas e Biscoitos", zh: "饼干" }, marcas: [ { id: "Asinez", nome: "Asinez" }, { id: "Cuetara", nome: "Cuetara" }, { id: "Digestive", nome: "Digestive" }, { id: "Dulcesol", nome: "Dulcesol" }, { id: "Gullón", nome: "Gullón" }, { id: "Krit", nome: "Krit" }, { id: "Lago", nome: "Lago" }, { id: "Lotus", nome: "Lotus" }, { id: "Oreo", nome: "Oreo" }, { id: "outros", nome: { pt: "Outras", zh: "其他" } } ] },

  { id: "BOLOS_PASTELARIA", codigo: "04", nome: { pt: "Bolos e Pastelaria", zh: "蛋糕和糕点" }, marcas: [ { id: "Aliu", nome: "Aliu" }, { id: "Dulcesol", nome: "Dulcesol" }, { id: "Lago", nome: "Lago" }, { id: "Monte Turia", nome: "Monte Turia" }, { id: "Montes Lara", nome: "Montes Lara" }, { id: "outros", nome: { pt: "Outras", zh: "其他" } } ] },

  { id: "BRINQUEDOS", codigo: "05", nome: { pt: "Brinquedos", zh: "玩具" }, marcas: [ { id: "Monster", nome: "Monster" }, { id: "outros", nome: { pt: "Outras", zh: "其他" } }, { id: "Prime", nome: "Prime" } ] },

  { id: "CAFE", codigo: "06", nome: { pt: "Café", zh: "咖啡" }, marcas: [ { id: "Delta", nome: "Delta" }, { id: "Dolce Gusto", nome: "Dolce Gusto" } ] },

  { id: "CALDOS_NOODLE", codigo: "07", nome: { pt: "Caldos e Noodles", zh: "汤料和方便面" }, marcas: [ { id: "Calnort", nome: "Calnort" }, { id: "Canton", nome: "Canton" }, { id: "outros", nome: { pt: "Outras", zh: "其他" } } ] },

  { id: "CEREAIS", codigo: "08", nome: { pt: "Cereais", zh: "谷物早餐" }, marcas: [ { id: "Chooks", nome: "Chooks" }, { id: "Cookiez", nome: "Cookiez" }, { id: "Nestum", nome: "Nestum" }, { id: "outros", nome: { pt: "Outras", zh: "其他" } }, { id: "Powerz", nome: "Powerz" }, { id: "Puffers", nome: "Puffers" }, { id: "Starz", nome: "Starz" } ] },

  { id: "CHOCOLATE_BARRAS", codigo: "09", nome: { pt: "Barras de Chocolate", zh: "巧克力棒" }, marcas: [ { id: "Bounty", nome: "Bounty" }, { id: "Chic Choc", nome: "Chic Choc" }, { id: "Dani", nome: "Dani" }, { id: "Dulcesol", nome: "Dulcesol" }, { id: "Ferrero", nome: "Ferrero" }, { id: "Fitness", nome: "Fitness" }, { id: "Kinder", nome: "Kinder" }, { id: "Kit Kat", nome: "Kit Kat" }, { id: "Lion", nome: "Lion" }, { id: "Mars", nome: "Mars" }, { id: "Nesquik", nome: "Nesquik" }, { id: "Nestlé", nome: "Nestlé" }, { id: "outros", nome: { pt: "Outras", zh: "其他" } }, { id: "Papita", nome: "Papita" }, { id: "Snickers", nome: "Snickers" }, { id: "Twingo", nome: "Twingo" }, { id: "Twix", nome: "Twix" } ] },

  { id: "CHUPA", codigo: "10", nome: { pt: "Chupa-chupas", zh: "棒棒糖" }, marcas: [ { id: "Chupa Chups", nome: "Chupa Chups" }, { id: "Finipop", nome: "Finipop" }, { id: "Mega Pompito", nome: "Mega Pompito" }, { id: "outros", nome: { pt: "Outras", zh: "其他" } } ] },

  { id: "ENERGETICOS_ISOTONICAS", codigo: "11", nome: { pt: "Energéticos e Isotónicas", zh: "能量饮料和运动饮料" }, marcas: [ { id: "Fast Power", nome: "Fast Power" }, { id: "Monster", nome: "Monster" }, { id: "outros", nome: { pt: "Outras", zh: "其他" } }, { id: "Red Bull", nome: "Red Bull" } ] },

  { id: "FRUTOS_SECOS", codigo: "12", nome: { pt: "Frutos Secos", zh: "坚果" }, marcas: [ { id: "Alfer", nome: "Alfer" }, { id: "Churruca", nome: "Churruca" }, { id: "Manzanares", nome: "Manzanares" }, { id: "outros", nome: { pt: "Outras", zh: "其他" } } ] },

  { id: "GOLUSEIMAS", codigo: "13", nome: { pt: "Guloseimas", zh: "糖果" }, marcas: [ { id: "Burmar", nome: "Burmar" }, { id: "Duendes", nome: "Duendes" }, { id: "Fini", nome: "Fini" }, { id: "Mars", nome: "Mars" }, { id: "Mellows", nome: "Mellows" }, { id: "Monster", nome: "Monster" }, { id: "outros", nome: { pt: "Outras", zh: "其他" } }, { id: "Sidral", nome: "Sidral" }, { id: "Trolli", nome: "Trolli" }, { id: "Vidal", nome: "Vidal" } ] },

  { id: "LIMPEZA", codigo: "14", nome: { pt: "Limpeza", zh: "清洁用品" }, marcas: [ { id: "Albal", nome: "Albal" }, { id: "Bref", nome: "Bref" }, { id: "Cif", nome: "Cif" }, { id: "Flota", nome: "Flota" }, { id: "outros", nome: { pt: "Outras", zh: "其他" } }, { id: "Spontex", nome: "Spontex" } ] },

  { id: "MERCEARIA_PAO", codigo: "15", nome: { pt: "Mercearia e Pão", zh: "食品杂货和面包" }, marcas: [ { id: "Calnort", nome: "Calnort" }, { id: "Dulcesol", nome: "Dulcesol" }, { id: "outros", nome: { pt: "Outras", zh: "其他" } }, { id: "Perdiz", nome: "Perdiz" }, { id: "Tradipan", nome: "Tradipan" } ] },

  { id: "OUTROS", codigo: "16", nome: { pt: "Outros", zh: "其他" }, marcas: [ { id: "San Ignacio", nome: "San Ignacio" } ] },

  { id: "PASTILHA", codigo: "17", nome: { pt: "Pastilhas Elásticas", zh: "口香糖" }, marcas: [ { id: "Fini", nome: "Fini" }, { id: "outros", nome: { pt: "Outras", zh: "其他" } } ] },

  { id: "PERFUME_HIGIENE", codigo: "18", nome: { pt: "Perfume e Higiene", zh: "香水和个人护理" }, marcas: [ { id: "Alanel", nome: "Alanel" }, { id: "Caravan", nome: "Caravan" }, { id: "Kooky World", nome: "Kooky World" }, { id: "Laser Ii", nome: "Laser Ii" }, { id: "outros", nome: { pt: "Outras", zh: "其他" } }, { id: "Pier 17", nome: "Pier 17" } ] },

  { id: "REBUÇADO_CARAMELO", codigo: "19", nome: { pt: "Rebuçados e Caramelos", zh: "硬糖和焦糖糖果" }, marcas: [ { id: "Dry", nome: "Dry" }, { id: "Dupont", nome: "Dupont" }, { id: "Mamba", nome: "Mamba" }, { id: "Mentol Vila", nome: "Mentol Vila" }, { id: "outros", nome: { pt: "Outras", zh: "其他" } }, { id: "Pictolín", nome: "Pictolín" }, { id: "Ucal", nome: "Ucal" }, { id: "Vila", nome: "Vila" } ] },

];
