# Remote access through a DMZ and a jump host

The aim is to let an engineer maintain the plant without exposing the control network.

## How it works

1. The VPN ends in the DMZ of the plant, not inside the plant.
2. From there the engineer reaches a jump host, and the jump host opens RDP or SSH to level 3.
3. The session needs a second factor, is recorded, runs for a set window, and moves no files unless that was approved.
4. The firewall allows only the jump host from the DMZ to level 3. Nothing reaches level 3 from the internet.

## What keeps it safe

- Administrator accounts exist for the length of the job, and each job has a change ticket
- The emergency access is written down, and reviewed each time it is used
- Updates and antivirus definitions wait in the DMZ, and level 3 fetches them on a schedule
