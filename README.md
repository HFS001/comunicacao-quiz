# Treino IMT · TVDE

Study and practice site for the IMT TVDE exam, with Persian (فارسی) translation.

Live: https://hfs001.github.io/comunicacao-quiz/

## Structure

- `index.html` — home page listing all modules (`subjects.js`).
- `<module>/index.html` — one page per module (`oficial/`, `comunicacao/`, `normas/`, `regulamentacao/`, `tecnicas/`, `socorros/`).
- `data/<module>.js` — the questions for each module (Portuguese + Persian).
- `app.js`, `style.css` — shared by every module page.

## Add a new module

1. Create `data/<id>.js` with `SUBJECT` and `QUESTIONS` (copy the format of `data/normas.js`).
2. Copy `normas/index.html` to `<id>/index.html` and change `../data/normas.js` to `../data/<id>.js`.
3. In `subjects.js` set `active: true` and `count` for that module.
4. Bump the `?v=` number on the script/style links so browsers load the new files.
