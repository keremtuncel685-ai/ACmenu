/*
  Menü bilgilerini buraya ekle.
  Alanlar:
  Şarap: name, type (Kırmızı/Beyaz/Rose/Köpüklü), producer, region, grapes (dizi), description.
  Yemek: name, category, ingredients, description.
  Bilinmeyen üzüm veya içerik bilgilerini tahmin etme; boş dizi veya boş metin bırak.
*/
window.MENU_DATA = {
  wines: [
    // Üzüm çeşitleri, şarap menüsünde yıldızlı olarak verilen bilgilerden aktarılmıştır.
    { name: "Montelvini Prosecco", type: "Köpüklü", producer: "Montelvini", region: "", grapes: [], serving: "Kadehte ve şişede" },
    { name: "Ruffino Prosecco", type: "Köpüklü", producer: "Ruffino", region: "", grapes: [] },
    { name: "Moët & Chandon Impérial Brut", type: "Şampanya", producer: "Moët & Chandon", region: "", grapes: [] },
    { name: "Moët & Chandon Imperial Ice Rosé", type: "Şampanya", producer: "Moët & Chandon", region: "", grapes: [] },
    { name: "Dom Pérignon Vintage 2013", type: "Şampanya", producer: "Dom Pérignon", region: "", grapes: [] },
    { name: "Dom Pérignon Rosé 2008", type: "Şampanya", producer: "Dom Pérignon", region: "", grapes: [] },

    { name: "Barbare Sauvignon Blanc", type: "Beyaz", producer: "Barbare", region: "Tekirdağ", grapes: ["Sauvignon Blanc"], serving: "Kadehte" },
    { name: "Kınalı Yapıncak", type: "Beyaz", producer: "Suvla", region: "Çanakkale", grapes: ["Kınalı Yapıncak"] },
    { name: "Suvla Kilitbahir", type: "Beyaz", producer: "Suvla", region: "Çanakkale", grapes: ["Narince", "Emir", "Kınalı Yapıncak"], serving: "Kadehte" },
    { name: "Suvla Reserve", type: "Beyaz", producer: "Suvla", region: "Çanakkale", grapes: ["Roussanne", "Marsanne"] },
    { name: "Corvus Blend Bianco", type: "Beyaz", producer: "Corvus", region: "Bozcaada", grapes: ["Çavuş", "Chardonnay"] },
    { name: "Chamlija Albariño", type: "Beyaz", producer: "Chamlija", region: "Kırklareli", grapes: ["Albariño"] },
    { name: "Chamlija Riesling", type: "Beyaz", producer: "Chamlija", region: "Kırklareli", grapes: ["Riesling"] },
    { name: "Chamlija Quartz Fumé", type: "Beyaz", producer: "Chamlija", region: "Kırklareli", grapes: ["Sauvignon Blanc"] },
    { name: "Chamlija Felix Culpa", type: "Beyaz", producer: "Chamlija", region: "Kırklareli", grapes: ["Chardonnay"] },

    { name: "Suvla Kilitbahir", type: "Roze", producer: "Suvla", region: "Çanakkale", grapes: ["Merlot", "Karasakız"], serving: "Kadehte" },
    { name: "Suvla Karasakız Blush", type: "Roze", producer: "Suvla", region: "Trakya", grapes: ["Karasakız"], serving: "Kadehte" },
    { name: "Chamlija Rose de Strandja", type: "Roze", producer: "Chamlija", region: "Kırklareli", grapes: ["Papaskarası"] },
    { name: "Corvus Rose de Grenache", type: "Roze", producer: "Corvus", region: "Bozcaada", grapes: ["Grenache"] },

    { name: "Suvla Cabernet Sauvignon Merlot", type: "Kırmızı", producer: "Suvla", region: "Çanakkale", grapes: ["Cabernet Sauvignon", "Merlot"], serving: "Kadehte" },
    { name: "Suvla Boğazkere Öküzgözü", type: "Kırmızı", producer: "Suvla", region: "Çanakkale", grapes: ["Boğazkere", "Öküzgözü"], serving: "Kadehte" },
    { name: "Suvla Kilitbahir", type: "Kırmızı", producer: "Suvla", region: "Çanakkale", grapes: ["Merlot", "Öküzgözü", "Syrah"], serving: "Kadehte" },
    { name: "Suvla SIR", type: "Kırmızı", producer: "Suvla", region: "Çanakkale", grapes: ["Syrah", "Karasakız", "Pinot Noir"] },
    { name: "Suvla SUR", type: "Kırmızı", producer: "Suvla", region: "Çanakkale", grapes: ["Merlot", "Cabernet Sauvignon", "Cabernet Franc", "Malbec", "Petit Verdot"] },
    { name: "Suvla Reserve Syrah", type: "Kırmızı", producer: "Suvla", region: "Denizli", grapes: ["Syrah"] },
    { name: "Porta Caeli Ament", type: "Kırmızı", producer: "Porta Caeli", region: "Çanakkale", grapes: ["Cabernet Sauvignon", "Cabernet Franc", "Merlot", "Petit Verdot"] },
    { name: "Chamlija Kara Sevda", type: "Kırmızı", producer: "Chamlija", region: "Kırklareli", grapes: ["Papaskarası"] },
    { name: "Chamlija Pinot Noir", type: "Kırmızı", producer: "Chamlija", region: "Kırklareli", grapes: ["Pinot Noir"] },
    { name: "Chamlija Istranca Gelini", type: "Kırmızı", producer: "Chamlija", region: "Kırklareli", grapes: ["Merlot", "Cabernet Sauvignon", "Cabernet Franc"] },
    { name: "Chamlija PaPiKa", type: "Kırmızı", producer: "Chamlija", region: "Kırklareli", grapes: ["Papaskarası", "Pinot Noir", "Kalecik Karası"] },
    { name: "Chamlija Merlot 2021", type: "Kırmızı", producer: "Chamlija", region: "Kırklareli", grapes: ["Merlot"] },
    { name: "Chamlija Nev'i Şahsına Münhasır", type: "Kırmızı", producer: "Chamlija", region: "Kırklareli", grapes: ["Merlot", "Cabernet Sauvignon", "Cabernet Franc", "Petit Verdot"] },
    { name: "Chamlija Thracian", type: "Kırmızı", producer: "Chamlija", region: "Kırklareli", grapes: ["Merlot", "Cabernet Franc", "Cabernet Sauvignon", "Petit Verdot"] },
    { name: "Chamlija Asticus Mons", type: "Kırmızı", producer: "Chamlija", region: "Kırklareli", grapes: ["Merlot"] },
    { name: "Chamlija Turandot", type: "Kırmızı", producer: "Chamlija", region: "Kırklareli", grapes: ["Cabernet Franc"] },
    { name: "Doluca Kızılcaterzi", type: "Kırmızı", producer: "Doluca", region: "Kızılcaterzi", grapes: ["Merlot", "Cabernet Sauvignon"] },
    { name: "Chateau Kalpak", type: "Kırmızı", producer: "Chateau Kalpak", region: "Tekirdağ", grapes: ["Cabernet Sauvignon", "Cabernet Franc", "Merlot", "Petit Verdot"] },
    { name: "Urla Tempus", type: "Kırmızı", producer: "Urla", region: "Urla", grapes: ["Merlot", "Syrah", "Cabernet Sauvignon", "Cabernet Franc", "Petit Verdot"] },
    { name: "Urla Vourla", type: "Kırmızı", producer: "Urla", region: "İzmir", grapes: ["Merlot", "Syrah", "Cabernet Sauvignon"] },
    { name: "7 Bilgeler Pythagoras", type: "Kırmızı", producer: "7 Bilgeler", region: "İzmir", grapes: ["Cabernet Sauvignon", "Merlot", "Cabernet Franc", "Petit Verdot"] },
    { name: "7 Bilgeler Polemos", type: "Kırmızı", producer: "7 Bilgeler", region: "İzmir", grapes: ["Cabernet Sauvignon", "Cabernet Franc", "Merlot", "Petit Verdot"] },
    { name: "Corvus Corpus", type: "Kırmızı", producer: "Corvus", region: "Bozcaada", grapes: ["Cabernet Sauvignon", "Cabernet Franc", "Merlot", "Petit Verdot"] }
  ],
  food: [
    // Örnek kayıt:
    // { name: "Yemek adı", category: "Başlangıç", ingredients: "Ana malzemeler", description: "Kısa açıklama" }
  ]
};
