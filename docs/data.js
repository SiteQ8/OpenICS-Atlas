// What the atlas holds. The page draws itself from these lists, so a new protocol or a new check is added here only.
// The counts in PLATES are made up. Everything else is a fact and needs a source before it goes in.

const PLATES = [
  {
    id: 'modbus', name: 'Modbus/TCP', port: 'TCP 502', used: 'Water, energy and factories',
    about: 'The oldest of the eight and one of the most widely used. Any device that reaches the controller can read a value or write one, because the protocol never asks who is calling.',
    signin: 'None', crypto: 'None', safer: 'Modbus/TCP Security, over TLS on port 802',
    todo: ['Keep port 502 inside the control network, and never on the internet', 'Allow writes only from the stations that need them', 'Alert on a write that comes from a new address', 'Put a gateway that speaks TLS in front of devices you cannot replace'],
    attacks: ['FrostyGoop, 2024: wrote to heating controllers in Lviv, Ukraine, and left apartment buildings cold in winter'],
    flaws: [['CVE-2021-22779', 'Schneider Electric Modicon: the sign in to the controller can be bypassed'], ['CVE-2020-7559', 'Schneider Electric PLC simulator: a crafted Modbus request crashes it']],
    counts: { US: 320, CN: 180, DE: 88, IN: 70, FR: 60, BR: 55, GB: 45, CA: 44, JP: 40, RU: 35, AU: 21, IT: 18, KR: 16, SA: 13, MX: 12, AE: 9, TR: 8, KW: 6, PL: 5, ZA: 4 }
  },
  {
    id: 'dnp3', name: 'DNP3', port: 'TCP 20000', used: 'Electricity and water utilities',
    about: 'Carries readings and commands between a control centre and its distant stations. The base protocol trusts every message, and Secure Authentication adds a check on the commands that matter.',
    signin: 'Optional, with Secure Authentication', crypto: 'None', safer: 'Secure Authentication, inside TLS or a VPN',
    todo: ['Turn on Secure Authentication where the devices have it', 'Run the link inside an encrypted tunnel', 'Tell each station which masters it may obey', 'Watch for answers nobody asked for and for floods of broadcasts'],
    attacks: [],
    flaws: [['CVE-2020-6996', 'Triangle MicroWorks outstation library: a crafted message overflows its memory']],
    counts: { US: 90, CA: 22, BR: 8, AU: 7, GB: 6, JP: 5, DE: 5, MX: 4, IN: 3, AE: 2, ZA: 2, KW: 1 }
  },
  {
    id: 'iec104', name: 'IEC 60870-5-104', port: 'TCP 2404', used: 'Power grids, from control centre to substation',
    about: 'Remote control of a power grid over TCP. A station that accepts the connection accepts the command, and two pieces of malware were built on exactly that.',
    signin: 'None', crypto: 'None', safer: 'IEC 62351, parts 3 and 5',
    todo: ['Ask for IEC 62351 when you buy new equipment', 'Send readings out through a one way device where no command has to come in', 'Separate each substation from the others', 'Alert on a command that does not come from the control centre'],
    attacks: ['Industroyer, 2016: opened breakers at a transmission substation near Kyiv, Ukraine', 'Industroyer2, 2022: aimed at high voltage substations in Ukraine and stopped in time'],
    flaws: [['CVE-2018-10603', 'Martem substation gateways: commands are accepted with no sign in']],
    counts: { DE: 52, FR: 45, CN: 38, IT: 30, ES: 28, GB: 22, PL: 18, SE: 15, CZ: 12, RO: 10, AT: 8, NO: 7, CH: 6, JP: 5, IN: 4 }
  },
  {
    id: 'mms', name: 'IEC 61850', port: 'TCP 102 for MMS', used: 'Protection and control inside substations',
    about: 'MMS talks to the devices over TCP. GOOSE and sampled values travel as multicast on the local network, fast enough to trip a breaker, with no check on who sent them.',
    signin: 'None by default', crypto: 'None by default', safer: 'IEC 62351, parts 4 and 6',
    todo: ['Keep the station bus and the process bus in VLANs of their own', 'Let only named engineering stations reach port 102', 'Alert on a GOOSE message from a new source', 'Ask for IEC 62351 when you buy new equipment'],
    attacks: ['Industroyer, 2016: carried a module that speaks IEC 61850'],
    flaws: [['CVE-2022-3353', 'Hitachi Energy MMS server: a crafted sequence stops new connections']],
    counts: { FR: 30, DE: 24, CN: 18, US: 12, JP: 10, GB: 8, SE: 7, NL: 6, IT: 6, NO: 5, FI: 4, DK: 3 }
  },
  {
    id: 'enetip', name: 'EtherNet/IP', port: 'TCP 44818, UDP 2222', used: 'Factory lines, mostly with Rockwell controllers',
    about: 'Carries CIP, the language of Rockwell and many other makers, over ordinary Ethernet. One kind of message configures a device and another moves its inputs and outputs.',
    signin: 'None by default', crypto: 'None by default', safer: 'CIP Security, over TLS and DTLS',
    todo: ['Turn on CIP Security where the devices have it', 'Keep the messages that move inputs and outputs inside their own cell', 'Separate the cells of the line with a firewall', 'Block ports 44818 and 2222 at the edge of the plant'],
    attacks: ['Water and energy sites in the United States, 2026 (advisory AA26-097A): actors tied to Iran reached Rockwell controllers over the internet with the maker’s own software, then changed and deleted their programs'],
    flaws: [['CVE-2023-3595', 'Rockwell 1756 EN2 and EN3 modules: crafted CIP messages run code'], ['CVE-2021-22681', 'Rockwell Logix: the key that proves the engineering software can be extracted']],
    counts: { US: 210, CN: 95, DE: 40, IN: 35, CA: 30, JP: 28, BR: 25, GB: 22, MX: 18, KR: 15, IT: 12, FR: 10, AU: 8 }
  },
  {
    id: 'opcua', name: 'OPC UA', port: 'TCP 4840', used: 'Between controllers, historians and business systems',
    about: 'The newest of the eight, with certificates, signing and encryption built in. Its weak point is the way it is set up: many servers still let in an anonymous user, or the mode with no security.',
    signin: 'Built in, can be left off', crypto: 'Built in, can be left off', safer: 'Sign and encrypt, with your own certificates',
    todo: ['Accept only clients whose certificate you approved', 'Turn off anonymous access and the mode with no security', 'Retire the old policies and keep Basic256Sha256 or newer', 'Log who connects and what they write'],
    attacks: ['PIPEDREAM, 2022: a toolkit found before it was used, which searches for OPC UA servers and tries passwords on them'],
    flaws: [['CVE-2022-29862', 'OPC Foundation .NET stack: a crafted message hangs the server'], ['CVE-2021-27432', 'OPC Foundation .NET stack: nested messages crash it']],
    counts: { DE: 85, US: 62, CN: 45, JP: 30, FR: 22, GB: 18, IT: 15, NL: 12, KR: 10, SE: 8, AU: 6, CA: 5, IN: 4 }
  },
  {
    id: 'bacnet', name: 'BACnet/IP', port: 'UDP 47808', used: 'Buildings: cooling, lights, fire alarms and doors',
    about: 'Runs the systems of a building. Its devices announce themselves to anyone who asks, and take orders from anyone on the network.',
    signin: 'None', crypto: 'None', safer: 'BACnet/SC, over TLS',
    todo: ['Move to BACnet/SC when the controllers are replaced', 'Keep the building network apart from the office network', 'Block UDP 47808 at the edge', 'Stop discovery requests that come from outside the building'],
    attacks: [],
    flaws: [['CVE-2019-9569', 'Delta Controls enteliBUS: a crafted packet takes over the building controller']],
    counts: { US: 180, CA: 35, DE: 28, GB: 25, AU: 22, JP: 18, FR: 15, CN: 12, KR: 10, AE: 8, SG: 6, SA: 4, KW: 3 }
  },
  {
    id: 's7comm', name: 'S7comm', port: 'TCP 102', used: 'Siemens S7 controllers',
    about: 'The protocol of Siemens controllers. The S7-300 and S7-400 accept it with no check unless a protection level is set. The S7-1200 and S7-1500 speak its successor, S7comm-plus, which runs over TLS since TIA Portal V17.',
    signin: 'None by default, a password can be set', crypto: 'None, TLS in newer models', safer: 'S7comm-plus over TLS',
    todo: ['Use TLS between the engineering software and the newer controllers', 'Set the access level of every controller', 'Keep engineering stations in a zone of their own', 'Alert on a read or a write from a station you do not know'],
    attacks: ['Stuxnet, 2010: rewrote the S7 controllers that drove centrifuges at Natanz'],
    flaws: [['CVE-2022-38465', 'S7-1200 and S7-1500: one private key for the whole family could be extracted'], ['CVE-2020-15782', 'S7-1200 and S7-1500: the memory protection can be bypassed from the network']],
    counts: { DE: 120, CN: 85, US: 42, IT: 28, FR: 22, PL: 18, RU: 15, ES: 12, GB: 10, TR: 8, IN: 6, BR: 5, CZ: 4 }
  }
];

// name, latitude and longitude of the point a circle stands on
const COUNTRIES = {
  AE: ['United Arab Emirates', 23.4, 53.8], AT: ['Austria', 47.5, 14.6], AU: ['Australia', -25.3, 133.8], BR: ['Brazil', -14.2, -51.9],
  CA: ['Canada', 56.1, -106.3], CH: ['Switzerland', 46.8, 8.2], CN: ['China', 35.9, 104.2], CZ: ['Czechia', 49.8, 15.5],
  DE: ['Germany', 51.2, 10.4], DK: ['Denmark', 56.3, 9.5], ES: ['Spain', 40.5, -3.7], FI: ['Finland', 61.9, 25.7],
  FR: ['France', 46.2, 2.2], GB: ['United Kingdom', 53.4, -1.8], IN: ['India', 20.6, 78.9], IT: ['Italy', 41.9, 12.5],
  JP: ['Japan', 36.2, 138.3], KR: ['South Korea', 35.9, 127.8], KW: ['Kuwait', 29.3, 47.9], MX: ['Mexico', 23.6, -102.6],
  NL: ['Netherlands', 52.1, 5.3], NO: ['Norway', 60.5, 8.5], PL: ['Poland', 51.9, 19.1], RO: ['Romania', 45.9, 25],
  RU: ['Russia', 58, 60], SA: ['Saudi Arabia', 23.9, 45.1], SE: ['Sweden', 60.1, 15.6], SG: ['Singapore', 1.4, 103.8],
  TR: ['Türkiye', 38.9, 35.2], US: ['United States', 39.8, -98.6], ZA: ['South Africa', -30.6, 22.9]
};

const CHECKLISTS = [
  { title: 'Zones and conduits', standard: 'IEC 62443-3-2 and 3-3', items: [
    'Group the plant into zones and write down the conduits between them',
    'Put a firewall between each pair of levels',
    'Send data from level 3 to level 4 through a one way device where nothing has to come back',
    'Turn off routing between VLANs that have no reason to talk',
    'Block every connection that starts in the business network and ends in levels 0 to 2',
    'Use firewalls that understand the industrial protocols you run',
    'Let only known devices join the network, with 802.1X',
    'Detect intrusions with signatures made for industrial protocols',
    'Keep the safety system in a zone of its own',
    'Log all traffic that crosses from one zone to another',
    'Block USB sticks and other removable media',
    'Separate the wireless network of the plant from the rest'] },
  { title: 'Controllers', standard: 'NIST SP 800-82', items: [
    'Change the default password of every controller',
    'Turn off the ports and services nobody uses',
    'Turn on the integrity check of the firmware',
    'Set the access protection of the controller, by password or key switch',
    'Reach the engineering functions from the jump host only',
    'Turn on the audit log',
    'Replace HTTP and Telnet with HTTPS and SSH',
    'Compare the checksum of new firmware with the one its maker published',
    'Detect any change in the program that is running',
    'Keep the processor in the mode that refuses a new program',
    'Set the watchdog timers',
    'Keep a documented copy of every program'] },
  { title: 'Remote access', standard: 'NERC CIP-005', items: [
    'Ask for a second factor on every remote connection',
    'Pass every connection through a jump host in the DMZ',
    'Record the sessions and keep the recordings',
    'Close a session after 15 idle minutes',
    'Use a VPN with certificates and no split tunnel',
    'Give each person an account in their own name',
    'Watch for one account with two sessions at once',
    'Block file transfer unless it was approved',
    'Review who has access every quarter',
    'Give access for the time of the job, then take it back',
    'Block the countries nobody works from',
    'Test the emergency access once a year'] },
  { title: 'Monitoring', standard: 'MITRE ATT&CK for ICS', items: [
    'Listen to a copy of the traffic with a sensor that understands industrial protocols',
    'Watch for Modbus function codes a device does not normally receive',
    'Alert on a change in the program of a controller',
    'Learn the normal traffic of each zone',
    'Send the alerts of the plant to the security operations centre',
    'Watch for port scans and ARP sweeps',
    'Alert on an engineering connection from a new station',
    'Alert on an attempt to load firmware',
    'Watch the converters between serial lines and Ethernet',
    'Follow the changes in the asset inventory',
    'Read the events of the office and the plant together',
    'Hunt for intruders in the plant every quarter'] },
  { title: 'Updates', standard: 'IEC TR 62443-2-3', items: [
    'Keep an inventory with the firmware version of each device',
    'Subscribe to the security notices of the makers you buy from',
    'Test an update on a copy before it reaches the plant',
    'Plan updates for the maintenance windows',
    'Serve updates from a server in the DMZ',
    'Shield what has to wait with a rule on the firewall in front of it',
    'Write down each exception and who accepted it',
    'Check the signature of an update before loading it',
    'Keep a way back to the version before',
    'Measure the time from a notice to its update',
    'Agree the updates of the safety system with its maker',
    'Check that a notice applies to the way you use the device'] },
  { title: 'Incidents', standard: 'NIST SP 800-61', items: [
    'Write a response plan for the plant, apart from the one for the offices',
    'Agree who is called first: the operations centre, the plant engineer, then the plant manager',
    'Keep forensic tools at the site and off the network',
    'Keep offline copies of every controller program',
    'Rehearse an incident around a table every quarter',
    'Write down how to run the process by hand, and practise it',
    'Know whom to notify at the national cybersecurity centre, and how fast',
    'Record who handled each piece of evidence',
    'Restore from a backup once a year to prove that it works',
    'Write down what each incident taught you',
    'Have a way to talk that does not use the network',
    'Decide in advance when the process has to be shut down'] }
];

// a plant that does not exist, to practise on
const DEVICES = [
  { id: 'PLC-001', name: 'Main process controller', maker: 'Siemens S7-1500', speaks: 'S7comm-plus', level: '1', updated: true, flaw: false },
  { id: 'PLC-002', name: 'Water treatment controller', maker: 'Allen-Bradley', speaks: 'EtherNet/IP', level: '1', updated: false, flaw: true },
  { id: 'RTU-001', name: 'Remote unit at the pumping station', maker: 'GE', speaks: 'DNP3', level: '1', updated: true, flaw: false },
  { id: 'RTU-002', name: 'Remote unit at the substation', maker: 'ABB', speaks: 'IEC 60870-5-104', level: '1', updated: true, flaw: false, silent: true },
  { id: 'HMI-001', name: 'Operator screen 1', maker: 'Wonderware', speaks: 'OPC UA', level: '2', updated: true, flaw: false },
  { id: 'HMI-002', name: 'Operator screen 2', maker: 'Ignition', speaks: 'OPC UA', level: '2', updated: false, flaw: true },
  { id: 'BMS-001', name: 'Building management', maker: 'Johnson Controls', speaks: 'BACnet/IP', level: '2', updated: false, flaw: true },
  { id: 'SW-001', name: 'Plant switch', maker: 'Hirschmann', speaks: '', level: '2', updated: false, flaw: false },
  { id: 'SRV-001', name: 'Control server', maker: 'AVEVA', speaks: 'Modbus/TCP', level: '3', updated: false, flaw: true },
  { id: 'EWS-001', name: 'Engineering workstation', maker: 'Siemens TIA Portal', speaks: 'S7comm-plus', level: '3', updated: true, flaw: false },
  { id: 'SRV-002', name: 'Copy of the historian', maker: 'OSIsoft PI', speaks: 'OPC UA', level: 'DMZ', updated: true, flaw: false },
  { id: 'FW-001', name: 'Plant firewall', maker: 'Palo Alto', speaks: '', level: 'DMZ', updated: true, flaw: false }
];

const RISKS = [
  { id: 'R1', what: 'A controller runs old firmware that lets code be run from the network', likely: 4, impact: 5, close: 'Update it, or shield it with a firewall rule until the next stop' },
  { id: 'R2', what: 'SMBv1 is still on in the control servers', likely: 3, impact: 4, close: 'Turn it off and use SMBv3' },
  { id: 'R3', what: 'The offices and the plant are one network', likely: 4, impact: 5, close: 'Split them into zones, with a DMZ between' },
  { id: 'R4', what: 'Operator screens still have their default password', likely: 5, impact: 4, close: 'Change the passwords and record who holds them' },
  { id: 'R5', what: 'Nobody watches the traffic of the plant', likely: 3, impact: 4, close: 'Listen to a copy of it with a passive sensor' },
  { id: 'R6', what: 'Remote access has no second factor', likely: 4, impact: 3, close: 'Add one, and pass the access through the jump host' },
  { id: 'R7', what: 'BACnet answers requests from the internet', likely: 3, impact: 3, close: 'Block UDP 47808 at the edge' },
  { id: 'R8', what: 'The engineering workstation can browse the internet', likely: 2, impact: 4, close: 'Cut it off, or allow a short list of addresses' }
];
