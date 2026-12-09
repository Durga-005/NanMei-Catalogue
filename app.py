from flask import Flask, render_template, jsonify
from config import Config
from products import PRODUCTS

app = Flask(__name__)
app.config.from_object(Config)


@app.route("/")
def home():
    return render_template(
        "index.html",
        products=PRODUCTS,
        whatsapp_number=app.config["WHATSAPP_NUMBER"],
        brand_name=app.config["BRAND_NAME"],
    )


@app.route("/api/products")
def api_products():
    return jsonify(PRODUCTS)


@app.route("/health")
def health():
    return jsonify({"status": "ok", "app": "NanMei Catalogue"})


if __name__ == "__main__":
    app.run(debug=True)
