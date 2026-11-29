const { JSDOM } = require('jsdom');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
let pass=0, fail=0;
const ok=(c,m)=>{ c?pass++:fail++; console.log((c?'PASS':'FAIL')+'  '+m); };

function boot(preState){
  const html = fs.readFileSync(path.join(root,'index.html'),'utf8')
    .replace(/<script src="https?:[^>]*><\/script>/g,'').replace(/<link[^>]*>/g,'').replace(/<script>\s*tailwind\.config[\s\S]*?<\/script>/,'');
  const dom = new JSDOM(html,{runScripts:'dangerously',url:'http://localhost/'});
  const w = dom.window;
  w.lucide={createIcons(){}}; w.tailwind={}; w.scrollTo=()=>{}; w.QRious=function(){};
  if(preState) w.localStorage.setItem('loyaltybox_factory_state_v2',JSON.stringify(preState));
  for(const f of ['data','core','customer','admin']){
    const el=w.document.createElement('script');
    el.textContent=fs.readFileSync(path.join(root,'js',f+'.js'),'utf8');
    w.document.body.appendChild(el);
  }
  w.dispatchEvent(new w.Event('DOMContentLoaded'));
  return w;
}
const view=w=>w.eval('state.currentView');
const nav=w=>[...w.document.querySelectorAll('#sub-nav-links button')].map(b=>b.textContent.replace(/\s+/g,' ').trim());

let w=boot();
ok(view(w)==='home','starts on Home, nobody logged in');
ok(w.eval('state.activeCustomerId')===null && w.eval('state.isAdminAuthenticated')===false,'default state = logged out');

// Public portal nav must not leak customer/admin pages
let n=nav(w).join('|');
ok(/Home/.test(n)&&/Login/.test(n)&&/QR Scan/.test(n),'public nav: Home, Login/Register, QR Scan');
ok(!/Admin/.test(n)&&!/Dashboard/.test(n),'public nav has NO admin/dashboard links');

// Guards
w.eval("navigateTo('customer-wallet')"); ok(view(w)==='customer-auth','Wallet without login -> Login');
w.eval("navigateTo('admin-qr')"); ok(view(w)==='admin-login','Admin QR without login -> Admin Login');
w.eval("switchPortalMode('admin')"); ok(view(w)==='admin-login' && !w.eval('state.isAdminAuthenticated'),'Admin pill does NOT auto-login');
w.eval("switchPortalMode('customer')"); ok(view(w)==='customer-auth' && !w.eval('state.activeCustomerId'),'Customer pill does NOT auto-login');

// Public scan page: stays public, shows login prompt, highlights Public pill
w.eval("navigateTo('customer-scan')");
ok(view(w)==='customer-scan','Scan page opens without login');
ok(w.document.getElementById('mode-btn-public').className.includes('bg-royal-600'),'scan (logged out) highlights Public / QR portal');
ok(/Login \/ Register/.test(w.document.getElementById('app-root').textContent),'scan page offers Login / Register');

// Scan -> login -> back to scan with the code
w.document.getElementById('scan-code-input').value='lbx-test-123';
w.eval("requireCustomerLogin('customer-scan')");
ok(view(w)==='customer-auth','Login button -> Login page');
ok(/continue to/i.test(w.document.getElementById('app-root').textContent),'login page shows where user will return');
w.document.getElementById('login-email').value='rahul.sharma@example.com';
w.document.getElementById('login-password').value='wrong';
w.eval("handleCustomerLogin({preventDefault(){}})");
ok(view(w)==='customer-auth' && !w.eval('state.activeCustomerId'),'wrong password rejected');
w.document.getElementById('login-password').value='password123';
w.eval("handleCustomerLogin({preventDefault(){}})");
ok(view(w)==='customer-scan' && w.eval('state.activeCustomerId')==='CUST-1001','login -> returns to Scan page');
ok(w.document.getElementById('scan-code-input').value==='LBX-TEST-123'.toLowerCase()||w.document.getElementById('scan-code-input').value.toUpperCase()==='LBX-TEST-123','typed code kept after login');
ok(w.document.getElementById('mode-btn-customer').className.includes('bg-royal-600'),'scan (logged in) highlights Customer portal');

// Customer nav
n=nav(w).join('|'); ok(['Dashboard','QR Scan','Wallet','Rewards','History','Profile'].every(x=>n.includes(x)),'customer nav has all 6 pages');
ok(!/Admin/.test(n),'customer nav has no admin links');

// Customer protected pages now open
for(const v of ['customer-dashboard','customer-wallet','customer-rewards','customer-transactions','customer-profile']){ w.eval(`navigateTo('${v}')`); ok(view(w)===v,'open '+v); }

// Logout -> Home, protected again
w.document.getElementById('header-logout-btn').click();
ok(view(w)==='home' && !w.eval('state.activeCustomerId'),'header Logout -> Home, logged out');
w.eval("navigateTo('customer-profile')"); ok(view(w)==='customer-auth','after logout Profile is protected again');

// Admin flow
w.eval("navigateTo('admin-login')");
w.document.getElementById('admin-email').value='admin@loyaltybox-factory.com';
w.document.getElementById('admin-passcode').value='bad';
w.eval("handleAdminFormLogin({preventDefault(){}})");
ok(view(w)==='admin-login','wrong admin passcode rejected');
w.document.getElementById('admin-passcode').value='factoryAdmin@2026';
w.eval("handleAdminFormLogin({preventDefault(){}})");
ok(view(w)==='admin-dashboard','admin login -> Admin Dashboard');
n=nav(w).join('|'); ok(['Admin Dashboard','Customers','Products','QR Management','Rewards Mgmt'].every(x=>n.includes(x)),'admin nav has 5 pages');
ok(!/Wallet|Login/.test(n),'admin nav has no customer pages / login');
for(const v of ['admin-customers','admin-products','admin-qr','admin-rewards','admin-dashboard']){ w.eval(`navigateTo('${v}')`); ok(view(w)===v,'open '+v); }
w.eval("navigateTo('admin-login')"); ok(view(w)==='admin-dashboard','logged-in admin opening Admin Login -> Dashboard');
ok(!!w.document.getElementById('fraud-monitor'),'fraud monitor anchor exists for KPI card');
w.document.getElementById('header-logout-btn').click();
ok(view(w)==='admin-login' && !w.eval('state.isAdminAuthenticated'),'Admin Logout -> Admin Login');
w.eval("navigateTo('admin-customers')"); ok(view(w)==='admin-login','admin pages protected after logout');

// Admin suspend => customer locked out
let w2=boot(); w2.eval("state.activeCustomerId='CUST-1001'; state.currentView='customer-wallet'; renderApp()");
w2.eval("state.customers.find(c=>c.id==='CUST-1001').status='Suspended'; renderApp()");
ok(view(w2)==='customer-auth','suspended customer is kicked to Login');

// Reload with stale saved admin view must not bypass login
let w3=boot({currentView:'admin-dashboard',isAdminAuthenticated:false,activeCustomerId:null});
ok(view(w3)==='admin-login','saved admin view + not authed -> Admin Login on reload');

// Home buttons
let w4=boot(); const homeBtns=w4.document.getElementById('app-root').innerHTML;
w4.eval("switchPortalMode('admin')"); ok(view(w4)==='admin-login','Home "Factory Owner Admin Portal" -> Admin Login');

console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail?1:0);
