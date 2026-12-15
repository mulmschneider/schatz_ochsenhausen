"""Build the complete Pages tree from main and open same-repository PRs."""
import json
import os
from pathlib import Path
import shutil
import subprocess


def output(*args):
    return subprocess.check_output(args)


def preview(number, sha, directory):
    # Fetch objects only. Never check out or execute PR code in the runner.
    subprocess.run(["git", "fetch", "--no-tags", "origin", sha], check=True)
    tree = output("git", "ls-tree", "-rz", sha, "--", "spiel/")
    for entry in tree.split(b"\0"):
        if not entry:
            continue
        meta, name = entry.split(b"\t", 1)
        mode, kind, oid = meta.split()
        if mode not in (b"100644", b"100755") or kind != b"blob":
            continue
        path = Path(name.decode()).relative_to("spiel")
        if any(part.startswith(".") for part in path.parts):
            continue
        data = output("git", "cat-file", "blob", oid.decode())
        if path == Path("spiel.js"):
            # Browser storage is shared across paths on the same origin.
            data = data.replace(b"ochsenhausen.v1.", f"ochsenhausen.pr-{number}.v1.".encode())
        dest = directory / path
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(data)
    return (directory / "index.html").is_file()


def build():
    repo = os.environ["GITHUB_REPOSITORY"]
    pages = output("gh", "api", "--paginate", "--jq", "@json",
                              f"repos/{repo}/pulls?state=open&base=main&per_page=100").splitlines()
    site = Path("site")
    shutil.copytree("spiel", site, symlinks=True)
    for page in pages:
        for pr in json.loads(page):
            head = pr["head"]
            if (head["repo"] or {}).get("full_name") != repo:
                continue
            number = int(pr["number"])
            target = site / f"pr-{number}"
            if preview(number, head["sha"], target):
                owner, project = repo.split("/")
                url = f"https://{owner}.github.io/{project}/{target.name}/"
                with open(os.environ["GITHUB_STEP_SUMMARY"], "a") as summary:
                    print(f"- [Vorschau PR #{number}]({url})", file=summary)


if __name__ == "__main__":
    build()
