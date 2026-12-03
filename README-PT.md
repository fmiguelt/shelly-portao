# Portão da Garagem (Shelly)

[English](README.md) · **Português**

Uma página estática, sem dependências, instalável como app e capaz de abrir sem internet, para abrir e fechar o portão da garagem através de um relé [Shelly](https://www.shelly.com/) ligado à rede de casa.

**Abre o portão da garagem mesmo quando a rede não tem acesso à internet.**

## Porquê esta app

Se a tua rede tem internet, a app oficial da Shelly (com a Shelly Cloud) ou integrações como o Google Home são provavelmente a melhor escolha. Mas essas dependem dessa ligação.

Esta app foi feita para o outro cenário: uma rede **sem acesso à internet**, porque a ligação falhou ou porque o local nunca a teve. O telemóvel fala diretamente com o relé Shelly pela rede local, sem cloud nem servidores pelo meio.

Só precisa de internet na **primeira abertura**, para ser descarregada; a partir daí abre e funciona sem ela.

Cada pessoa configura a app no seu telemóvel. Os dados ficam no `localStorage` do browser, por isso várias pessoas podem usar a mesma página, cada uma no seu contexto. Quem tiver mais do que um portão pode [guardar vários](#vários-portões).

## Versão online

**https://fmiguelt.github.io/shelly-portao/**

## Requisitos

| O quê | Detalhe |
|---|---|
| Telemóvel | **Android com Chrome** (ver [Limitações](#limitações) sobre o iPhone) |
| Rede | O telemóvel tem de estar na rede Wi-Fi de casa (ou ligado a ela por VPN) |
| Shelly | Gen1 ou Gen2 e superiores, com um IP fixo na rede local |
| Palavra-passe (opcional) | Suportada só no **Gen2 ou superior**, com **Chrome 147** ou mais recente. No Gen1 tem de estar desativada |
| Tomada (opcional) | Shelly Plug, ou outra com endereços HTTP locais para ligar e desligar |

## Preparar o Shelly

1. **Instala o Shelly** no comando do portão (contacto seco, em paralelo com o botão de parede) e adiciona-o à tua rede Wi-Fi. A parte elétrica deve ser feita segundo o manual do Shelly e do motor.
2. **Descobre o IP.** Aparece na app Shelly (nas informações do dispositivo) ou na lista de dispositivos do router. Exemplo: `192.168.1.100`. Se não o souberes, a app pode [procurá-lo](#procurar-o-shelly-na-rede).
3. **Fixa o IP** no router (reserva DHCP). Sem isto, o IP pode mudar e a app deixa de encontrar o portão.
4. **Ativa o auto-off no próprio Shelly** (1 segundo). A app já pede ao Shelly para desligar o relé no fim do impulso, mas assim o relé também fica protegido quando é acionado por outra via.

Para confirmar o IP, abre `http://IP-DO-SHELLY/shelly` no browser do telemóvel. Deve aparecer um texto com os dados do aparelho; os Gen2 e superiores incluem o campo `"gen"`.

## Primeira utilização

Ao abrir a página pela primeira vez é pedida a configuração:

| Campo | Exemplo | Notas |
|---|---|---|
| O teu nome | `Ana` | Aparece no topo: "Olá, Ana" |
| Nome da rede Wi-Fi (opcional) | `CasaWiFi` | Só serve para as mensagens de ligação: a app não o consegue confirmar |
| IP do Shelly do portão | `192.168.1.100` | IP privado ou nome `.local`, com porta opcional |
| Geração do Shelly | `Gen2 ou superior` | Gen1: Shelly 1, 1PM, 1L… |
| Palavra-passe do Shelly | | Só Gen2 ou superior; vazio se a autenticação estiver desativada |
| Canal do relé (avançado) | `0` | `0` é o primeiro relé |
| Duração do impulso (avançado) | `1` | De 1 a 30 segundos |
| Tomada (opcional) | `Nenhuma` | Pode ser configurada mais tarde |

### Permissão de rede local

Na primeira ligação, o Chrome pergunta se a página pode **aceder a dispositivos na rede local**. É preciso **permitir**: sem isso, uma página `https://` não consegue falar com o Shelly.

Se recusaste por engano: toca no ícone à esquerda do endereço › **Permissões** › permite o acesso à rede local e recarrega a página.

## Instalar como app e usar sem internet

1. **Com internet**, abre https://fmiguelt.github.io/shelly-portao/ no Chrome. A primeira abertura descarrega a app para o telemóvel.
2. Toca em **Instalar app** na própria página ou, se o botão não aparecer, no menu **⋮** do Chrome › **Instalar app** (ou **Adicionar ao ecrã principal**).
3. Abre a app pelo ícone **Portão**. A partir daqui não precisa de internet, apenas de estar na rede do Shelly.

A configuração é a mesma no Chrome e na app instalada.

### Wi-Fi sem acesso à internet

- Se o Android avisar que a rede não tem internet, **mantém a ligação** a essa rede (e, se houver a opção, não voltes a perguntar).
- Se o telemóvel passar a usar os **dados móveis**, deixa de chegar ao Shelly: desliga os dados móveis enquanto usas a app.
- A permissão de [rede local](#permissão-de-rede-local) continua a ser necessária. Convém dá-la logo na primeira utilização.

Para confirmar que está tudo pronto: ativa o modo de avião, volta a ligar apenas o Wi-Fi, abre a app e faz **Ping**.

### Atualizações

A app abre sempre com a cópia guardada e procura uma versão nova em segundo plano. Uma atualização aparece na **abertura seguinte** a uma abertura com internet: fecha a app por completo e volta a abri-la.

O **número da versão** aparece no fundo da página: serve para confirmar que cópia está no telemóvel.

Limpar os dados do site no Chrome apaga a configuração **e** a cópia offline.

## O que há no ecrã

- **Indicador de rede**: ✓ quando o Shelly responde, ✗ quando não há ligação ou quando há um problema. É verificado ao abrir a página, ao voltar a ela e quando a ligação muda.
- **Abrir / Fechar portão**: envia um único impulso. O botão fica bloqueado durante uns segundos para evitar um segundo toque acidental.
- **Ping ao portão**: verifica se o Shelly está online e mostra o tempo de resposta.
- **Tomada: Ligar / Desligar**: corta ou repõe a alimentação do Shelly. "Desligar" pede um segundo toque para confirmar.
- **Definições**: altera a configuração, acrescenta ou remove portões, ou apaga os dados.

A app **não sabe se o portão está aberto ou fechado**: o Shelly apenas simula um toque no botão do comando.

### Mensagens depois de um comando

| Mensagem | Significado |
|---|---|
| "O Shelly confirmou o comando." | A resposta foi lida e o Shelly aceitou |
| "Comando enviado (sem confirmação do Shelly)." | O pedido seguiu, mas o Shelly não deixa a página ler a resposta. Um erro do Shelly pode passar despercebido |
| "Sem resposta. O comando pode ter sido executado…" | Olha para o portão antes de tentar de novo |
| "Comando não enviado. …" | A app detetou um problema antes de enviar |

Os comandos nunca são repetidos automaticamente.

## Vários portões

Para quem tem, por exemplo, um portão em cada uma de duas casas. Com um só portão não há nada a fazer: o ecrã não muda.

1. Em **Definições**, toca em **Adicionar outro portão**.
2. Dá-lhe um nome (por exemplo `Praia`) e preenche o IP, a rede, a palavra-passe e a tomada desse portão. Para renomear o primeiro, abre as Definições dele.
3. No ecrã principal aparecem os botões com os nomes, por baixo de "Olá, …". Toca num deles para mudar; o botão grande mostra o nome do portão que vai acionar.

- O teu nome é comum; o resto da configuração é de cada portão.
- A app abre no último portão escolhido e **nunca muda sozinha**.
- **Definições** altera o portão escolhido. **Remover este portão** apaga só esse; **Apagar dados** apaga tudo.
- Duas redes podem usar o mesmo IP. A app distingue os aparelhos pelo endereço MAC: se responder o Shelly de outro portão, bloqueia o comando e propõe **Mudar para "…"**. Isto só funciona quando a app consegue identificar o Shelly; num Gen1 que não deixe ler a resposta, usa IPs diferentes em cada casa.
- Um relé de dois canais pode ser configurado como dois portões, com o mesmo IP e canais diferentes.

## Procurar o Shelly na rede

Para quando não sabes o IP do Shelly ou quando ele mudou.

| Onde | Botão | O que acontece ao escolher um aparelho |
|---|---|---|
| Configuração / Definições | **Não sei o IP: procurar na rede** | Preenche IP, geração e palavra-passe no formulário. Falta **Guardar** |
| Ecrã principal (sem ligação ou outro aparelho no IP) | **Procurar o Shelly na rede** | Guarda logo o novo IP, mantendo o canal e a duração do impulso |

1. **Rede a procurar**: os três primeiros números do IP, por exemplo `192.168.1`. Vem preenchido a partir do IP que já tinhas escrito ou guardado. Se não souberes, [deixa a app detetar a rede](#detetar-a-rede).
2. **Palavra-passe**: a do Shelly, se tiver.
3. Toca em **Procurar**. São verificados os endereços de `.2` a `.253`, vários em simultâneo, esperando até 4 segundos por cada um; podes **Parar** a qualquer momento. A procura pode parar por momentos com "A aguardar que o browser liberte ligações…": é normal, e evita que o browser deixe de responder aos pedidos seguintes. Num Mac a procura completa demora cerca de 3 minutos.
4. Toca em **Usar este** no aparelho certo.

Como reconhecer o teu:

- **✓ É o Shelly que já usavas**: tem o mesmo endereço MAC que a app tinha memorizado.
- **Já usado no portão "…"**: pertence a outro dos teus portões.
- Se tiveres vários Shellys, compara o nome, o modelo e o final do MAC com o que aparece na app Shelly.
- **Aparelhos não identificados**: responderam, mas a app não consegue confirmar que são um Shelly. É aqui que pode aparecer um Gen1; confirma o IP no router antes de o usares.

A procura apenas lê informação, sem enviar a palavra-passe nem acionar relés. Não abrange os endereços `.1` e `.254` (normalmente o router) nem outras redes. Depois de encontrares o Shelly, fixa o IP no router para não voltar a mudar.

### Detetar a rede

O browser não deixa a página saber o IP do telemóvel. Em vez disso, ao tocar em **Detetar a minha rede** (ou em **Procurar** com o campo vazio), a app pergunta em simultâneo a 20 endereços habituais de routers e vê quais respondem, o que demora cerca de 4 segundos:

`192.168.0.1`, `192.168.0.254`, `192.168.1.1`, `192.168.1.254`, `192.168.x.1` (com x = 2, 8, 10, 15, 31, 50, 68, 86, 88, 100 ou 178), `10.0.0.1`, `10.0.0.138`, `10.0.1.1`, `10.1.1.1` e `172.16.0.1`.

- **Uma rede responde:** a procura começa logo.
- **Respondem várias** (por exemplo, router e modem): escolhe a do teu Wi-Fi. Se a procura não encontrar o Shelly, experimenta a outra.
- **Nenhuma:** o router usa outro endereço ou não responde por HTTP. Escreve os três primeiros números do IP do telemóvel, que aparece nas definições do Android, nos detalhes da ligação Wi-Fi.

## Tomada de reinício

Se o Shelly bloquear, uma tomada inteligente entre a corrente e o Shelly permite reiniciá-lo: **Desligar**, esperar uns segundos, **Ligar**.

- A tomada tem de estar ligada à rede **de forma independente** e ter **o seu próprio IP** (fixo no router).
- Só serve se o Shelly for alimentado através dela. Um Shelly ligado diretamente à instalação elétrica não é afetado.
- Em **Definições** escolhe:
  - **Shelly Plug**: IP, geração, canal e, no Gen2 ou superior, a palavra-passe se tiver.
  - **Outra (endereços HTTP)**: um endereço para ligar e outro para desligar, ambos na rede local e começados por `http://`. Têm de funcionar com um simples pedido GET, sem autenticação. Muitas tomadas de outras marcas só funcionam através da app do fabricante e não servem.

## Como funciona

| Ação | Gen2 e superiores | Gen1 |
|---|---|---|
| Impulso no portão | `/rpc/Switch.Set?id=0&on=true&toggle_after=1` | `/relay/0?turn=on&timer=1` |
| Ligar / desligar a tomada | `/rpc/Switch.Set?id=0&on=true` (ou `false`) | `/relay/0?turn=on` (ou `off`) |
| Ping | `/shelly` | `/shelly` |

Se o Shelly não responder em **4 segundos**, o pedido termina em *timeout* (na primeira vez, enquanto o Chrome pede a permissão de rede local, a espera vai até 30 segundos).

Usa-se um impulso com desligar automático, e não `toggle`: com `toggle` o relé ficava ligado e só um toque em cada dois acionava o portão.

Quando consegue identificar o Shelly (por HTTP, se ele permitir ler a resposta, ou por WebSocket nos Gen2 e superiores), a app também:

- memoriza o endereço MAC do Shelly na primeira ligação e recusa enviar comandos se outro Shelly responder no mesmo IP (se trocaste o aparelho, toca em **Passar a usar este Shelly** e confirma). Guardar as Definições sem mudar o IP mantém o MAC;
- avisa quando a geração escolhida está errada e propõe a correção;
- avisa quando o Shelly pede palavra-passe e ela não está configurada.

### Shelly com palavra-passe (Gen2 ou superior)

Com a palavra-passe preenchida nas Definições, a app fala com o Shelly por WebSocket (`ws://IP-DO-SHELLY/rpc`):

1. Envia o pedido; o Shelly recusa-o sem o executar e devolve um desafio.
2. A app responde com a autenticação *digest* (SHA-256, utilizador `admin`) e repete o pedido uma vez.

A palavra-passe não é enviada pela rede, apenas um resumo calculado a partir dela. O WebSocket é usado porque, por HTTP, o desafio vem num cabeçalho que a página não consegue ler.

Ao abrir a app e no **Ping**, a palavra-passe é testada com um pedido só de leitura (`Switch.GetStatus`), que não mexe no portão. Se for recusada, a app não volta a tentar até guardares de novo as Definições.

## Privacidade

- Não há servidor próprio, contas nem estatísticas. Além de descarregar a própria app do GitHub Pages, a página só comunica com endereços da rede local: os que configurares e, durante a procura ou a deteção da rede, os endereços verificados.
- A palavra-passe do Shelly, se a preencheres, fica **sem cifra** no `localStorage`. Todas as páginas em `fmiguelt.github.io` partilham a mesma origem e conseguem lê-la, por isso usa uma palavra-passe exclusiva para o Shelly.
- A configuração de todos os portões fica na chave `shellyPortao.v2` do `localStorage`. **Definições › Apagar dados** remove-a; limpar os dados do site no browser também. A configuração das versões anteriores (`shellyPortao.v1`) é convertida automaticamente.
- A página é pública, mas não contém dados de ninguém. Quem a abrir vê apenas o ecrã de configuração.

## Segurança

Sem autenticação, **qualquer pessoa ligada à tua rede Wi-Fi pode acionar o Shelly**. Se puderes, ativa a palavra-passe no Shelly (Gen2 ou superior). Usa uma palavra-passe forte no Wi-Fi e não dês acesso a visitas na rede principal (usa a rede de convidados). Nunca abras portas no router para o Shelly ficar acessível a partir da internet.

## Limitações

- **Nome da rede Wi-Fi:** nenhum browser deixa uma página lê-lo. O ✓ significa "o Shelly respondeu", o que indica que estás na rede certa (ou ligado a ela por VPN). Sem resposta legível, significa apenas que algo respondeu naquele IP.
- **Ping:** não é um ping ICMP, é um pedido HTTP ao Shelly.
- **iPhone / Safari:** não é suportado. O Safari bloqueia pedidos de uma página `https://` para um endereço `http://` local.
- **Autenticação no Gen1:** não é suportada.
- **Tomadas com endereços HTTP:** não suportam palavra-passe.
- **Fora de casa:** só funciona na rede local ou através de VPN.

## Resolução de problemas

| Sintoma | O que verificar |
|---|---|
| ✗ "Sem ligação ao portão" | Wi-Fi ligado à rede certa; IP correto; Shelly com energia; rede de convidados ou "isolamento de clientes" no router |
| ✗ "Acesso à rede local bloqueado" | Permitir o acesso nas permissões do site ([ver acima](#permissão-de-rede-local)) |
| "sem confirmação do Shelly" | Normal se o Shelly não enviar cabeçalhos CORS. Em alguns Gen1 há a opção *Allow Cross-Origin Resource Sharing* nas definições avançadas (developer settings) |
| Comando enviado mas o portão não se mexe | Geração e canal corretos; ligação elétrica; duração do impulso |
| "Palavra-passe errada" | Corrigir nas Definições e **Guardar** |
| "Responde um Shelly diferente neste endereço" | Escolher o portão certo; se substituíste o aparelho, **Passar a usar este Shelly** |
| "Não foi possível abrir a ligação autenticada" | Chrome atualizado; permissão de rede local concedida |
| "A geração configurada está errada" | Usar **Corrigir a configuração** |
| VPN ligada no telemóvel | Pode impedir o acesso à rede local; desliga-a quando estiveres em casa |
| Deixou de funcionar de um dia para o outro | O IP do Shelly pode ter mudado: usa **Procurar o Shelly na rede** e depois fixa o IP no router |
| A procura não encontra o Shelly | Wi-Fi e rede indicada corretos (experimentar **Detetar a minha rede**); Shelly com energia; procurar outra vez |
| A app não abre sem internet | Foi aberta pelo menos uma vez com internet? Se limpaste os dados do site, abre-a de novo com internet |
| Não aparece **Instalar app** | Pode já estar instalada; usa o menu **⋮** do Chrome |
| Sem internet, o portão não responde | Dados móveis desligados e telemóvel ligado ao Wi-Fi do Shelly |

## Correr localmente

```bash
python3 -m http.server 8000
```

Abre `http://localhost:8000`. Não há passo de compilação. Como a app guarda uma cópia, ao alterares ficheiros é preciso recarregar duas vezes para veres a versão nova.

## Estrutura do projeto

```
index.html              # marcação, estilos e lógica
sw.js                   # service worker: cópia offline
manifest.webmanifest    # nome, cores e ícones da app instalada
icons/                  # ícones da app
README.md               # documentação em inglês
README-PT.md            # este ficheiro
```

Em cada alteração publicada, aumenta o número da versão no fundo do `index.html`. Se acrescentares ou renomeares ficheiros da app, atualiza a lista `FILES` e a versão `CACHE` em `sw.js`.

## Apoiar

Se este projeto te for útil, podes apoiá-lo: [☕ Buy me a coffee](https://buymeacoffee.com/fmiguelt).
