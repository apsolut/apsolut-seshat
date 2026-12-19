# Using Obsidian

The vault is plain markdown, so Obsidian is optional. Open the vault folder itself, e.g. `.apsolut/`, not the whole project.

- Add `.obsidian/` to your `.gitignore`. It holds your own settings.
- **Templater:** use the `000-template.md` files as templates.
- **Dataview:** list entries by `status:`, `tags:` or any other field.
- **Kanban:** show `tasks/` as a board (not in davinci, which has no `tasks/`).

## Files in `_files/`

- Images, PDFs, audio and video open inside Obsidian.
- It doesn't open HTML or JSON itself. Turn on **Show all file types** in the settings to see and link to them.
- To keep `_files/` out of search and the graph, add it under **Excluded files** in the settings.

## Graph view

Graph view works without setup. `[[links]]` become lines, and `#tags` connect the entries that share them.
