type: docs

`CurrentPrincipalAuditUserProvider` records its fallback for an authenticated identity that has no name, while the ASP.NET Core provider fails the save in that case. The constructor docs said only "no authenticated principal". The docs now state the behaviour and the difference, and a test pins it (#845).
