const heading = document.getElementById('heading');
const tables = document.getElementById('jwt-tables');

heading.innerHTML = "Loading JWTs...";

(async function initPopupWindow() {
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (tab?.url) {
    try {
      let url = new URL(tab.url);
      const domain = url.hostname;
      const cookies = await chrome.cookies.getAll({ domain });
      heading.innerHTML = `<h2>Cookies for ${domain}</h2>`;
      if (cookies.length === 0) {
        tables.innerHTML = `<p>No cookies found for ${domain} that contains JWTs.</p>`;
        return;
      }
      tables.innerHTML = cookies.filter(cookie => isJWT(cookie.value)).map(cookie => {
        const claims = decodeJWTClaims(cookie.value);
        if (claims) {
          const claimsTable = Object.entries(claims).map(([key, value]) => `<tr><td>${key}</td><td>${value}</td></tr>`).join('');
          return `<details>
                    <summary>${cookie.name}</summary>
                    <button class="copy-button" data-clipboard-text="${cookie.value}">Copy JWT</button>
                    <table class="claim-table">
                      <thead>
                        <tr>
                          <th>Claim</th>
                          <th>Value</th>
                        </tr>
                      </thead>
                      <tbody>
                        ${claimsTable}
                      </tbody>
                    </table>
                  </details>`;
        }
      }).join('');

      Array.from(document.getElementsByClassName('copy-button')).forEach(button => {
        button.addEventListener('click', () => {
          const jwt = button.getAttribute('data-clipboard-text');
          navigator.clipboard.writeText(jwt).then(() => {
            button.textContent = 'Copied!';
            setTimeout(() => {
              button.textContent = 'Copy JWT';
            }, 2000);
          }).catch(err => {
            console.error('Failed to copy text: ', err);
          });
        });
      });
    } catch {
      // ignore
    }
  }
})();

function isJWT(value) {
  return value.startsWith("eyJ") && value.split('.').length === 3;
}

function decodeJWTClaims(jwt) {
  const parts = jwt.split('.');
  if (parts.length !== 3) {
    return null;
  }
  try {
    const claims = JSON.parse(atob(parts[1]));
    return claims;
  } catch (e) {
    console.error("Failed to decode JWT claims:", e);
    return null;
  }
}
