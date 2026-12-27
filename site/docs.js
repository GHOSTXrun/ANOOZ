// The docs. Every statement here must match what the site really does.
import { $ } from '/ui.js';
const dl = l => `<dl class="facts">${l.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
export const DOCS = [
  ['start', 'Quick start', 'From your first visit to your first trade.', `
<ol class="num"><li><b>Connect your wallet.</b> Click Connect wallet and sign one free message. It opens your private trading wallets.</li><li><b>Get shielded ZEC.</b> You need your own Zcash wallet, for example Zashi. If you only have SOL, use SOL to ZEC on the <a href="#/wallets">Wallets</a> page.</li><li><b>Fund a new wallet.</b> Enter an amount, send the ZEC to the address you get, and wait a few minutes. It arrives as SOL.</li><li><b>Launch or trade.</b> <a href="#/launch">Launch</a> your own coin with it, or trade. Pick a coin under <a href="#/">Coins</a> or <a href="#/trending">Trending</a> and buy with one click.</li><li><b>Sweep.</b> Sell your coins, turn what is left back into ZEC, and take a new wallet next time.</li></ol>
<p class="tip">Start with a small amount. Do one full round before you send more.</p>`],
  ['connect', 'Connecting', 'What the signature does, and what it does not.', `
<p>Whooz never trades with the wallet you connect. The signature is only used to create a separate set of trading wallets inside your browser.</p>
<h2>Why sign twice the first time?</h2><p>The same signature always opens the same trading wallets. The first time, we check that your wallet really signs the same way every time. If it did not, you could lose access later.</p>
<h2>Using another device</h2><p>Connect the same wallet there and sign again. Your trading wallets that hold money come back.</p>
<h2>Without a wallet</h2><p>You can also create a set with 24 words. Write them down on paper. Nobody can restore them for you.</p>
<p class="tip warn">Only sign this message on Whooz. Whoever gets that signature controls your trading wallets.</p>`],
  ['fund', 'Fund with ZEC', 'How ZEC becomes SOL in a fresh wallet.', `
<p>Funding goes through NEAR Intents, a swap service. You get a deposit address, send ZEC to it, and the service pays out SOL to your new wallet.</p>
<ol class="num"><li>Click <b>Fund a new wallet</b> and enter the amount.</li><li>Enter a Zcash address for refunds. If the swap fails, your ZEC goes back there.</li><li>Send <b>exactly</b> the amount shown, from your shielded balance.</li></ol>
${dl([['Deposit address valid for', 'About 2 hours, one use'], ['Wrong amount sent', 'Goes back, minus a fee'], ['Usual time', 'A few minutes, shown before you start'], ['Smallest amount', 'Set by the swap service, shown if you go below it']])}
<h2>Shielded or transparent?</h2><p>Addresses that start with u1 or zs1 are shielded. Addresses that start with t1 or t3 are transparent: everybody can see them and what moves through them. Use shielded ones.</p>`],
  ['trade', 'Trading', 'Quick buy, the coin page and the checks before a trade.', `
<p>Trades go through Jupiter, which looks for a good price across Solana exchanges. The active wallet pays. You can change it on the <a href="#/wallets">Wallets</a> page.</p>
<h2>Quick buy</h2><p>The buy button in every list spends the amount set next to it as Quick buy. There is no second question, so check that amount first.</p>
<h2>Max slippage</h2><p>How far the price may move while your trade is on its way. If it moves further, the trade fails instead of filling badly. Auto lets Jupiter choose.</p>
<h2>Checked before you sign</h2><p>Each trade is simulated first. If the result does not match the offer, nothing is sent. Quick buy also stops when you would lose more than 15% right away.</p>
<p>Max keeps 0.01 SOL in the wallet, so you can still pay the network fee when you sell.</p>`],
  ['launch', 'Launch a coin', 'How a launch works and what it costs.', `
<ol class="num"><li><b>Take a fresh wallet.</b> Fund it with ZEC on the <a href="#/wallets">Wallets</a> page. Every wallet can launch one coin only, because two coins from one wallet are linked.</li><li><b>Fill in the coin.</b> Picture, name and ticker. Your browser draws the picture again before it leaves, which removes hidden data such as the place where a photo was taken.</li><li><b>Choose a first buy, or none.</b> It happens in the same transaction as the launch, so nobody can get in between. 5 SOL is the limit.</li><li><b>Launch.</b> We do a test run first. If it fails, nothing is sent.</li></ol>
<p class="tip warn">A launch cannot be undone. Name, picture and links stay public for good.</p>
<h2>Where the coin lives</h2><p>It is a normal pump.fun coin on Solana, with a billion coins and the usual launch curve. Your launch wallet is written down as its creator. The picture and text are stored on IPFS, a public file network.</p>
<h2>Creator fees</h2><p>pump.fun sets aside a part of every trade for the creator. Open <a href="#/wallets">Wallets</a> and click <b>Collect</b>. The SOL lands in the launch wallet, and Sweep turns it into ZEC.</p>`],
  ['bag', 'The dev bag', 'What the Dev label on a coin means.', `
<p>A hidden dev is only fair when you can see what the dev does. So coins show the bag of the launch wallet.</p>
${dl([['Yellow', 'The launch wallet holds this share of all coins'], ['Red', 'In lists, only for coins launched here: it holds less than it bought at launch. On a coin page: it sold, or sent coins to another wallet'], ['No label, or grey', 'The launch wallet holds nothing, or nothing is known']])}
<h2>Where the numbers come from</h2><p>For coins launched on Whooz, and on every coin page, we read them from Solana. In lists, the numbers of other coins come from Jupiter's market data.</p>
<h2>What we cannot see</h2><p>A dev can buy the same coin with a second wallet. Nobody can tell for sure who owns that one. A yellow label is a fact about one wallet, not a promise.</p>
<p class="tip warn">Most new coins go to zero, also with an honest dev.</p>`],
  ['sweep', 'Sweep to ZEC', 'Leave a wallet behind when you are done.', `
<p>Sweep sends all SOL of a wallet through the same swap service and pays out ZEC to your own Zcash address.</p>
<ol class="num"><li>Sell your coins first. A sweep only takes SOL.</li><li>Click <b>Sweep to ZEC</b> and enter a shielded address.</li><li>Check the cost and confirm. The transfer is signed in your browser.</li></ol>
<p>After that the wallet is marked as left behind. Fund a new one for your next round. Using an old one again connects both rounds.</p>`],
  ['privacy', 'What is private', 'What Whooz hides, and what can still give you away.', `
<p>Every trade is public on Solana. That includes who launched a coin: the launch wallet is written into it. What is missing on the chain is a direct link between that wallet and your main wallet.</p>
<h2>Who can see what</h2>
${dl([['Anyone on Solana', 'The trading wallet and all its trades'], ['NEAR Intents', 'Both ends of a swap: addresses, amounts, time'], ['Our server', 'The trading addresses you load and your IP address. Neither is stored. If you launch, we save the coin and its launch wallet'], ['Pinata and IPFS', 'Picture, name and links of your coin. They come from our server, not from you'], ['Jupiter', 'The trading address and the trade'], ['Our server, about your main wallet', 'Nothing. That address stays in your browser']])}
<h2>What gives you away</h2>
<ul><li>Sending SOL straight from your main wallet to a trading wallet.</li><li>Funding with the same amount minutes after you bought the ZEC.</li><li>Sending ZEC from a transparent address.</li><li>Using one trading wallet for everything.</li><li>A launch with a picture, link or name that you used somewhere else.</li><li>Trading your own coin from a wallet you funded at the same time.</li></ul>
<p class="tip">Let some time pass, change the amounts, and take a new wallet for each round.</p>`],
  ['fees', 'Fees', 'What a round costs and who gets it.', `
${dl([['Whooz', 'Nothing on top'], ['Launching', 'Rent and network fees, under 0.01 SOL. Whatever you do not use stays in the wallet'], ['pump.fun', 'Its trading fee is part of every trade on the launch curve'], ['Jupiter', 'Its fee is included in the price and shown on the coin page'], ['Swap to or from ZEC', 'Shown as Cost before you confirm'], ['Solana network', 'A small fee for each transaction'], ['Zcash network', 'A small fee, charged by your Zcash wallet']])}
<p>On top of that comes the price impact: a large order in a small coin moves the price against you. The coin page shows it before you buy.</p>`],
  ['backup', 'Backup and safety', 'Where your keys are and how to keep them.', `
<p>The keys of your trading wallets are made in your browser and never reach our server. They are saved there encrypted.</p>
<h2>Back up</h2><p>Open <a href="#/wallets">Wallets</a> and click <b>Back up</b> to see your 24 words. Write them on paper. With them you can open your wallets here, or in another wallet such as Phantom.</p>
<h2>Shared computers</h2><p>There is no password. Anyone who can use your browser profile can use your trading wallets. <b>Disconnect</b> does not delete them, so do not use Whooz on a computer that is not yours.</p>
<h2>Clearing the browser</h2><p>Clearing site data removes the wallets from this browser. You need the same connected wallet or your 24 words to get them back.</p>`],
  ['help', 'If something is stuck', 'The most common problems.', `
<h2>My ZEC was sent but no SOL arrived</h2><p>Open <a href="#/wallets">Wallets</a> and look at Swaps. The list shows each step. Zcash needs a few confirmations, so give it time. If the swap fails, the money goes to your refund address.</p>
<h2>It says that it is not clear if a trade went through</h2><p>The connection broke at the wrong moment. Look at your balance first, and only then try again.</p>
<h2>The data source is busy</h2><p>Too many questions at once. The page tries again by itself.</p>
<h2>My wallet is not detected</h2><p>Reload the page after you install it. On a phone, open Whooz inside the browser of your wallet app.</p>
<h2>A coin cannot be sold</h2><p>Some coins are built that way, or nobody is left to buy. We cannot change that.</p>`]
];
export function docsPage(app, slug) {
  const i = Math.max(0, DOCS.findIndex(d => d[0] === slug)), [, t, sub, html] = DOCS[i], p = DOCS[i - 1], n = DOCS[i + 1]; document.title = t + ' · Whooz Docs';
  app.innerHTML = `<div class="docs"><nav class="dtabs" aria-label="Docs">${DOCS.map(([s, l], x) => `<a href="#/docs/${s}" ${x === i ? 'aria-current' : ''}>${l}</a>`).join('')}</nav><article><h1>${t}</h1><p class="lead">${sub}</p>${html}<div class="pn">${p ? `<a href="#/docs/${p[0]}"><small>Back</small>${p[1]}</a>` : '<i></i>'}${n ? `<a class="nx" href="#/docs/${n[0]}"><small>Next</small>${n[1]}</a>` : ''}</div></article></div>`;
  const on = $('.dtabs [aria-current]'); if (on) on.parentElement.scrollLeft = on.offsetLeft - 60;
}
