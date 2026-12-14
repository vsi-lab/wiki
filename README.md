# VSI Lab wiki

[Read the wiki](https://vsi-lab.github.io/wiki/) · [Lab website](https://vsilab.github.io/)

## Preview changes locally

From the repository root, run

```sh
python -m pip install mkdocs==1.6.1
mkdocs serve
```

Open the local URL printed by MkDocs. The preview refreshes when you save a page.

## Edit a page

Edit the Markdown files in [docs](docs/). For a new page, add its path under `nav` in [mkdocs.yml](mkdocs.yml), relative to `docs/`. For example, the home page is [docs/index.md](docs/index.md) and its navigation entry is `Home: index.md`.

See [Writing your docs](https://www.mkdocs.org/user-guide/writing-your-docs/) for links and images, and [the wiki templates](theme/) for page layout. Typography and spacing are defined in [style.css](docs/css/style.css).
