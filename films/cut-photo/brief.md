# Brief

**Class 12 Computer Science** · `12-lecs1-10` · Computer Networks: Packet switching and how the internet delivers

The chapter: `https://ncert.nic.in/textbook/pdf/lecs110.pdf`. The narrator's voice is called viraj.

**The one idea.** After this film a student can explain why data on the internet is cut into numbered, addressed packets that routers send by different routes, how that differs from circuit switching, and how a lost packet is sent again.

**The question.** A grandmother wants to see her new great-grandson first, fourteen hundred kilometres away, with forty relatives on the same roads. Why does tearing the photo into two thousand pieces get it there faster and safer than sending it whole?

**The picture that carries it.** A photo of a baby torn up and thrown into the sky, its pieces racing across India by different roads and landing in the right places like a jigsaw with the answers on the back.

**The wrong idea it fixes.** That a photo or message travels whole, along one wire, from one phone to the other; that the pieces of a message travel together and in order.

**The ending.** Dadi, who thinks she knows nothing about networks, tears her own voice into pieces and throws them at Mumbai. They all arrive: he has my nose.

**The look.** BRIGHT. Sunlit, saturated, generous colour in every scene; no grey, no dim rooms. Premium, elegant settings and well-dressed people. Palette: plum, saffron, coral, sky blue, cream and warm gold; bright Mumbai sea light and crisp Himalayan sunshine.

## The facts, checked


| What the film says | Where it is checked |
|---|---|
| A network connects devices (nodes) that share data; routers link networks and pass data packets on | Chapter 10, sections 10.1 and 10.4 (router) — see the fact check below |
| Every device (node) on a network is identified by an IP address; an IPv4 address is four numbers separated by dots, for example 192.168.0.178 | Chapter 10, section 10.6, Identifying nodes in a networked communication — see the fact check below |
| ARPANET, 1969; one of the first packet-switched networks | Chapter 10, section 10.2, timeline of networking — see the fact check below; Wikipedia, ARPANET; Internet Society, Brief History of the Internet |
| First ARPANET message, 29 October 1969, UCLA to SRI: meant to be LOGIN, the system crashed after L and O | UCLA Samueli School of Engineering, Leonard Kleinrock's account of the first message; Computer History Museum |
| A telephone call by circuit switching reserves one dedicated path from end to end for the whole call | Chapter 11 (Data Communication), switching techniques — see the fact check below; Kurose and Ross, Computer Networking, section 1.3 |
| In packet switching a message is broken into packets, each with a header carrying source and destination addresses; packets of one message may take different routes and are put back in order at the destination | Chapter 11, packet switching — see the fact check below; Kurose and Ross, section 1.3 |
| A router forwards each packet by reading its header, not its contents, choosing the next link from its routing table | Kurose and Ross, chapter 4; RFC 791 (Internet Protocol) |
| Each packet carries a countdown (Time to Live); every router lowers it, and at zero the packet is thrown away | RFC 791, Time to Live field |
| Packet numbers (sequence numbers) let the receiver put pieces in order and spot a gap; the missing piece is sent again; TCP is the protocol that does this | RFC 9293 (Transmission Control Protocol), sequence numbers, acknowledgement and retransmission |
| A three megabyte photo in packets of about 1,500 bytes (about 1,460 bytes of data each) is about two thousand packets: 3,000,000 / 1,460 ≈ 2,055 | calculated; Ethernet packet size 1,500 bytes, RFC 894 |
| Mumbai to Shimla is about fourteen hundred kilometres in a straight line | calculated, great-circle distance 19.08 N 72.88 E to 31.10 N 77.17 E = 1,405 km |
| Two thousand packets arrive in about a second on a good connection: 3 MB at about 25 megabits per second ≈ 1 second | calculated |

## The painted pictures

People: `dadi_wait`, `dadi_pat`, `dadi_joy`, `dadi_talk`, `vir_send`, `vir_throw`, `vir_worry`. Places: `suite`, `terrace`, `highway`, `exchange`, `routers`, `sorting`, `lab`, `skyline`. What each one shows is in `pictures.json`.

## Movement, scene by scene

A starting point; make it better. Scene number = line number in `script.txt`.

- **0** close on a glowing phone photo of a sleeping baby in `suite`; on "torn" it splits into a grid of tiny numbered squares with a paper-rip sound; on "sky" cut to `vir_throw` and the squares burst up out of the window into `skyline` like confetti. Joke: Vir's face of pure pride.
- **1** a map of India drawn in code slides in, a dotted line from Mumbai to Shimla with "1,400 km (not to scale)"; push in on `terrace`, `dadi_wait` with the phone; on "Forty relatives" forty little phone icons light up all over the map; on "glasses" her empty hand pats the table, the glasses already sitting on her bun (planted, nobody remarks on it).
- **2** dolly along the rows of `exchange`; on "booked" a brass cord plugs in and one gold line lights from Mumbai to Shimla on the map overlay; "circuit switching" appears on the lit line.
- **3** `highway` side-on: barriers swing shut, one small car with a baby photo on its roof drives alone down twelve empty lanes; on "say nothing" the car stops and idles; on "forty relatives" forty identical closed highways stack up in a split screen. Joke: a lonely tumbleweed of marigolds.
- **4** tilt down on `highway` from the bridge: one enormous lorry with the whole photo printed on its side, cars piled up behind it; on "bridge is down" a span drops away, the lorry does a slow, dignified three-point turn back.
- **5** back to the phone in `vir_send`: scissors cursor cuts the photo into squares; zoom into one square and a luggage-tag label grows on it with three lines, From, To, No. 846 of 2,055, each line appearing on its word.
- **6** the label's To line expands into an address card, four numbers with dots typed one by one (example 192.168.0.178); cut to `dadi_wait`, a postal pin code floats over her head instead, she nods, satisfied.
- **7** fly down into `routers`: a glowing tower at a junction scans each arriving square's label like a toll gate and flicks it left, right or straight; on "adorable" one square shows an ear and the tower does not even blink.
- **8** pull up high over the code map of India: squares stream out of Mumbai in three coloured trails through Delhi, Chennai and a long loop; on "left ear" one square takes a comically wide curve; "packet switching" writes itself along the trails.
- **9** `sorting` side-on: squares drop onto a conveyor in jumbled order, number 900 first; robot arms in code slot them into the pigeonholes by number and the baby's face builds up, one hole empty.
- **10** stay on the empty hole; cut to one lonely square wandering a maze of junctions in `routers`, a countdown on its label dropping 3, 2, 1, 0; it fades with a small pop. Joke: a sign in code, "Lost luggage: none".
- **11** split screen: `dadi_wait` side and `vir_worry` side; a speech-bubble packet "846, please?" flies Shimla to Mumbai; Vir's phone sends one bright square back; on "Not the whole baby" a giant baby-sized lorry starts up and is waved off; the square clicks into the hole; "protocol" lands under it.
- **12** rack across `lab`, sunlight on the tape reels; on the terminal screen letters type L, O, then a slow G that glitches and the screen freezes; "1969, ARPANET" in a small caption; a tiny "lo" hangs on the screen.
- **13** the map again, all trails glowing at once and a seconds counter ticking to about 1.0; cut to `dadi_pat` on `terrace`, both hands patting the table; on "head" a slow tilt up to the glasses on her bun; she lowers them; the whole photo snaps into place on her phone, then `dadi_joy`.
- **14** `dadi_talk` records; her waveform is snipped into squares that fly up from the terrace into `skyline`, the same confetti as scene 0 going the other way; in `suite` they land on Vir's phone; on "nose" a close split of baby and Dadi in profile, same nose.

## Notes for the builder

Drawn in code: every phone, the photo and its squares, labels and countdowns, the map of India and the route trails, the glasses, the robot arms, the brass cord line, the car and the lorry, the waveform. The map is not to scale and the routes through Delhi and Chennai are examples, not real paths: write "routes are examples" small on scene 8. The phone photo is shown as about two thousand squares only in idea; draw a grid of a few hundred and write "about 2,000 packets" once. Simplified: a messaging app really passes the photo through its company's servers, not straight from phone to phone; the label shows From, To and a number, while in reality the IP header carries the addresses and the TCP header carries the number; "the best road at that moment" stands for the routing table; the receiver "asks" by acknowledging what it has, and the sender resends what was not acknowledged. Dadi's glasses are on her head from scene 1 onwards: keep them there in every shot until scene 13.

## The fact check

The script was compared line by line with the text of the chapter on 28 December 2026, and every sum was worked out again. What was wrong has been corrected in `script.txt`. True, but not in the chapter: the countdown (RFC 791, Time to Live); the packet's number (RFC 9293); the login story (Leonard Kleinrock, UCLA). Packet switching itself is taught in the next chapter, Data Communication (sections 11.5 and 11.8).
