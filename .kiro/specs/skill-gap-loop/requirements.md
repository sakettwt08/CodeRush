# Requirements

1. WHEN a joiner submits code THE SYSTEM SHALL run the hidden tests in the sandbox and return
   one result per test with its skill.
2. WHEN a submission runs longer than 15 seconds THE SYSTEM SHALL stop it and report a timeout.
3. WHEN a test for a skill fails THE SYSTEM SHALL open a gap with evidence, whatever the AI says.
4. WHEN the AI call fails THE SYSTEM SHALL keep the attempt and show a clear message.
5. WHEN a gap is open THE SYSTEM SHALL offer a lesson for that skill only.
6. WHEN a retest passes for a skill THE SYSTEM SHALL close that gap and show before/after.
7. THE SYSTEM SHALL never return hidden tests or API keys to the browser.
