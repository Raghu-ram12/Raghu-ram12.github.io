# Portfolio

## Editing content

Copy an existing entry in the relevant JSON file, edit its fields and refresh the page. Use double quotes and omit trailing commas.

| File | What to edit |
| --- | --- |
| [Projects](data/projects.json) | Put cards in `featured` or `more` in display order. Use keys from `topics` in each project's `categories`. Add a key and label to `topics` for a new filter. |
| [Skills](data/skills.json) | Add a skill to a group's `skills` list or copy a group to create another category. |
| [Journey](data/journey.json) | List milestones in display order. The `date` field can also hold a subtitle. |
| [Certifications](data/certifications.json) | Use `YYYY-MM` dates. The most recent credentials appear first. |

Project image and video paths are relative to `index.html`. Use a full URL for GitHub and live demos. Leave `demo` empty when there is no demo. The `outcome` field is optional.

## Preview

Run `python -m http.server 8000 --bind 127.0.0.1` in the portfolio folder and open [the local site](http://127.0.0.1:8000/). No build step is required.

Opening `index.html` directly uses an offline copy of the illustrated cards and filters. After editing projects, run `node sync-projects.cjs` to refresh this copy. The hosted site reads the JSON files directly.

Visitors without JavaScript see static text and project links. Keep these fallbacks in `index.html` in sync when changing content.
