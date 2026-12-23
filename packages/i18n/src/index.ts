export interface BilingualLabel {
  pt: string;
  he: string;
}

export const HEBREW_MONTHS: Record<string, BilingualLabel> = {
  Nisan: { pt: 'Nissan', he: 'נִיסָן' },
  Iyyar: { pt: 'Iyar', he: 'אִיָּר' },
  Sivan: { pt: 'Sivan', he: 'סִיוָן' },
  Tamuz: { pt: 'Tamuz', he: 'תַּמּוּז' },
  Av: { pt: 'Av', he: 'אָב' },
  Elul: { pt: 'Elul', he: 'אֱלוּל' },
  Tishrei: { pt: 'Tishrei', he: 'תִּשְׁרֵי' },
  Cheshvan: { pt: 'Cheshvan', he: 'חֶשְׁוָן' },
  Kislev: { pt: 'Kislev', he: 'כִּסְלֵו' },
  Tevet: { pt: 'Tevet', he: 'טֵבֵת' },
  "Sh'vat": { pt: 'Shvat', he: 'שְׁבָט' },
  Adar: { pt: 'Adar', he: 'אֲדָר' },
  'Adar I': { pt: 'Adar I', he: 'אֲדָר א׳' },
  'Adar II': { pt: 'Adar II', he: 'אֲדָר ב׳' },
};

export const WEEKDAYS: Record<number, BilingualLabel & { shortPt: string }> = {
  0: { pt: 'Domingo', shortPt: 'Dom', he: 'יום ראשון' },
  1: { pt: 'Segunda-feira', shortPt: 'Seg', he: 'יום שני' },
  2: { pt: 'Terça-feira', shortPt: 'Ter', he: 'יום שלישי' },
  3: { pt: 'Quarta-feira', shortPt: 'Qua', he: 'יום רביעי' },
  4: { pt: 'Quinta-feira', shortPt: 'Qui', he: 'יום חמישי' },
  5: { pt: 'Sexta-feira', shortPt: 'Sex', he: 'יום שישי' },
  6: { pt: 'Shabat', shortPt: 'Shab', he: 'שבת קודש' },
};

export const PARASHOT: Record<string, BilingualLabel> = {
  Bereshit: { pt: 'Bereshit', he: 'בְּרֵאשִׁית' },
  Noach: { pt: 'Noach', he: 'נֹחַ' },
  'Lech-Lecha': { pt: 'Lech Lechá', he: 'לֶךְ־לְךָ' },
  Vayera: { pt: 'Vayerá', he: 'וַיֵּרָא' },
  'Chayei Sara': { pt: 'Chayei Sará', he: 'חַיֵּי שָׂרָה' },
  Toldot: { pt: 'Toldot', he: 'תּוֹלְדֹת' },
  Vayetzei: { pt: 'Vayetzê', he: 'וַיֵּצֵא' },
  Vayishlach: { pt: 'Vayishlach', he: 'וַיִּשְׁלַח' },
  Vayeshev: { pt: 'Vayeshev', he: 'וַיֵּשֶׁב' },
  Miketz: { pt: 'Miketz', he: 'מִקֵּץ' },
  Vayigash: { pt: 'Vayigash', he: 'וַיִּגַּשׁ' },
  Vayechi: { pt: 'Vayechi', he: 'וַיְחִי' },
  Shemot: { pt: 'Shemot', he: 'שְׁמוֹת' },
  Vaera: { pt: 'Vaerá', he: 'וָאֵרָא' },
  Bo: { pt: 'Bo', he: 'בֹּא' },
  Beshalach: { pt: 'Beshalach', he: 'בְּשַׁלַּח' },
  Yitro: { pt: 'Yitro', he: 'יִתְרוֹ' },
  Mishpatim: { pt: 'Mishpatim', he: 'מִשְׁפָּטִים' },
  Terumah: { pt: 'Terumá', he: 'תְּרוּמָה' },
  Tetzaveh: { pt: 'Tetzavê', he: 'תְּצַוֶּה' },
  'Ki Tisa': { pt: 'Ki Tissá', he: 'כִּי תִשָּׂא' },
  Vayakhel: { pt: 'Vayakhel', he: 'וַיַּקְהֵל' },
  Pekudei: { pt: 'Pekudei', he: 'פְקוּדֵי' },
  Vayikra: { pt: 'Vayikrá', he: 'וַיִּקְרָא' },
  Tzav: { pt: 'Tzav', he: 'צַו' },
  Shmini: { pt: 'Shmini', he: 'שְּׁמִינִי' },
  Tazria: { pt: 'Tazria', he: 'תַזְרִיעַ' },
  Metzora: { pt: 'Metzorá', he: 'מְּצֹרָע' },
  'Achrei Mot': { pt: 'Acharei Mot', he: 'אַחֲרֵי מוֹת' },
  Kedoshim: { pt: 'Kedoshim', he: 'קְדֹשִׁים' },
  Emor: { pt: 'Emor', he: 'אֱמֹר' },
  Behar: { pt: 'Behar', he: 'בְּהַר' },
  Bechukotai: { pt: 'Bechukotai', he: 'בְּחֻקֹּתַי' },
  Bamidbar: { pt: 'Bamidbar', he: 'בְּמִדְבַּר' },
  Nasso: { pt: 'Nassô', he: 'נָשֹׂא' },
  "Beha'alotcha": { pt: 'Behaalotechá', he: 'בְּהַעֲלֹתְךָ' },
  "Sh'lach": { pt: 'Shelach', he: 'שְׁלַח־לְךָ' },
  Korach: { pt: 'Korach', he: 'קֹרַח' },
  Chukat: { pt: 'Chukat', he: 'חֻקַּת' },
  Balak: { pt: 'Balak', he: 'בָּלָק' },
  Pinchas: { pt: 'Pinchas', he: 'פִּינְחָס' },
  Matot: { pt: 'Matot', he: 'מַּטּוֹת' },
  Masei: { pt: 'Massei', he: 'מַסְעֵי' },
  Devarim: { pt: 'Devarim', he: 'דְּבָרִים' },
  Vaetchanan: { pt: 'Vaetchanan', he: 'וָאֶתְחַנַּן' },
  Eikev: { pt: 'Ekev', he: 'עֵקֶב' },
  "Re'eh": { pt: 'Reê', he: 'רְאֵה' },
  Shoftim: { pt: 'Shoftim', he: 'שֹׁפְטִים' },
  'Ki Teitzei': { pt: 'Ki Tetzê', he: 'כִּי־תֵצֵא' },
  'Ki Tavo': { pt: 'Ki Tavô', he: 'כִּי־תָבוֹא' },
  Nitzavim: { pt: 'Nitzavim', he: 'נִצָּבִים' },
  Vayeilech: { pt: 'Vayelech', he: 'וַיֵּלֶךְ' },
  "Ha'azinu": { pt: 'Haazinu', he: 'הַאֲזִינוּ' },
  'Vezot Haberakhah': { pt: 'Vezot HaBerachá', he: 'וְזֹאת הַבְּרָכָה' },
};

export const ZMAN_LABELS: Record<
  string,
  BilingualLabel & { descriptionPt: string }
> = {
  alot: {
    pt: 'Alot HaShachar',
    he: 'עֲלוֹת הַשַּׁחַר',
    descriptionPt: 'Alvorada (Alter Rebbe / 16,9°)',
  },
  misheyakir: {
    pt: 'Misheyakir',
    he: 'מִשֶּׁיַּכִּיר',
    descriptionPt: 'Horário mais cedo para Talit e Tefilin',
  },
  netz: {
    pt: 'Netz HaChamá',
    he: 'נֵץ הַחַמָּה',
    descriptionPt: 'Nascer do sol (nível do mar)',
  },
  sofZmanShma: {
    pt: 'Sof Zman Kriat Shemá',
    he: 'סוֹף זְמַן קְרִיאַת שְׁמַע',
    descriptionPt: 'Horário limite para leitura do Shemá da manhã',
  },
  sofZmanTfila: {
    pt: 'Sof Zman Tefilá',
    he: 'סוֹף זְמַן תְּפִלָּה',
    descriptionPt: 'Horário limite para a Amidá de Shacharit',
  },
  chatzot: {
    pt: 'Chatzot HaYom',
    he: 'חֲצוֹת הַיּוֹם',
    descriptionPt: 'Meio-dia haláchico',
  },
  minchaGedola: {
    pt: 'Minchá Gedolá',
    he: 'מִנְחָה גְּדוֹלָה',
    descriptionPt: 'Horário mais cedo para rezar Minchá',
  },
  minchaKetana: {
    pt: 'Minchá Ketaná',
    he: 'מִנְחָה קְטַנָּה',
    descriptionPt: 'Minchá Menor (9,5 horas haláchicas)',
  },
  plagHaMincha: {
    pt: 'Plag HaMinchá',
    he: 'פְּלַג הַמִּנְחָה',
    descriptionPt: '1,25 hora haláchica antes do pôr do sol',
  },
  candleLighting: {
    pt: 'Hadlakat Nerot',
    he: 'הַדְלָקַת נֵרוֹת',
    descriptionPt: 'Acendimento de velas de Shabat / Yom Tov',
  },
  shkia: {
    pt: 'Shkiat HaChamá',
    he: 'שְׁקִיעַת הַחַמָּה',
    descriptionPt: 'Pôr do sol (nível do mar)',
  },
  tzeit: {
    pt: 'Tzeit HaKochavim',
    he: 'צֵאת הַכּוֹכָבִים',
    descriptionPt: 'Aparecimento das estrelas (Baal HaTanya / 6°)',
  },
  tzeitShabat: {
    pt: 'Saída de Shabat / Yom Tov',
    he: 'צֵאת הַשַּׁבָּת / יוֹם טוֹב',
    descriptionPt: 'Três estrelas pequenas (8,5° — padrão Chabad)',
  },
  rabbeinuTam: {
    pt: 'Rabbeinu Tam',
    he: 'רַבֵּנוּ תָּם',
    descriptionPt: '72 minutos após o pôr do sol (referência)',
  },
  chatzotHaLaila: {
    pt: 'Chatzot HaLaila',
    he: 'חֲצוֹת הַלַּיְלָה',
    descriptionPt: 'Meia-noite haláchica',
  },
};

export function translateParasha(englishName: string): BilingualLabel {
  // Handle combined parashot such as "Vayakhel-Pekudei" or "Achrei Mot-Kedoshim"
  if (PARASHOT[englishName]) {
    return PARASHOT[englishName];
  }
  const parts = englishName.split('-');
  if (parts.length === 2 && PARASHOT[parts[0]] && PARASHOT[parts[1]]) {
    return {
      pt: `${PARASHOT[parts[0]].pt}–${PARASHOT[parts[1]].pt}`,
      he: `${PARASHOT[parts[0]].he}־${PARASHOT[parts[1]].he}`,
    };
  }
  // Try splitting on "Achrei Mot-Kedoshim" style where first part has a space
  for (const key1 of Object.keys(PARASHOT)) {
    if (englishName.startsWith(`${key1}-`)) {
      const rest = englishName.slice(key1.length + 1);
      if (PARASHOT[rest]) {
        return {
          pt: `${PARASHOT[key1].pt}–${PARASHOT[rest].pt}`,
          he: `${PARASHOT[key1].he}־${PARASHOT[rest].he}`,
        };
      }
    }
  }
  return { pt: englishName, he: englishName };
}

export function translateHebrewMonth(hebcalMonthName: string): BilingualLabel {
  return HEBREW_MONTHS[hebcalMonthName] ?? { pt: hebcalMonthName, he: hebcalMonthName };
}

export const RAMBAM_TREATISES_PT: Record<string, string> = {
  'Transmission of the Oral Law': 'Introdução — Transmissão da Torá Oral',
  'Positive Mitzvot': 'Mitzvot Positivas',
  'Negative Mitzvot': 'Mitzvot Negativas',
  'Overview of Mishneh Torah Contents': 'Visão Geral do Mishnê Torá',
  'Foundations of the Torah': 'Hilchot Yesodei HaTorá',
  'Human Dispositions': 'Hilchot Deot',
  'Torah Study': 'Hilchot Talmud Torá',
  'Foreign Worship and Customs of the Nations': 'Hilchot Avodá Zará',
  Repentance: 'Hilchot Teshuvá',
  'Reading the Shema': 'Hilchot Kriat Shemá',
  'Prayer and the Priestly Blessing': 'Hilchot Tefilá e Birkat Kohanim',
  'Tefillin, Mezuzah and the Torah Scroll': 'Hilchot Tefilin, Mezuzá e Sefer Torá',
  Fringes: 'Hilchot Tzitzit',
  Blessings: 'Hilchot Berachot',
  Circumcision: 'Hilchot Milá',
  'The Order of Prayer': 'Seder HaTefilot (Ordem das Orações)',
  Sabbath: 'Hilchot Shabat',
  Eruvin: 'Hilchot Eruvin',
  'Rest on the Tenth of Tishrei': 'Hilchot Shvitat Assor (Yom Kipur)',
  'Rest on a Holiday': 'Hilchot Shvitat Yom Tov',
  'Leavened and Unleavened Bread': 'Hilchot Chametz uMatzá',
  'Shofar, Sukkah and Lulav': 'Hilchot Shofar, Sucá e Lulav',
  'Sheqel Dues': 'Hilchot Shekalim',
  'Sanctification of the New Month': 'Hilchot Kidush HaChodesh',
  Fasts: 'Hilchot Taaniot',
  'Scroll of Esther and Hanukkah': 'Hilchot Meguilá e Chanucá',
  Marriage: 'Hilchot Ishut',
  Divorce: 'Hilchot Guerushin',
  'Levirate Marriage and Release': 'Hilchot Yibum veChalitzá',
  'Virgin Maiden': 'Hilchot Naará Betulá',
  'Woman Suspected of Infidelity': 'Hilchot Sotá',
  'Forbidden Intercourse': 'Hilchot Issurei Biá',
  'Forbidden Foods': 'Hilchot Maachalot Assurot',
  'Ritual Slaughter': 'Hilchot Shechitá',
  Oaths: 'Hilchot Shvuot',
  Vows: 'Hilchot Nedarim',
  Nazariteship: 'Hilchot Nezirut',
  'Appraisals and Devoted Property': 'Hilchot Arachin vaCharamin',
  'Diverse Species': 'Hilchot Kilayim',
  'Gifts to the Poor': 'Hilchot Matnot Aniyim',
  'Heave Offerings': 'Hilchot Terumot',
  Tithes: 'Hilchot Maasser',
  "Second Tithes and Fourth Year's Fruit": 'Hilchot Maasser Sheni e Neta Revai',
  'First Fruits and other Gifts to Priests Outside the Sanctuary': 'Hilchot Bikurim',
  'Sabbatical Year and the Jubilee': 'Hilchot Shmitá veYovel',
  'The Chosen Temple': 'Hilchot Beit HaBechirá',
  'Vessels of the Sanctuary and Those who Serve Therein': 'Hilchot Klei HaMikdash',
  'Admission into the Sanctuary': 'Hilchot Biat HaMikdash',
  'Things Forbidden on the Altar': 'Hilchot Issurei Mizbeach',
  'Sacrificial Procedure': 'Hilchot Maassê HaKorbanot',
  'Daily Offerings and Additional Offerings': 'Hilchot Temidin uMusafin',
  'Sacrifices Rendered Unfit': 'Hilchot Pesulei HaMukdashin',
  'Service on the Day of Atonement': 'Hilchot Avodat Yom HaKipurim',
  Trespass: 'Hilchot Meilá',
  'Paschal Offering': 'Hilchot Korban Pesach',
  'Festival Offering': 'Hilchot Chaguigá',
  Firstlings: 'Hilchot Bechorot',
  'Offerings for Unintentional Transgressions': 'Hilchot Shegagot',
  'Offerings for Those with Incomplete Atonement': 'Hilchot Mechusrei Kapará',
  Substitution: 'Hilchot Temurá',
  'Defilement by a Corpse': 'Hilchot Tumat Met',
  'Red Heifer': 'Hilchot Pará Adumá',
  'Defilement by Leprosy': 'Hilchot Tumat Tzaraat',
  'Those Who Defile Bed or Seat': 'Hilchot Metamei Mishkav uMoshav',
  'Other Sources of Defilement': 'Hilchot Shear Avot HaTumot',
  'Defilement of Foods': 'Hilchot Tumat Ochlin',
  Vessels: 'Hilchot Kelim',
  'Immersion Pools': 'Hilchot Mikvaot',
  'Damages to Property': 'Hilchot Nizkei Mamon',
  Theft: 'Hilchot Gueneivá',
  'Robbery and Lost Property': 'Hilchot Guezeilá vaAveidá',
  'One Who Injures a Person or Property': 'Hilchot Chovel uMazik',
  'Murderer and the Preservation of Life': 'Hilchot Rotzeach uShmirat Nefesh',
  Sales: 'Hilchot Mechirah',
  'Ownerless Property and Gifts': 'Hilchot Zechiyá uMataná',
  Neighbors: 'Hilchot Shechenim',
  'Agents and Partners': 'Hilchot Sheluchin veShutafin',
  Slaves: 'Hilchot Avadim',
  Hiring: 'Hilchot Sechirut',
  'Borrowing and Deposit': 'Hilchot Sheelá uPikadon',
  'Creditor and Debtor': 'Hilchot Malvê veLovê',
  'Plaintiff and Defendant': 'Hilchot Toen veNitan',
  Inheritances: 'Hilchot Nachalot',
  'The Sanhedrin and the Penalties within their Jurisdiction': 'Hilchot Sanhedrin',
  Testimony: 'Hilchot Edut',
  Rebels: 'Hilchot Mamrim',
  Mourning: 'Hilchot Evel',
  'Kings and Wars': 'Hilchot Melachim uMilchamot',
};

export function translateRambamTreatise(englishName: string): string {
  return RAMBAM_TREATISES_PT[englishName] ?? englishName;
}

