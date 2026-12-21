"""Check a candidate public CV and publication database together (pypdf 6).

This checks consistency, not consent. A reviewer must approve the entire pair,
including non-publication sections and works imported without CV appearances.
"""

import argparse
import json
import logging
import re
import sys
import unicodedata
from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit

from pypdf import PdfReader


SECTIONS = {"preprint": "preprints", "conference": "conf", "journal": "jour", "workshop": "ws"}
FLAGS = {
    "not-in-full-cv", "multiple-cv-appearances", "authors-inferred-from-tex",
    "authors-truncated-at-source", "missing-authors", "missing-persistent-link",
    "missing-from-wordpress-bibtex", "missing-from-my-ncbi", "missing-from-orcid",
    "duplicate-in-my-ncbi", "duplicate-in-orcid",
}


class InvalidPair(ValueError):
    pass


def require(condition, message):
    if not condition:
        raise InvalidPair(message)


def keys(record, fields):
    require(set(record) == set(fields.split()), "Unexpected or missing public data fields")


def unique_object(pairs):
    require(len(dict(pairs)) == len(pairs), "Duplicate JSON fields")
    return dict(pairs)


def compact(text):
    # Normalize ligatures, accented glyphs, TeX kerning and line-end hyphenation.
    return "".join(c for c in unicodedata.normalize("NFKD", text) if c.isalnum())


def checked_urls(links):
    urls = set()
    for link in links:
        keys(link, "label url")
        url = urlsplit(link["url"])
        require(url.scheme in ("http", "https") and url.hostname and url.username is None,
                "Unexpected publication link")
        urls.add(link["url"])
    return urls


def author_key(names):
    # BibTeX may omit middle initials or add contribution marks.
    return [compact(re.sub(r"\b[A-Z]\.", "", name)) for name in names]


def read_database(path):
    data = json.loads(path.read_text(encoding="utf-8"), object_pairs_hook=unique_object)
    keys(data, "schema_version as_of grain sources stats works")
    keys(data["sources"], "full_cv_sections wordpress_bibtex my_ncbi_medline orcid_bibtex overrides")
    keys(data["stats"], "cv_appearances normalized_works my_ncbi_records orcid_records")
    require(data["sources"]["full_cv_sections"] ==
            [f"sections/publications-{s}.tex" for s in SECTIONS.values()], "Unexpected CV sources")
    works = data["works"]
    require(data["schema_version"] == 1 and works and len(works) == data["stats"]["normalized_works"],
            "Unsupported publication data or wrong work count")
    for field in ("id", "normalized_title"):
        require(len({w[field] for w in works}) == len(works), "Duplicate publication records")

    entries = {}
    for work in works:
        keys(work, "id title normalized_title authors authors_source year category venue "
                   "identifiers links appearances source_counts flags")
        keys(work["source_counts"], "full_cv wordpress_bibtex my_ncbi orcid")
        require(set(work["identifiers"]) <= {"arxiv", "doi", "openreview", "pmid"},
                "Unexpected identifier fields")
        require(set(work["flags"]) <= FLAGS and work["authors_source"] in
                {"bibtex", "manual-override", "orcid", "my-ncbi", "inferred-from-tex"},
                "Unexpected work flags or author source")
        urls = checked_urls(work["links"])
        apps = work["appearances"]
        require(len(apps) == work["source_counts"]["full_cv"]
                and (not apps) == ("not-in-full-cv" in work["flags"]), "Wrong work appearance count")
        if not apps:
            continue
        # A renamed paper may take its title and venue from different appearances.
        require(work["title"] == apps[0]["title"]
                and any(all(work[k] == a[k] for k in ("year", "category", "venue")) for a in apps)
                and any(author_key(work["authors"]) == author_key(a["authors_inferred"]) for a in apps),
                "Publication metadata differs from its CV appearances")
        for app in apps:
            keys(app, "category cv_label title authors_display authors_inferred venue year "
                      "first_or_last_author links source_file")
            require(app["source_file"] == f"sections/publications-{SECTIONS[app['category']]}.tex",
                    "Unexpected CV appearance source")
            # The first CV author is printed surname first. Check the card's name order too.
            names = [s.strip() for s in re.split(r",|\band\b", app["authors_display"].replace("*", ""))
                     if s.strip()]
            if len(names) > 1:
                names[:2] = [f"{names[1]} {names[0]}"]
            require(names == app["authors_inferred"], "Inconsistent CV author order")
            label = app["cv_label"]
            require(label not in entries and checked_urls(app["links"]) <= urls,
                    "Duplicate CV label or missing publication links")
            entries[label] = app
    require(entries and len(entries) == data["stats"]["cv_appearances"], "Wrong CV appearance count")
    return entries, len(works)


def read_cv(path):
    pdf = PdfReader(path, strict=True)
    root = pdf.root_object
    names = root["/Names"] if "/Names" in root else {}
    require(not pdf.is_encrypted and not pdf.attachments
            and not set(root).intersection({"/AcroForm", "/AA", "/OCProperties", "/AF"})
            and set(names) <= {"/Dests"}
            and root.get("/OpenAction", {}).get("/S", "/GoTo") == "/GoTo",
            "Unexpected PDF attachments, layers, forms or actions")
    pages, urls = [], []
    for page in pdf.pages:
        require("/AA" not in page and not re.search(rb"\b[37]\s+Tr\b", page.get_contents().get_data()),
                "Unexpected page action or invisible text")
        for ref in page.get("/Annots", []):
            ann = ref.get_object()
            require(ann["/Subtype"] == "/Link" and ann["/A"]["/S"] == "/URI"
                    and "/AA" not in ann and "/Next" not in ann["/A"],
                    "Unexpected PDF annotation")
            uri = ann["/A"]["/URI"]
            require(urlsplit(uri).scheme in ("https", "http", "mailto", "tel"), "Unexpected PDF URI")
            urls.append(uri)
        text = page.extract_text()
        require(text.strip(), "Empty or unreadable CV page")
        text = re.sub(r"(?m)^FURONG HUANG CURRICULUM VIT\s*AE\s*$", "", text)
        pages.append(re.sub(r"(?m)^Updated [A-Za-z]+ \d+, \d+ +\d+ of \d+\s*$", "", text))
    return "\n".join(pages), urls, len(pages)


def verify(pdf_path, data_path):
    entries, works = read_database(data_path)
    text, urls, pages = read_cv(pdf_path)
    counts = Counter(a["category"] for a in entries.values())
    headings = ["Preprints and Manuscripts", f"Conference Publications {counts['conference']} items",
                f"Journal Publications {counts['journal']} items",
                f"Refereed Workshop Publications {counts['workshop']} items", "Datasets and Benchmarks"]
    sections = re.split(r"(?m)^(" + "|".join(map(re.escape, headings)) + r")\s*$", text)
    require(sections[1::2] == headings, "CV publication headings or counts differ")
    expected_urls = []
    for category, body in zip(SECTIONS, sections[2:-1:2]):
        parts = re.split(r"(?m)^([PCJW]\d+)\b", body)
        labels = [category[0].upper() + str(i) for i in range(counts[category], 0, -1)]
        require(not parts[0].strip() and parts[1::2] == labels, "CV numbering differs")
        for label, raw in zip(labels, parts[2::2]):
            app = entries[label]
            value = compact(raw)
            prefix = compact(app["authors_display"] + app["title"])
            require(app["category"] == category and value.startswith(prefix),
                    f"Publication type, authors or title differ at {label}")
            venue = value[len(prefix):]
            for link in app["links"]:
                # Legacy HTTP metadata includes commented-out links not printed in the CV.
                if link["url"].startswith("https://"):
                    expected_urls.append(link["url"])
                    venue = venue.replace(compact(link["label"]), "", 1)
            require(venue == compact(app["venue"]) and str(app["year"]) in venue,
                    f"Venue or year differs at {label}")
    # PDF links can wrap into two annotations. Compare ordered destinations.
    stream = iter(urls)
    require(all(url in stream for url in expected_urls), "CV publication links differ")
    return {"pages": pages, "works": works, "appearances": len(entries), "counts": dict(counts)}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    parser.add_argument("publications", type=Path)
    args = parser.parse_args()
    logging.getLogger("pypdf").setLevel(logging.CRITICAL)
    try:
        print(json.dumps(verify(args.pdf, args.publications)))
    except InvalidPair as error:
        sys.exit(str(error))
    except Exception:
        sys.exit("Could not validate the PDF or publication data. Check both files and their schema.")
