(() => {
'use strict';
const KEY = 'pgh_vpn_notice_v1';
try { if (localStorage.getItem(KEY)) return; } catch {}
let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch {}
if (tz === 'Asia/Karachi') return;        // viewers in Pakistan don't need the note
function show() {
  const o = document.createElement('div');
  o.className = 'vpn-overlay'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-labelledby', 'vpnTitle');
  o.innerHTML = '<div class="vpn-card"><h2 id="vpnTitle">🌍 Watching from abroad?</h2>' +
    '<p>Some Pakistani channels limit certain videos, live streams and radio to particular countries. If something won’t play where you are, a VPN is one option some viewers use.</p>' +
    '<small>PakTV Ghar doesn’t endorse, recommend or partner with any VPN service, and we can’t vouch for any. If you choose one, use a reputable provider, and follow your local laws and each platform’s terms of use. Everything here also works without one.</small>' +
    '<div class="vpn-actions"><button type="button" class="action-button primary-action" id="vpnOk">Got it</button></div></div>';
  document.body.appendChild(o);
  const close = () => { try { localStorage.setItem(KEY, '1'); } catch {} o.remove(); document.removeEventListener('keydown', esc); };
  const esc = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', esc);
  o.addEventListener('click', e => { if (e.target === o || e.target.id === 'vpnOk') close(); });
  document.getElementById('vpnOk').focus();
}
// wait until the cookie banner has been dealt with so two pop-ups never stack
let n = 0;
const t = setInterval(() => {
  const b = document.querySelector('.privacy-banner-inner, [role="region"][aria-label^="Cookie"]');
  const open = b && b.offsetParent !== null;
  if (!open || ++n > 40) { clearInterval(t); setTimeout(show, 600); }
}, 1000);
})();
