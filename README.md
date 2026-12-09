# NanMei Product Catalogue Website

A responsive product catalogue website built with Python Flask, HTML, CSS, Bootstrap 5 and JavaScript. Customers can browse products, search/filter the catalogue, add items to a cart and send an order enquiry through WhatsApp.

## 1. Requirements

- Python 3.9 or newer
- pip

## 2. Run locally

Open a terminal in this project folder and run:

### Windows
```bash
python -m venv venv
venv\\Scripts\\activate
pip install -r requirements.txt
python app.py
```

### macOS / Linux
```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
```

Then open http://127.0.0.1:5000 in your browser.

## 3. Configure WhatsApp

Open `config.py` and update `WHATSAPP_NUMBER`.

Use digits only, including country code. For India, the number starts with `91`. Do not include `+`, spaces or hyphens.

You can also set an environment variable named `WHATSAPP_NUMBER` when deploying.

## 4. Update products and prices

Edit `products.py`. Each product has:
- `id`: unique product identifier
- `name` and `subtitle`
- `category`
- `weight`
- `price`: number in INR, or `None` for price-on-request products
- `image`: image URL or a path such as `/static/images/cocora.jpg`
- `description`
- `ingredients`
- `tag`

For your own product photos:
1. Copy the photo into `static/images/`.
2. Change that product's `image` value to `/static/images/your-photo.jpg`.

## 5. Important catalogue notes

- The listed prices and product sizes are starter catalogue information. Check every item before publishing.
- The ingredient lists for products other than COCORA are placeholders and must be replaced with the exact ingredient declarations from the product labels.
- Do not add nutrition values or health claims unless they are verified from your product formulation/labelling.
- Shipping charges and final order totals are confirmed manually on WhatsApp.
- WhatsApp checkout opens a pre-filled message; it does not automatically confirm or save an order.

## 6. Project structure

```text
nanmei_catalogue/
├── app.py
├── config.py
├── products.py
├── requirements.txt
├── README.md
├── templates/
│   └── index.html
└── static/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── main.js
    └── images/
        └── (add your product photos here)
```

## 7. Before publishing

- Add the official NanMei logo and actual packet photographs.
- Verify product names, weights, prices and ingredients.
- Add the correct Instagram profile link.
- Set a production `SECRET_KEY`.
- Deploy Flask on a Python-compatible host (for example, Render or PythonAnywhere). Netlify alone does not run a Flask server; it can host a static frontend, but this project uses Flask routes.
