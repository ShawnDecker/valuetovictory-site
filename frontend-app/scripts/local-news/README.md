# Weekly local news recaps (/local/)

- `posts.json` is the source of truth: areas plus one post per area per week (intro, 3 to 5 linked stories, a "what it means for local business" note).
- `build_local.py` turns it into static pages under `public/local/` and refreshes the `<!-- local:start -->` block in `public/sitemap.xml`. Run it after editing `posts.json`, then build the site as usual.
- `collect.py`, `filter.py` and `bing.py` are the helpers used to gather candidate headlines (Google News RSS by date range), drop crime and tragedy stories, and find each story's original link.

Rules for posts: only say what the headline says, link every story to its outlet, no crime or tragedy stories naming private people, no party names, no religious wording, never mention appraisals. A week with fewer than 3 good stories is skipped.
