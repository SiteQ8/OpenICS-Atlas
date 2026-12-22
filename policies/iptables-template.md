# iptables: a starting point

These rules are for a Linux firewall between the control servers and the controllers. Everything is refused except SSH from the jump host to the firewall, and Modbus/TCP from one server to one controller. Replace the addresses with yours, and try them on a test firewall first.

```
*filter
:INPUT DROP [0:0]
:FORWARD DROP [0:0]
:OUTPUT ACCEPT [0:0]

-A INPUT -i lo -j ACCEPT
-A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT

# SSH from the jump host
-A INPUT -p tcp -s 10.0.3.10 --dport 22 -m conntrack --ctstate NEW -j ACCEPT

# answers to connections that were allowed
-A FORWARD -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT

# Modbus/TCP from the control server to one controller
-A FORWARD -p tcp -s 10.0.3.20 -d 10.0.0.50 --dport 502 -m conntrack --ctstate NEW -j ACCEPT

# a record of what is refused, at most five lines a minute
-A INPUT -m limit --limit 5/min -j LOG --log-prefix "DROP-IN "
-A FORWARD -m limit --limit 5/min -j LOG --log-prefix "DROP-FWD "
COMMIT
```

Save it as `rules.v4` and check it with `iptables-restore --test rules.v4` before loading it.
