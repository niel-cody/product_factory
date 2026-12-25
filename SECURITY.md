# Security

## What the factory touches

The skills read and write files in a workspace you choose. Adapters can reach tools you have connected, such as an issue tracker. Nothing is sent anywhere by default, and there is no telemetry.

Every action that writes outside the workspace is Amber (waits for you) or Red (stops and asks), set in `factory/reversibility.yaml`. Publishing, sending, deleting and spending are always Red unless you promote them.

## Reporting a vulnerability

Use GitHub's private vulnerability reporting on this repository. Please do not open a public issue for a security problem. Include what you found, how to reproduce it, and what it could expose.

We will acknowledge a report within seven days and say what we plan to do.

## In scope

- A skill or the runner writing outside its workspace, or acting on a Red class without a person.
- The runner leaking secrets or workspace content.

## Out of scope

- What a connected third-party tool does with data you send it.
- Model behaviour that a person's sign-off at the gate is designed to catch.
