// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];
const DEPO_ANAHTARI = "basvuracaklarim";

function listeyiOku() {
  try {
    const kayit = localStorage.getItem(DEPO_ANAHTARI);
    const dizi = kayit ? JSON.parse(kayit) : [];
    return Array.isArray(dizi) ? dizi : [];
  } catch {
    return [];
  }
}

let basvuracaklarim = listeyiOku();

function listeyiKaydet() {
  localStorage.setItem(DEPO_ANAHTARI, JSON.stringify(basvuracaklarim));
  sayaciGuncelle();
}

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `(Başvuracaklarım: ${basvuracaklarim.length})`;
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  const listedeMi = basvuracaklarim.includes(ilan.id);
  dugme.textContent = listedeMi ? "Listemden çıkar" : "Listeme ekle";

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    if (!yanit.ok) {
      throw new Error("HTTP " + yanit.status);
    }

    ilanlar = await yanit.json();

    suz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}
function suz() {
  const seciliAlan = $("#alan").value;
  const arananMetin = $("#arama").value.trim().toLocaleLowerCase("tr");

  const suzulenler = ilanlar.filter((ilan) => {
    const alanUygun = seciliAlan === "" || ilan.alan === seciliAlan;
    const metinUygun =
      arananMetin === "" ||
      ilan.pozisyon.toLocaleLowerCase("tr").includes(arananMetin) ||
      ilan.firma.toLocaleLowerCase("tr").includes(arananMetin);
    return alanUygun && metinUygun;
  });

  ciz(suzulenler);
}

$("#alan").addEventListener("change", suz);
$("#arama").addEventListener("input", suz);
$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest("button.basvur");
  if (!dugme) return;

  const kartOgesi = dugme.closest("li.kart");
  const id = Number(kartOgesi.dataset.id);

  if (basvuracaklarim.includes(id)) {
    basvuracaklarim = basvuracaklarim.filter((item) => item !== id);
  } else {
    basvuracaklarim.push(id);
  }

  listeyiKaydet();
  suz();
});

sayaciGuncelle();
baslat();
