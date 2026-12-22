# Lab: a Modbus device that is not there

A small server that answers every request on TCP 502 with the same coil values. No real device is involved, so it is safe to practise segmentation on.

```bash
docker build -t modbus-mock .
docker run -p 502:502/tcp modbus-mock
```

1. From another machine or container, connect to port 502 and see that it answers.
2. Put a firewall between the two with one of the templates in `policies/`.
3. Allow one address only, then check that the others are refused and that the refusals are in the log.
