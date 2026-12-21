"""Validate the approved public pair before building, before deployment and live."""
import argparse
from datetime import datetime, timezone
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile

SITE = Path(__file__).resolve().parents[1]
PDF = Path("public/Furong_Huang_CV.pdf")
DATA = Path("src/data/publications.json")
LOCK = Path("cv-release.json")
ORIGIN = "https://furong-huang.com"


def digest(data):
    return sha256(data).hexdigest()


def regular(root, name):
    path = root / name
    if path.resolve() != path or not path.is_file():
        raise ValueError(f"Expected regular file without symlinks: {name}")
    return path.read_bytes()


def check_lock(site):
    seal = json.loads(regular(site, LOCK))
    if (set(seal) != {"pdf_sha256", "publications_sha256", "affected_ids", "reviewed_from"}
            or not re.fullmatch("[a-f0-9]{40}", seal["reviewed_from"])):
        raise ValueError("Invalid CV release record")
    data = regular(site, DATA)
    if (digest(regular(site, PDF)) != seal["pdf_sha256"]
            or digest(data) != seal["publications_sha256"]):
        raise ValueError("Unreviewed PDF or publication data. Review both with make website-review.")
    known = {work["id"] for work in json.loads(data)["works"]}
    ids = seal["affected_ids"]
    if not isinstance(ids, list) or not set(ids) <= known:
        raise ValueError("Unknown publication in CV release record")
    return seal


def run_json(*args):
    result = subprocess.run(args, cwd=SITE, check=True, stdout=subprocess.PIPE)
    return json.loads(result.stdout)


def verify(mode, evidence):
    seal = check_lock(SITE)
    live = mode == "live"
    expected = regular(SITE, PDF)
    counts = run_json(sys.executable, "-B", "scripts/check_cv_pair.py", PDF, DATA)
    if live:
        result = subprocess.run(["curl", "--fail", "--silent", "--show-error", "--max-time", "45",
                                 ORIGIN + "/" + PDF.name], check=True, stdout=subprocess.PIPE)
        actual = result.stdout
        target = ["--url", ORIGIN]
    else:
        actual = regular(SITE, Path("dist") / PDF.name)
        target = ["--dist", "dist"]
    if expected != actual:
        raise ValueError(f"{mode} PDF does not match approved bytes")
    with tempfile.TemporaryDirectory() as tmp:
        ids = Path(tmp) / "ids.json"
        ids.write_text(json.dumps(seal["affected_ids"]))
        screenshot = Path(tmp) / "publications.png"
        page = run_json("node", "scripts/check-publications.mjs", *target,
                        "--ids", ids, "--screenshot", screenshot)
        if check_lock(SITE) != seal:
            raise ValueError("Release changed during verification")
        if (page["works"] != counts["works"] or page["appearances"] != counts["appearances"]
                or page["affected"] != len(seal["affected_ids"]) or page["filtered"] < 1
                or not screenshot.read_bytes().startswith(b"\x89PNG\r\n\x1a\n")):
            raise ValueError("Incomplete publication checks or missing browser evidence")
        if live:
            now = datetime.now(timezone.utc)
            out = evidence / now.strftime("verified-%Y%m%dT%H%M%S.%fZ")
            report = dict(verified_at=now.isoformat(), origin=ORIGIN, approved=seal,
                          pdf_byte_identical=True, pdf_check=counts, publications=page,
                          commit=os.environ.get("GITHUB_SHA") or subprocess.check_output(
                              ["git", "rev-parse", "HEAD"], cwd=SITE, text=True).strip())
            evidence.mkdir(parents=True, exist_ok=True)
            with tempfile.TemporaryDirectory(dir=evidence) as partial:
                result = Path(partial)
                (result / "publications.png").write_bytes(screenshot.read_bytes())
                (result / "verification.json").write_text(json.dumps(report, indent=2) + "\n")
                result.rename(out)
            print(f"Live evidence: {out}")
    print(f"{mode}: PDF byte match, {page['works']} works, {page['appearances']} appearances, "
          f"{page['filtered']} search/filter checks")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mode", choices=["lock", "preview", "live"])
    parser.add_argument("--evidence", type=Path)
    args = parser.parse_args()
    if args.mode == "live" and not args.evidence:
        parser.error("live requires --evidence DIRECTORY")
    try:
        if args.mode == "lock":
            check_lock(SITE)
        else:
            verify(args.mode, args.evidence)
    except (OSError, ValueError, KeyError, TypeError, subprocess.CalledProcessError) as exc:
        sys.exit(f"CV release check failed: {exc}")
