# Justice Connect Security Specification (Phase 0)

## 1. Data Invariants
1. **PII Isolation**: `/users/{userId}` holds private email, phone, and region data. Only the authenticated, verified owner (`request.auth.uid == userId`) or a verified admin may `get`, `create`, `update`, or `delete` their profile. Blanket `list` on `/users` is strictly denied.
2. **Report Confidentiality**: `/reports/{reportId}` documents belong to `reporterId`. Only the verified reporter or a verified admin can read or list (`where('reporterId', '==', uid)`) a report. Reporters cannot forge `reporterId`, set initial status to anything other than `'Submitted'`, or modify a report after it leaves `'Submitted'` or reaches `'Closed'`.
3. **Subcollection Master Gate**: `/users/{userId}/bookmarks/{bookmarkId}` requires the parent `/users/{userId}` document to exist and ownership to match `userId`. `/communityPosts/{postId}/comments/{commentId}` and `/communityPosts/{postId}/rsvps/{rsvpUserId}` require the parent `/communityPosts/{postId}` to exist with `visibility == 'public'`.
4. **Verified Identity & Server Timestamps**: All writes require `request.auth != null` and `request.auth.token.email_verified == true`. All `createdAt` and `updatedAt` timestamps must match `request.time`, and `createdAt` / `uid` / `reporterId` / `authorId` are immutable after creation.
5. **Strict Key & Volumetric Boundaries**: Every write validates exact required + allowed keys (`hasAll` and `hasOnly`), type safety, string lengths matching `firebase-blueprint.json`, and ID regex `^[a-zA-Z0-9_\-]+$`.

## 2. The "Dirty Dozen" Attack Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated Profile Read**: `GET /users/user123` with `auth: null`.
2. **Cross-User PII Leak**: `GET /users/victim_uid` signed in as `attacker_uid`.
3. **User Directory Enumeration**: `LIST /users` signed in as any non-admin verified user.
4. **Report Identity Spoofing**: `CREATE /reports/rep_1` with `reporterId: "victim_uid"` while signed in as `attacker_uid`.
5. **Report Status Self-Escalation**: `CREATE /reports/rep_2` with `status: "Action Taken"` by non-admin.
6. **Report Shadow Field Injection**: `CREATE /reports/rep_3` including extra field `isAdminApproved: true`.
7. **Unverified Email Write**: `CREATE /reports/rep_4` with `email_verified: false`.
8. **Blanket Reports List Scraping**: `LIST /reports` without `where('reporterId', '==', auth.uid)` as non-admin.
9. **Terminal State Mutation**: `UPDATE /reports/rep_closed` when `existing.status == 'Closed'` by non-admin.
10. **Forged Timestamp Backdating**: `CREATE /reports/rep_5` with `createdAt` set to a past client timestamp (`createdAt != request.time`).
11. **Orphaned Comment Write**: `CREATE /communityPosts/nonexistent_post/comments/c1` where parent post does not exist.
12. **Path ID Poisoning**: `CREATE /reports/bad$id!!` or 1.5KB document ID failing `isValidId()`.
