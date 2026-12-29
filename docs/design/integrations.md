# Cross-project integration

## Ownership and contracts

Todo RX owns source pages, styles, configuration and the plugin manifest. MicroRX generates output and provides the host worker. Congo installs and launches the plugin. Merrimack publishes artifacts.

## Coordinated verification

Test web output and plugin output separately. Verify the published package and native host launch in the owning repositories. Record revisions and platform for integration checks.

The local MicroRX dependency uses `link:../microrx`. Build the sibling framework before building this application. Related records include TODO-WEB-001 and TODO-PLUGIN-001–002.
