# Database Setup

The public website does not require a database to render. Its current lead handling is designed to work without a production database.

If persistent lead storage is added later, use a server-side integration, least-privilege credentials, encrypted backups, retention rules, and access controls. Do not expose database credentials through `NEXT_PUBLIC_` variables.
