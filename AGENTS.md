# AGENTS.md

This project is a SAP RAP business object (Ticket) in abapGit format, run without an SAP
system by Open RAP Runtime (`rapt`). The same sources are imported into SAP with abapGit.

## Commands

```sh
rapt check .            # diagnostics: file:line:column: severity CODE message (--json for tools)
rapt dev .              # http://localhost:8080/: the app, rebuilt on every save (--json: events)
rapt generate . <kind> <name> [--from X]   # a new object with the right file names (no kind: list)
rapt abapgit .          # the abapGit XML files the sources lack
rapt mcp .              # rapt/mcp.json: the MCP tools of the service, to describe
rapt agent .            # MCP server (stdio) of rapt for coding agents: check, objects, documentation
```

`rapt` is on the PATH of the terminals of VS Code with the Open RAP Runtime extension; elsewhere,
`npm install -g @open-rap/cli` (or `npx @open-rap/cli …`). In VS Code, the agent mode also
finds the MCP server of rapt (tools `rapt_check`, `rapt_generate`, `rapt_docs_search`…).

## Rules

- Write ABAP Cloud and CDS as in the ABAP Development Tools; RAP managed, with or without draft.
- Run `rapt check .` after every change until there is no error; the codes are explained in
  the documentation (tile *Documentation* of `rapt dev`, the tool `rapt_docs_read` of
  `rapt agent`, or https://clementringot.github.io/Open-Rap-Runtime/docs/diagnostics.html).
- Keep `rapt/config.json` in mode `standard` when the BO must activate on SAP; `enhanced`
  allows Open RAP Runtime extensions (mandatory fields checked automatically, managed BO on a
  custom entity).
- Objects: zhd_ticket (table), ZHD_R_Ticket (root view), ZHD_C_Ticket (projection and UI
  annotations), ZBP_HD_R_TICKET (behavior pool), ZHD_UI_TICKET (service).
- `rapt/` holds the configuration of Open RAP Runtime (seed data, roles, number ranges, MCP); it is
  not imported into SAP. Never edit `.rapt/` (build output).
