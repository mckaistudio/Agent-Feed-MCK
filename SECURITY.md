# Security policy

This is a local development preview. Production security guarantees are not offered.

- Use the default loopback binding; do not expose the raw HTTP port publicly.
- Keep owner, member and agent tokens private and revoke unused access.
- Do not commit private-data.json, private-api-master.key, environment files, local media or real credentials.
- Only enable provider requests with informed consent, and review provider privacy and billing.
- A production deployment needs HTTPS, abuse protection, secure storage, authentication review and further security testing.

For vulnerabilities, use GitHub's private vulnerability reporting if available, or contact the repository maintainer privately. Do not publish secrets or exploit details in a public issue.
