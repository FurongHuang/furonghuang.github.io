// Fail closed for existing bookmarks, scripts and stale CV_DATA_ROOT settings.
console.error("Direct CV sync is disabled. Use make website-review in CV-maintenance with an isolated public PDF and publications.json.");
process.exitCode = 2;
