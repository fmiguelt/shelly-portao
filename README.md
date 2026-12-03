# Garage Gate (Shelly)

**English** · [Português](README-PT.md)

A static page with no dependencies, installable as an app and able to open without internet, to open and close your garage gate through a [Shelly](https://www.shelly.com/) relay connected to your home network.

**Open your garage gate even when the network has no internet access.**

## Why this app

If your network has internet access, the official Shelly app (with Shelly Cloud) or integrations such as Google Home are probably the better choice. Those depend on that connection.

This app is built for the other scenario: a network **without internet access**, either because the connection is down or because the place never had one. Your phone talks directly to the Shelly relay over the local network, with no cloud or servers in between.

The app only needs the internet the **first time you open it**, to be downloaded; from then on it opens and works without it.

Each person sets up the app on their own phone. The data is kept in the browser's `localStorage`, so several people can use the same page, each with their own setup. If you have more than one gate, you can [save several](#multiple-gates).

> The app's interface is in European Portuguese. This document shows labels and messages as they appear on screen, with their meaning in English in brackets.

## Live version

**https://fmiguelt.github.io/shelly-portao/**

## Requirements

| What | Details |
|---|---|
| Phone | **Android with Chrome** (see [Limitations](#limitations) about the iPhone) |
| Network | The phone must be on your home Wi-Fi network (or connected to it through a VPN) |
| Shelly | Gen1, or Gen2 and later, with a fixed IP on the local network |
| Password (optional) | Supported only on **Gen2 or later**, with **Chrome 147** or newer. It must be disabled on Gen1 |
| Smart plug (optional) | A Shelly Plug, or another one with local HTTP addresses to switch it on and off |

## Preparing the Shelly

1. **Install the Shelly** on the gate controller (dry contact, in parallel with the wall button) and add it to your Wi-Fi network. Do the electrical work as described in the manuals of the Shelly and of the gate motor.
2. **Find its IP.** It is shown in the Shelly app (in the device information) or in your router's device list. Example: `192.168.1.100`. If you don't know it, the app can [search for it](#finding-the-shelly-on-the-network).
3. **Reserve the IP** on the router (DHCP reservation). Otherwise the IP may change and the app will no longer find the gate.
4. **Enable auto-off on the Shelly itself** (1 second). The app already asks the Shelly to switch the relay off at the end of the pulse, but this also protects the relay when it is triggered by other means.

To check the IP, open `http://SHELLY-IP/shelly` in your phone's browser. You should see some text describing the device; Gen2 and later include the `"gen"` field.

## First use

The first time you open the page, it asks for the setup:

| Field on screen | Example | Notes |
|---|---|---|
| O teu nome (your name) | `Ana` | Shown at the top: "Olá, Ana" (Hello, Ana) |
| Nome da rede Wi-Fi (Wi-Fi network name, optional) | `HomeWiFi` | Only used in connection messages: the app cannot verify it |
| IP do Shelly do portão (gate Shelly IP) | `192.168.1.100` | Private IP or `.local` name, port optional |
| Geração do Shelly (Shelly generation) | `Gen2 ou superior` (Gen2 or later) | Gen1: Shelly 1, 1PM, 1L… |
| Palavra-passe do Shelly (Shelly password) | | Gen2 or later only; leave empty if authentication is disabled |
| Canal do relé (relay channel, advanced) | `0` | `0` is the first relay |
| Duração do impulso (pulse length, advanced) | `1` | 1 to 30 seconds |
| Tomada de reinício (restart plug, optional) | `Nenhuma` (none) | Can be set up later |

### Local network permission

On the first connection, Chrome asks whether the page may **access devices on your local network**. You must **allow** it: without this permission, an `https://` page cannot talk to the Shelly.

If you refused by mistake: tap the icon to the left of the address › **Permissions** › allow local network access, then reload the page.

## Installing as an app and using it offline

1. **While online**, open https://fmiguelt.github.io/shelly-portao/ in Chrome. The first visit downloads the app to your phone.
2. Tap **Instalar app** (Install app) on the page or, if the button is not shown, use Chrome's **⋮** menu › **Install app** (or **Add to Home screen**).
3. Open the app from the **Portão** (Gate) icon. From now on it does not need the internet, only to be on the same network as the Shelly.

The setup is shared between Chrome and the installed app.

### Wi-Fi without internet access

- If Android warns you that the network has no internet access, **stay connected** to it (and, if offered, choose not to be asked again).
- If the phone switches to **mobile data**, it can no longer reach the Shelly: turn mobile data off while using the app.
- The [local network permission](#local-network-permission) is still required. It is best to grant it during first use.

To check that everything is ready: turn on airplane mode, turn Wi-Fi back on by itself, open the app and tap **Ping ao portão** (Ping the gate).

### Updates

The app always opens from its saved copy and looks for a new version in the background. An update shows up the **next time you open it** after having opened it online: close the app completely and open it again.

The **version number** is shown at the bottom of the page, so you can check which copy is on your phone.

Clearing the site data in Chrome deletes both your setup **and** the offline copy.

## What is on screen

- **Network indicator**: ✓ when the Shelly responds, ✗ when there is no connection or something is wrong. It is checked when the page opens, when you return to it and when the connection changes.
- **Abrir / Fechar portão** (Open / Close gate): sends a single pulse. The button is locked for a few seconds to avoid an accidental second tap.
- **Ping ao portão** (Ping the gate): checks whether the Shelly is online and shows the response time.
- **Tomada: Ligar / Desligar** (Plug: On / Off): cuts or restores power to the Shelly. "Desligar" asks for a second tap to confirm.
- **Definições** (Settings): change the setup, add or remove gates, or delete your data.

The app **does not know whether the gate is open or closed**: the Shelly only simulates a press of the controller's button.

### Messages after a command

| Message | Meaning |
|---|---|
| "O Shelly confirmou o comando." (The Shelly confirmed the command.) | The response was read and the Shelly accepted the command |
| "Comando enviado (sem confirmação do Shelly)." (Command sent, not confirmed by the Shelly.) | The request was sent, but the Shelly does not let the page read the response. A Shelly error may go unnoticed |
| "Sem resposta. O comando pode ter sido executado…" (No response. The command may have been carried out…) | Look at the gate before trying again |
| "Comando não enviado. …" (Command not sent.) | The app found a problem before sending |

Commands are never retried automatically.

## Multiple gates

For example, if you have a gate at each of two homes. With a single gate there is nothing to do: the screen stays the same.

1. In **Definições** (Settings), tap **Adicionar outro portão** (Add another gate).
2. Give it a name (for example `Beach house`) and fill in that gate's IP, network, password and plug. To rename the first one, open its settings.
3. The main screen now shows a button for each gate, below the "Olá, …" greeting. Tap one to switch; the large button shows the name of the gate it will operate.

- Your name is shared; everything else belongs to each gate.
- The app opens on the last gate you chose and **never switches by itself**.
- **Definições** edits the selected gate. **Remover este portão** (Remove this gate) deletes only that one; **Apagar dados** (Delete data) deletes everything.
- Two networks may use the same IP. The app tells devices apart by their MAC address: if another gate's Shelly responds, it blocks the command and offers **Mudar para "…"** (Switch to "…"). This only works when the app can identify the Shelly; with a Gen1 that does not let the page read its response, use a different IP at each location.
- A two-channel relay can be set up as two gates, with the same IP and different channels.

## Finding the Shelly on the network

For when you don't know the Shelly's IP, or when it has changed.

| Where | Button | What happens when you pick a device |
|---|---|---|
| Setup / Settings | **Não sei o IP: procurar na rede** (I don't know the IP: search the network) | Fills in the IP, generation and password in the form. You still need to tap **Guardar** (Save) |
| Main screen (no connection, or another device at the IP) | **Procurar o Shelly na rede** (Search the network for the Shelly) | Saves the new IP straight away, keeping the channel and pulse length |

1. **Rede a procurar** (Network to search): the first three numbers of the IP, for example `192.168.1`. It is pre-filled from the IP you had already typed or saved. If you don't know it, [let the app detect the network](#detecting-the-network).
2. **Palavra-passe** (Password): the Shelly's, if it has one.
3. Tap **Procurar** (Search). Addresses `.2` to `.253` are checked, several at a time, waiting up to 4 seconds for each; you can **Parar** (Stop) at any moment. The search may pause with "A aguardar que o browser liberte ligações…" (Waiting for the browser to free up connections…): this is normal, and keeps the browser able to handle the requests that follow. On a Mac, a full search takes about 3 minutes.
4. Tap **Usar este** (Use this one) on the right device.

How to recognise yours:

- **✓ É o Shelly que já usavas** (This is the Shelly you were using): it has the same MAC address the app had stored.
- **Já usado no portão "…"** (Already used by gate "…"): it belongs to another of your gates.
- If you have several Shellys, compare the name, model and end of the MAC address with what the Shelly app shows.
- **Aparelhos não identificados** (Unidentified devices): they responded, but the app cannot confirm they are a Shelly. A Gen1 may show up here; check the IP on your router before using it.

The search only reads information: it never sends the password or triggers relays. It does not cover addresses `.1` and `.254` (usually the router) or other networks. Once you find the Shelly, reserve its IP on the router so it does not change again.

### Detecting the network

The browser does not let the page know the phone's IP. Instead, when you tap **Detetar a minha rede** (Detect my network), or **Procurar** with the field empty, the app contacts 20 common router addresses at once and sees which ones respond, which takes about 4 seconds:

`192.168.0.1`, `192.168.0.254`, `192.168.1.1`, `192.168.1.254`, `192.168.x.1` (where x = 2, 8, 10, 15, 31, 50, 68, 86, 88, 100 or 178), `10.0.0.1`, `10.0.0.138`, `10.0.1.1`, `10.1.1.1` and `172.16.0.1`.

- **One network responds:** the search starts straight away.
- **Several respond** (for example, a router and a modem): choose the one for your Wi-Fi. If the search does not find the Shelly, try the other.
- **None:** your router uses a different address or does not respond over HTTP. Type the first three numbers of the phone's IP, shown in the Android settings under the Wi-Fi connection details.

## Restart plug

If the Shelly gets stuck, a smart plug between the mains and the Shelly lets you restart it: **Desligar** (Off), wait a few seconds, **Ligar** (On).

- The plug must be connected to the network **on its own** and have **its own IP** (reserved on the router).
- It only helps if the Shelly is powered through it. A Shelly wired directly to the electrical installation is not affected.
- In **Definições** (Settings), choose:
  - **Shelly Plug**: IP, generation, channel and, on Gen2 or later, the password if it has one.
  - **Outra (endereços HTTP)** (Other, HTTP addresses): one address to switch on and another to switch off, both on the local network and starting with `http://`. They must work with a plain GET request, without authentication. Many plugs from other brands only work through the manufacturer's app and cannot be used.

## How it works

| Action | Gen2 and later | Gen1 |
|---|---|---|
| Gate pulse | `/rpc/Switch.Set?id=0&on=true&toggle_after=1` | `/relay/0?turn=on&timer=1` |
| Plug on / off | `/rpc/Switch.Set?id=0&on=true` (or `false`) | `/relay/0?turn=on` (or `off`) |
| Ping | `/shelly` | `/shelly` |

If the Shelly does not respond within **4 seconds**, the request times out (the first time, while Chrome is asking for the local network permission, the app waits up to 30 seconds).

The app uses a pulse with automatic switch-off rather than `toggle`: with `toggle` the relay would stay on and only every other tap would operate the gate.

When it can identify the Shelly (over HTTP, if the Shelly lets the page read the response, or over WebSocket on Gen2 and later), the app also:

- stores the Shelly's MAC address on the first connection and refuses to send commands if a different Shelly responds at the same IP (if you replaced the device, tap **Passar a usar este Shelly** (Use this Shelly from now on) and confirm). Saving the settings without changing the IP keeps the MAC address;
- warns you when the selected generation is wrong and offers to fix it;
- warns you when the Shelly requires a password and none is set.

### Password-protected Shelly (Gen2 or later)

With the password filled in under settings, the app talks to the Shelly over WebSocket (`ws://SHELLY-IP/rpc`):

1. It sends the request; the Shelly rejects it without carrying it out and returns a challenge.
2. The app answers with *digest* authentication (SHA-256, user `admin`) and repeats the request once.

The password is never sent over the network, only a hash derived from it. WebSocket is used because over HTTP the challenge arrives in a header the page cannot read.

When the app opens, and on **Ping**, the password is tested with a read-only request (`Switch.GetStatus`) that does not move the gate. If it is rejected, the app does not try again until you save the settings again.

## Privacy

- There is no server of its own, no accounts and no analytics. Apart from downloading the app itself from GitHub Pages, the page only communicates with local network addresses: the ones you set up and, during a search or network detection, the addresses being checked.
- The Shelly password, if you fill it in, is stored **unencrypted** in `localStorage`. All pages on `fmiguelt.github.io` share the same origin and can read it, so use a password dedicated to the Shelly.
- The setup for all gates is stored under the `shellyPortao.v2` key in `localStorage`. **Definições › Apagar dados** (Settings › Delete data) removes it, and so does clearing the site data in the browser. A setup from earlier versions (`shellyPortao.v1`) is converted automatically.
- The page is public, but holds nobody's data. Anyone who opens it only sees the setup screen.

## Security

Without authentication, **anyone connected to your Wi-Fi network can trigger the Shelly**. If you can, enable a password on the Shelly (Gen2 or later). Use a strong Wi-Fi password and keep visitors off your main network (use the guest network). Never open ports on your router to make the Shelly reachable from the internet.

## Limitations

- **Wi-Fi network name:** no browser lets a page read it. The ✓ means "the Shelly responded", which indicates you are on the right network (or connected to it through a VPN). Without a readable response, it only means that something responded at that IP.
- **Ping:** it is not an ICMP ping, but an HTTP request to the Shelly.
- **iPhone / Safari:** not supported. Safari blocks requests from an `https://` page to a local `http://` address.
- **Gen1 authentication:** not supported.
- **Plugs with HTTP addresses:** passwords are not supported.
- **Away from home:** it only works on the local network or through a VPN.

## Troubleshooting

| Symptom | What to check |
|---|---|
| ✗ "Sem ligação ao portão" (No connection to the gate) | Wi-Fi connected to the right network; correct IP; Shelly powered; guest network or "client isolation" on the router |
| ✗ "Acesso à rede local bloqueado" (Local network access blocked) | Allow access in the site permissions ([see above](#local-network-permission)) |
| "sem confirmação do Shelly" (not confirmed by the Shelly) | Normal if the Shelly does not send CORS headers. Some Gen1 devices have an *Allow Cross-Origin Resource Sharing* option in the advanced (developer) settings |
| Command sent but the gate does not move | Correct generation and channel; wiring; pulse length |
| "Palavra-passe errada" (Wrong password) | Fix it in the settings and tap **Guardar** (Save) |
| "Responde um Shelly diferente neste endereço" (A different Shelly responds at this address) | Choose the right gate; if you replaced the device, tap **Passar a usar este Shelly** |
| "Não foi possível abrir a ligação autenticada" (Could not open the authenticated connection) | Chrome up to date; local network permission granted |
| "A geração configurada está errada" (The configured generation is wrong) | Use **Corrigir a configuração** (Fix the setup) |
| VPN enabled on the phone | It may block local network access; turn it off when you are at home |
| Stopped working from one day to the next | The Shelly's IP may have changed: use **Procurar o Shelly na rede**, then reserve the IP on the router |
| The search does not find the Shelly | Correct Wi-Fi and network (try **Detetar a minha rede**); Shelly powered; search again |
| The app does not open without internet | Has it been opened online at least once? If you cleared the site data, open it online again |
| **Instalar app** is not shown | It may already be installed; use Chrome's **⋮** menu |
| The gate does not respond when there is no internet | Mobile data off and phone connected to the Shelly's Wi-Fi |

## Running locally

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`. There is no build step. Because the app keeps a saved copy, you need to reload twice after changing files to see the new version.

## Project structure

```
index.html              # markup, styles and logic
sw.js                   # service worker: offline copy
manifest.webmanifest    # name, colours and icons of the installed app
icons/                  # app icons
README.md               # this file
README-PT.md            # documentation in Portuguese
```

With every published change, increase the version number at the bottom of `index.html`. If you add or rename app files, update the `FILES` list and the `CACHE` version in `sw.js`.

## Support

If you find this project useful, you can support it: [☕ Buy me a coffee](https://buymeacoffee.com/fmiguelt).
