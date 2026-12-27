import { connect, leave, onWallets, wallets } from 'whooz/connect.js';
import { esc, modal, shut, short } from 'whooz/ui.js';

const header = document.getElementById('me');
let active, account, unsubscribe, busy = false;
let stopWatching;
const clear = () => {
  unsubscribe?.();
  unsubscribe = undefined;
  active = account = undefined;
  delete header.dataset.previewConnected;
  header.textContent = 'Connect wallet';
};
const setAccount = next => {
  account = next;
  header.dataset.previewConnected = 'true';
  header.textContent = short(next.address);
};
function openPicker() {
  const dialog = modal('<h2>Connect a Solana wallet</h2><p>Connect to view your public address.</p><div id="preview-wallets" class="col"></div><p class="err" id="preview-wallet-error" role="status"></p>', {
    shut: () => { stopWatching?.(); stopWatching = undefined; }
  });
  const list = dialog.querySelector('#preview-wallets');
  const error = dialog.querySelector('#preview-wallet-error');
  function draw() {
    if (account) {
      list.innerHTML = '<p><b>' + esc(active.name) + '</b></p><p class="mono" style="overflow-wrap:anywhere">' + esc(account.address) + '</p><button type="button" class="btn alt">Disconnect</button>';
      list.querySelector('button').onclick = async event => {
        event.currentTarget.disabled = true;
        const wallet = active;
        clear();
        await leave(wallet);
        if (list.isConnected) draw();
      };
      return;
    }
    const detected = wallets();
    list.replaceChildren();
    if (!detected.length) {
      list.textContent = 'Open ANOOZ in your wallet browser or enable a Solana wallet extension.';
      return;
    }
    for (const wallet of detected) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'wbtn';
      const icon = typeof wallet.icon === 'string' && /^data:image\/(?:png|svg\+xml|webp|jpeg)[;,]/i.test(wallet.icon) ? '<img src="' + esc(wallet.icon) + '" alt="" width="30" height="30">' : '';
      button.innerHTML = icon + '<b>' + esc(wallet.name) + '</b>';
      button.disabled = busy;
      button.onclick = async () => {
        if (busy) return;
        busy = true;
        error.textContent = '';
        draw();
        try {
          const next = await connect(wallet);
          if (!list.isConnected || !dialog.open) return;
          clear();
          active = wallet;
          setAccount(next);
          unsubscribe = wallet.features['standard:events']?.on('change', ({ accounts }) => {
            if (!accounts || active !== wallet) return;
            const current = accounts.find(item => item.address === account?.address && item.chains.includes('solana:mainnet'));
            if (!current) clear();
            if (list.isConnected) draw();
          });
        } catch {
          if (error.isConnected) error.textContent = 'Connection canceled or unavailable. You can try again.';
        } finally {
          busy = false;
          if (list.isConnected) draw();
        }
      };
      list.append(button);
    }
  }
  stopWatching = onWallets(draw);
  dialog.addEventListener('close', () => { stopWatching?.(); stopWatching = undefined; }, { once: true });
  draw();
}
header.addEventListener('click', event => {
  event.stopPropagation();
  openPicker();
});
