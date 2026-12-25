# What the lint checks

The script does all of these. Without Node, work down the table by hand.

| Check | By hand | Repair |
|---|---|---|
| Broken link | Open each link on the page | Safe if one file in the brain has that exact name. If not, propose |
| `[[slug]]` link | Search `brain/` for `[[` | Safe, on the same terms: make it a plain markdown link |
| Page not in the index | Compare `pages/` with `index.md` | Safe: its title and whole summary, under its type |
| Index line out of date | Compare it with the summary on its page | Propose the page's summary, once you know it is true of the lines |
| Orphan page | Search the other pages for its file name. The index does not count | Propose a link from the page a reader would come from |
| Line with no source | Look at each line under "What we know" and "Disagrees" | Propose a source that says it, or taking the line out |
| Source never woven in | Search `pages/` for its file name | Propose the lines it should add, through `wiki-ingest` |
| Page over the limit | Count words, leaving out frontmatter and source links | Propose where to split |
| Type not in `README.md` | Compare with the types table | Propose the right type, or a new row for the person to add |
| Source note missing a page | Compare "Pages it touched" with the pages that cite it | Safe: add the link. Propose taking out a link to a page that no longer cites it |
| A page's `sources` list | Compare it with the sources the page links to | Propose the corrected list |
| Original gone | Open the source note's `original` | Ask where it moved. Keep the lines |
| Claim label citing the brain | Search the workspace for `[E: brain/` | Propose the original instead. The file belongs to another skill |
| Old page (note) | Newest source more than 90 days old | Name a newer source, or say the page still stands |
| Original changed (note) | Compare its checksum with the source note's | Read it again through `wiki-ingest` |
| File not read (note) | Compare the source folders with `sources/` | Say which to read first, and why |
| Question not answered (note) | Look for `state: open` or `part` | Check it against sources read since |

`brain/README.md` sets the word limit, the age and the source folders. The script reads them there, so a person changes a rule in one place.

## Why old is a note and not a fault

A page does not go wrong by getting old. A safety rule may stand for years, and a rival's price may last a week. The script knows the date; only a reader knows which kind of page it is. 90 days matches the persona check in `check-factory`.

## Conflict or second reading

- **Second reading:** the same measure, a different period or sample. 55 of 100 tickets in one review and 57 of 100 in the next. Both stay under "What we know".
- **Conflict:** both cannot be true of the same people at the same time. Both go under "Disagrees", with what would settle it.
- **Different people:** solo sellers say one thing and teams another. That is two facts. Say who each is true of.
