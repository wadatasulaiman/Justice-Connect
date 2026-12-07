/**
 * Phase 0 Adversarial Security Rule Verification Matrix for Justice Connect
 * Validates the "Dirty Dozen" attack vectors documented in security_spec.md
 * against the Eight Pillars in firestore.rules.
 */
export interface AdversarialVector {
  id: string;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  expectedResult: 'PERMISSION_DENIED';
  enforcedByRule: string;
}

export const DIRTY_DOZEN_VECTORS: AdversarialVector[] = [
  {
    id: 'DD-01',
    name: 'Unauthenticated Profile Read',
    operation: 'get',
    path: '/users/user123',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'isVerified() && (isOwner(userId) || isAdmin())',
  },
  {
    id: 'DD-02',
    name: 'Cross-User PII Leak',
    operation: 'get',
    path: '/users/victim_uid',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'isOwner(userId) || isAdmin()',
  },
  {
    id: 'DD-03',
    name: 'User Directory Enumeration',
    operation: 'list',
    path: '/users',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'allow list: if isAdmin()',
  },
  {
    id: 'DD-04',
    name: 'Report Identity Spoofing',
    operation: 'create',
    path: '/reports/rep_1',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'incoming().reporterId == request.auth.uid',
  },
  {
    id: 'DD-05',
    name: 'Report Status Self-Escalation',
    operation: 'create',
    path: '/reports/rep_2',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: "incoming().status == 'Submitted'",
  },
  {
    id: 'DD-06',
    name: 'Report Shadow Field Injection',
    operation: 'create',
    path: '/reports/rep_3',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidReport() keys().hasOnly(...)',
  },
  {
    id: 'DD-07',
    name: 'Unverified Email Write',
    operation: 'create',
    path: '/reports/rep_4',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'isVerified() checks request.auth.token.email_verified == true',
  },
  {
    id: 'DD-08',
    name: 'Blanket Reports List Scraping',
    operation: 'list',
    path: '/reports',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'resource.data.reporterId == request.auth.uid || isAdmin()',
  },
  {
    id: 'DD-09',
    name: 'Terminal State Mutation',
    operation: 'update',
    path: '/reports/rep_closed',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: "existing().status == 'Submitted'",
  },
  {
    id: 'DD-10',
    name: 'Forged Timestamp Backdating',
    operation: 'create',
    path: '/reports/rep_5',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'incoming().createdAt == request.time',
  },
  {
    id: 'DD-11',
    name: 'Orphaned Comment Write',
    operation: 'create',
    path: '/communityPosts/missing_post/comments/c1',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: "get(/databases/$(database)/documents/communityPosts/$(postId)).data.visibility == 'public'",
  },
  {
    id: 'DD-12',
    name: 'Path ID Poisoning',
    operation: 'create',
    path: '/reports/bad$id!!',
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: "isValidId(reportId) regex ^[a-zA-Z0-9_\\-]+$",
  },
];
