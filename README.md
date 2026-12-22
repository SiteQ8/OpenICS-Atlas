<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="OpenICS-Atlas">
  </picture>
</p>
<!-- /logo -->

# OpenICS-Atlas

An atlas of eight protocols that run water, power, factories and buildings. Each one has a plate: what it is used for, what it lacks, how to protect it, the attacks that used it and known flaws in products that speak it. Beside the plates are the Purdue levels, six checklists and a made up plant to practise on.

**[Open the atlas](https://siteq8.github.io/OpenICS-Atlas/)**. It runs in the browser, and the ticks on the checklists stay there.

![The atlas open on Modbus/TCP](docs/screenshots/atlas.png)

## The plates

| Protocol | Port | Used in | Sign in | Encryption | The safer form of it |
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

## The counts are made up

The device counts on the map are samples that show how such a map is read. They describe no country, and neither the plant nor its devices exist. The atlas has no live data, and it does not scan or contact any device.

It is for defence and teaching. Do not test a system you do not own or have written permission to test. See [docs/ETHICS.md](docs/ETHICS.md).

<!-- about -->
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

OpenICS-Atlas is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). Each protocol in the atlas carries the attacks that went through it. A new attack on a plant goes onto its plate here, and from there into the pages of the book on attacks that reached the plant. It adds:

- Attacks that really happened, each with the protocol it used, from Stuxnet to FrostyGoop (chapter 2, Threat Actors and Landmark Incidents)
- A made-up plant with eight risks for students to rank by likelihood and impact (chapter 5, Principles of Security Engineering and Risk)
- Eight industrial protocols compared: which ones ask who is giving the order, and which do not (chapter 14, Critical Infrastructure and Operational Technology)
- Six lists with 72 checks for a plant, from splitting the network to handling an incident (chapter 14, Critical Infrastructure and Operational Technology)

The [About page](https://siteq8.github.io/OpenICS-Atlas/about/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

أطلس لثمانية بروتوكولات تدار بها محطات الماء والكهرباء والمصانع والمباني، يبين لمن يحميها ما ينقص كل بروتوكول منها وكيف يحمى.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

لكل بروتوكول في الأطلس الهجمات التي مرت به، فالهجوم الجديد على منشأة صناعية يدخل صفحته هنا، ومنها إلى قسم البروتوكولات الصناعية في الكتاب.

- هجمات وقعت فعلا، كل منها مع البروتوكول الذي استخدمه، من Stuxnet إلى FrostyGoop (الفصل 2، التهديدات والمهاجمون)
- مصنع متخيل فيه ثمانية مخاطر يرتبها الطالب بحسب احتمالها وأثرها (الفصل 3، إدارة المخاطر)
- مقارنة بين ثمانية بروتوكولات صناعية: أيها يسأل عن هوية من يأمره وأيها لا يسأل (الفصل 12، أمن الأنظمة الصناعية وإنترنت الأشياء)
- ست قوائم فيها 72 فحصا للمصنع، من تجزئة الشبكة إلى الاستجابة للحوادث (الفصل 12، أمن الأنظمة الصناعية وإنترنت الأشياء)

في [صفحة عن الأداة](https://siteq8.github.io/OpenICS-Atlas/about/ar/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## License

Apache License 2.0, see [LICENSE](LICENSE). The land on the map comes from Natural Earth, which is in the public domain.
