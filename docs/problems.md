# Problems and fixes

| Step | Problem | Cause | Fix |
|---|---|---|---|
| 1C | Docker could not download MySQL ("exec format error") | WSL could not run Windows programs, so Docker's login helper failed | Restarted WSL |
| 1C | "Cannot connect to the Docker daemon" | Docker Desktop was not ready after the restart | Started Docker Desktop and waited for the engine |
| 1D | Store container could not start ("ports are not available") | The test server from Step 1C was still using port 3000 | Stopped the test server and started the container again |
| 4A | "Accept all" was brighter than "Reject all" | Klaro's default button colors | Gave both buttons the same color and size |
| 4A | Turning tracking off took more clicks than accepting | Klaro hides "Reject all" after the first choice | Added a one-click "Turn off all tracking" button |
| 4B | The form said the name was optional, but the server still required it | The edit command failed because the terminal read "!" as a shortcut | Ran the edit again with single quotes and tested without a name |
| 12 | The store did not start for the rollback drill | The terminal used a second Docker inside Ubuntu, whose containers had no internet | Switched back to Docker Desktop |
| 12 | The first drill still reported "v1.0 is running" | The script treated a missing page as the old version, and it hid the error | Rewrote the check so it passes only when the right version answers, then repeated the drill |
