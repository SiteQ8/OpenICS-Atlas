# Firewall between two zones of the plant

- Refuse everything, then allow by source, destination, port and protocol
- Keep separate rules for traffic between levels and traffic inside a level
- Log what is refused on industrial ports, such as 502 for Modbus, 20000 for DNP3, 44818 and 2222 for EtherNet/IP
- Limit the rate of new connections, and drop malformed packets
- Prefer a firewall that understands the protocol and can tell a read from a write
