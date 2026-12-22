# nftables: a starting point

The same policy as the iptables template: everything is refused except SSH from the jump host to the firewall, and Modbus/TCP from one server to one controller. Replace the addresses with yours, and try them on a test firewall first.

```
table inet filter {
  set jumphosts {
    type ipv4_addr
    elements = { 10.0.3.10 }
  }

  chain input {
    type filter hook input priority filter; policy drop;
    iif "lo" accept
    ct state established,related accept
    ip saddr @jumphosts tcp dport 22 ct state new accept
    limit rate 5/minute log prefix "DROP-IN "
  }

  chain forward {
    type filter hook forward priority filter; policy drop;
    ct state established,related accept
    ip saddr 10.0.3.20 ip daddr 10.0.0.50 tcp dport 502 ct state new accept
    limit rate 5/minute log prefix "DROP-FWD "
  }

  chain output {
    type filter hook output priority filter; policy accept;
  }
}
```

Save it as `plant.nft` and check it with `nft -c -f plant.nft` before loading it.
