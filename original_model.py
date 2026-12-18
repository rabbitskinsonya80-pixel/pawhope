import re, math
from collections import Counter, defaultdict
TRAIN = {
    "veterinary care": [
        "vet examination and medicine", "vaccines and checkup", "x ray for an injured paw",
        "surgery and pain relief", "antibiotics prescribed by the vet", "clinic treatment and follow up"
    ],
    "food": [
        "kibble for the dogs", "wet food for cats", "puppy formula and feeding bottles",
        "replenish the pet food pantry", "bags of dry food", "kitten meals for a week"
    ],
    "shelter supplies": [
        "warm blankets and towels", "replace damaged crates", "bedding for the kennels",
        "litter trays and scoops", "washable mats for sleeping", "disinfectant and cleaning supplies"
    ],
}
def tokens(text):
    return re.findall(r"[a-z]+", text.lower())
counts = {category: Counter(tokens(" ".join(rows))) for category, rows in TRAIN.items()}
vocab = set().union(*(set(c) for c in counts.values()))
totals = {k: sum(c.values()) for k, c in counts.items()}
def predict(notes):
    known = [word for word in tokens(notes) if word in vocab]
    if not known:
        return None
    scores = {k: sum(math.log((c[word]+1)/(totals[k]+len(vocab))) for word in known)
              for k,c in counts.items()}
    best, next_best = sorted(scores, key=scores.get, reverse=True)[:2]
    return best if scores[best]-scores[next_best] >= .55 else None

def make_draft(animal, notes, goal, currency="CAD", approved_url=""):
    animal, notes = animal.strip(), notes.strip()
    if not animal or not notes or not math.isfinite(goal) or goal <= 0:
        raise ValueError("Enter a name, confirmed needs and a positive fundraising goal.")
    if currency not in {"CAD","MYR","USD"}:
        raise ValueError("Choose CAD, MYR or USD.")
    if approved_url and not re.fullmatch(r"https://[^\s]+", approved_url):
        raise ValueError("Use an HTTPS link for an approved campaign, or leave it blank.")
    category = predict(notes)
    if not category:
        return {"category": None, "appeal": None,
                "message": "No clear category. Add a specific confirmed need and try again."}
    openings = {
        "veterinary care": f"Help cover veterinary care for {animal}",
        "food": f"Help put food in the bowl for {animal}",
        "shelter supplies": f"Help provide shelter supplies for {animal}",
    }
    action = (f"If you'd like to contribute, please use this approved campaign link: {approved_url}."
              if approved_url else "If you're able, please share this appeal.")
    appeal = (f"{openings[category]}\n\nConfirmed needs: {notes}\n\n"
              f"Fundraising goal: {currency} {goal:,.2f}. {action}\n\n"
              "Thank you for helping us care for animals in need.")
    return {"category": category, "appeal": appeal, "message": "Draft only: review all facts before sharing."}


ANIMAL = "Milo"
CONFIRMED_NEEDS = "vet examination and prescribed medicine"
GOAL = 180
CURRENCY = "MYR"
APPROVED_CAMPAIGN_LINK = ""  # Optional; no donations handled by this notebook.

result = make_draft(ANIMAL, CONFIRMED_NEEDS, GOAL, CURRENCY, APPROVED_CAMPAIGN_LINK)
print(result["message"])
if result["appeal"]:
    print("Suggested category:", result["category"])
    print()
    print(result["appeal"])

examples = [
    ("wet food and kitten formula", "food"),
    ("vet exam and vaccines", "veterinary care"),
    ("washable bedding and blankets", "shelter supplies"),
    ("xyz mystery request", None),
]
for notes, expected in examples:
    assert predict(notes) == expected, (notes, predict(notes), expected)
draft = make_draft("Milo", "vet examination and prescribed medicine", 180, "MYR")
assert draft["category"] == "veterinary care"
assert "MYR 180.00" in draft["appeal"]
assert "vet examination and prescribed medicine" in draft["appeal"]
assert "http" not in draft["appeal"]
assert make_draft("Milo", "xyz", 180)["appeal"] is None
try:
    make_draft("Milo", "vet", -25)
    raise AssertionError("Accepted a negative goal")
except ValueError:
    pass
print("All demo checks passed. These are fictional smoke tests, not evidence of fundraising results.")
print()
print(draft["appeal"])
