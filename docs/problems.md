# Problems and fixes

| Step | Problem | Cause | Fix |
|---|---|---|---|
| 1C | Docker could not download MySQL ("exec format error") | WSL could not run Windows programs, so Docker's login helper failed | Restarted WSL |
| 1C | "Cannot connect to the Docker daemon" | Docker Desktop was not ready after the restart | Started Docker Desktop and waited for the engine |
