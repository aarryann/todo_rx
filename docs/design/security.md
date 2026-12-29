# Security and data boundaries

## Trust boundaries

Congo owns native permissions, package verification and worker isolation. Todo RX owns its application data and should not embed secrets in static assets.

## Required controls

Keep plugin paths relative and inside the payload. Preserve user data across upgrades and explicitly authorize deletion. Test failed deployment and rollback before enabling automatic replacement.

Related records include TODO-PLUGIN-002. Host security requirements remain in Congo's register.
