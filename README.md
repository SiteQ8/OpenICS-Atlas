# <img src="docs/about/mark.svg" width="36" height="36" alt="" align="center"> OpenICS-Atlas

<!-- film -->
![Ten seconds of the atlas: the protocol of the power grids is chosen, and its page shows what it lacks, how to protect it and the attacks that used it](docs/about/flow.gif)

Eight protocols that run plants, and the protection each one lacks.

**[Open it](https://siteq8.github.io/OpenICS-Atlas/)** | [How it works](https://siteq8.github.io/OpenICS-Atlas/about/) | [بالعربية](#بالعربية)
<!-- /film -->

Each protocol has a plate: where it is used, what it lacks, how to protect it, the attacks that used it and known flaws in products that speak it. Beside the plates are the Purdue levels, six checklists and a made-up plant to practise on. The ticks on the checklists stay in your browser.

## The plates

| Protocol | Port | Used in | Sign-in | Encryption | The safer form of it |
| --- | --- | --- | --- | --- | --- |
| Modbus/TCP | TCP 502 | Water, energy and factories | None | None | Modbus/TCP Security, over TLS on port 802 |
| DNP3 | TCP 20000 | Electricity and water utilities | Optional | None | Secure Authentication, inside TLS or a VPN |
| IEC 60870-5-104 | TCP 2404 | Power grids | None | None | IEC 62351, parts 3 and 5 |
| IEC 61850 | TCP 102 for MMS | Inside substations | None by default | None by default | IEC 62351, parts 4 and 6 |
| EtherNet/IP | TCP 44818, UDP 2222 | Factory lines | None by default | None by default | CIP Security, over TLS and DTLS |
| OPC UA | TCP 4840 | Between controllers and other systems | Built in, can be left off | Built in, can be left off | Sign and encrypt, with your own certificates |
| BACnet/IP | UDP 47808 | Buildings | None | None | BACnet/SC, over TLS |
| S7comm | TCP 102 | Siemens S7 controllers | None by default, a password can be set | None, TLS in newer models | S7comm-plus over TLS |

## The checklists

Six lists of twelve checks, 72 in all, in plain words. Each starts from a standard and some of its checks go further, so read the text of the standard before an audit.

| List | Starts from |
| --- | --- |
| Zones and conduits | IEC 62443-3-2 and 3-3 |
| Controllers | NIST SP 800-82 |
| Remote access | NERC CIP-005 |
| Monitoring | MITRE ATT&CK for ICS |
| Updates | IEC TR 62443-2-3 |
| Incidents | NIST SP 800-61 |

## Files for the plant

| File | What it is |
| --- | --- |
| [blueprints/remote-access.md](blueprints/remote-access.md) | Remote access through a DMZ and a jump host |
| [checklists/jump-host.md](checklists/jump-host.md) | Hardening the jump host |
| [checklists/firewall-baseline.md](checklists/firewall-baseline.md) | What a firewall between two zones should do |
| [policies/iptables-template.md](policies/iptables-template.md), [policies/nftables-template.md](policies/nftables-template.md) | Starting rules that let one station reach one controller on port 502 |
| [labs/modbus_mock](labs/modbus_mock) | A small server that answers like a Modbus device, to practise segmentation on |

## Run it on your machine

```bash
git clone https://github.com/SiteQ8/OpenICS-Atlas.git
cd OpenICS-Atlas
python3 -m http.server --directory docs 8000
```

Then open http://localhost:8000.

Everything the page shows is in [docs/data.js](docs/data.js). A new protocol, check or risk is added there, and nowhere else.

The folder `app/` holds the first version, a Next.js prototype with four protocols. The page in `docs/` replaced it.

## The counts are invented

The device counts on the map show how such a map is read. They describe no country, and neither the plant nor its devices exist. The atlas has no live data, and it does not scan or contact any device.

It is for defence and teaching. Do not test a system you do not own or have written permission to test. See [docs/ETHICS.md](docs/ETHICS.md).

<!-- about -->
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

The comparison of the eight protocols and the checklists are in the chapter on operational technology of my textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/), and the attacks are in the one on threat actors. When a new attack reaches a plant, I write it on the page of its protocol here first.

OpenICS-Atlas is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## بالعربية

<!-- film-ar -->
ثمانية بروتوكولات تشغل المصانع والمحطات، وما ينقص كلا منها من حماية.

**[افتحها](https://siteq8.github.io/OpenICS-Atlas/)** | [شرحها](https://siteq8.github.io/OpenICS-Atlas/about/ar/)
<!-- /film-ar -->

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

مقارنة البروتوكولات الثمانية وقوائم الفحص في فصل أمن الأنظمة الصناعية من كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/)، والهجمات في فصل التهديدات والمهاجمين، وإذا وقع هجوم جديد على منشأة كتبته في صفحة بروتوكوله هنا أولا.

&rlm;OpenICS-Atlas من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->

## License

Apache License 2.0, see [LICENSE](LICENSE). The land on the map comes from Natural Earth, which is in the public domain.
