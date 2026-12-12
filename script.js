//   : :    Master Data & Configuration   : :
const NOMOR_WHATSAPP="0812-3456-7890"; // format 62, tanpa 0 di depan
const DAFTAR_AGEN=[
  {nama:"Sri Mailandra",profesi:"Spesialis rumah & KPR",nomorWhatsapp:"0831-6163-0194"},
  {nama:"Santo Sabudi",profesi:"Apartemen & sewa",nomorWhatsapp:"0895-4032-77011"},
  {nama:"Ardi Prayoga",profesi:"Ruko & tanah komersial",nomorWhatsapp:"0899-9563-453"}
];
const DAFTAR_PROPERTI=[
{id:1,nama:"Rumah 2 Lantai Cluster Hijau",tipe:"Rumah",status:"Dijual",kota:"Tangerang Selatan",area:"BSD City",harga:2350000000,jumlahKamarTidur:4,jumlahKamarMandi:3,luasTanah:120,luasBangunan:150,fitur:["Carport 2 mobil","Smart home","Taman belakang","SHM"],deskripsi:"Rumah modern dalam cluster satu pintu dengan keamanan 24 jam, dekat sekolah dan pusat belanja."},
{id:2,nama:"Rumah Minimalis Strategis",tipe:"Rumah",status:"Dijual",kota:"Depok",area:"Cinere",harga:1250000000,jumlahKamarTidur:3,jumlahKamarMandi:2,luasTanah:90,luasBangunan:84,fitur:["Carport","Dapur bersih","SHM","Bebas banjir"],deskripsi:"Rumah siap huni dekat akses tol dan stasiun, lingkungan tenang dan ramah anak."},
{id:3,nama:"Apartemen Studio Dekat MRT",tipe:"Apartemen",status:"Disewa",kota:"Jakarta Selatan",area:"Lebak Bulus",harga:48000000,jumlahKamarTidur:1,jumlahKamarMandi:1,luasTanah:0,luasBangunan:28,fitur:["Furnished","Kolam renang","Gym","Akses MRT"],deskripsi:"Studio furnished lengkap, cocok untuk pekerja muda. Harga sewa per tahun."},
{id:4,nama:"Apartemen 2 Kamar View Kota",tipe:"Apartemen",status:"Dijual",kota:"Jakarta Selatan",area:"Kemang",harga:1850000000,jumlahKamarTidur:2,jumlahKamarMandi:2,luasTanah:0,luasBangunan:62,fitur:["Semi furnished","Lantai tinggi","Parkir","SHMSRS"],deskripsi:"Unit lantai tinggi dengan pemandangan kota dan fasilitas lengkap di lantai podium."},
{id:5,nama:"Ruko 3 Lantai Jalan Utama",tipe:"Ruko",status:"Dijual",kota:"Bekasi",area:"Summarecon",harga:3900000000,jumlahKamarTidur:0,jumlahKamarMandi:3,luasTanah:75,luasBangunan:210,fitur:["Jalan utama","Parkir luas","SHGB","Siap usaha"],deskripsi:"Ruko di jalan utama dengan lalu lintas ramai, cocok untuk toko, klinik, atau kantor."},
{id:6,nama:"Ruko Sewa Area Kuliner",tipe:"Ruko",status:"Disewa",kota:"Bogor",area:"Sentul",harga:120000000,jumlahKamarTidur:0,jumlahKamarMandi:2,luasTanah:60,luasBangunan:120,fitur:["Dekat wisata","2 lantai","Parkir"],deskripsi:"Ruko di kawasan kuliner ramai akhir pekan. Harga sewa per tahun."},
{id:7,nama:"Tanah Kavling Siap Bangun",tipe:"Tanah",status:"Dijual",kota:"Bogor",area:"Cibinong",harga:650000000,jumlahKamarTidur:0,jumlahKamarMandi:0,luasTanah:150,luasBangunan:0,fitur:["SHM","Jalan 6 meter","Bebas banjir"],deskripsi:"Kavling datar dengan akses jalan lebar, listrik dan air tersedia di lokasi."},
{id:8,nama:"Rumah Keluarga Besar",tipe:"Rumah",status:"Disewa",kota:"Tangerang",area:"Karawaci",harga:85000000,jumlahKamarTidur:5,jumlahKamarMandi:3,luasTanah:200,luasBangunan:220,fitur:["Kolam kecil","Garasi 3 mobil","AC semua kamar"],deskripsi:"Rumah luas untuk keluarga besar atau kantor perwakilan. Harga sewa per tahun."}
];

//   : :    DOM Element Selectors   : :
const ambilElemen=selektor=>document.querySelector(selektor);

const formPencarian=ambilElemen("#formCari");
const daftarTombolStatus=document.querySelectorAll("#statusTab button");
const filterTipe=ambilElemen("#fTipe");
const filterKota=ambilElemen("#fKota");
const filterHargaMaksimal=ambilElemen("#fHarga");
const filterKamarTidur=ambilElemen("#fKT");
const pilihanUrutan=ambilElemen("#urut");
const tombolFavorit=ambilElemen("#favBtn");
const tombolReset=ambilElemen("#reset");
const teksJumlahHasil=ambilElemen("#hitung");
const gridProperti=ambilElemen("#grid");
const bagianListing=ambilElemen("#listing");

const dialogDetail=ambilElemen("#dlg");
const fotoDetail=ambilElemen("#dFoto");
const isiDetail=ambilElemen("#dBody");

const bagianKpr=ambilElemen("#kpr");
const inputHargaKpr=ambilElemen("#kHarga");
const sliderUangMuka=ambilElemen("#kDP");
const labelUangMuka=ambilElemen("#kDPv");
const pilihanTenor=ambilElemen("#kTenor");
const sliderBunga=ambilElemen("#kBunga");
const labelBunga=ambilElemen("#kBungav");
const hasilCicilan=ambilElemen("#rCicil");
const hasilUangMuka=ambilElemen("#rDP");
const hasilPokokPinjaman=ambilElemen("#rPokok");
const hasilTotalBunga=ambilElemen("#rBunga");
const hasilTotalPembayaran=ambilElemen("#rTotal");

const kontainerAgen=ambilElemen("#agenList");
const formKontak=ambilElemen("#formKontak");
const inputNamaKontak=ambilElemen("#kNama");
const pilihanMinat=ambilElemen("#kMinat");
const inputPesanKontak=ambilElemen("#kPesan");
const pesanErrorKontak=ambilElemen("#kErr");
const tombolMenu=ambilElemen("#burger");
const menuNavigasi=ambilElemen("#nav");
const teksTahun=ambilElemen("#tahun");

//   : :    Currency Formatting & Card Theme Helpers   : :
const formatRupiah=angka=>"Rp"+angka.toLocaleString("id-ID");

const formatHargaSingkat=properti=>{
  const teksHarga=properti.harga>=1e9
    ?(properti.harga/1e9).toLocaleString("id-ID",{maximumFractionDigits:2})+" miliar"
    :Math.round(properti.harga/1e6)+" juta";
  return "Rp"+teksHarga;
};

const ikonPerTipe={Rumah:"🏡",Apartemen:"🏢",Ruko:"🏬",Tanah:"🌳"};
const kelasLatarPerTipe=tipe=>"bg-"+tipe.toLowerCase();

//   : :    Filter State & LocalStorage Persistence   : :
let statusAktif="Semua";
let hanyaFavorit=false;
let idFavorit=[];
try{idFavorit=JSON.parse(localStorage.getItem("favGriya")||"[]")}catch(error){}
const simpanFavorit=()=>{try{localStorage.setItem("favGriya",JSON.stringify(idFavorit))}catch(error){}};

//   : :    Dynamic City Dropdown Population   : :
[...new Set(DAFTAR_PROPERTI.map(properti=>properti.kota))].sort().forEach(namaKota=>{
  const opsiKota=document.createElement("option");
  opsiKota.textContent=namaKota;
  filterKota.appendChild(opsiKota);
});

//   : :    Search, Filter & Reset Event Listeners   : :
daftarTombolStatus.forEach(tombol=>tombol.onclick=()=>{
  statusAktif=tombol.dataset.v;
  daftarTombolStatus.forEach(tombolLain=>tombolLain.setAttribute("aria-pressed",tombolLain===tombol));
  tampilkanDaftarProperti();
});

[filterTipe,filterKota,filterHargaMaksimal,filterKamarTidur,pilihanUrutan].forEach(elemenFilter=>elemenFilter.onchange=tampilkanDaftarProperti);

formPencarian.onsubmit=event=>{
  event.preventDefault();
  tampilkanDaftarProperti();
  bagianListing.scrollIntoView();
};

tombolFavorit.onclick=()=>{
  hanyaFavorit=!hanyaFavorit;
  tombolFavorit.setAttribute("aria-pressed",hanyaFavorit);
  tampilkanDaftarProperti();
};

tombolReset.onclick=()=>{
  statusAktif="Semua";
  hanyaFavorit=false;
  [filterTipe,filterKota].forEach(elemenFilter=>elemenFilter.value="Semua");
  [filterHargaMaksimal,filterKamarTidur].forEach(elemenFilter=>elemenFilter.value="0");
  pilihanUrutan.value="baru";
  daftarTombolStatus.forEach((tombol,indeks)=>tombol.setAttribute("aria-pressed",indeks===0));
  tombolFavorit.setAttribute("aria-pressed",false);
  tampilkanDaftarProperti();
};

//   : :    Property Filtering, Sorting & Grid Renderer   : :
function tampilkanDaftarProperti(){
  const tipeDipilih=filterTipe.value;
  const kotaDipilih=filterKota.value;
  const hargaMaksimal=+filterHargaMaksimal.value;
  const minimumKamarTidur=+filterKamarTidur.value;
  const urutan=pilihanUrutan.value;

  const hasilFilter=DAFTAR_PROPERTI.filter(properti=>
    (statusAktif==="Semua"||properti.status===statusAktif)&&
    (tipeDipilih==="Semua"||properti.tipe===tipeDipilih)&&
    (kotaDipilih==="Semua"||properti.kota===kotaDipilih)&&
    (!hargaMaksimal||properti.harga<=hargaMaksimal)&&
    properti.jumlahKamarTidur>=minimumKamarTidur&&
    (!hanyaFavorit||idFavorit.includes(properti.id))
  );

  if(urutan==="murah")hasilFilter.sort((propertiA,propertiB)=>propertiA.harga-propertiB.harga);
  else if(urutan==="mahal")hasilFilter.sort((propertiA,propertiB)=>propertiB.harga-propertiA.harga);
  else if(urutan==="luas")hasilFilter.sort((propertiA,propertiB)=>propertiB.luasBangunan-propertiA.luasBangunan);
  else hasilFilter.sort((propertiA,propertiB)=>propertiB.id-propertiA.id);

  teksJumlahHasil.textContent=hasilFilter.length+" properti ditemukan";
  gridProperti.innerHTML="";

  if(!hasilFilter.length){
    gridProperti.innerHTML='<div class="kosong"><strong>Tidak ada properti yang cocok.</strong><br>Longgarkan filter harga atau lokasi, atau tekan Reset.</div>';
    return;
  }

  hasilFilter.forEach(properti=>{
    const kartu=document.createElement("article");
    kartu.className="kartu";
    kartu.tabIndex=0;
    const sedangFavorit=idFavorit.includes(properti.id);

    kartu.innerHTML=`<div class="foto ${kelasLatarPerTipe(properti.tipe)}"><span aria-hidden="true">${ikonPerTipe[properti.tipe]}</span><span class="tag ${properti.status==="Disewa"?"sewa":""}">${properti.status}</span><button class="hati" type="button" aria-label="${sedangFavorit?"Hapus dari":"Simpan ke"} favorit" aria-pressed="${sedangFavorit}">${sedangFavorit?"♥":"♡"}</button></div>
  <div class="isi"><div class="harga">${formatHargaSingkat(properti)} ${properti.status==="Disewa"?"<small>/ tahun</small>":""}</div><h3>${properti.nama}</h3><div class="lok">${properti.area}, ${properti.kota}</div>
  <div class="spek">${properti.jumlahKamarTidur?`<span>🛏 ${properti.jumlahKamarTidur}</span>`:""}${properti.jumlahKamarMandi?`<span>🚿 ${properti.jumlahKamarMandi}</span>`:""}${properti.luasTanah?`<span>Tanah ${properti.luasTanah} m²</span>`:""}${properti.luasBangunan?`<span>Bangunan ${properti.luasBangunan} m²</span>`:""}</div></div>`;

    const tombolHati=kartu.querySelector(".hati");
    tombolHati.onclick=event=>{
      event.stopPropagation();
      idFavorit=sedangFavorit?idFavorit.filter(idLain=>idLain!==properti.id):[...idFavorit,properti.id];
      simpanFavorit();
      tampilkanDaftarProperti();
    };
    kartu.onclick=()=>tampilkanDetailProperti(properti);
    kartu.onkeydown=event=>{if(event.key==="Enter")tampilkanDetailProperti(properti)};
    gridProperti.appendChild(kartu);
  });
}

//   : :    Property Detail Modal Controller   : :
function tampilkanDetailProperti(properti){
  fotoDetail.className="foto "+kelasLatarPerTipe(properti.tipe);
  fotoDetail.innerHTML=`<span class="dikon" aria-hidden="true">${ikonPerTipe[properti.tipe]}</span><button class="dtutup" id="dTutup" aria-label="Tutup detail">×</button>`;
  const tombolTutup=ambilElemen("#dTutup");
  tombolTutup.onclick=()=>dialogDetail.close();

  isiDetail.innerHTML=`<div class="harga">${formatHargaSingkat(properti)} ${properti.status==="Disewa"?"<small>/ tahun</small>":""}</div><h3>${properti.nama}</h3><div class="lok">${properti.area}, ${properti.kota} · ${properti.tipe} ${properti.status.toLowerCase()}</div>
 <div class="dspek"><div><b>${properti.jumlahKamarTidur||"-"}</b>Kamar tidur</div><div><b>${properti.jumlahKamarMandi||"-"}</b>Kamar mandi</div><div><b>${properti.luasTanah?properti.luasTanah+" m²":"-"}</b>Luas tanah</div><div><b>${properti.luasBangunan?properti.luasBangunan+" m²":"-"}</b>Luas bangunan</div></div>
 <p>${properti.deskripsi}</p><div class="chips">${properti.fitur.map(namaFitur=>`<span>${namaFitur}</span>`).join("")}</div>
 <div class="daksi"><button class="btn btn-b" id="dWA" type="button">Tanya via WhatsApp</button>${properti.status==="Dijual"?'<button class="btn btn-o" id="dKPR" type="button">Hitung KPR</button>':""}</div>`;

  const tombolWhatsapp=ambilElemen("#dWA");
  const pesanWhatsapp=`Halo, saya tertarik dengan "${properti.nama}" (${properti.area}, ${properti.kota}) harga ${formatHargaSingkat(properti)}. Apakah masih tersedia?`;
  tombolWhatsapp.onclick=()=>window.open(`https://wa.me/${NOMOR_WHATSAPP}?text=${encodeURIComponent(pesanWhatsapp)}`,"_blank","noopener");

  const tombolHitungKpr=ambilElemen("#dKPR");
  if(tombolHitungKpr)tombolHitungKpr.onclick=()=>{
    dialogDetail.close();
    inputHargaKpr.value=properti.harga.toLocaleString("id-ID");
    hitungSimulasiKpr();
    bagianKpr.scrollIntoView();
  };

  dialogDetail.showModal();
}
dialogDetail.onclick=event=>{if(event.target===dialogDetail)dialogDetail.close()};

//   : :    KPR Annuity Mortgage Calculator   : :
function hitungSimulasiKpr(){
  const hargaProperti=+(inputHargaKpr.value.replace(/\D/g,""))||0;
  const persenUangMuka=+sliderUangMuka.value;
  const tenorTahun=+pilihanTenor.value;
  const bungaTahunanPersen=+sliderBunga.value;

  labelUangMuka.textContent=persenUangMuka;
  labelBunga.textContent=String(bungaTahunanPersen).replace(".",",");

  const uangMuka=hargaProperti*persenUangMuka/100;
  const pokokPinjaman=hargaProperti-uangMuka;
  const bungaPerBulan=bungaTahunanPersen/100/12;
  const jumlahBulan=tenorTahun*12;
  const cicilanPerBulan=bungaPerBulan
    ?pokokPinjaman*bungaPerBulan/(1-Math.pow(1+bungaPerBulan,-jumlahBulan))
    :pokokPinjaman/jumlahBulan;

  hasilCicilan.textContent=formatRupiah(Math.round(cicilanPerBulan));
  hasilUangMuka.textContent=formatRupiah(Math.round(uangMuka));
  hasilPokokPinjaman.textContent=formatRupiah(Math.round(pokokPinjaman));
  hasilTotalBunga.textContent=formatRupiah(Math.round(cicilanPerBulan*jumlahBulan-pokokPinjaman));
  hasilTotalPembayaran.textContent=formatRupiah(Math.round(cicilanPerBulan*jumlahBulan+uangMuka));
}

inputHargaKpr.oninput=event=>{
  const angkaSaja=event.target.value.replace(/\D/g,"");
  event.target.value=angkaSaja?(+angkaSaja).toLocaleString("id-ID"):"";
  hitungSimulasiKpr();
};
[sliderUangMuka,pilihanTenor,sliderBunga].forEach(elemenKpr=>elemenKpr.oninput=hitungSimulasiKpr);

//   : :    Agent Cards Renderer   : :
DAFTAR_AGEN.forEach(agen=>{
  const kartuAgen=document.createElement("article");
  const inisial=agen.nama.split(" ").map(kata=>kata[0]).join("");
  kartuAgen.innerHTML=`<div class="avatar" aria-hidden="true">${inisial}</div><div><strong>${agen.nama}</strong><small>${agen.profesi}</small><a href="https://wa.me/${agen.nomorWhatsapp}" target="_blank" rel="noopener">Chat WhatsApp</a></div>`;
  kontainerAgen.appendChild(kartuAgen);
});

//   : :    Contact Form Validation & WhatsApp Redirect   : :
formKontak.onsubmit=event=>{
  event.preventDefault();
  const nama=inputNamaKontak.value.trim();
  const minat=pilihanMinat.value;
  const pesan=inputPesanKontak.value.trim();
  if(!nama){pesanErrorKontak.textContent="Isi nama Anda.";return}
  if(!pesan){pesanErrorKontak.textContent="Tulis anggaran atau lokasi yang dicari.";return}
  pesanErrorKontak.textContent="";
  window.open(`https://wa.me/${NOMOR_WHATSAPP}?text=${encodeURIComponent(`Halo Griya Nusantara, saya ${nama}. Saya ingin ${minat.toLowerCase()}. Detail: ${pesan}`)}`,"_blank","noopener");
};

//   : :    Mobile Navigation Toggle & Dynamic Copyright Year   : :
tombolMenu.onclick=()=>{
  const menuTerbuka=menuNavigasi.classList.toggle("on");
  tombolMenu.setAttribute("aria-expanded",menuTerbuka);
};
document.querySelectorAll("#nav a").forEach(tautan=>tautan.onclick=()=>menuNavigasi.classList.remove("on"));
teksTahun.textContent=new Date().getFullYear();

//   : :    Initial App Bootstrapping   : :
tampilkanDaftarProperti();
hitungSimulasiKpr();