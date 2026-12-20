# Cuba Watch

[Open the interactive atlas](https://cleeper007.github.io/cuba-watch/) · [News refresh history](https://github.com/cleeper007/cuba-watch/actions/workflows/news.yml)

Choose a category and click a city, or use the dropdown. Zoom with + and drag to pan. Reset returns to the whole island. The sweep is decorative.

## Coverage

The atlas uses [Natural Earth](https://www.naturalearthdata.com/) 1:10m country outlines simplified for display. City markers represent regional context. The selected ports, highways, bridges and generating stations are described in their city entries. The map has no live tracking or weapons inventory.

Leadership is an editorial selection of ten figures based on responsibilities, with April 2026 roles. The Forces tab separates historical estimates by geographic scope and date. Drone reports reflect a manual public-source assessment as of December 20, 2026. These sections require editorial updates.

## Running and editing

Open docs/index.html locally. No build step or API keys are required. Edit docs/data.js for the atlas and briefings. Run python3 refresh.py with Python 3.10+ to refresh the local snapshot.

GitHub Actions checks Google News RSS for Cuba and SOUTHCOM every six hours at minute 23 UTC. It filters publishers, removes duplicate titles and saves up to 20 items in docs/news.js. The initial snapshot uses editorial summaries. Automated headlines link through Google News and have no editorial review. The snapshot time records the last successful check. If retrieval fails the previously published snapshot stays available.

Run **Actions → Refresh headlines → Run workflow** to publish changes immediately. Pages uses GitHub Actions as its deployment source.
