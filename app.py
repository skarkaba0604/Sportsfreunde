from flask import Flask, render_template, jsonify

app = Flask(__name__)

ACTIVITIES = [
    {
        "id": 1,
        "sport": "FUSSBALL",
        "emoji": "⚽",
        "title": "Fußball 6v6",
        "time": "Heute 17:00",
        "players": "3 von 12",
        "slots_free": 9,
        "level": "Mittel",
        "distance": "200m",
        "status": "OFFEN",
        "status_type": "dark",
        "lat": 49.1397,
        "lon": 9.2080,
        "location": "Sportplatz Böckingen",
        "address": "Badstr. 12 · 350m entfernt",
        "color": "#FF1F6E",
    },
    {
        "id": 2,
        "sport": "BASKETBALL",
        "emoji": "🏀",
        "title": "Basketball 3v3",
        "time": "Morgen 10:00",
        "players": "2 von 6",
        "slots_free": 2,
        "level": "Leicht",
        "distance": "450m",
        "status": "2 FREI",
        "status_type": "pink",
        "lat": 49.1455,
        "lon": 9.2140,
        "location": "Innenstadt",
        "address": "Marktplatz 1 · 450m entfernt",
        "color": "#FFE500",
    },
    {
        "id": 3,
        "sport": "VOLLEYBALL",
        "emoji": "🏐",
        "title": "Volleyball Beach",
        "time": "Heute 18:00",
        "players": "4 von 8",
        "slots_free": 4,
        "level": "Leicht",
        "distance": "600m",
        "status": "OFFEN",
        "status_type": "dark",
        "lat": 49.1415,
        "lon": 9.2055,
        "location": "Beachanlage Neckar",
        "address": "Uferstr. 5 · 600m entfernt",
        "color": "#1A1A1A",
    },
]


@app.route("/")
def index():
    return render_template("index.html", activities=ACTIVITIES)


@app.route("/api/activities")
def get_activities():
    return jsonify(ACTIVITIES)


if __name__ == "__main__":
    app.run(debug=True)
