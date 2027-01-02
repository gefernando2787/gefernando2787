import json, os; print(" ".join(f"{s['id']}:{s['dur']}" for s in json.load(open("timeline_" + os.environ["AR"] + ".json"))["shots"]))
