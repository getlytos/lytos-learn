# Security policy

## Supported versions

Only the latest `main` receives security fixes. This repository is a tutorial project, not a versioned package: always use the current `main`.

## What this repository is, and is not

It is a small todo API built step by step to learn the Lytos method. It is **a teaching example, not a production service**: it has no authentication and is not hardened. Please do not report the absence of those as a vulnerability.

## Reporting a vulnerability

Please do **not** open a public issue. Report it privately through GitHub: open the repository's **Security** tab and click **Report a vulnerability**, or go directly to <https://github.com/getlytos/lytos-learn/security/advisories/new>.

Useful details: the file concerned, how you ran it, and the smallest steps that reproduce the problem.

## What to expect

An acknowledgement within a few days and a fix or a clear answer as soon as it can be investigated. Credit is given in the advisory unless you prefer otherwise.

## Scope

In scope: the code under `src/` and its tests, the npm dependencies, and anything in the repository that a learner is told to run. A vulnerability in the Lytos CLI itself belongs in the [`lytos-cli` repository](https://github.com/getlytos/lytos-cli/security/advisories/new).
