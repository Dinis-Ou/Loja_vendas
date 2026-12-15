# Loja_vendas

Loja Gui is a bilingual (Portuguese and Chinese) static product catalogue for a
wholesale-style store. It runs entirely in the browser and has no build step,
database, or backend.

## How it works

1. `index.html` loads the configuration and all JavaScript catalog files.
2. `logistica/categorias.js` defines the categories and their brands.
3. Each file in `Produtos/` registers the products belonging to one category.
4. `index.html` builds the category pages, search, shopping cart, and totals.
5. At checkout, the order can be sent through WhatsApp or email.

The cart is kept only in browser memory. It is cleared by refreshing the page or
after a successful EmailJS submission. No customer or order data is persisted on
a server.

## Run locally

This project is made of HTML and JavaScript, so it can be served by any static
web server.

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000` in a browser. Using a local server is preferred
over opening `index.html` directly because browsers apply stricter loading and
security rules to local files.

## Store configuration

Edit the `CONFIG` object near the beginning of `index.html`:

```js
const CONFIG = {
  nomeLoja: { pt: "Loja Gui", zh: "Gui的店铺" },
  moeda: "€",
  whatsapp: "351933157116",
  emailDestino: "afonso123456.pan@gmail.com",
  idiomaPadrao: "zh",
  manutencao: true,
  emailjs: { publicKey: "", serviceId: "", templateId: "" }
};
```

- `whatsapp`: WhatsApp number with country code, without `+` or spaces.
- `emailDestino`: address that receives an order.
- `idiomaPadrao`: `pt` or `zh`.
- `manutencao`: `true` blocks the catalogue with a maintenance notice;
  `false` makes the store available.
- `manutencaoRegresso`: optional reopening date.
- `emailjs`: optional EmailJS credentials. When any credential is missing,
  checkout opens the customer's email application with a `mailto:` link.

## Catalog structure

### Categories

Edit `logistica/categorias.js`. Every category needs a unique internal `id`,
a stable two-digit `codigo`, and Portuguese/Chinese names:

```js
{
  id: "CAFE",
  codigo: "06",
  nome: { pt: "Café", zh: "咖啡" },
  marcas: [
    { id: "Delta", nome: "Delta" }
  ]
}
```

The category code becomes the prefix of every product ID. It must not change
after products are published.

### Products

Product files live in `Produtos/`. A file registers products using
`registarProdutos()`:

```js
registarProdutos("CAFE", [
  {
    num: 1,
    categoria: "CAFE",
    marca: "Delta",
    preco: 2.50,
    imagem: "imagens/CAFE/produto.jpg",
    nome: { pt: "Café 250 g", zh: "咖啡 250克" }
  }
]);
```

- `categoria` must match a category `id`.
- `marca` should match a brand `id` in `categorias.js`.
- `num` is unique within the category and must be a number from 1 to 99,999,999.
- The final product ID combines the category code and an eight-digit product
  number. For example, category `06` and product `1` produce `0600000001`.
- `imagem` is relative to `index.html`.
- `nome.pt` is also used as the catalog name while the interface is in Chinese.

Keep the same capitalization in filenames and `script src` values. The script
tags for catalog files are listed in `index.html` and must be updated whenever
a product file is added or renamed.

## Checkout

The customer chooses quantities, enters their details, and sends the order:

- **WhatsApp**: opens `wa.me` with a prepared bilingual order message.
- **Email**: sends through EmailJS when configured; otherwise opens the email
  application with a prepared message.
- On WeChat, the order text is copied to the clipboard instead of opening
  another application.

Product and customer fields are checked before submission. The form requests a
name, address, postal code, city, phone number, and optional NIF and email.

## Search and navigation

Category links use URL fragments such as `#c06`. Changing the fragment switches
between the category overview and the catalog. Search can match Portuguese
product names and brand names, and it removes accents when comparing text.
Portuguese and Chinese names are stored as bilingual object fields.
