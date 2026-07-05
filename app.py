from flask import Flask, render_template

app = Flask(__name__)


@app.route("/")
def home():
    """Render the one-page portfolio."""
    return render_template("index.html")


if __name__ == "__main__":
    # debug=True gives auto-reload while you're editing.
    # Turn it off before deploying anywhere public.
    app.run(debug=True)
