# Product context

## Product and ownership

Todo RX is a MicroRX application for todo and board workflows. It produces an ordinary web deployment and a CLAW plugin payload.

| Project | Responsibility |
|---|---|
| Todo RX | Pages, application data, styles, build configuration and plugin manifest. |
| MicroRX | Compiler, SSR adapters, browser runtime and host worker. |
| Congo | Plugin installation, worker supervision and WebView hosting. |
| Merrimack | Package publication, catalog and artifact delivery. |

Each repository owns its implementation and tests. Cross-project requirements link to their owning records.

## Product principles

- Preserve the browser web workflow alongside the CLAW plugin build.
- Keep application data and UI in the app repository.
- Use the installed MicroRX runtime for host-managed plugins without duplicating its CSR bundle.
- Publish a valid plugin manifest and local assets through Merrimack.
- Test build outputs and user interactions separately.

## Initial scope

Compile the board and todo pages with MicroRX and generate UnoCSS. Produce `dist/` for web serving and `dist-plugin/` for Congo's dedicated MicroRX worker.

## Longer-term direction

Improve board interactions, persistence verification and safe deployment of the plugin without disturbing other installed applications. Coordinate host-side deployment with Congo.

## Deferred scope

Automatic marketplace promotion, host process supervision and package signing belong to the owning platform projects. Browser interaction and deployment verification remain separate work.

## Success

The web build serves the configured pages and assets. The plugin build includes the manifest, generated routes and server configuration while omitting the app-owned server and duplicate framework CSR assets. Verify actual board interactions and installation separately.

## Users and objectives

Users need a usable todo board. Developers need repeatable builds and clear web, plugin and publication boundaries.
