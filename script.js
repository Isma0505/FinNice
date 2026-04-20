/* ========== LANGUAGE & THEME STATE ========== */
var currentLang = 'id';
var currentTheme = 'dark';

var i18n = {
  id: {
    loginSubtitle:'Kelola keuangan pribadi Anda dengan cerdas',email:'Email',password:'Kata Sandi',rememberMe:'Ingat saya',forgotPassword:'Lupa sandi?',login:'Masuk',noAccount:'Belum punya akun?',registerNow:'Daftar sekarang',regSubtitle:'Buat akun baru dan mulai kelola keuangan',fullname:'Nama Lengkap',confirmPassword:'Konfirmasi Kata Sandi',agreeTerms:'Saya menyetujui Syarat & Ketentuan serta Kebijakan Privasi',createAccount:'Buat Akun',haveAccount:'Sudah punya akun?',verifyEmail:'Verifikasi Email Anda',verifySent:'Kami telah mengirimkan kode verifikasi ke',step1of2:'Langkah 1 dari 2',verifyCode:'Verifikasi Kode',didNotReceive:'Tidak menerima kode?',resendIn:'Kirim ulang dalam',resendCode:'Kirim Ulang Kode',backToRegister:'Kembali ke Daftar',accountCreated:'Akun Berhasil Dibuat',accountVerified:'Email Anda telah terverifikasi. Sekarang Anda bisa mulai mengelola keuangan dengan FinNice.',startNow:'Mulai Sekarang',forgotDesc:'Masukkan email yang terdaftar. Kami akan mengirimkan kode verifikasi untuk mengatur ulang kata sandi Anda.',registeredEmail:'Email terdaftar',sendVerifyCode:'Kirim Kode Verifikasi',backToLogin:'Kembali ke Masuk',enterVerifyCode:'Masukkan Kode Verifikasi',codeSentTo:'Kode telah dikirim ke',back:'Kembali',createNewPassword:'Buat Kata Sandi Baru',newPwDesc:'Kata sandi baru harus berbeda dari sebelumnya.',newPassword:'Kata Sandi Baru',confirmNewPassword:'Konfirmasi Kata Sandi Baru',saveNewPassword:'Simpan Kata Sandi Baru',pwChangedSuccess:'Kata Sandi Berhasil Diubah',pwChangedDesc:'Kata sandi Anda telah diperbarui. Silakan masuk dengan kata sandi baru Anda.',loginNow:'Masuk Sekarang',dashboard:'Dashboard',budget:'Anggaran',transactions:'Transaksi',accounts:'Akun',settings:'Pengaturan',helpCenter:'Pusat Bantuan',logout:'Keluar',hello:'Halo',summary:'Berikut ringkasan keuangan Anda',totalBalance:'Saldo Total',totalIncome:'Total Pemasukan',totalExpense:'Total Pengeluaran',savings:'Tabungan',incomeVsExpense:'Pemasukan vs Pengeluaran',expenseCategory:'Kategori Pengeluaran',recentTx:'Transaksi Terbaru',viewAll:'Lihat semua',budgetThisMonth:'Anggaran Bulan Ini',detail:'Detail',totalBudget:'Total Anggaran',used:'Sudah Terpakai',remaining:'Sisa Anggaran',addBudget:'Tambah Anggaran',category:'Kategori',limit:'Batas Anggaran (Rp)',save:'Simpan',cancel:'Batal',addTransaction:'Tambah Transaksi',searchTx:'Cari transaksi...',allTypes:'Semua Tipe',income:'Pemasukan',expense:'Pengeluaran',allCategories:'Semua Kategori',noTx:'Tidak ada transaksi ditemukan',in:'Masuk',out:'Keluar',desc:'Deskripsi',amount:'Jumlah (Rp)',date:'Tanggal',financialAccounts:'Akun Keuangan',manageAccounts:'Kelola semua akun dan dompet Anda',addAccount:'Tambah Akun',totalAllBalance:'Total Saldo Semua Akun',registered:'akun terdaftar',accountName:'Nama Akun',accountType:'Tipe Akun',initialBalance:'Saldo Awal (Rp)',profile:'Profil',security:'Keamanan',preferences:'Preferensi',currencyLang:'Mata Uang & Bahasa',dangerZone:'Zona Berbahaya',fullName:'Nama Lengkap',saveChanges:'Simpan Perubahan',changePassword:'Ubah Kata Sandi',currentPassword:'Kata Sandi Saat Ini',newPasswordPlaceholder:'Kata Sandi Baru',confirmNewPwPlaceholder:'Konfirmasi Kata Sandi Baru',lastChanged:'Terakhir diubah 30 hari lalu',change:'Ubah',twoFactor:'Verifikasi Dua Langkah',twoFactorDesc:'Tambahan keamanan untuk akun Anda',activeSessions:'Sesi Login Aktif',manageDevices:'Kelola perangkat yang login',deleteAllSessions:'Hapus Semua',txNotifications:'Notifikasi Transaksi',txNotifDesc:'Terima notifikasi saat ada transaksi baru',budgetAlerts:'Peringatan Anggaran',budgetAlertDesc:'Peringatan saat anggaran hampir terlampaui',weeklyReport:'Laporan Mingguan',weeklyReportDesc:'Kirim ringkasan keuangan setiap minggu',darkMode:'Mode Gelap',darkModeDesc:'Tampilan gelap untuk kenyamanan mata',currency:'Mata Uang',language:'Bahasa',resetData:'Reset Data',deleteAccount:'Hapus Akun',dangerDesc:'Tindakan berikut bersifat permanen dan tidak dapat dibatalkan.',helpTitle:'Pusat Bantuan',helpSubtitle:'Temukan jawaban dan panduan penggunaan FinNice',searchHelp:'Cari pertanyaan atau topik...',quickGuides:'Panduan Cepat',faq:'Pertanyaan yang Sering Diajukan',contactUs:'Hubungi Kami',contactDesc:'Tidak menemukan jawaban? Kirimkan pertanyaan Anda.',subject:'Subjek',message:'Pesan',sendMessage:'Kirim Pesan',safe:'Aman',over:'Lebih',spent:'terpakai',left:'tersisa',deleteConfirm:'Hapus Akun?',deleteWarning:'Semua data akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.',enterPwConfirm:'Masukkan kata sandi untuk konfirmasi',passwordChanged:'Kata sandi berhasil diubah!',profileUpdated:'Profil berhasil diperbarui!',settingUpdated:'Pengaturan diperbarui',prefUpdated:'Preferensi diperbarui',dataReset:'Semua data telah direset',accountDeleted:'Akun telah dihapus',messageSent:'Pesan berhasil dikirim! Kami akan segera merespons.',fillAll:'Harap isi semua kolom',pwMin6:'Kata sandi minimal 6 karakter',pwNotMatch:'Kata sandi tidak cocok',agreeFirst:'Harap setujui Syarat & Ketentuan',codeSent:'Kode verifikasi telah dikirim',newCodeSent:'Kode baru telah dikirim',enterFullCode:'Harap masukkan kode lengkap',wrongCode:'Kode verifikasi salah',emailVerified:'Email berhasil diverifikasi!',codeVerified:'Kode terverifikasi! Buat kata sandi baru Anda.',welcomeBack:'Selamat datang kembali',welcome:'Selamat datang',loggedOut:'Anda telah keluar',budgetAdded:'Anggaran berhasil ditambahkan!',txAdded:'Transaksi berhasil ditambahkan!',accountAdded:'Akun berhasil ditambahkan!',txDeleted:'Transaksi dihapus',allSessionsDeleted:'Semua sesi lain telah dihapus',min6char:'Min. 6 karakter',uppercase:'Huruf besar',lowercase:'Huruf kecil',number:'Angka',symbol:'Simbol'
  },
  en: {
    loginSubtitle:'Manage your personal finances smartly',email:'Email',password:'Password',rememberMe:'Remember me',forgotPassword:'Forgot password?',login:'Log In',noAccount:"Don't have an account?",registerNow:'Register now',regSubtitle:'Create a new account and start managing finances',fullname:'Full Name',confirmPassword:'Confirm Password',agreeTerms:'I agree to the Terms & Conditions and Privacy Policy',createAccount:'Create Account',haveAccount:'Already have an account?',verifyEmail:'Verify Your Email',verifySent:'We have sent a verification code to',step1of2:'Step 1 of 2',verifyCode:'Verify Code',didNotReceive:"Didn't receive the code?",resendIn:'Resend in',resendCode:'Resend Code',backToRegister:'Back to Register',accountCreated:'Account Successfully Created',accountVerified:'Your email has been verified. Now you can start managing finances with FinNice.',startNow:'Start Now',forgotDesc:'Enter your registered email. We will send a verification code to reset your password.',registeredEmail:'Registered email',sendVerifyCode:'Send Verification Code',backToLogin:'Back to Login',enterVerifyCode:'Enter Verification Code',codeSentTo:'Code has been sent to',back:'Back',createNewPassword:'Create New Password',newPwDesc:'The new password must be different from the previous one.',newPassword:'New Password',confirmNewPassword:'Confirm New Password',saveNewPassword:'Save New Password',pwChangedSuccess:'Password Successfully Changed',pwChangedDesc:'Your password has been updated. Please log in with your new password.',loginNow:'Log In Now',dashboard:'Dashboard',budget:'Budget',transactions:'Transactions',accounts:'Accounts',settings:'Settings',helpCenter:'Help Center',logout:'Log Out',hello:'Hello',summary:'Here is your financial summary',totalBalance:'Total Balance',totalIncome:'Total Income',totalExpense:'Total Expense',savings:'Savings',incomeVsExpense:'Income vs Expense',expenseCategory:'Expense Category',recentTx:'Recent Transactions',viewAll:'View all',budgetThisMonth:'Budget This Month',detail:'Detail',totalBudget:'Total Budget',used:'Used',remaining:'Remaining Budget',addBudget:'Add Budget',category:'Category',limit:'Budget Limit (Rp)',save:'Save',cancel:'Cancel',addTransaction:'Add Transaction',searchTx:'Search transactions...',allTypes:'All Types',income:'Income',expense:'Expense',allCategories:'All Categories',noTx:'No transactions found',in:'In',out:'Out',desc:'Description',amount:'Amount (Rp)',date:'Date',financialAccounts:'Financial Accounts',manageAccounts:'Manage all your accounts and wallets',addAccount:'Add Account',totalAllBalance:'Total Balance of All Accounts',registered:'accounts registered',accountName:'Account Name',accountType:'Account Type',initialBalance:'Initial Balance (Rp)',profile:'Profile',security:'Security',preferences:'Preferences',currencyLang:'Currency & Language',dangerZone:'Danger Zone',fullName:'Full Name',saveChanges:'Save Changes',changePassword:'Change Password',currentPassword:'Current Password',newPasswordPlaceholder:'New Password',confirmNewPwPlaceholder:'Confirm New Password',lastChanged:'Last changed 30 days ago',change:'Change',twoFactor:'Two-Factor Authentication',twoFactorDesc:'Additional security for your account',activeSessions:'Active Login Sessions',manageDevices:'Manage logged-in devices',deleteAllSessions:'Delete All',txNotifications:'Transaction Notifications',txNotifDesc:'Receive notifications for new transactions',budgetAlerts:'Budget Alerts',budgetAlertDesc:'Alert when budget is almost exceeded',weeklyReport:'Weekly Report',weeklyReportDesc:'Send financial summary every week',darkMode:'Dark Mode',darkModeDesc:'Dark display for eye comfort',currency:'Currency',language:'Language',resetData:'Reset Data',deleteAccount:'Delete Account',dangerDesc:'The following actions are permanent and cannot be undone.',helpTitle:'Help Center',helpSubtitle:'Find answers and guides for using FinNice',searchHelp:'Search questions or topics...',quickGuides:'Quick Guides',faq:'Frequently Asked Questions',contactUs:'Contact Us',contactDesc:"Can't find an answer? Send us your question.",subject:'Subject',message:'Message',sendMessage:'Send Message',safe:'Safe',over:'Over',spent:'spent',left:'left',deleteConfirm:'Delete Account?',deleteWarning:'All data will be permanently deleted. This action cannot be undone.',enterPwConfirm:'Enter password to confirm',passwordChanged:'Password successfully changed!',profileUpdated:'Profile successfully updated!',settingUpdated:'Setting updated',prefUpdated:'Preference updated',dataReset:'All data has been reset',accountDeleted:'Account has been deleted',messageSent:'Message sent successfully! We will respond soon.',fillAll:'Please fill in all fields',pwMin6:'Password minimum 6 characters',pwNotMatch:'Passwords do not match',agreeFirst:'Please agree to Terms & Conditions',codeSent:'Verification code has been sent',newCodeSent:'New code has been sent',enterFullCode:'Please enter the full code',wrongCode:'Wrong verification code',emailVerified:'Email successfully verified!',codeVerified:'Code verified! Create your new password.',welcomeBack:'Welcome back',welcome:'Welcome',loggedOut:'You have logged out',budgetAdded:'Budget successfully added!',txAdded:'Transaction successfully added!',accountAdded:'Account successfully added!',txDeleted:'Transaction deleted',allSessionsDeleted:'All other sessions have been deleted',min6char:'Min. 6 characters',uppercase:'Uppercase',lowercase:'Lowercase',number:'Number',symbol:'Symbol'
  }
};

function t(key) { return i18n[currentLang][key] || key; }

function applyLang() {
  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    var key = el.getAttribute('data-i18n');
    if (i18n[currentLang][key]) el.textContent = i18n[currentLang][key];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(function(el) {
    var key = el.getAttribute('data-i18n-ph');
    if (i18n[currentLang][key]) el.placeholder = i18n[currentLang][key];
  });
  var langBtns = document.querySelectorAll('#langBtnAuth, #langBtnAuthReg, #langBtnApp');
  langBtns.forEach(function(b){ b.textContent = currentLang === 'id' ? 'EN' : 'ID'; });
  if (state.loggedIn) navigate(state.currentPage);
}

function toggleLang() {
  currentLang = currentLang === 'id' ? 'en' : 'id';
  applyLang();
}

function toggleTheme() {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  var themeIcon = document.querySelector('#themeToggleBtn i');
  if (themeIcon) {
    themeIcon.className = currentTheme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
  }
}

/* ========== DATA & STATE ========== */
var state = {loggedIn:false,currentPage:'dashboard',user:{name:'Laura Vorents',email:'laura@finnice.id'},charts:{}};
var generatedOTP = '';
var otpContext = '';
var otpTimerInterval = null;

var transactions=[
  {id:1,type:'income',category:'Gaji',desc:'Gaji bulan Juni',amount:15000000,date:'2024-06-01',icon:'fa-briefcase',color:'#00e6b8'},
  {id:2,type:'income',category:'Freelance',desc:'Proyek desain UI',amount:3500000,date:'2024-06-05',icon:'fa-laptop-code',color:'#60a5fa'},
  {id:3,type:'expense',category:'Makanan',desc:'Makan siang kantor',amount:75000,date:'2024-06-15',icon:'fa-utensils',color:'#ff7b8a'},
  {id:4,type:'expense',category:'Transportasi',desc:'Bensin motor',amount:150000,date:'2024-06-14',icon:'fa-car',color:'#ffb347'},
  {id:5,type:'expense',category:'Belanja',desc:'Beli baju baru',amount:450000,date:'2024-06-12',icon:'fa-bag-shopping',color:'#e056a0'},
  {id:6,type:'expense',category:'Tagihan',desc:'Listrik & Internet',amount:850000,date:'2024-06-10',icon:'fa-file-invoice',color:'#a78bfa'},
  {id:7,type:'income',category:'Investasi',desc:'Dividen saham',amount:500000,date:'2024-06-08',icon:'fa-chart-line',color:'#34d399'},
  {id:8,type:'expense',category:'Hiburan',desc:'Nonton bioskop',amount:120000,date:'2024-06-07',icon:'fa-film',color:'#fb923c'},
  {id:9,type:'expense',category:'Kesehatan',desc:'Obat & vitamin',amount:200000,date:'2024-06-06',icon:'fa-heart-pulse',color:'#f87171'},
  {id:10,type:'expense',category:'Makanan',desc:'Grocery mingguan',amount:650000,date:'2024-06-04',icon:'fa-cart-shopping',color:'#ff7b8a'},
  {id:11,type:'expense',category:'Pendidikan',desc:'Kursus online',amount:350000,date:'2024-06-03',icon:'fa-graduation-cap',color:'#818cf8'},
  {id:12,type:'income',category:'Gaji',desc:'Bonus proyek',amount:2000000,date:'2024-06-02',icon:'fa-briefcase',color:'#00e6b8'},
];
var budgets=[
  {id:1,category:'Makanan',limit:3000000,spent:1850000,icon:'fa-utensils',color:'#ff7b8a'},
  {id:2,category:'Transportasi',limit:1500000,spent:1200000,icon:'fa-car',color:'#ffb347'},
  {id:3,category:'Belanja',limit:2000000,spent:450000,icon:'fa-bag-shopping',color:'#e056a0'},
  {id:4,category:'Tagihan',limit:2000000,spent:850000,icon:'fa-file-invoice',color:'#a78bfa'},
  {id:5,category:'Hiburan',limit:1000000,spent:520000,icon:'fa-film',color:'#fb923c'},
  {id:6,category:'Kesehatan',limit:800000,spent:200000,icon:'fa-heart-pulse',color:'#f87171'},
  {id:7,category:'Pendidikan',limit:1500000,spent:350000,icon:'fa-graduation-cap',color:'#818cf8'},
];
var accounts=[
  {id:1,name:'BCA Tabungan',type:'Bank',balance:8500000,icon:'fa-building-columns',color:'#00e6b8'},
  {id:2,name:'Mandiri Giro',type:'Bank',balance:3200000,icon:'fa-building-columns',color:'#60a5fa'},
  {id:3,name:'GoPay',type:'E-Wallet',balance:1500000,icon:'fa-wallet',color:'#00aed6'},
  {id:4,name:'OVO',type:'E-Wallet',balance:800000,icon:'fa-wallet',color:'#4c33cc'},
  {id:5,name:'Dompet Kas',type:'Tunai',balance:500000,icon:'fa-money-bill-wave',color:'#ffb347'},
];
var monthlyData={labels:['Jan','Feb','Mar','Apr','Mei','Jun'],income:[15000000,16500000,14200000,18000000,17500000,21000000],expense:[8000000,9200000,7500000,8800000,9500000,5470000]};

/* ========== UTILS ========== */
function formatRupiah(n){return 'Rp '+Math.abs(n).toLocaleString('id-ID');}
function formatDate(d){return new Date(d).toLocaleDateString(currentLang==='id'?'id-ID':'en-US',{day:'numeric',month:'short',year:'numeric'});}
function getTotalIncome(){return transactions.filter(function(tx){return tx.type==='income'}).reduce(function(s,tx){return s+tx.amount},0);}
function getTotalExpense(){return transactions.filter(function(tx){return tx.type==='expense'}).reduce(function(s,tx){return s+tx.amount},0);}
function getBalance(){return getTotalIncome()-getTotalExpense();}

function showToast(msg,type){
  type=type||'success';
  var c=document.getElementById('toastContainer'),icons={success:'fa-circle-check',error:'fa-circle-xmark',info:'fa-circle-info'};
  var t=document.createElement('div');t.className='toast '+type;
  t.innerHTML='<i class="fa-solid '+icons[type]+'"></i><span>'+msg+'</span>';
  c.appendChild(t);
  setTimeout(function(){t.style.opacity='0';t.style.transform='translateX(100px)';t.style.transition='all .3s';setTimeout(function(){t.remove()},300)},3000);
}

function openModal(html){document.getElementById('modalBox').innerHTML=html;document.getElementById('modalOverlay').classList.add('active');}
function closeModal(){document.getElementById('modalOverlay').classList.remove('active');}

function togglePw(inputId,icon){
  var inp=document.getElementById(inputId);
  if(inp.type==='password'){inp.type='text';icon.classList.remove('fa-eye');icon.classList.add('fa-eye-slash');}
  else{inp.type='password';icon.classList.remove('fa-eye-slash');icon.classList.add('fa-eye');}
}

function updatePwStrength(pw,strId,criteriaId){
  var strEl=document.getElementById(strId);
  var critEl=document.getElementById(criteriaId);
  if(!pw||pw.length===0){strEl.style.display='none';return;}
  strEl.style.display='block';
  var hasLen=pw.length>=6, hasUpper=/[A-Z]/.test(pw), hasLower=/[a-z]/.test(pw), hasNum=/\d/.test(pw), hasSym=/[^A-Za-z0-9]/.test(pw);
  var score=0;if(hasLen)score++;if(hasUpper)score++;if(hasLower)score++;if(hasNum)score++;if(hasSym)score++;
  var fill=strEl.querySelector('.pw-strength-fill');
  var pct=score/5*100;
  fill.style.width=pct+'%';
  fill.style.background=score<=2?'var(--danger)':score<=3?'var(--warning)':'var(--accent)';
  var criteria=[
    {label:t('min6char'),ok:hasLen},{label:t('uppercase'),ok:hasUpper},{label:t('lowercase'),ok:hasLower},{label:t('number'),ok:hasNum},{label:t('symbol'),ok:hasSym}
  ];
  critEl.innerHTML='';
  for(var i=0;i<criteria.length;i++){
    var c=criteria[i];
    var span=document.createElement('span');
    span.textContent=c.label;
    span.style.background=c.ok?'rgba(0,230,184,.15)':'rgba(255,92,114,.1)';
    span.style.color=c.ok?'var(--accent)':'var(--danger)';
    critEl.appendChild(span);
  }
}

function generateOTP(){
  var otp='';
  for(var i=0;i<6;i++) otp+=Math.floor(Math.random()*10);
  return otp;
}

function otpNext(el,idx){
  el.value=el.value.replace(/[^0-9]/g,'');
  if(el.value.length===1){
    el.classList.add('filled');
    var next=el.parentElement.children[idx+1];
    if(next) next.focus();
  }
}
function otpBack(e,el,idx){
  if(e.key==='Backspace'&&el.value===''){
    el.classList.remove('filled');
    var prev=el.parentElement.children[idx-1];
    if(prev){prev.focus();prev.value='';prev.classList.remove('filled');}
  }
}

function startResendTimer(timerSpanId,resendLinkId){
  var seconds=60;
  var timerSpan=document.getElementById(timerSpanId);
  var resendLink=document.getElementById(resendLinkId);
  if(otpTimerInterval) clearInterval(otpTimerInterval);
  resendLink.style.display='none';
  timerSpan.textContent=seconds;
  timerSpan.parentElement.style.display='block';
  otpTimerInterval=setInterval(function(){
    seconds--;
    timerSpan.textContent=seconds;
    if(seconds<=0){
      clearInterval(otpTimerInterval);
      timerSpan.parentElement.style.display='none';
      resendLink.style.display='inline-block';
    }
  },1000);
}

function clearOTPInputs(parentId){
  var page=document.getElementById(parentId);
  if(page){
    var inputs=page.querySelectorAll('.otp-input');
    for(var i=0;i<inputs.length;i++){inputs[i].value='';inputs[i].classList.remove('filled');}
    if(inputs[0]) inputs[0].focus();
  }
}

function resendOTP(context){
  generatedOTP=generateOTP();
  otpContext=context;
  showToast(t('newCodeSent')+': '+generatedOTP,'info');
  if(context==='register') startResendTimer('regTimerSpan','regResendLink');
  else if(context==='forgot') startResendTimer('forgotTimerSpan','forgotResendLink');
}

function showAuthPage(pageId){
  var pages=document.querySelectorAll('#authSection .auth-page');
  for(var i=0;i<pages.length;i++) pages[i].classList.remove('active');
  var page=document.getElementById(pageId);
  if(page){
    page.classList.add('active');
    var otpInputs=page.querySelectorAll('.otp-input');
    if(otpInputs.length>0) setTimeout(function(){otpInputs[0].focus()},200);
  }
}

function handleLogin(e){
  e.preventDefault();
  var email=document.getElementById('loginEmail').value;
  var pass=document.getElementById('loginPassword').value;
  if(!email||!pass){showToast(t('fillAll'),'error');return;}
  state.loggedIn=true;state.user.email=email;
  document.getElementById('authSection').style.display='none';
  document.getElementById('appSection').style.display='block';
  navigate('dashboard');
  showToast(t('welcomeBack')+', '+state.user.name+'!');
}

function handleRegister(e){
  e.preventDefault();
  var name=document.getElementById('regName').value;
  var email=document.getElementById('regEmail').value;
  var pass=document.getElementById('regPassword').value;
  var confirm=document.getElementById('regConfirm').value;
  var agree=document.getElementById('regAgree').checked;
  if(!name||!email||!pass||!confirm){showToast(t('fillAll'),'error');return;}
  if(pass.length<6){showToast(t('pwMin6'),'error');return;}
  if(pass!==confirm){showToast(t('pwNotMatch'),'error');return;}
  if(!agree){showToast(t('agreeFirst'),'error');return;}
  state.user.name=name;state.user.email=email;
  generatedOTP=generateOTP();otpContext='register';
  document.getElementById('regVerifyEmail').textContent=email;
  showAuthPage('regVerifyPage');
  clearOTPInputs('regVerifyPage');
  startResendTimer('regTimerSpan','regResendLink');
  showToast(t('codeSent')+': '+generatedOTP,'info');
}

function handleVerifyOTP(){
  var page=document.getElementById('regVerifyPage');
  var inputs=page.querySelectorAll('.otp-input');
  var entered='';
  for(var i=0;i<inputs.length;i++){
    if(!inputs[i].value){showToast(t('enterFullCode'),'error');return;}
    entered+=inputs[i].value;
  }
  if(entered!==generatedOTP){showToast(t('wrongCode'),'error');return;}
  if(otpTimerInterval) clearInterval(otpTimerInterval);
  showAuthPage('regSuccessPage');
  showToast(t('emailVerified'));
}

function handleForgotEmail(e){
  e.preventDefault();
  var email=document.getElementById('forgotEmail').value;
  if(!email){showToast(t('fillAll'),'error');return;}
  state.user.email=email;
  generatedOTP=generateOTP();otpContext='forgot';
  document.getElementById('forgotEmailDisplay').textContent=email;
  showAuthPage('forgotStep2');
  clearOTPInputs('forgotStep2');
  startResendTimer('forgotTimerSpan','forgotResendLink');
  showToast(t('codeSent')+' '+email+': '+generatedOTP,'info');
}

function handleForgotOTP(){
  var page=document.getElementById('forgotStep2');
  var inputs=page.querySelectorAll('.otp-input');
  var entered='';
  for(var i=0;i<inputs.length;i++){
    if(!inputs[i].value){showToast(t('enterFullCode'),'error');return;}
    entered+=inputs[i].value;
  }
  if(entered!==generatedOTP){showToast(t('wrongCode'),'error');return;}
  if(otpTimerInterval) clearInterval(otpTimerInterval);
  showAuthPage('forgotStep3');
  showToast(t('codeVerified'));
}

function handleNewPassword(e){
  e.preventDefault();
  var pw=document.getElementById('forgotNewPw').value;
  var confirm=document.getElementById('forgotNewPwConfirm').value;
  if(!pw||!confirm){showToast(t('fillAll'),'error');return;}
  if(pw.length<6){showToast(t('pwMin6'),'error');return;}
  if(pw!==confirm){showToast(t('pwNotMatch'),'error');return;}
  showAuthPage('forgotSuccessPage');
  showToast(t('passwordChanged'));
}

function goToApp(){
  state.loggedIn=true;
  document.getElementById('authSection').style.display='none';
  document.getElementById('appSection').style.display='block';
  navigate('dashboard');
  showToast(t('welcome')+', '+state.user.name+'!');
}

function handleLogout(){
  state.loggedIn=false;destroyAllCharts();
  document.getElementById('appSection').style.display='none';
  document.getElementById('authSection').style.display='block';
  showAuthPage('loginPage');
  showToast(t('loggedOut'),'info');
}

function destroyAllCharts(){
  ['bar','doughnut','line'].forEach(function(k){if(state.charts[k]){try{state.charts[k].destroy()}catch(e){}state.charts[k]=null;}});
}

function navigate(page){
  state.currentPage=page;
  document.querySelectorAll('.nav-item[data-page]').forEach(function(el){if(el.dataset.page===page)el.classList.add('active');else el.classList.remove('active');});
  destroyAllCharts();
  var main=document.getElementById('mainContent');
  switch(page){
    case 'dashboard':main.innerHTML=renderDashboard();setTimeout(function(){initDashboardCharts()},80);break;
    case 'anggaran':main.innerHTML=renderAnggaran();break;
    case 'transaksi':main.innerHTML=renderTransaksi();break;
    case 'akun':main.innerHTML=renderAkun();break;
    case 'pengaturan':main.innerHTML=renderPengaturan();break;
    case 'help':main.innerHTML=renderHelp();break;
  }
  init3DTilt();closeSidebar();
}

function toggleSidebar(){document.getElementById('sidebar').classList.toggle('mobile-open');document.getElementById('sidebarOverlay').classList.toggle('active');}
function closeSidebar(){document.getElementById('sidebar').classList.remove('mobile-open');document.getElementById('sidebarOverlay').classList.remove('active');}

function init3DTilt(){
  document.querySelectorAll('.tilt-card').forEach(function(card){
    card.addEventListener('mousemove',function(e){
      var r=card.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,cx=r.width/2,cy=r.height/2;
      card.style.transform='perspective(800px) rotateX('+((y-cy)/14)+'deg) rotateY('+((cx-x)/14)+'deg) scale3d(1.02,1.02,1.02)';
      var glare=card.querySelector('.tilt-glare');
      if(glare)glare.style.background='radial-gradient(circle at '+(x/r.width*100)+'% '+(y/r.height*100)+'%, rgba(255,255,255,.1), transparent 60%)';
    });
    card.addEventListener('mouseleave',function(){card.style.transform='perspective(800px) rotateX(0) rotateY(0) scale3d(1,1,1)';});
  });
}

/* ========== DASHBOARD ========== */
function renderDashboard(){
  var bal=getBalance(),inc=getTotalIncome(),exp=getTotalExpense(),savings=Math.max(0,bal);
  var recent=transactions.slice().sort(function(a,b){return new Date(b.date)-new Date(a.date)}).slice(0,6);
  var h='<div class="page-enter">';
  h+='<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:28px;flex-wrap:wrap;gap:12px;">';
  h+='<div><h2 style="font-size:26px;font-weight:700;">'+t('hello')+', '+state.user.name+'</h2><p style="color:var(--text-secondary);font-size:14px;margin-top:4px;">'+t('summary')+'</p></div>';
  h+='<div style="display:flex;align-items:center;gap:16px;"><button id="themeToggleBtn" onclick="toggleTheme()" style="background:none;border:1px solid var(--border);color:var(--text-secondary);border-radius:8px;padding:6px 10px;cursor:pointer;font-size:14px;" title="Toggle Theme"><i class="fa-solid '+(currentTheme==='dark'?'fa-moon':'fa-sun')+'"></i></button><button id="langBtnApp" onclick="toggleLang()" style="background:none;border:1px solid var(--border);color:var(--text-secondary);border-radius:8px;padding:6px 10px;cursor:pointer;font-size:12px;font-weight:600;">'+(currentLang==='id'?'EN':'ID')+'</button><div class="coin-3d"><div class="coin-face coin-front">Rp</div><div class="coin-face coin-back">FT</div></div>';
  h+='<span style="font-size:13px;color:var(--text-secondary);">'+new Date().toLocaleDateString(currentLang==='id'?'id-ID':'en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'})+'</span></div></div>';

  h+='<div class="grid-auto" style="margin-bottom:28px;">';
  h+='<div class="stat-card balance-card tilt-card"><div class="tilt-glare"></div><div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;"><div style="width:40px;height:40px;border-radius:10px;background:var(--accent-dim);display:flex;align-items:center;justify-content:center;"><i class="fa-solid fa-scale-balanced" style="color:var(--accent);"></i></div><span style="color:var(--text-secondary);font-size:13px;">'+t('totalBalance')+'</span></div><div style="font-size:24px;font-weight:700;color:var(--accent);">'+formatRupiah(bal)+'</div></div>';
  h+='<div class="stat-card income-card tilt-card"><div class="tilt-glare"></div><div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;"><div style="width:40px;height:40px;border-radius:10px;background:rgba(0,230,184,.15);display:flex;align-items:center;justify-content:center;"><i class="fa-solid fa-arrow-trend-up" style="color:var(--income);"></i></div><span style="color:var(--text-secondary);font-size:13px;">'+t('totalIncome')+'</span></div><div style="font-size:24px;font-weight:700;color:var(--income);">'+formatRupiah(inc)+'</div></div>';
  h+='<div class="stat-card expense-card tilt-card"><div class="tilt-glare"></div><div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;"><div style="width:40px;height:40px;border-radius:10px;background:rgba(255,123,138,.15);display:flex;align-items:center;justify-content:center;"><i class="fa-solid fa-arrow-trend-down" style="color:var(--expense);"></i></div><span style="color:var(--text-secondary);font-size:13px;">'+t('totalExpense')+'</span></div><div style="font-size:24px;font-weight:700;color:var(--expense);">'+formatRupiah(exp)+'</div></div>';
  h+='<div class="stat-card savings-card tilt-card"><div class="tilt-glare"></div><div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;"><div style="width:40px;height:40px;border-radius:10px;background:rgba(255,179,71,.15);display:flex;align-items:center;justify-content:center;"><i class="fa-solid fa-piggy-bank" style="color:var(--warning);"></i></div><span style="color:var(--text-secondary);font-size:13px;">'+t('savings')+'</span></div><div style="font-size:24px;font-weight:700;color:var(--warning);">'+formatRupiah(savings)+'</div></div>';
  h+='</div>';

  h+='<div class="grid-2-1" style="margin-bottom:28px;">';
  h+='<div class="chart-container"><h3 style="font-size:16px;font-weight:600;margin-bottom:16px;">'+t('incomeVsExpense')+'</h3><div class="chart-canvas-wrap"><canvas id="chartBar"></canvas></div></div>';
  h+='<div class="chart-container"><h3 style="font-size:16px;font-weight:600;margin-bottom:16px;">'+t('expenseCategory')+'</h3><div class="chart-canvas-wrap"><canvas id="chartDoughnut"></canvas></div></div>';
  h+='</div>';

  h+='<div class="grid-1-3-1">';
  h+='<div style="background:var(--bg-card);border:1px solid var(--border);border-radius:16px;padding:24px;">';
  h+='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;"><h3 style="font-size:16px;font-weight:600;">'+t('recentTx')+'</h3><a href="#" style="color:var(--accent);font-size:13px;text-decoration:none;" onclick="event.preventDefault();navigate(\'transaksi\')">'+t('viewAll')+'</a></div>';
  for(var i=0;i<recent.length;i++){var tx=recent[i];h+='<div class="tx-item"><div class="tx-icon" style="background:'+tx.color+'22;color:'+tx.color+';"><i class="fa-solid '+tx.icon+'"></i></div><div style="flex:1;min-width:0;"><div style="font-size:14px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">'+tx.desc+'</div><div style="font-size:12px;color:var(--text-secondary);">'+tx.category+' &middot; '+formatDate(tx.date)+'</div></div><div style="font-size:14px;font-weight:600;color:'+(tx.type==='income'?'var(--income)':'var(--expense)')+';">'+(tx.type==='income'?'+':'\u2212')+formatRupiah(tx.amount)+'</div></div>';}
  h+='</div>';

  h+='<div style="background:var(--bg-card);border:1px solid var(--border);border-radius:16px;padding:24px;">';
  h+='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;"><h3 style="font-size:16px;font-weight:600;">'+t('budgetThisMonth')+'</h3><a href="#" style="color:var(--accent);font-size:13px;text-decoration:none;" onclick="event.preventDefault();navigate(\'anggaran\')">'+t('detail')+'</a></div>';
  for(var j=0;j<Math.min(5,budgets.length);j++){var b=budgets[j];var pct=Math.min(100,Math.round(b.spent/b.limit*100));var over=b.spent>b.limit;h+='<div style="margin-bottom:16px;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><div style="display:flex;align-items:center;gap:8px;"><i class="fa-solid '+b.icon+'" style="color:'+b.color+';font-size:13px;"></i><span style="font-size:13px;font-weight:500;">'+b.category+'</span></div><span style="font-size:12px;color:'+(over?'var(--danger)':'var(--text-secondary)')+';">'+pct+'%</span></div><div class="progress-bar"><div class="progress-fill" style="width:'+pct+'%;background:'+(over?'var(--danger)':b.color)+';"></div></div><div style="display:flex;justify-content:space-between;margin-top:4px;"><span style="font-size:11px;color:var(--text-secondary);">'+formatRupiah(b.spent)+'</span><span style="font-size:11px;color:var(--text-secondary);">'+formatRupiah(b.limit)+'</span></div></div>';}
  h+='</div></div></div>';
  return h;
}

function initDashboardCharts(){
  var txtColor = getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim() || '#7a8ba3';
  var gridColor = getComputedStyle(document.documentElement).getPropertyValue('--border').trim() || '#1c2e4a';
  var ctxBar=document.getElementById('chartBar');if(!ctxBar)return;
  state.charts.bar=new Chart(ctxBar,{type:'bar',data:{labels:monthlyData.labels,datasets:[{label:t('income'),data:monthlyData.income,backgroundColor:'rgba(0,230,184,.7)',borderRadius:8,borderSkipped:false},{label:t('expense'),data:monthlyData.expense,backgroundColor:'rgba(255,123,138,.7)',borderRadius:8,borderSkipped:false}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{labels:{color:txtColor,font:{family:'DM Sans',size:12}}}},scales:{x:{ticks:{color:txtColor,font:{family:'DM Sans'}},grid:{color:gridColor+'66'},border:{color:gridColor}},y:{ticks:{color:txtColor,font:{family:'DM Sans'},callback:function(v){return 'Rp '+(v/1000000)+'jt'}},grid:{color:gridColor+'66'},border:{color:gridColor}}}}});

  var ctxDo=document.getElementById('chartDoughnut');if(!ctxDo)return;
  var expByCat={};transactions.forEach(function(tx){if(tx.type==='expense')expByCat[tx.category]=(expByCat[tx.category]||0)+tx.amount;});
  state.charts.doughnut=new Chart(ctxDo,{type:'doughnut',data:{labels:Object.keys(expByCat),datasets:[{data:Object.values(expByCat),backgroundColor:['#ff7b8a','#ffb347','#e056a0','#a78bfa','#fb923c','#f87171','#818cf8'].slice(0,Object.keys(expByCat).length),borderWidth:0,borderRadius:4}]},options:{responsive:true,maintainAspectRatio:false,cutout:'65%',plugins:{legend:{position:'bottom',labels:{color:txtColor,font:{family:'DM Sans',size:11},padding:8}}}}});
}

/* ========== ANGGARAN ========== */
function renderAnggaran(){
  var tl=budgets.reduce(function(s,b){return s+b.limit},0),ts=budgets.reduce(function(s,b){return s+b.spent},0),pct=Math.min(100,Math.round(ts/tl*100));
  var h='<div class="page-enter"><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:28px;flex-wrap:wrap;gap:12px;"><div><h2 style="font-size:26px;font-weight:700;">'+t('budget')+'</h2><p style="color:var(--text-secondary);font-size:14px;margin-top:4px;">'+t('manageAccounts')+'</p></div>';
  h+='<button onclick="openAddBudgetModal()" style="padding:10px 20px;background:var(--accent);color:#070b14;border:none;border-radius:10px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:8px;font-size:14px;"><i class="fa-solid fa-plus"></i> '+t('addBudget')+'</button></div>';
  h+='<div class="tilt-card glass" style="border-radius:16px;padding:28px;margin-bottom:24px;background:linear-gradient(135deg,rgba(0,230,184,.06),var(--bg-card));"><div class="tilt-glare"></div>';
  h+='<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;"><div><div style="font-size:14px;color:var(--text-secondary);margin-bottom:4px;">'+t('totalBudget')+'</div><div style="font-size:28px;font-weight:700;">'+formatRupiah(tl)+'</div></div><div><div style="font-size:14px;color:var(--text-secondary);margin-bottom:4px;">'+t('used')+'</div><div style="font-size:28px;font-weight:700;color:'+(pct>80?'var(--danger)':'var(--warning)')+';">'+formatRupiah(ts)+'</div></div><div><div style="font-size:14px;color:var(--text-secondary);margin-bottom:4px;">'+t('remaining')+'</div><div style="font-size:28px;font-weight:700;color:var(--accent);">'+formatRupiah(Math.max(0,tl-ts))+'</div></div></div>';
  h+='<div style="margin-top:20px;"><div style="display:flex;justify-content:space-between;margin-bottom:6px;font-size:13px;color:var(--text-secondary);"><span>'+t('used')+'</span><span>'+pct+'%</span></div><div class="progress-bar" style="height:12px;"><div class="progress-fill" style="width:'+pct+'%;background:'+(pct>80?'var(--danger)':'var(--accent)')+';"></div></div></div></div>';
  h+='<div class="grid-auto-300">';
  for(var i=0;i<budgets.length;i++){var b=budgets[i],p=Math.min(100,Math.round(b.spent/b.limit*100)),ov=b.spent>b.limit;
  h+='<div class="tilt-card glass" style="border-radius:16px;padding:24px;position:relative;overflow:hidden;"><div class="tilt-glare"></div><div style="position:absolute;top:-20px;right:-20px;width:80px;height:80px;border-radius:50%;background:'+b.color+';opacity:.06;"></div><div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:16px;"><div style="display:flex;align-items:center;gap:12px;"><div style="width:44px;height:44px;border-radius:12px;background:'+b.color+'22;display:flex;align-items:center;justify-content:center;"><i class="fa-solid '+b.icon+'" style="color:'+b.color+';"></i></div><div><div style="font-weight:600;font-size:15px;">'+b.category+'</div><div style="font-size:12px;color:var(--text-secondary);">'+t('limit')+' '+formatRupiah(b.limit)+'</div></div></div><span class="tag '+(ov?'tag-expense':'tag-income')+'">'+(ov?t('over'):t('safe'))+'</span></div><div class="progress-bar" style="margin-bottom:8px;"><div class="progress-fill" style="width:'+p+'%;background:'+(ov?'var(--danger)':b.color)+';"></div></div><div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-secondary);"><span>'+formatRupiah(b.spent)+' '+t('spent')+'</span><span>'+(100-p)+'% '+t('left')+'</span></div></div>';}
  h+='</div></div>';return h;
}

function openAddBudgetModal(){
  var cats=['Makanan','Transportasi','Belanja','Tagihan','Hiburan','Kesehatan','Pendidikan','Lainnya'],opts='';
  for(var i=0;i<cats.length;i++)opts+='<option value="'+i+'">'+cats[i]+'</option>';
  openModal('<h3 style="font-size:20px;font-weight:700;margin-bottom:20px;">'+t('addBudget')+'</h3><form onsubmit="addBudget(event)"><div style="margin-bottom:16px;"><label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:6px;">'+t('category')+'</label><select id="newBudgetCat" style="width:100%;padding:12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:10px;color:var(--text-primary);font-size:14px;" required>'+opts+'</select></div><div style="margin-bottom:16px;"><label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:6px;">'+t('limit')+'</label><input type="number" id="newBudgetLimit" min="100000" step="100000" placeholder="2000000" style="width:100%;padding:12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:10px;color:var(--text-primary);font-size:14px;" required></div><div style="display:flex;gap:12px;"><button type="button" onclick="closeModal()" style="flex:1;padding:12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:10px;color:var(--text-secondary);cursor:pointer;font-size:14px;">'+t('cancel')+'</button><button type="submit" class="btn-primary" style="flex:1;">'+t('save')+'</button></div></form>');
}
function addBudget(e){
  e.preventDefault();var cats=['Makanan','Transportasi','Belanja','Tagihan','Hiburan','Kesehatan','Pendidikan','Lainnya'],icons=['fa-utensils','fa-car','fa-bag-shopping','fa-file-invoice','fa-film','fa-heart-pulse','fa-graduation-cap','fa-ellipsis'],colors=['#ff7b8a','#ffb347','#e056a0','#a78bfa','#fb923c','#f87171','#818cf8','#7a8ba3'];
  var idx=parseInt(document.getElementById('newBudgetCat').value),limit=parseInt(document.getElementById('newBudgetLimit').value);
  budgets.push({id:Date.now(),category:cats[idx],limit:limit,spent:0,icon:icons[idx],color:colors[idx]});closeModal();navigate('anggaran');showToast(t('budgetAdded'));
}

/* ========== TRANSAKSI ========== */
function renderTransaksi(){
  var h='<div class="page-enter"><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:28px;flex-wrap:wrap;gap:12px;"><div><h2 style="font-size:26px;font-weight:700;">'+t('transactions')+'</h2><p style="color:var(--text-secondary);font-size:14px;margin-top:4px;">'+t('searchTx')+'</p></div>';
  h+='<button onclick="openAddTxModal()" style="padding:10px 20px;background:var(--accent);color:#070b14;border:none;border-radius:10px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:8px;font-size:14px;"><i class="fa-solid fa-plus"></i> '+t('addTransaction')+'</button></div>';
  h+='<div class="glass" style="border-radius:14px;padding:16px 20px;margin-bottom:20px;display:flex;gap:12px;flex-wrap:wrap;align-items:center;">';
  h+='<div style="flex:1;min-width:200px;position:relative;"><i class="fa-solid fa-search" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--text-secondary);font-size:13px;"></i><input type="text" id="txSearch" placeholder="'+t('searchTx')+'" oninput="filterTransactions()" style="width:100%;padding:10px 12px 10px 36px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:8px;color:var(--text-primary);font-size:13px;outline:none;"></div>';
  h+='<select id="txTypeFilter" onchange="filterTransactions()" style="padding:10px 12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:8px;color:var(--text-primary);font-size:13px;"><option value="all">'+t('allTypes')+'</option><option value="income">'+t('income')+'</option><option value="expense">'+t('expense')+'</option></select>';
  var catSet={};transactions.forEach(function(tx){catSet[tx.category]=true;});
  h+='<select id="txCatFilter" onchange="filterTransactions()" style="padding:10px 12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:8px;color:var(--text-primary);font-size:13px;"><option value="all">'+t('allCategories')+'</option>';
  Object.keys(catSet).forEach(function(c){h+='<option value="'+c+'">'+c+'</option>';});
  h+='</select></div><div id="txList" class="glass" style="border-radius:16px;padding:8px;">'+renderTxList(transactions)+'</div></div>';return h;
}
function renderTxList(list){
  if(list.length===0)return '<div style="padding:40px;text-align:center;color:var(--text-secondary);"><i class="fa-solid fa-inbox" style="font-size:32px;margin-bottom:12px;display:block;opacity:.4;"></i>'+t('noTx')+'</div>';
  var sorted=list.slice().sort(function(a,b){return new Date(b.date)-new Date(a.date)}),h='';
  for(var i=0;i<sorted.length;i++){var tx=sorted[i];h+='<div class="tx-item"><div class="tx-icon" style="background:'+tx.color+'22;color:'+tx.color+';"><i class="fa-solid '+tx.icon+'"></i></div><div style="flex:1;min-width:0;"><div style="font-size:14px;font-weight:500;">'+tx.desc+'</div><div style="font-size:12px;color:var(--text-secondary);">'+tx.category+' &middot; '+formatDate(tx.date)+'</div></div><div style="text-align:right;"><div style="font-size:14px;font-weight:600;color:'+(tx.type==='income'?'var(--income)':'var(--expense)')+';">'+(tx.type==='income'?'+':'\u2212')+formatRupiah(tx.amount)+'</div><span class="tag '+(tx.type==='income'?'tag-income':'tag-expense')+'" style="font-size:10px;">'+(tx.type==='income'?t('in'):t('out'))+'</span></div><button onclick="deleteTransaction('+tx.id+')" style="background:none;border:none;color:var(--text-secondary);cursor:pointer;padding:8px;border-radius:8px;transition:all .2s;" onmouseover="this.style.color=\'var(--danger)\'" onmouseout="this.style.color=\'var(--text-secondary)\'"><i class="fa-solid fa-trash-can" style="font-size:13px;"></i></button></div>';}
  return h;
}
function filterTransactions(){
  var q=(document.getElementById('txSearch')?document.getElementById('txSearch').value:'').toLowerCase(),type=document.getElementById('txTypeFilter')?document.getElementById('txTypeFilter').value:'all',cat=document.getElementById('txCatFilter')?document.getElementById('txCatFilter').value:'all';
  var f=transactions;if(q)f=f.filter(function(tx){return tx.desc.toLowerCase().indexOf(q)!==-1||tx.category.toLowerCase().indexOf(q)!==-1;});if(type!=='all')f=f.filter(function(tx){return tx.type===type;});if(cat!=='all')f=f.filter(function(tx){return tx.category===cat;});
  document.getElementById('txList').innerHTML=renderTxList(f);
}
function deleteTransaction(id){transactions=transactions.filter(function(tx){return tx.id!==id});filterTransactions();showToast(t('txDeleted'),'info');}

function openAddTxModal(){
  openModal('<h3 style="font-size:20px;font-weight:700;margin-bottom:20px;">'+t('addTransaction')+'</h3><form onsubmit="addTransaction(event)"><div style="display:flex;gap:12px;margin-bottom:16px;"><label style="flex:1;display:flex;align-items:center;justify-content:center;gap:8px;padding:12px;border-radius:10px;cursor:pointer;border:2px solid var(--accent);background:var(--accent-dim);"><input type="radio" name="txType" value="expense" checked style="accent-color:var(--accent);"><span style="font-size:14px;font-weight:500;">'+t('expense')+'</span></label><label style="flex:1;display:flex;align-items:center;justify-content:center;gap:8px;padding:12px;border-radius:10px;cursor:pointer;border:2px solid var(--border);"><input type="radio" name="txType" value="income" style="accent-color:var(--accent);"><span style="font-size:14px;font-weight:500;">'+t('income')+'</span></label></div><div style="margin-bottom:16px;"><label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:6px;">'+t('category')+'</label><select id="newTxCat" style="width:100%;padding:12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:10px;color:var(--text-primary);font-size:14px;"><option value="Makanan">Makanan</option><option value="Transportasi">Transportasi</option><option value="Belanja">Belanja</option><option value="Tagihan">Tagihan</option><option value="Hiburan">Hiburan</option><option value="Kesehatan">Kesehatan</option><option value="Pendidikan">Pendidikan</option><option value="Gaji">Gaji</option><option value="Freelance">Freelance</option><option value="Investasi">Investasi</option></select></div><div style="margin-bottom:16px;"><label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:6px;">'+t('desc')+'</label><input type="text" id="newTxDesc" placeholder="'+t('desc')+'" style="width:100%;padding:12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:10px;color:var(--text-primary);font-size:14px;" required></div><div style="margin-bottom:16px;"><label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:6px;">'+t('amount')+'</label><input type="number" id="newTxAmount" min="1000" step="1000" placeholder="50000" style="width:100%;padding:12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:10px;color:var(--text-primary);font-size:14px;" required></div><div style="margin-bottom:20px;"><label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:6px;">'+t('date')+'</label><input type="date" id="newTxDate" value="'+new Date().toISOString().split('T')[0]+'" style="width:100%;padding:12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:10px;color:var(--text-primary);font-size:14px;" required></div><div style="display:flex;gap:12px;"><button type="button" onclick="closeModal()" style="flex:1;padding:12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:10px;color:var(--text-secondary);cursor:pointer;font-size:14px;">'+t('cancel')+'</button><button type="submit" class="btn-primary" style="flex:1;">'+t('save')+'</button></div></form>');
}
function addTransaction(e){
  e.preventDefault();var type=document.querySelector('input[name="txType"]:checked').value,cat=document.getElementById('newTxCat').value,desc=document.getElementById('newTxDesc').value,amount=parseInt(document.getElementById('newTxAmount').value),date=document.getElementById('newTxDate').value;
  var catMap={'Makanan':{icon:'fa-utensils',color:'#ff7b8a'},'Transportasi':{icon:'fa-car',color:'#ffb347'},'Belanja':{icon:'fa-bag-shopping',color:'#e056a0'},'Tagihan':{icon:'fa-file-invoice',color:'#a78bfa'},'Hiburan':{icon:'fa-film',color:'#fb923c'},'Kesehatan':{icon:'fa-heart-pulse',color:'#f87171'},'Pendidikan':{icon:'fa-graduation-cap',color:'#818cf8'},'Gaji':{icon:'fa-briefcase',color:'#00e6b8'},'Freelance':{icon:'fa-laptop-code',color:'#60a5fa'},'Investasi':{icon:'fa-chart-line',color:'#34d399'}};
  var cm=catMap[cat]||{icon:'fa-circle',color:'#7a8ba3'};transactions.push({id:Date.now(),type:type,category:cat,desc:desc,amount:amount,date:date,icon:cm.icon,color:cm.color});closeModal();navigate('transaksi');showToast(t('txAdded'));
}

/* ========== AKUN ========== */
function renderAkun(){
  var tb=accounts.reduce(function(s,a){return s+a.balance},0);
  var h='<div class="page-enter"><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:28px;flex-wrap:wrap;gap:12px;"><div><h2 style="font-size:26px;font-weight:700;">'+t('financialAccounts')+'</h2><p style="color:var(--text-secondary);font-size:14px;margin-top:4px;">'+t('manageAccounts')+'</p></div>';
  h+='<button onclick="openAddAccountModal()" style="padding:10px 20px;background:var(--accent);color:#070b14;border:none;border-radius:10px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:8px;font-size:14px;"><i class="fa-solid fa-plus"></i> '+t('addAccount')+'</button></div>';
  h+='<div class="tilt-card glass" style="border-radius:16px;padding:28px;margin-bottom:24px;background:linear-gradient(135deg,rgba(0,230,184,.08),var(--bg-card));position:relative;overflow:hidden;"><div class="tilt-glare"></div><div style="position:absolute;top:-40px;right:-40px;width:150px;height:150px;border-radius:50%;background:var(--accent);opacity:.04;"></div><div style="font-size:14px;color:var(--text-secondary);margin-bottom:6px;">'+t('totalAllBalance')+'</div><div style="font-size:32px;font-weight:700;color:var(--accent);">'+formatRupiah(tb)+'</div><div style="margin-top:12px;font-size:13px;color:var(--text-secondary);">'+accounts.length+' '+t('registered')+'</div></div>';
  h+='<div class="grid-auto-280">';
  for(var i=0;i<accounts.length;i++){var a=accounts[i];h+='<div class="tilt-card glass" style="border-radius:16px;padding:24px;position:relative;overflow:hidden;"><div class="tilt-glare"></div><div style="position:absolute;top:-20px;right:-20px;width:80px;height:80px;border-radius:50%;background:'+a.color+';opacity:.06;"></div><div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;"><div style="width:50px;height:50px;border-radius:14px;background:'+a.color+'22;display:flex;align-items:center;justify-content:center;font-size:20px;color:'+a.color+';"><i class="fa-solid '+a.icon+'"></i></div><div><div style="font-weight:600;font-size:16px;">'+a.name+'</div><span class="tag" style="background:rgba(122,139,167,.15);color:var(--text-secondary);margin-top:2px;">'+a.type+'</span></div></div><div style="font-size:22px;font-weight:700;">'+formatRupiah(a.balance)+'</div></div>';}
  h+='</div></div>';return h;
}
function openAddAccountModal(){
  openModal('<h3 style="font-size:20px;font-weight:700;margin-bottom:20px;">'+t('addAccount')+'</h3><form onsubmit="addAccount(event)"><div style="margin-bottom:16px;"><label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:6px;">'+t('accountName')+'</label><input type="text" id="newAccName" placeholder="'+t('accountName')+'" style="width:100%;padding:12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:10px;color:var(--text-primary);font-size:14px;" required></div><div style="margin-bottom:16px;"><label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:6px;">'+t('accountType')+'</label><select id="newAccType" style="width:100%;padding:12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:10px;color:var(--text-primary);font-size:14px;"><option value="Bank">Bank</option><option value="E-Wallet">E-Wallet</option><option value="Tunai">Tunai</option></select></div><div style="margin-bottom:16px;"><label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:6px;">'+t('initialBalance')+'</label><input type="number" id="newAccBal" min="0" step="100000" placeholder="5000000" style="width:100%;padding:12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:10px;color:var(--text-primary);font-size:14px;" required></div><div style="display:flex;gap:12px;"><button type="button" onclick="closeModal()" style="flex:1;padding:12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:10px;color:var(--text-secondary);cursor:pointer;font-size:14px;">'+t('cancel')+'</button><button type="submit" class="btn-primary" style="flex:1;">'+t('save')+'</button></div></form>');
}
function addAccount(e){
  e.preventDefault();var name=document.getElementById('newAccName').value,type=document.getElementById('newAccType').value,balance=parseInt(document.getElementById('newAccBal').value);
  var tm={'Bank':{icon:'fa-building-columns',color:'#00e6b8'},'E-Wallet':{icon:'fa-wallet',color:'#60a5fa'},'Tunai':{icon:'fa-money-bill-wave',color:'#ffb347'}};
  accounts.push({id:Date.now(),name:name,type:type,balance:balance,icon:tm[type].icon,color:tm[type].color});closeModal();navigate('akun');showToast(t('accountAdded'));
}

/* ========== PENGATURAN ========== */
function renderPengaturan(){
  var ini=state.user.name.split(' ').map(function(w){return w[0]}).join('').substring(0,2);
  var h='<div class="page-enter"><h2 style="font-size:26px;font-weight:700;margin-bottom:6px;">'+t('settings')+'</h2><p style="color:var(--text-secondary);font-size:14px;margin-bottom:28px;">'+t('preferences')+'</p>';
  
  // Profile
  h+='<div class="glass" style="border-radius:16px;padding:28px;margin-bottom:20px;"><h3 style="font-size:18px;font-weight:600;margin-bottom:20px;display:flex;align-items:center;gap:10px;"><i class="fa-solid fa-user-pen" style="color:var(--accent);"></i> '+t('profile')+'</h3><div style="display:flex;align-items:center;gap:20px;margin-bottom:24px;flex-wrap:wrap;"><div style="width:72px;height:72px;border-radius:50%;background:linear-gradient(135deg,var(--accent),#00b894);display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:700;color:#070b14;">'+ini+'</div><div><div style="font-size:18px;font-weight:600;">'+state.user.name+'</div><div style="font-size:13px;color:var(--text-secondary);">'+state.user.email+'</div></div></div>';
  h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;"><div><label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:6px;">'+t('fullName')+'</label><input type="text" id="settingName" value="'+state.user.name+'" style="width:100%;padding:12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:10px;color:var(--text-primary);font-size:14px;outline:none;" onfocus="this.style.borderColor=\'var(--accent)\'" onblur="this.style.borderColor=\'var(--border)\'"></div><div><label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:6px;">'+t('email')+'</label><input type="email" id="settingEmail" value="'+state.user.email+'" style="width:100%;padding:12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:10px;color:var(--text-primary);font-size:14px;outline:none;" onfocus="this.style.borderColor=\'var(--accent)\'" onblur="this.style.borderColor=\'var(--border)\'"></div></div><button onclick="saveProfile()" style="margin-top:16px;padding:10px 24px;background:var(--accent);color:#070b14;border:none;border-radius:10px;font-weight:600;cursor:pointer;font-size:14px;">'+t('saveChanges')+'</button></div>';

  // Security
  h+='<div class="glass" style="border-radius:16px;padding:28px;margin-bottom:20px;"><h3 style="font-size:18px;font-weight:600;margin-bottom:20px;display:flex;align-items:center;gap:10px;"><i class="fa-solid fa-shield-halved" style="color:var(--accent);"></i> '+t('security')+'</h3>';
  h+='<div style="display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:1px solid var(--border);"><div><div style="font-size:14px;font-weight:500;">'+t('changePassword')+'</div><div style="font-size:12px;color:var(--text-secondary);">'+t('lastChanged')+'</div></div><button onclick="showChangePasswordModal()" style="padding:8px 16px;background:var(--accent-dim);color:var(--accent);border:1px solid rgba(0,230,184,.3);border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;">'+t('change')+'</button></div>';
  h+='<div style="display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:1px solid var(--border);"><div><div style="font-size:14px;font-weight:500;">'+t('twoFactor')+'</div><div style="font-size:12px;color:var(--text-secondary);">'+t('twoFactorDesc')+'</div></div><div class="toggle" onclick="this.classList.toggle(\'active\');showToast(\''+t('settingUpdated')+'\')"></div></div>';
  h+='<div style="display:flex;justify-content:space-between;align-items:center;padding:14px 0;"><div><div style="font-size:14px;font-weight:500;">'+t('activeSessions')+'</div><div style="font-size:12px;color:var(--text-secondary);">'+t('manageDevices')+'</div></div><button onclick="showToast(\''+t('allSessionsDeleted')+'\',\'info\')" style="padding:8px 16px;background:rgba(255,92,114,.1);color:var(--danger);border:1px solid rgba(255,92,114,.2);border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;">'+t('deleteAllSessions')+'</button></div></div>';

  // Preferences
  h+='<div class="glass" style="border-radius:16px;padding:28px;margin-bottom:20px;"><h3 style="font-size:18px;font-weight:600;margin-bottom:20px;display:flex;align-items:center;gap:10px;"><i class="fa-solid fa-sliders" style="color:var(--accent);"></i> '+t('preferences')+'</h3>';
  var prefs=[{t:'txNotifications',d:'txNotifDesc',a:true},{t:'budgetAlerts',d:'budgetAlertDesc',a:true},{t:'weeklyReport',d:'weeklyReportDesc',a:false},{t:'darkMode',d:'darkModeDesc',a:currentTheme==='dark'}];
  for(var i=0;i<prefs.length;i++){var p=prefs[i];h+='<div style="display:flex;justify-content:space-between;align-items:center;'+(i<prefs.length-1?'margin-bottom:20px;':'')+'"><div><div style="font-size:14px;font-weight:500;">'+t(p.t)+'</div><div style="font-size:12px;color:var(--text-secondary);">'+t(p.d)+'</div></div><div class="toggle'+(p.a?' active':'')+'" onclick="this.classList.toggle(\'active\');showToast(\''+t('prefUpdated')+'\')"></div></div>';}
  h+='</div>';

  // Currency & Language
  h+='<div class="glass" style="border-radius:16px;padding:28px;margin-bottom:20px;"><h3 style="font-size:18px;font-weight:600;margin-bottom:20px;display:flex;align-items:center;gap:10px;"><i class="fa-solid fa-globe" style="color:var(--accent);"></i> '+t('currencyLang')+'</h3><div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;"><div><label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:6px;">'+t('currency')+'</label><select style="width:100%;padding:12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:10px;color:var(--text-primary);font-size:14px;"><option>IDR - Rupiah Indonesia</option><option>USD - Dolar AS</option><option>EUR - Euro</option></select></div><div><label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:6px;">'+t('language')+'</label><select onchange="currentLang=this.value;applyLang()" style="width:100%;padding:12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:10px;color:var(--text-primary);font-size:14px;"><option value="id"'+(currentLang==='id'?' selected':'')+'>Bahasa Indonesia</option><option value="en"'+(currentLang==='en'?' selected':'')+'>English</option></select></div></div></div>';

  // Danger Zone
  h+='<div style="border:1px solid rgba(255,92,114,.3);border-radius:16px;padding:28px;background:rgba(255,92,114,.03);"><h3 style="font-size:18px;font-weight:600;margin-bottom:12px;color:var(--danger);display:flex;align-items:center;gap:10px;"><i class="fa-solid fa-triangle-exclamation"></i> '+t('dangerZone')+'</h3><p style="font-size:13px;color:var(--text-secondary);margin-bottom:16px;">'+t('dangerDesc')+'</p>';
  h+='<div style="display:flex;gap:12px;flex-wrap:wrap;"><button onclick="showToast(\''+t('dataReset')+'\',\'error\')" style="padding:10px 20px;background:rgba(255,92,114,.15);color:var(--danger);border:1px solid rgba(255,92,114,.3);border-radius:10px;cursor:pointer;font-weight:600;font-size:14px;">'+t('resetData')+'</button><button onclick="showDeleteAccountModal()" style="padding:10px 20px;background:rgba(255,92,114,.08);color:var(--danger);border:1px solid rgba(255,92,114,.15);border-radius:10px;cursor:pointer;font-weight:600;font-size:14px;">'+t('deleteAccount')+'</button></div></div>';
  h+='</div>';return h;
}

function saveProfile(){var n=document.getElementById('settingName').value,e=document.getElementById('settingEmail').value;if(n)state.user.name=n;if(e)state.user.email=e;showToast(t('profileUpdated'));}

function showChangePasswordModal(){
  openModal('<h3 style="font-size:20px;font-weight:700;margin-bottom:20px;">'+t('changePassword')+'</h3><form onsubmit="handleChangePassword(event)"><div class="input-group"><input type="password" placeholder="'+t('currentPassword')+'" id="currentPw" required><i class="fa-solid fa-lock icon-left"></i><i class="fa-solid fa-eye toggle-pw" onclick="togglePw(\'currentPw\',this)"></i></div><div class="input-group"><input type="password" placeholder="'+t('newPasswordPlaceholder')+'" id="newPw" required minlength="6" oninput="updatePwStrength(this.value,\'chgPwStr\',\'chgPwCriteria\')"><i class="fa-solid fa-key icon-left"></i><i class="fa-solid fa-eye toggle-pw" onclick="togglePw(\'newPw\',this)"></i></div><div id="chgPwStr" style="display:none;"><div class="pw-strength"><div class="pw-strength-fill" style="width:0%;background:var(--danger);"></div></div><div id="chgPwCriteria" class="pw-criteria"></div></div><div class="input-group"><input type="password" placeholder="'+t('confirmNewPwPlaceholder')+'" id="confirmNewPw" required><i class="fa-solid fa-shield-halved icon-left"></i><i class="fa-solid fa-eye toggle-pw" onclick="togglePw(\'confirmNewPw\',this)"></i></div><div style="display:flex;gap:12px;"><button type="button" onclick="closeModal()" style="flex:1;padding:12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:10px;color:var(--text-secondary);cursor:pointer;font-size:14px;">'+t('cancel')+'</button><button type="submit" class="btn-primary" style="flex:1;">'+t('save')+'</button></div></form>');
}
function handleChangePassword(e){
  e.preventDefault();var cur=document.getElementById('currentPw').value,nw=document.getElementById('newPw').value,cf=document.getElementById('confirmNewPw').value;
  if(!cur||!nw||!cf){showToast(t('fillAll'),'error');return;}
  if(nw.length<6){showToast(t('pwMin6'),'error');return;}
  if(nw!==cf){showToast(t('pwNotMatch'),'error');return;}
  closeModal();showToast(t('passwordChanged'));
}

function showDeleteAccountModal(){
  openModal('<div style="text-align:center;"><div style="width:64px;height:64px;border-radius:50%;background:rgba(255,92,114,.12);display:flex;align-items:center;justify-content:center;margin:0 auto 16px;"><i class="fa-solid fa-triangle-exclamation" style="font-size:28px;color:var(--danger);"></i></div><h3 style="font-size:20px;font-weight:700;margin-bottom:8px;color:var(--danger);">'+t('deleteConfirm')+'</h3><p style="color:var(--text-secondary);font-size:14px;margin-bottom:20px;">'+t('deleteWarning')+'</p><div class="input-group" style="text-align:left;"><input type="password" placeholder="'+t('enterPwConfirm')+'" id="deleteAccPw" required><i class="fa-solid fa-lock icon-left"></i></div><div style="display:flex;gap:12px;"><button onclick="closeModal()" style="flex:1;padding:12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:10px;color:var(--text-secondary);cursor:pointer;font-size:14px;">'+t('cancel')+'</button><button onclick="handleDeleteAccount()" style="flex:1;padding:12px;background:var(--danger);color:white;border:none;border-radius:10px;font-weight:600;cursor:pointer;font-size:14px;">'+t('deleteAccount')+'</button></div></div>');
}
function handleDeleteAccount(){
  var pw=document.getElementById('deleteAccPw');if(!pw||!pw.value){showToast(t('fillAll'),'error');return;}
  closeModal();handleLogout();showToast(t('accountDeleted'),'error');
}

/* ========== HELP ========== */
function renderHelp(){
  var faqs=[
    {q:currentLang==='id'?'Bagaimana cara menambahkan transaksi?':'How to add a transaction?',a:currentLang==='id'?'Klik tombol "Tambah Transaksi" di halaman Transaksi, pilih tipe, isi kategori, deskripsi, jumlah, dan tanggal, lalu klik Simpan.':'Click "Add Transaction" on the Transactions page, select type, fill category, description, amount, and date, then click Save.'},
    {q:currentLang==='id'?'Bagaimana cara mengatur anggaran bulanan?':'How to set a monthly budget?',a:currentLang==='id'?'Buka halaman Anggaran, klik "Tambah Anggaran", pilih kategori dan tetapkan batas anggaran. Anda bisa memantau penggunaan secara real-time melalui progress bar.':'Open the Budget page, click "Add Budget", select category and set the budget limit. You can monitor usage in real-time via the progress bar.'},
    {q:currentLang==='id'?'Apakah data saya aman?':'Is my data safe?',a:currentLang==='id'?'Ya, semua data disimpan secara lokal di browser Anda. Tidak ada data yang dikirim ke server pihak ketiga.':'Yes, all data is stored locally in your browser. No data is sent to third-party servers.'},
    {q:currentLang==='id'?'Bagaimana cara mengubah kata sandi?':'How to change my password?',a:currentLang==='id'?'Buka Pengaturan > Keamanan > klik "Ubah" pada bagian Kata Sandi. Masukkan kata sandi saat ini dan kata sandi baru Anda.':'Go to Settings > Security > click "Change" in the Password section. Enter your current password and new password.'},
    {q:currentLang==='id'?'Bagaimana jika saya lupa kata sandi?':'What if I forget my password?',a:currentLang==='id'?'Klik "Lupa sandi?" di halaman masuk. Masukkan email terdaftar, verifikasi kode OTP, lalu buat kata sandi baru.':'Click "Forgot password?" on the login page. Enter registered email, verify OTP code, then create a new password.'},
    {q:currentLang==='id'?'Bisakah saya menghapus transaksi?':'Can I delete a transaction?',a:currentLang==='id'?'Ya, setiap transaksi memiliki tombol hapus (ikon tempat sampah) di sebelah kanan.':'Yes, each transaction has a delete button (trash icon) on the right side.'},
    {q:currentLang==='id'?'Apakah FinNice gratis?':'Is FinNice free?',a:currentLang==='id'?'Ya, FinNice sepenuhnya gratis digunakan untuk mengelola keuangan pribadi Anda.':'Yes, FinNice is completely free to use for managing your personal finances.'}
  ];
  var guides=[{t:currentLang==='id'?'Memulai dengan FinNice':'Getting Started',d:currentLang==='id'?'Panduan lengkap untuk pengguna baru':'Complete guide for new users',i:'fa-rocket',c:'#00e6b8'},{t:currentLang==='id'?'Mengelola Anggaran':'Managing Budget',d:currentLang==='id'?'Tips mengatur anggaran bulanan yang efektif':'Tips for effective monthly budgeting',i:'fa-wallet',c:'#ffb347'},{t:currentLang==='id'?'Memahami Grafik':'Understanding Charts',d:currentLang==='id'?'Cara membaca dan memanfaatkan visualisasi data':'How to read and utilize data visualization',i:'fa-chart-pie',c:'#60a5fa'},{t:currentLang==='id'?'Tips Hemat':'Saving Tips',d:currentLang==='id'?'Strategi menghemat pengeluaran sehari-hari':'Strategies for daily expense saving',i:'fa-piggy-bank',c:'#e056a0'}];
  var h='<div class="page-enter"><h2 style="font-size:26px;font-weight:700;margin-bottom:6px;">'+t('helpTitle')+'</h2><p style="color:var(--text-secondary);font-size:14px;margin-bottom:28px;">'+t('helpSubtitle')+'</p>';
  h+='<div style="position:relative;margin-bottom:28px;"><i class="fa-solid fa-magnifying-glass" style="position:absolute;left:16px;top:50%;transform:translateY(-50%);color:var(--text-secondary);"></i><input type="text" placeholder="'+t('searchHelp')+'" style="width:100%;padding:16px 16px 16px 48px;background:var(--bg-card);border:1px solid var(--border);border-radius:14px;color:var(--text-primary);font-size:15px;outline:none;" onfocus="this.style.borderColor=\'var(--accent)\'" onblur="this.style.borderColor=\'var(--border)\'"></div>';
  h+='<h3 style="font-size:18px;font-weight:600;margin-bottom:16px;">'+t('quickGuides')+'</h3><div class="grid-auto-220" style="margin-bottom:32px;">';
  for(var i=0;i<guides.length;i++){var g=guides[i];h+='<div class="tilt-card glass" style="border-radius:14px;padding:20px;cursor:pointer;" onmouseover="this.style.borderColor=\'var(--accent)\'" onmouseout="this.style.borderColor=\'var(--border)\'"><div class="tilt-glare"></div><div style="width:44px;height:44px;border-radius:12px;background:'+g.c+'22;display:flex;align-items:center;justify-content:center;margin-bottom:14px;"><i class="fa-solid '+g.i+'" style="color:'+g.c+';font-size:18px;"></i></div><div style="font-size:15px;font-weight:600;margin-bottom:4px;">'+g.t+'</div><div style="font-size:12px;color:var(--text-secondary);">'+g.d+'</div></div>';}
  h+='</div><h3 style="font-size:18px;font-weight:600;margin-bottom:16px;">'+t('faq')+'</h3>';
  for(var j=0;j<faqs.length;j++){var f=faqs[j];h+='<div class="accordion-item"><div class="accordion-header" onclick="toggleAccordion(this)"><span style="font-size:14px;font-weight:500;">'+f.q+'</span><i class="fa-solid fa-chevron-down accordion-chevron" style="font-size:12px;color:var(--text-secondary);"></i></div><div class="accordion-body"><p style="font-size:13px;color:var(--text-secondary);line-height:1.7;">'+f.a+'</p></div></div>';}
  h+='<div class="glass" style="border-radius:16px;padding:28px;margin-top:32px;"><h3 style="font-size:18px;font-weight:600;margin-bottom:6px;display:flex;align-items:center;gap:10px;"><i class="fa-solid fa-headset" style="color:var(--accent);"></i> '+t('contactUs')+'</h3><p style="font-size:13px;color:var(--text-secondary);margin-bottom:20px;">'+t('contactDesc')+'</p><div style="margin-bottom:16px;"><label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:6px;">'+t('subject')+'</label><input type="text" id="helpSubject" placeholder="'+t('subject')+'" style="width:100%;padding:12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:10px;color:var(--text-primary);font-size:14px;outline:none;" onfocus="this.style.borderColor=\'var(--accent)\'" onblur="this.style.borderColor=\'var(--border)\'"></div><div style="margin-bottom:16px;"><label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:6px;">'+t('message')+'</label><textarea id="helpMessage" rows="4" placeholder="'+t('message')+'" style="width:100%;padding:12px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:10px;color:var(--text-primary);font-size:14px;outline:none;resize:vertical;font-family:inherit;" onfocus="this.style.borderColor=\'var(--accent)\'" onblur="this.style.borderColor=\'var(--border)\'"></textarea></div><button onclick="sendHelpMessage()" style="padding:10px 24px;background:var(--accent);color:#070b14;border:none;border-radius:10px;font-weight:600;cursor:pointer;font-size:14px;">'+t('sendMessage')+'</button></div></div>';
  return h;
}
function toggleAccordion(el){var item=el.parentElement,wasOpen=item.classList.contains('open');document.querySelectorAll('.accordion-item').forEach(function(i){i.classList.remove('open')});if(!wasOpen)item.classList.add('open');}
function sendHelpMessage(){var s=document.getElementById('helpSubject').value,m=document.getElementById('helpMessage').value;if(!s||!m){showToast(t('fillAll'),'error');return;}showToast(t('messageSent'));document.getElementById('helpSubject').value='';document.getElementById('helpMessage').value='';}

/* ========== PARALLAX ========== */
document.addEventListener('mousemove',function(e){var shapes=document.querySelectorAll('.shape'),mx=(e.clientX/window.innerWidth-.5)*2,my=(e.clientY/window.innerHeight-.5)*2;shapes.forEach(function(s,i){var d=(i+1)*8;s.style.marginLeft=(mx*d)+'px';s.style.marginTop=(my*d)+'px';});});

function checkMobile(){var t=document.getElementById('mobileToggle');if(window.innerWidth<=768)t.style.display='flex';else{t.style.display='none';closeSidebar();}}
window.addEventListener('resize',checkMobile);
document.addEventListener('DOMContentLoaded',function(){checkMobile();applyLang();});
