# Local ISyHive board

With Node 24.19 and the separate ISyMCP packages/isyhive-lab demo running,
use `worlds link lab /absolute/path/to/labs/taller.sqlite` to print one JSON
snapshot of your fictional tasks. Quote paths containing spaces.
Use only the demo database on the same machine. This preview reads version 0.1
of the lab schema. It never imports tasks into a real office, starts a server,
or exposes pairing codes. Pending and expired sessions show no tasks.

Run `node --test tools/munder/lab-board.test.cjs` for the adapter test.
