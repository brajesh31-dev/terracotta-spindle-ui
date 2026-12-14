# Verified release

Test the exact main commit locally, complete hosted browser and package checks, and verify the Pages version marker. Resolve issues and pull requests before dispatching the release. Code scanning, dependency, secret and malware gates must pass.

The release workflow controls the exact version tag and package/source checksums. Run the authenticated package and tagged CDN checks separately after the release, and verify actual outputs. Public npm is owner-managed and outside these workflows.
