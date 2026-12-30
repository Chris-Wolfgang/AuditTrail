type: fix

A failed audit pass no longer throws `InvalidOperationException` ("The association between entity types 'AuditHeader' and 'AuditDetail' has been severed") while putting the tracker back when the model maps `AuditDetail`'s relationship to `AuditHeader` with a restricting delete behaviour, so the retry saves the change.
