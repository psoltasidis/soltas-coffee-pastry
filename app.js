(function () {
  "use strict";

  // 1. UI Translation Dictionary (EL & EN)
  const I18N = {
    el: {
      page_title: "Soltas Coffee & Pastry — Specialty Coffee & High Patisserie | Θεσσαλονίκη",
      topbar_addr: "ΓΡΗΓΟΡΙΟΥ ΛΑΜΠΡΑΚΗ 230, ΠΥΛΑΙΑ — ΘΕΣΣΑΛΟΝΙΚΗ",
      topbar_tel: "ΤΗΛ. +30 2310 920 688",
      topbar_mob: "ΚΙΝ. +30 6974700602",
      status_open: "● ΑΝΟΙΧΤΑ ΤΩΡΑ (07:00 – 21:00)",
      status_closed: "○ ΚΛΕΙΣΤΑ ΤΩΡΑ • ΔΕΥ–ΣΑΒ 07:00 – 21:00",
      status_default: "● ΔΕΥ – ΣΑΒ 07:00 – 21:00",

      nav_home: "Αρχική",
      nav_craft: "Προϊόντα",
      nav_gallery: "Φωτογραφίες",
      nav_contact: "Επαφή",
      header_cta: "Παραγγελία Τούρτας",

      drawer_eyebrow: "ΠΛΟΗΓΗΣΗ — SOLTAS",
      drawer_craft: "Προϊόντα & Φιλοσοφία",
      drawer_gallery: "Φωτογραφίες & Τούρτες",
      drawer_contact: "Επαφή & Τοποθεσία",
      drawer_addr: "Γρηγορίου Λαμπράκη 230, 55534 Θεσσαλονίκη",
      drawer_hours: "Δευτέρα – Σάββατο: 07:00 – 21:00",

      hero_eyebrow: "ΑΝΑΤΟΛΙΚΗ ΘΕΣΣΑΛΟΝΙΚΗ • EST. 2025",
      hero_title: "Εκεί όπου η γεύση συναντά την επιμέλεια και η απλότητα γίνεται <em>τέχνη</em>.",
      hero_lead: "Στο Soltas, η καθημερινότητα μεταμορφώνεται σε εμπειρία. Ο εκλεκτός καφές συναντά την υψηλή ζαχαροπλαστική σε έναν χώρο όπου η αισθητική, η ποιότητα και η ηρεμία συνυπάρχουν αρμονικά.",
      hero_btn_cakes: "Τούρτες Κατά Παραγγελία",
      hero_spec1: "Εκλεκτά Χαρμάνια & Costa",
      hero_spec2: "Signature Γλυκά & Τούρτες",
      hero_spec3_lbl: "ΩΡΑΡΙΟ",
      hero_spec3_val: "Δευ–Σαβ 07:00 – 21:00",
      hero_scroll_cue: "ΚΥΛΙΣΤΕ",

      man_eyebrow: "Η ΦΙΛΟΣΟΦΙΑ ΜΑΣ",
      man_title: "Η τέχνη του <em>“Less, but better”</em>.",
      man_p1: "Κάθε δημιουργία μας — από τον προσεγμένο καφέ μέχρι τα signature pastries — είναι αποτέλεσμα τεχνικής, φαντασίας και αφοσίωσης. Επιλέγουμε εξαιρετικές πρώτες ύλες, συνεργαζόμαστε με κορυφαίους roasters και δημιουργούμε γεύσεις χωρίς υπερβολές — μόνο ουσία.",
      man_p2: "Στην ανατολική Θεσσαλονίκη, το Soltas γίνεται ο δικός σου refined προορισμός για στιγμές απόλαυσης. Ένας χώρος που σε καλωσορίζει με διακριτική πολυτέλεια από τον πρωινό espresso μέχρι το απογευματινό γλυκό.",
      pil1_idx: "01 / Η ΙΣΤΟΡΙΑ ΜΑΣ",
      pil1_title: "Φιλόξενος Προορισμός",
      pil1_body: "Το Soltas Coffee & Pastry ιδρύθηκε με το όραμα να είναι ένας ζεστός χώρος όπου οι άνθρωποι συναντιούνται, χαλαρώνουν και απολαμβάνουν καφέ και γλυκά υψηλής ποιότητας στην κοινότητα της Θεσσαλονίκης.",
      pil2_idx: "02 / Η ΕΞΕΛΙΞΗ ΜΑΣ",
      pil2_title: "Ποιότητα & Καινοτομία",
      pil2_body: "Από το ξεκίνημά μας εξελισσόμαστε συνεχώς, δίνοντας έμφαση στη φρεσκάδα της ημέρας, στην καθαρή τεχνική και στη χρήση επιλεγμένων, τοπικών πρώτων υλών.",

      trio_eyebrow: "ΕΠΙΛΕΓΜΕΝΕΣ ΔΗΜΙΟΥΡΓΙΕΣ",
      trio_title: "Οι Προτάσεις του Εργαστηρίου",
      trio1_tag: "COSTA COFFEE",
      trio1_title: "Costa Signature Cappuccino",
      trio1_desc: "Παρασκευάζεται με εκλεκτούς κόκκους Costa Coffee και μεταξένιο, κρεμώδες αφρόγαλα — το ιδανικό ξεκίνημα της ημέρας με ισορροπία σώματος και γλυκύτητας.",
      trio2_title: "Σοκολατόπιτα με Λιωμένο Κέντρο",
      trio2_desc: "Για όλους τους λάτρεις της σοκολάτας: ζουμερή υφή, βαθιά γεύση εκλεκτού κακάο και πλούσιο λιωμένο κέντρο που απογειώνει κάθε μπουκιά.",
      trio3_title: "Χειροποίητα Macarons",
      trio3_desc: "Μικροσκοπικά έργα τέχνης με τραγανό κέλυφος και φίνα κρέμα. Διατίθενται σε ποικιλία γεύσεων και χρωμάτων για κάθε ξεχωριστή περίσταση.",

      atelier_title: "Τούρτες Κατά Παραγγελία που αφηγούνται τη δική σας <em>ιστορία</em>.",
      atelier_desc: "Από τα πρώτα παιδικά γενέθλια και βαφτίσεις μέχρι ρομαντικές επετείους και εταιρικές εκδηλώσεις, σχεδιάζουμε μαζί σας το ιδανικό γλυκό. Επιλέξτε θέμα, χρώματα, διακόσμηση και γέμιση με την ιδανική αναλογία αφράτου παντεσπανιού και φρέσκιας κρέμας.",
      atelier_li1: "Παιδικές & θεματικές τούρτες 3D σχεδιασμού",
      atelier_li2: "Elegant τούρτες γενεθλίων, επετείου & βάφτισης",
      atelier_li3: "Ολόφρεσκα υλικά ημέρας & εξατομικευμένες γεύσεις",
      atelier_btn1: "Σχεδιάστε τη Δική σας Τούρτα",
      atelier_btn2: "Δείτε Δείγματα",

      rev_eyebrow: "ΕΜΠΕΙΡΙΕΣ ΠΕΛΑΤΩΝ",
      rev_title: "Τι λένε για το Soltas",
      rev1_quote: "«Είναι ένα ωραίο καφέ ζαχαροπλαστείο το οποίο εκτός από τις όμορφες τούρτες του κάνει και πολύ καλό καφέ. Είχα μεροκάματα στις 8 το πρωί στην περιοχή και τον πέτυχα ανοιχτό. Η εξυπηρέτηση ευγενική και άμεση!»",
      rev2_quote: "«Παρήγγειλα και παρέλαβα χθες τούρτα Spiderman για τον γιο μου! Έμεινα απόλυτα ευχαριστημένη! Ήταν η πιο αφράτη, γευστική, ελαφριά, φρέσκια, οικονομική τούρτα που έχουμε πάρει! Η αναλογία κρέμας-παντεσπάνι ήταν όπως πρέπει να είναι!»",
      rev3_quote: "«Άψογη εξυπηρέτηση, εξαιρετικός καφές, νοστιμότατα γλυκά!»",
      city_skg: "Θεσσαλονίκη",

      faq_eyebrow: "ΣΥΧΝΕΣ ΕΡΩΤΗΣΕΙΣ • ΤΟΥΡΤΕΣ & ΕΚΔΗΛΩΣΕΙΣ",
      faq_title: "Όλα όσα θέλετε να γνωρίζετε",
      faq_cta: "Ρωτήστε μας στο Viber",
      faq1_q: "Πώς και πότε μπορώ να παραγγείλω τούρτα κατά παραγγελία;",
      faq1_a: "Μπορείτε να παραγγείλετε χειροποίητη τούρτα γενεθλίων, αρραβώνα, γάμου ή βάφτισης στο κατάστημά μας (Γρηγορίου Λαμπράκη 230, Πυλαία), τηλεφωνικά στο +30 2310 920 688 ή μέσω Viber στο +30 6974700602. Για παιδικές θεματικές και 3D δημιουργίες συνιστούμε έγκαιρη επικοινωνία μερικές ημέρες πριν την εκδήλωσή σας.",
      faq2_q: "Αναλαμβάνετε Candy Bar, αλμυρό μπουφέ και γλυκά εκδηλώσεων;",
      faq2_a: "Ναι, ετοιμάζουμε ολοκληρωμένες προτάσεις για βαφτίσεις, γάμους, παιδικά πάρτι και εταιρικές εκδηλώσεις στη Θεσσαλονίκη: θεματικά Candy Bars, cupcakes, cake pops, μπισκότα ζαχαρόπαστας, mini γλυκά υψηλής ζαχαροπλαστικής, χειροποίητα macarons και αλμυρό μπουφέ προσαρμοσμένο στους καλεσμένους σας.",
      faq3_q: "Τι γλυκά ημέρας και χαρμάνια καφέ θα βρω καθημερινά στο Soltas;",
      faq3_a: "Καθημερινά παρασκευάζουμε ολόφρεσκες τούρτες με αφράτο παντεσπάνι και ανάλαφρη κρέμα, χειροποίητα macarons, σοκολατόπιτα με λιωμένο κέντρο, προφιτερόλ, τάρτα λεμονιού, cheesecake και φρέσκες πρωινές ζύμες, συνοδευόμενα από εκλεκτό specialty espresso και Costa Coffee.",
      faq4_q: "Πού βρίσκεται το κατάστημα και ποιες περιοχές εξυπηρετεί;",
      faq4_a: "Βρισκόμαστε στη Γρηγορίου Λαμπράκη 230 στην Πυλαία (Τ.Κ. 55534), σε κομβικό σημείο στην Ανατολική Θεσσαλονίκη με άμεση πρόσβαση από Πυλαία, Άνω και Κάτω Τούμπα, Χαριλάου και Καλαμαριά. Είμαστε ανοιχτά Δευτέρα έως Σάββατο, 07:00 – 21:00.",

      visit_eyebrow: "ΕΠΙΣΚΕΦΘΕΙΤΕ ΜΑΣ ΣΤΗΝ ΠΥΛΑΙΑ",
      visit_title: "Γρηγορίου Λαμπράκη 230, Θεσσαλονίκη",
      visit_sub: "Δευτέρα έως Σάββατο, 07:00 – 21:00 • Τηλ. +30 2310 920 688 • Κιν. +30 6974700602",
      visit_btn_map: "Οδηγίες Χάρτη ↗",
      visit_btn_contact: "Στοιχεία Επικοινωνίας",

      craft_eyebrow: "Η ΤΑΥΤΟΤΗΤΑ & Η ΤΕΧΝΗ ΜΑΣ",
      craft_title: "Η Συλλογή & οι Αξίες του <em>Soltas</em>.",
      craft_lead: "Ανακαλύψτε την ποιότητα, τη φρεσκάδα των πρώτων υλών και τη φιλόξενη ατμόσφαιρα που σας περιμένει καθημερινά στο κατάστημά μας στην Πυλαία.",
      ed1_idx: "01 / ΑΤΜΟΣΦΑΙΡΑ",
      ed1_title: "Ζεστασιά και Άνεση",
      ed1_body: "Οι εσωτερικοί χώροι μας αποπνέουν μια ζεστή ατμόσφαιρα που σας προσκαλεί να χαλαρώσετε. Φανταστείτε τον εαυτό σας να εργάζεται ήρεμα με τον φορητό υπολογιστή του, να απολαμβάνει ένα αχνιστό φλιτζάνι καφέ ή να συναντά έναν φίλο. Ο ζεστός φωτισμός και η προσεγμένη αισθητική δημιουργούν την τέλεια αίσθηση «σπιτιού μακριά από το σπίτι».",
      ed2_idx: "02 / ΠΡΩΤΕΣ ΥΛΕΣ",
      ed2_title: "Φρεσκάδα και Ποιότητα",
      ed2_body: "Ως ειδικοί στη ζαχαροπλαστική, πιστεύουμε στην αφύπνιση όλων των αισθήσεών σας. Κάθε δημιουργία αναδεικνύει την υφή και τις λεπτομέρειες των ολόφρεσκων υλικών μας — είναι σχεδόν σαν να μυρίζετε ένα φρεσκοψημένο βουτυρένιο κρουασάν ή ένα παραδοσιακό τσουρέκι μόλις βγήκε από τον φούρνο.",
      ed3_idx: "03 / ΕΠΑΓΓΕΛΜΑΤΙΣΜΟΣ",
      ed3_title: "Εμπιστοσύνη και Καθαριότητα",
      ed3_body: "Στον χώρο της εστίασης και της ζαχαροπλαστικής, η υποδειγματική καθαριότητα και η επαγγελματική παρουσίαση είναι ύψιστης σημασίας. Από τον πεντακάθαρο πάγκο και τις μηχανές espresso μέχρι το χαμόγελο της ομάδας μας, κάθε λεπτομέρεια εκφράζει τη δέσμευσή μας στην υγιεινή και την αριστεία.",
      ed4_idx: "04 / ΓΕΙΤΟΝΙΑ",
      ed4_title: "Τοπική Ταυτότητα στην Πυλαία",
      ed4_body: "Ως τοπική επιχείρηση στην Πυλαία και την ανατολική Θεσσαλονίκη, αντικατοπτρίζουμε τον ζωντανό ρυθμό της γειτονιάς μας. Θέλουμε κάθε επισκέπτης να νιώθει οικεία, είτε σταματά για έναν γρήγορο πρωινό καφέ στο χέρι είτε επιλέγει γλυκά για το σπίτι και τους αγαπημένους του.",

      gal_title: "Εικόνες που αφηγούνται <em>ιστορίες</em>.",
      gal_lead: "Βυθιστείτε στον κόσμο του Soltas Coffee & Pastry. Κάντε κλικ σε οποιαδήποτε φωτογραφία για μεγέθυνση και εμπνευστείτε για την επόμενη επίσκεψη ή την παραγγελία σας.",
      steps_eyebrow: "ΤΟΥΡΤΕΣ ΚΑΤΑ ΠΑΡΑΓΓΕΛΙΑ",
      steps_title: "Κάθε κομμάτι έχει τη δική του ιστορία",
      steps_cta: "Ζητήστε Προσφορά",
      step1_title: "Ιδέα, Θέμα & Στυλ",
      step1_body: "Μοιραστείτε μαζί μας το θέμα της γιορτής σας — από παιδικούς ήρωες και 3D σχέδια μέχρι minimal γιορτινές, βαφτιστικές ή επετειακές δημιουργίες.",
      step2_title: "Γεύση & Μέγεθος",
      step2_body: "Επιλέγουμε μαζί τον αριθμό ατόμων, τα χρώματα και τις αγαπημένες σας γεύσεις με ισορροπημένη γλυκύτητα, αφράτο παντεσπάνι και ολόφρεσκη κρέμα.",
      step3_title: "Δημιουργία & Παραλαβή",
      step3_body: "Ετοιμάζουμε την τούρτα σας με χειροποίητη λεπτομέρεια ώστε να εντυπωσιάσει οπτικά και γευστικά. Κάντε την παραγγελία σας έγκαιρα στο κατάστημα ή τηλεφωνικά.",
      g1_tag: "ΧΩΡΟΣ",
      g1_cap: "Το Κατάστημά μας στην Πυλαία",
      g2_cap: "Τούρτα Γενεθλίων με Macarons",
      g3_cap: "Signature Συσκευασία Δώρου",
      g4_cap: "Καφές & Φρέσκες Ζύμες",
      g5_cap: "Σοκολατόπιτα",
      g6_cap: "Χειροποίητα Macarons",
      g7_tag: "ΣΥΛΛΟΓΗ 01",
      g7_cap: "Υψηλή Ζαχαροπλαστική & Small Bites",
      g8_tag: "ΣΥΛΛΟΓΗ 02",
      g8_cap: "Τούρτες Κατά Παραγγελία",
      g9_tag: "ΣΥΛΛΟΓΗ 03",
      g9_cap: "Παιδικές Τούρτες: Ήρωες & Όνειρα",
      g10_tag: "ΣΥΛΛΟΓΗ 04",
      g10_cap: "Γιορτινές Δημιουργίες",
      g11_tag: "ΣΥΛΛΟΓΗ 05",
      g11_cap: "Φρεσκάδα & Υφή",
      s1_title: "Υψηλή Ζαχαροπλαστική: Small Bites",
      s1_intro: "Μικρές χειροποίητες δημιουργίες υψηλής ζαχαροπλαστικής, φτιαγμένες καθημερινά με εκλεκτές πρώτες ύλες και ισορροπημένη γλυκύτητα.",
      s1_b1: "<strong>Μακαρόν:</strong> Χρωματιστές μπουκιές με τραγανό κέλυφος αμυγδάλου και φίνα κρέμα.",
      s1_b2: "<strong>Προφιτερόλ:</strong> Αφράτα σουδάκια με βελούδινη κρέμα και πλούσια σάλτσα σοκολάτας.",
      s1_b3: "<strong>Τάρτα Λεμονιού &amp; Cheesecake:</strong> Τραγανή βουτυρένια βάση με δροσερές, ανάλαφρες κρέμες.",
      s1_b4: "<strong>Σοκολατόπιτα:</strong> Βαθιά σοκολατένια γεύση με ζουμερό, λιωμένο κέντρο.",
      s2_title: "Τούρτες Κατά Παραγγελία",
      s2_intro: "Κάθε γιορτή αξίζει μια τούρτα σχεδιασμένη αποκλειστικά για εσάς. Από ρομαντικές vintage γραμμές μέχρι μοντέρνα minimal σχέδια, δημιουργούμε το ιδανικό γλυκό για τη στιγμή σας.",
      s2_b1: "<strong>Εξατομικευμένο Design:</strong> Επιλέξτε χρωματική παλέτα, μήνυμα και χειροποίητη διακόσμηση.",
      s2_b2: "<strong>Αφράτη Ισορροπία:</strong> Ιδανική αναλογία φρεσκοψημένου παντεσπανιού και ανάλαφρης κρέμας.",
      s3_title: "Παιδικές Τούρτες: Ήρωες & Όνειρα",
      s3_intro: "Ζωντανεύουμε τους αγαπημένους ήρωες και τα παραμύθια των παιδιών σε εντυπωσιακές, ολόφρεσκες τούρτες γενεθλίων που κλέβουν την παράσταση σε κάθε παιδικό πάρτι.",
      s3_c1: "Περιπέτεια & Φαντασία",
      s3_c2: "Παραμυθένια Σχέδια",
      s3_c3: "Αγαπημένοι Ήρωες",
      s4_title: "Γιορτινές Δημιουργίες",
      s4_intro: "Εορταστικές τούρτες και εποχιακά γλυκά με έμφαση στη χειροποίητη λεπτομέρεια, τη φαντασία και τη ζεστή ατμόσφαιρα των γιορτών στο οικογενειακό τραπέζι.",
      s4_b1: "<strong>Εποχιακές Συλλογές:</strong> Χριστουγεννιάτικα, πασχαλινά και εορταστικά σχέδια περιορισμένης έκδοσης.",
      s4_b2: "<strong>Ιδανικό Δώρο:</strong> Προσεγμένη παρουσίαση και πολυτελής συσκευασία για κάθε επίσκεψη.",
      s5_title: "Φρεσκάδα & Υφή",
      s5_intro: "Κάθε γλυκό στο Soltas χτίζεται γύρω από την αντίθεση των υφών: τραγανές μπισκοτένιες βάσεις, βελούδινες κρέμες, αφράτη σαντιγί και ζουμερά φρούτα εποχής.",
      s5_b1: "<strong>Καθημερινή Παρασκευή:</strong> Φρέσκες πρώτες ύλες χωρίς περιττή ζάχαρη — μόνο καθαρή γεύση.",
      s5_b2: "<strong>Αισθητηριακή Ισορροπία:</strong> Ανάλαφρη επίγευση που συνοδεύει ιδανικά τον specialty καφέ σας.",
      dyn_eyebrow: "ΠΡΟΣΦΑΤΕΣ ΔΗΜΙΟΥΡΓΙΕΣ • ΠΙΟ ΠΡΟΣΦΑΤΕΣ ΠΡΩΤΑ",
      dyn_title: "Τελευταίες Τούρτες Εργαστηρίου",
      dyn_btn_manage: "+ Προσθήκη Τούρτας",
      dyn_btn_close: "Κλείσιμο Διαχείρισης",
      dyn_count_suffix: "ΤΟΥΡΤΕΣ",
      dyn_latest_badge: "ΠΙΟ ΠΡΟΣΦΑΤΗ",
      dyn_delete_lbl: "✕ Διαγραφή",
      cm_eyebrow: "ΔΥΝΑΜΙΚΗ ΠΡΟΣΘΗΚΗ ΦΩΤΟΓΡΑΦΙΑΣ",
      cm_title: "Προσθήκη Νέας Τούρτας",
      cm_hint: "Οι τούρτες εμφανίζονται αυτόματα με την πιο πρόσφατη πρώτη βάσει ημερομηνίας. Επιλέξτε αρχείο εικόνας από τον υπολογιστή σας ή πληκτρολογήστε διαδρομή (π.χ. images/cakes/my-cake.jpg).",
      cm_file_lbl: "Επιλογή Αρχείου Φωτογραφίας",
      cm_path_lbl: "ή Διαδρομή / URL Εικόνας",
      cm_date_lbl: "Ημερομηνία *",
      cm_title_el_lbl: "Τίτλος (Ελληνικά) *",
      cm_title_el_ph: "π.χ. Τούρτα Γενεθλίων Spiderman",
      cm_title_en_lbl: "Τίτλος (English)",
      cm_title_en_ph: "e.g. Spiderman Birthday Cake",
      cm_tag_lbl: "Κατηγορία / Ετικέτα",
      cm_tag_opt_birthday: "ΤΟΥΡΤΑ ΓΕΝΕΘΛΙΩΝ",
      cm_tag_opt_kids: "ΠΑΙΔΙΚΗ ΤΟΥΡΤΑ 3D",
      cm_tag_opt_christening: "ΤΟΥΡΤΑ ΒΑΦΤΙΣΗΣ",
      cm_tag_opt_anniversary: "ΤΟΥΡΤΑ ΕΠΕΤΕΙΟΥ",
      cm_tag_opt_festive: "ΓΙΟΡΤΙΝΗ ΤΟΥΡΤΑ",
      cm_tag_opt_bespoke: "ΤΟΥΡΤΑ ΚΑΤΑ ΠΑΡΑΓΓΕΛΙΑ",
      cm_btn_add: "Προσθήκη στη Συλλογή",
      cm_btn_export: "Λήψη cakes.js (για μόνιμη αποθήκευση)",
      cm_btn_reset: "Επαναφορά Προεπιλογών",
      cm_err_img: "Παρακαλώ επιλέξτε αρχείο εικόνας ή συμπληρώστε διαδρομή/URL εικόνας.",
      cm_added_ok: "Η νέα τούρτα προστέθηκε και ταξινομήθηκε βάσει ημερομηνίας!",
      cm_exported_ok: "Το αρχείο cakes.js κατέβηκε! Αντικαταστήστε το στο φάκελο soltas-local.",
      cm_reset_ok: "Η συλλογή επανήλθε στις προεπιλογές του cakes.js.",

      con_eyebrow: "ΕΠΙΚΟΙΝΩΝΙΑ & ΤΟΠΟΘΕΣΙΑ",
      con_title: "Ελάτε να δημιουργήσουμε μαζί την επόμενη <em>απόλαυση</em>.",
      con_lead: "Είμαστε περήφανοι για την προσαρμοστικότητά μας και τη δέσμευσή μας για αριστεία. Επικοινωνήστε μαζί μας για παραγγελίες τούρτας, εκδηλώσεις ή οποιαδήποτε γαστρονομική σας επιθυμία.",
      con_addr_lbl: "ΔΙΕΥΘΥΝΣΗ",
      con_addr_street: "Γρηγορίου Λαμπράκη 230",
      con_addr_city: "55534, Πυλαία — Ανατολική Θεσσαλονίκη",
      con_hours_lbl: "ΩΡΕΣ ΛΕΙΤΟΥΡΓΙΑΣ",
      con_hours_days: "Δευτέρα έως Σάββατο",
      con_direct_lbl: "ΑΜΕΣΗ ΕΠΙΚΟΙΝΩΝΙΑ",
      form_eyebrow: "ΦΟΡΜΑ ΕΠΙΚΟΙΝΩΝΙΑΣ",
      form_title: "Στείλτε μας Μήνυμα",
      form_name_lbl: "Ονοματεπώνυμο *",
      form_name_ph: "π.χ. Μαρία Παπαδοπούλου",
      form_phone_lbl: "Τηλέφωνο",
      form_topic_lbl: "Θέμα",
      form_opt1: "Παραγγελία Τούρτας Κατά Παραγγελία",
      form_opt2: "Γλυκά για Γιορτή — Εταιρική Εκδήλωση",
      form_opt3: "Γενική Ερώτηση",
      form_msg_lbl: "Μήνυμα / Λεπτομέρειες Παραγγελίας *",
      form_msg_ph: "Πείτε μας το θέμα, την ημερομηνία, τον αριθμό ατόμων και τις αγαπημένες σας γεύσεις...",
      form_btn_email: "Αποστολή μέσω Email",
      form_btn_viber: "Αποστολή μέσω Viber",
      form_email_opened: "Άνοιξε η εφαρμογή Email σας με προσυμπληρωμένο το μήνυμά σας.",
      form_viber_opened: "Άνοιξε το Viber (+30 6974700602) — το μήνυμά σας αντιγράφηκε και στο πρόχειρο για επικόλληση.",
      form_viber_missing: "Παρακαλώ συμπληρώστε τουλάχιστον Ονοματεπώνυμο και Μήνυμα.",
      map_bar_txt: "<strong>Soltas Coffee &amp; Pastry</strong> — Γρηγορίου Λαμπράκη 230, 55534 Θεσσαλονίκη",
      map_bar_link: "Άνοιγμα στο Google Maps",

      foot_tagline: "Εκεί όπου ο εκλεκτός καφές συναντά την υψηλή ζαχαροπλαστική. Διακριτική πολυτέλεια, φρέσκες πρώτες ύλες και η τέχνη του “less, but better”.",
      foot_nav_h: "Πλοήγηση",
      foot_visit_h: "Επίσκεψη",
      foot_addr: "Γρηγορίου Λαμπράκη 230<br/>55534, Θεσσαλονίκη",
      foot_contact_h: "Επικοινωνία"
    },

    en: {
      page_title: "Soltas Coffee & Pastry — Specialty Coffee & High Patisserie | Thessaloniki",
      topbar_addr: "GRIGORIOU LAMPRAKI 230, PYLAIA — THESSALONIKI",
      topbar_tel: "TEL. +30 2310 920 688",
      topbar_mob: "MOB. +30 6974700602",
      status_open: "● OPEN NOW (07:00 – 21:00)",
      status_closed: "○ CLOSED NOW • MON–SAT 07:00 – 21:00",
      status_default: "● MON – SAT 07:00 – 21:00",

      nav_home: "Home",
      nav_craft: "Craft",
      nav_gallery: "Gallery",
      nav_contact: "Contact",
      header_cta: "Custom Cakes",

      drawer_eyebrow: "NAVIGATION — SOLTAS",
      drawer_craft: "Craft & Philosophy",
      drawer_gallery: "Gallery & Bespoke Cakes",
      drawer_contact: "Contact & Location",
      drawer_addr: "Grigoriou Lampraki 230, 55534 Thessaloniki",
      drawer_hours: "Monday – Saturday: 07:00 – 21:00",

      hero_eyebrow: "EAST THESSALONIKI • EST. 2025",
      hero_title: "Where flavor meets curation and simplicity becomes <em>art</em>.",
      hero_lead: "At Soltas, everyday moments transform into an experience. Specialty coffee meets high patisserie in a serene space where aesthetics, craftsmanship, and calm coexist in harmony.",
      hero_btn_cakes: "Bespoke Custom Cakes",
      hero_spec1: "Signature Blends & Costa",
      hero_spec2: "Artisan Pastries & Cakes",
      hero_spec3_lbl: "HOURS",
      hero_spec3_val: "Mon–Sat 07:00 – 21:00",
      hero_scroll_cue: "SCROLL",

      man_eyebrow: "OUR PHILOSOPHY",
      man_title: "The art of <em>“Less, but better”</em>.",
      man_p1: "Every creation — from our dialed-in espresso to our signature pastries — is the result of technique, imagination, and devotion. We source exceptional raw ingredients, partner with top roasters, and craft flavors without excess — pure essence only.",
      man_p2: "In East Thessaloniki, Soltas is your refined destination for moments of indulgence. A space welcoming you with understated luxury from your morning cup to your evening treat.",
      pil1_idx: "01 / OUR STORY",
      pil1_title: "A Welcoming Sanctuary",
      pil1_body: "Soltas Coffee & Pastry was founded with the vision of creating a warm gathering place where people meet, unwind, and enjoy high-craft coffee and patisserie in the heart of Thessaloniki's community.",
      pil2_idx: "02 / OUR EVOLUTION",
      pil2_title: "Quality & Innovation",
      pil2_body: "From our humble beginnings, we continuously refine our craft — prioritizing same-day freshness, clean technique, and carefully selected local ingredients.",

      trio_eyebrow: "CURATED HIGHLIGHTS",
      trio_title: "From the Espresso & Pastry Lab",
      trio1_tag: "COSTA COFFEE",
      trio1_title: "Costa Signature Cappuccino",
      trio1_desc: "Crafted with premium Costa Coffee beans and silky, micro-textured milk foam — the ideal start to your day with balanced body and sweetness.",
      trio2_title: "Molten Chocolate Cake",
      trio2_desc: "For true chocolate devotees: rich cocoa depth, tender crumb, and a luscious molten chocolate center that makes every bite unforgettable.",
      trio3_title: "Handcrafted Macarons",
      trio3_desc: "Miniature works of art with crisp almond shells and delicate fillings, available in an array of seasonal flavors and colors.",

      atelier_title: "Bespoke Custom Cakes that tell your own <em>story</em>.",
      atelier_desc: "From first children's birthdays and christenings to romantic anniversaries and corporate events, we co-design your ideal centerpiece cake — balancing airy sponge with fresh, light pastry cream.",
      atelier_li1: "Kids' & themed 3D custom birthday cakes",
      atelier_li2: "Elegant birthday, anniversary & christening cakes",
      atelier_li3: "Fresh daily ingredients & tailored flavor pairings",
      atelier_btn1: "Design Your Custom Cake",
      atelier_btn2: "View Portfolio",

      rev_eyebrow: "GUEST EXPERIENCES",
      rev_title: "What Guests Say About Soltas",
      rev1_quote: "“A wonderful café-patisserie that makes great coffee alongside its beautiful cakes. I was working nearby at 8 AM and found them open — polite, warm, and super prompt service!”",
      rev2_quote: "“Ordered and picked up a Spiderman cake for my son yesterday! Hands down the lightest, fluffiest, freshest, and best-value cake we have ever had. The cream-to-sponge ratio was spot on!”",
      rev3_quote: "“Impeccable service, outstanding coffee, and delicious pastries!”",
      city_skg: "Thessaloniki",

      faq_eyebrow: "FREQUENTLY ASKED QUESTIONS • CAKES & CATERING",
      faq_title: "Everything You Need to Know",
      faq_cta: "Ask Us on Viber",
      faq1_q: "How and when should I order a bespoke custom cake?",
      faq1_a: "You can order a handcrafted birthday, engagement, wedding, or christening cake in-store (Grigoriou Lampraki 230, Pylaia), by phone at +30 2310 920 688, or via Viber at +30 6974700602. For custom kids' themed and 3D sculpted cakes, we recommend reaching out several days ahead of your celebration.",
      faq2_q: "Do you offer Candy Bars, savory buffets, and event catering?",
      faq2_a: "Yes — we craft tailored sweet and savory spreads for christenings, weddings, kids' parties, and corporate events across Thessaloniki, including themed Candy Bars, cupcakes, cake pops, decorated sugar-paste cookies, miniature patisserie bites, handcrafted macarons, and savory finger-food buffets.",
      faq3_q: "What fresh daily pastries and coffee blends do you serve?",
      faq3_a: "Every day we prepare fresh cakes with airy sponge and light pastry cream, French macarons, molten chocolate cake, profiteroles, lemon tarts, cheesecakes, and morning bakes, paired with specialty espresso blends and Costa Coffee.",
      faq4_q: "Where is Soltas located and which areas of Thessaloniki are nearby?",
      faq4_a: "Soltas Coffee & Pastry is located at Grigoriou Lampraki 230 in Pylaia (55534), East Thessaloniki — easily accessible from Pylaia, Ano & Kato Toumpa, Harilaou, and Kalamaria. We are open Monday through Saturday from 07:00 to 21:00.",

      visit_eyebrow: "VISIT US IN PYLAIA",
      visit_title: "Grigoriou Lampraki 230, Thessaloniki",
      visit_sub: "Monday to Saturday, 07:00 – 21:00 • Tel. +30 2310 920 688 • Mob. +30 6974700602",
      visit_btn_map: "Get Directions ↗",
      visit_btn_contact: "Contact Details",

      craft_eyebrow: "OUR IDENTITY & CRAFT",
      craft_title: "The Collection & Values of <em>Soltas</em>.",
      craft_lead: "Explore our commitment to raw ingredient quality, daily freshness, and the warm neighborhood atmosphere awaiting you in Pylaia.",
      ed1_idx: "01 / ATMOSPHERE",
      ed1_title: "Warmth & Comfort",
      ed1_body: "Our interior radiates a calm, inviting warmth. Picture yourself working quietly on your laptop, savoring a steaming cup of coffee, or catching up with a friend. Soft lighting and thoughtful details create a true 'home away from home'.",
      ed2_idx: "02 / RAW INGREDIENTS",
      ed2_title: "Freshness & Quality",
      ed2_body: "As patisserie specialists, we believe in engaging every sense. Each creation showcases the texture and intricacy of fresh ingredients — almost like catching the aroma of a freshly baked butter croissant or traditional Greek tsoureki straight from the oven.",
      ed3_idx: "03 / PROFESSIONALISM",
      ed3_title: "Trust & Spotless Hygiene",
      ed3_body: "In hospitality and patisserie, spotless cleanliness and presentation are paramount. From our gleaming espresso bar and pastry counter to our team's warm smiles, every detail reflects our commitment to hygiene and excellence.",
      ed4_idx: "04 / NEIGHBORHOOD",
      ed4_title: "Local Roots in Pylaia",
      ed4_body: "As a proud local business in Pylaia and East Thessaloniki, we reflect the vibrant rhythm of our neighborhood — whether you stop by for a quick morning espresso to-go or pick up artisan sweets for home.",

      gal_title: "Pictures that tell <em>stories</em>.",
      gal_lead: "Step inside the world of Soltas Coffee & Pastry. Click any photograph to enlarge and get inspired for your next visit or custom cake order.",
      steps_eyebrow: "BESPOKE CUSTOM CAKES",
      steps_title: "Every slice tells its own story",
      steps_cta: "Request a Quote",
      step1_title: "Concept, Theme & Style",
      step1_body: "Share your celebration theme with us — from kids' heroes and 3D sculpted designs to minimal festive, christening, or anniversary cakes.",
      step2_title: "Flavor & Portions",
      step2_body: "Together we select the serving size, color palette, and your favorite fillings with balanced sweetness, airy sponge, and fresh cream.",
      step3_title: "Craft & Pickup",
      step3_body: "We handcraft every detail so your cake stuns both visually and on the palate. Place your order in advance in-store or by phone.",
      g1_tag: "SPACE",
      g1_cap: "Our Storefront in Pylaia",
      g2_cap: "Macaron & Chocolate Birthday Cake",
      g3_cap: "Signature Gift Packaging",
      g4_cap: "Coffee & Fresh Pastries",
      g5_cap: "Molten Chocolate Cake",
      g6_cap: "Handcrafted Macarons",
      g7_tag: "COLLECTION 01",
      g7_cap: "High Patisserie & Small Bites",
      g8_tag: "COLLECTION 02",
      g8_cap: "Bespoke Custom Cakes",
      g9_tag: "COLLECTION 03",
      g9_cap: "Kids' Cakes: Heroes & Dreams",
      g10_tag: "COLLECTION 04",
      g10_cap: "Festive Creations",
      g11_tag: "COLLECTION 05",
      g11_cap: "Freshness & Texture",
      s1_title: "High Patisserie: Small Bites",
      s1_intro: "Miniature handcrafted patisserie creations made fresh daily with fine raw ingredients and balanced sweetness.",
      s1_b1: "<strong>Macarons:</strong> Colorful almond-meringue shells filled with silky ganache and creams.",
      s1_b2: "<strong>Profiterole:</strong> Airy choux puffs with velvety vanilla pastry cream and rich chocolate sauce.",
      s1_b3: "<strong>Lemon Tart &amp; Cheesecake:</strong> Crisp buttery crusts paired with cool, refreshing creams.",
      s1_b4: "<strong>Molten Chocolate Cake:</strong> Deep artisanal cocoa flavor with a warm, molten chocolate center.",
      s2_title: "Bespoke Custom Cakes",
      s2_intro: "Every celebration deserves a centerpiece designed exclusively for you. From romantic vintage piping to sleek modern silhouettes, we craft the ideal cake for your occasion.",
      s2_b1: "<strong>Tailored Design:</strong> Choose your color palette, inscription, and handcrafted decoration.",
      s2_b2: "<strong>Airy Balance:</strong> The ideal ratio of freshly baked sponge to light, fresh pastry cream.",
      s3_title: "Kids' Cakes: Heroes & Dreams",
      s3_intro: "We bring children's favorite heroes and fairytales to life in show-stopping, freshly baked birthday cakes made to delight every young guest.",
      s3_c1: "Adventure & Imagination",
      s3_c2: "Fairytale Designs",
      s3_c3: "Favorite Heroes",
      s4_title: "Festive Creations",
      s4_intro: "Seasonal centerpiece cakes and holiday sweets crafted with imagination, intricate detail, and festive warmth for your family table.",
      s4_b1: "<strong>Seasonal Collections:</strong> Limited-edition Christmas, Easter, and holiday designs.",
      s4_b2: "<strong>Gifting Ready:</strong> Refined presentation and signature gift packaging for every visit.",
      s5_title: "Freshness & Texture",
      s5_intro: "Every dessert at Soltas is built around textural contrast: crisp biscuit bases, velvety creams, airy whipped toppings, and vibrant seasonal fruit.",
      s5_b1: "<strong>Crafted Fresh Daily:</strong> Pure ingredients without excess sweetness — clean, authentic flavor.",
      s5_b2: "<strong>Sensory Harmony:</strong> A light finish designed to pair effortlessly with our specialty coffee.",
      dyn_eyebrow: "LATEST CREATIONS • NEWEST FIRST",
      dyn_title: "Recent Custom Cakes",
      dyn_btn_manage: "+ Add Cake Photo",
      dyn_btn_close: "Close Cake Manager",
      dyn_count_suffix: "CAKES",
      dyn_latest_badge: "NEWEST",
      dyn_delete_lbl: "✕ Remove",
      cm_eyebrow: "DYNAMIC PHOTO STUDIO",
      cm_title: "Add a New Cake Photo",
      cm_hint: "Cakes are automatically sorted newest-first by date. Pick a photo file from your computer or enter an image path/URL (e.g. images/cakes/my-cake.jpg).",
      cm_file_lbl: "Choose Photo File",
      cm_path_lbl: "or Image Path / URL",
      cm_date_lbl: "Creation Date *",
      cm_title_el_lbl: "Title (Greek) *",
      cm_title_el_ph: "π.χ. Τούρτα Γενεθλίων Spiderman",
      cm_title_en_lbl: "Title (English)",
      cm_title_en_ph: "e.g. Spiderman Birthday Cake",
      cm_tag_lbl: "Category / Tag",
      cm_tag_opt_birthday: "BIRTHDAY CAKE",
      cm_tag_opt_kids: "KIDS 3D CAKE",
      cm_tag_opt_christening: "CHRISTENING",
      cm_tag_opt_anniversary: "ANNIVERSARY",
      cm_tag_opt_festive: "FESTIVE CAKE",
      cm_tag_opt_bespoke: "BESPOKE CAKE",
      cm_btn_add: "Add to Gallery",
      cm_btn_export: "Download cakes.js (to save permanently)",
      cm_btn_reset: "Reset to Defaults",
      cm_err_img: "Please choose an image file or enter an image path/URL.",
      cm_added_ok: "New cake added and sorted newest-first!",
      cm_exported_ok: "Downloaded cakes.js! Place it in your soltas-local folder to save permanently.",
      cm_reset_ok: "Gallery reset to cakes.js defaults.",

      con_eyebrow: "CONTACT & LOCATION",
      con_title: "Let's craft your next moment of <em>indulgence</em>.",
      con_lead: "We take pride in our adaptability and commitment to excellence. Reach out for custom cake orders, event catering, or any culinary request.",
      con_addr_lbl: "ADDRESS",
      con_addr_street: "Grigoriou Lampraki 230",
      con_addr_city: "55534, Pylaia — East Thessaloniki",
      con_hours_lbl: "OPENING HOURS",
      con_hours_days: "Monday to Saturday",
      con_direct_lbl: "DIRECT CONTACT",
      form_eyebrow: "INQUIRY FORM",
      form_title: "Send Us a Message",
      form_name_lbl: "Full Name *",
      form_name_ph: "e.g. Maria Papadopoulou",
      form_phone_lbl: "Phone Number",
      form_topic_lbl: "Subject",
      form_opt1: "Bespoke Custom Cake Order",
      form_opt2: "Pastries for Party — Corporate Event",
      form_opt3: "General Inquiry",
      form_msg_lbl: "Message / Order Details *",
      form_msg_ph: "Tell us your theme, event date, number of guests, and favorite flavors...",
      form_btn_email: "Send via Email",
      form_btn_viber: "Send via Viber",
      form_email_opened: "Your email client opened with your pre-filled message.",
      form_viber_opened: "Opening Viber (+30 6974700602) — your message was also copied to the clipboard ready to paste.",
      form_viber_missing: "Please enter at least your Full Name and Message.",
      map_bar_txt: "<strong>Soltas Coffee &amp; Pastry</strong> — Grigoriou Lampraki 230, 55534 Thessaloniki",
      map_bar_link: "Open in Google Maps",

      foot_tagline: "Where specialty coffee meets high patisserie. Understated luxury, fresh daily ingredients, and the art of “less, but better”.",
      foot_nav_h: "Navigation",
      foot_visit_h: "Visit Us",
      foot_addr: "Grigoriou Lampraki 230<br/>55534, Thessaloniki",
      foot_contact_h: "Contact"
    }
  };

  // State
  let currentLang = "el";
  try {
    const saved = localStorage.getItem("soltas_lang");
    if (saved === "en" || saved === "el") currentLang = saved;
  } catch (_) {}


  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "el";
    try {
      localStorage.setItem("soltas_lang", currentLang);
    } catch (_) {}

    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang;
    document.title = dict.page_title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });

    document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang-switch") === currentLang;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    updateOpenStatus();
    if (typeof renderDynamicCakes === 'function') renderDynamicCakes();
    if (typeof prepareStaggerHeadlines === 'function') prepareStaggerHeadlines(true);
    if (typeof refreshCinemaReveals === 'function') setTimeout(refreshCinemaReveals, 35);
  }

  const VALID_VIEWS = ["home", "prionta", "fotografies", "epafi"];

  function setActiveView(viewName) {
    const target = VALID_VIEWS.includes(viewName) ? viewName : "home";
    document.querySelectorAll(".page-view").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.view === target);
    });
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.toggle("is-active", link.dataset.nav === target);
    });
    closeMobileDrawer();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function isOwnerAdminMode() {
    const search = window.location.search || "";
    const hash = window.location.hash || "";
    if (/[?&]admin=0\b/i.test(search) || /[?&]admin=0\b/i.test(hash)) {
      try { sessionStorage.removeItem("soltas_owner_admin"); } catch (_) {}
      return false;
    }
    if (/[?&]admin=1\b/i.test(search) || /[?&]admin=1\b/i.test(hash) || /#admin\b/i.test(hash)) {
      try { sessionStorage.setItem("soltas_owner_admin", "1"); } catch (_) {}
      return true;
    }
    try {
      return sessionStorage.getItem("soltas_owner_admin") === "1";
    } catch (_) {
      return false;
    }
  }

  function syncOwnerAdminUI() {
    const isAdmin = isOwnerAdminMode();
    const btn = document.getElementById("toggleCakeManagerBtn");
    const panel = document.getElementById("cakeManagerPanel");
    const sec = document.getElementById("recentCakesSection");
    if (btn) {
      if (isAdmin) {
        btn.removeAttribute("hidden");
      } else {
        btn.setAttribute("hidden", "");
        btn.setAttribute("aria-expanded", "false");
        if (panel) panel.setAttribute("hidden", "");
        if (sec) sec.classList.remove("is-managing-cakes");
      }
    }
  }

  function handleHashChange() {
    const rawHash = (window.location.hash || "#home").replace("#", "");
    const viewOnly = rawHash.split("?")[0];
    syncOwnerAdminUI();
    setActiveView(viewOnly === "admin" ? "fotografies" : viewOnly);
  }

  const burgerBtn = document.getElementById("burgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function closeMobileDrawer() {
    if (!burgerBtn || !mobileDrawer) return;
    burgerBtn.classList.remove("is-open");
    burgerBtn.setAttribute("aria-expanded", "false");
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
  }

  if (burgerBtn && mobileDrawer) {
    burgerBtn.addEventListener("click", () => {
      const open = !mobileDrawer.classList.contains("is-open");
      burgerBtn.classList.toggle("is-open", open);
      burgerBtn.setAttribute("aria-expanded", String(open));
      mobileDrawer.classList.toggle("is-open", open);
      mobileDrawer.setAttribute("aria-hidden", String(!open));
    });
  }

  document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang-switch"));
    });
  });

  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.addEventListener("click", (e) => {
      const target = el.getAttribute("data-nav");
      if (target) {
        e.preventDefault();
        if (window.location.hash !== "#" + target) {
          window.location.hash = target;
        } else {
          setActiveView(target);
        }
      }
    });
  });

  window.addEventListener("hashchange", handleHashChange);

  const lightbox = document.getElementById("lightbox");
  const lightboxStage = document.getElementById("lightboxStage");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-cake-delete]")) return;
    const item = e.target.closest(".gallery-item");
    if (!item || !lightbox) return;
    const img = item.querySelector("img");
    if (!img) return;

    const cropFrame = item.querySelector(".crop-frame");
    if (lightboxStage) {
      lightboxStage.querySelectorAll(".crop-frame").forEach((n) => n.remove());
    }

    if (cropFrame && lightboxStage) {
      lightboxImg.style.display = "none";
      const clone = cropFrame.cloneNode(true);
      lightboxStage.appendChild(clone);
    } else {
      lightboxImg.style.display = "block";
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt;
    }

    const cap = currentLang === "en"
      ? item.getAttribute("data-caption-en")
      : item.getAttribute("data-caption-el");
    lightboxCaption.textContent = cap || "";
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
  });

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    if (lightboxStage) {
      lightboxStage.querySelectorAll(".crop-frame").forEach((n) => n.remove());
    }
    if (lightboxImg) {
      lightboxImg.src = "";
      lightboxImg.style.display = "block";
    }
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeMobileDrawer();
    }
    // Owner shortcut: Ctrl + Shift + A (or Cmd + Shift + A) toggles Cake Studio
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "A" || e.key === "a")) {
      e.preventDefault();
      const currentlyAdmin = isOwnerAdminMode();
      try {
        if (currentlyAdmin) {
          sessionStorage.removeItem("soltas_owner_admin");
        } else {
          sessionStorage.setItem("soltas_owner_admin", "1");
        }
      } catch (_) {}
      syncOwnerAdminUI();
      if (!currentlyAdmin) {
        setActiveView("fotografies");
        const btn = document.getElementById("toggleCakeManagerBtn");
        const panel = document.getElementById("cakeManagerPanel");
        if (panel && panel.hasAttribute("hidden") && btn) btn.click();
        const sec = document.getElementById("recentCakesSection");
        if (sec) setTimeout(() => sec.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
      }
    }
  });

  const contactForm = document.getElementById("contactForm");
  const viberBtn = document.getElementById("viberSubmitBtn");
  const statusNote = document.getElementById("formStatusNote");

  function buildFormPayload() {
    const name = (document.getElementById("cfName")?.value || "").trim();
    const phone = (document.getElementById("cfPhone")?.value || "").trim();
    const topicSelect = document.getElementById("cfTopic");
    const topic = topicSelect?.options[topicSelect.selectedIndex]?.text || "Inquiry";
    const message = (document.getElementById("cfMessage")?.value || "").trim();
    return { name, phone, topic, message };
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = buildFormPayload();
      const subject = encodeURIComponent(`[Soltas Website] ${d.topic} — ${d.name}`);
      const body = encodeURIComponent(
        `Name: ${d.name}\nPhone: ${d.phone || "-"}\nTopic: ${d.topic}\n\nMessage:\n${d.message}`
      );
      window.location.href = `mailto:info@soltaspastry.gr?subject=${subject}&body=${body}`;
      if (statusNote) statusNote.textContent = I18N[currentLang].form_email_opened;
    });
  }

  function encodeViberDraft(text) {
    // Normalize line endings and replace '/' with visually identical Unicode division slash (U+2215)
    // so Viber's custom URI parser does not strip '/.../' path segments (e.g. in dates like 15/02/2027).
    const safeText = String(text || "")
      .replace(/\r\n?/g, "\n")
      .replace(/\//g, "\u2215");
    return encodeURIComponent(safeText).replace(
      /[!'()*]/g,
      (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase()
    );
  }

  if (viberBtn) {
    viberBtn.addEventListener("click", () => {
      const d = buildFormPayload();
      if (!d.name || !d.message) {
        if (statusNote) statusNote.textContent = I18N[currentLang].form_viber_missing;
        return;
      }
      const cleanTopic = d.topic.replace(/\s*\/\s*/g, " — ");
      const rawText =
        currentLang === "en"
          ? `Name: ${d.name}\nPhone: ${d.phone || "-"}\nTopic: ${cleanTopic}\n\nMessage:\n${d.message}`
          : `Ονοματεπώνυμο: ${d.name}\nΤηλέφωνο: ${d.phone || "-"}\nΘέμα: ${cleanTopic}\n\nΜήνυμα:\n${d.message}`;

      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(rawText).catch(() => {});
      }
      if (statusNote) statusNote.textContent = I18N[currentLang].form_viber_opened;
      window.location.href = `viber://chat?number=%2B306974700602&draft=${encodeViberDraft(rawText)}`;
    });
  }

  function updateOpenStatus() {
    const el = document.getElementById("openStatus");
    if (!el) return;
    const dict = I18N[currentLang];
    try {
      const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Athens" }));
      const day = now.getDay();
      const mins = now.getHours() * 60 + now.getMinutes();
      const isOpen = day >= 1 && day <= 6 && mins >= 7 * 60 && mins < 21 * 60;
      el.textContent = isOpen ? dict.status_open : dict.status_closed;
    } catch (_) {
      el.textContent = dict.status_default;
    }
  }


  // =========================================================
  // DYNAMIC LATEST CAKES ENGINE (SORTED NEWEST FIRST)
  // =========================================================
  const CAKES_STORAGE_KEY = "soltas_dynamic_cakes_v1";
  const REMOVED_CAKES_KEY = "soltas_removed_cake_ids_v1";

  function getSavedLocalCakes() {
    try {
      const raw = localStorage.getItem(CAKES_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveLocalCakes(list) {
    try {
      localStorage.setItem(CAKES_STORAGE_KEY, JSON.stringify(list));
    } catch (_) {}
  }

  function getRemovedCakeIds() {
    try {
      const raw = localStorage.getItem(REMOVED_CAKES_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveRemovedCakeIds(ids) {
    try {
      localStorage.setItem(REMOVED_CAKES_KEY, JSON.stringify(ids));
    } catch (_) {}
  }

  function getAllCakesSortedNewestFirst() {
    const base = Array.isArray(window.SOLTAS_CAKES) ? window.SOLTAS_CAKES : [];
    const custom = getSavedLocalCakes();
    const removed = new Set(getRemovedCakeIds());

    const mergedMap = new Map();
    base.forEach((c, idx) => {
      if (!c || !c.src) return;
      const id = c.id || ("base-cake-" + idx);
      if (!removed.has(id)) {
        mergedMap.set(id, Object.assign({ id, addedAt: idx }, c));
      }
    });
    custom.forEach((c, idx) => {
      if (!c || !c.src) return;
      const id = c.id || ("custom-cake-" + idx);
      if (!removed.has(id)) {
        mergedMap.set(id, Object.assign({ id, addedAt: 100000 + (c.addedAt || idx) }, c));
      }
    });

    const all = Array.from(mergedMap.values());
    // Strict Descending Sort: Most Recent Date First, then most recently added first
    all.sort((a, b) => {
      const da = String(a.date || "0000-00-00");
      const db = String(b.date || "0000-00-00");
      if (db !== da) return db.localeCompare(da);
      return (b.addedAt || 0) - (a.addedAt || 0);
    });
    return all;
  }

  function formatCakeDate(dateStr, lang) {
    if (!dateStr) return "";
    const parts = String(dateStr).split("-");
    if (parts.length !== 3) return dateStr;
    const y = parseInt(parts[0], 10);
    const m = parseInt(parts[1], 10) - 1;
    const d = parseInt(parts[2], 10);
    const monthsEl = ["ΙΑΝ", "ΦΕΒ", "ΜΑΡ", "ΑΠΡ", "ΜΑΪ", "ΙΟΥΝ", "ΙΟΥΛ", "ΑΥΓ", "ΣΕΠ", "ΟΚΤ", "ΝΟΕ", "ΔΕΚ"];
    const monthsEn = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    if (isNaN(y) || m < 0 || m > 11 || isNaN(d)) return dateStr;
    const mLabel = lang === "en" ? monthsEn[m] : monthsEl[m];
    return `${String(d).padStart(2, "0")} ${mLabel} ${y}`;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const CAKE_TAG_MAP = {
    "BIRTHDAY CAKE": { el: "ΤΟΥΡΤΑ ΓΕΝΕΘΛΙΩΝ", en: "BIRTHDAY CAKE" },
    "KIDS 3D CAKE": { el: "ΠΑΙΔΙΚΗ ΤΟΥΡΤΑ 3D", en: "KIDS 3D CAKE" },
    "CHRISTENING": { el: "ΤΟΥΡΤΑ ΒΑΦΤΙΣΗΣ", en: "CHRISTENING" },
    "ANNIVERSARY": { el: "ΤΟΥΡΤΑ ΕΠΕΤΕΙΟΥ", en: "ANNIVERSARY" },
    "FESTIVE CAKE": { el: "ΓΙΟΡΤΙΝΗ ΤΟΥΡΤΑ", en: "FESTIVE CAKE" },
    "BESPOKE CAKE": { el: "ΤΟΥΡΤΑ ΚΑΤΑ ΠΑΡΑΓΓΕΛΙΑ", en: "BESPOKE CAKE" },
    "VINTAGE PIPING": { el: "VINTAGE ΔΙΑΚΟΣΜΗΣΗ", en: "VINTAGE PIPING" },
    "SIGNATURE GIFT": { el: "ΣΥΣΚΕΥΑΣΙΑ ΔΩΡΟΥ", en: "SIGNATURE GIFT" },
    "CHOCOLATE ATELIER": { el: "ΣΟΚΟΛΑΤΕΝΙΑ ΔΗΜΙΟΥΡΓΙΑ", en: "CHOCOLATE ATELIER" }
  };

  function getLocalizedField(field, lang) {
    if (!field) return "";
    if (typeof field === "string") return field;
    return (lang === "en" ? (field.en || field.el) : (field.el || field.en)) || "";
  }

  function getLocalizedCakeTag(tagField, lang) {
    if (!tagField) {
      return lang === "en" ? "BESPOKE CAKE" : "ΤΟΥΡΤΑ ΚΑΤΑ ΠΑΡΑΓΓΕΛΙΑ";
    }
    if (typeof tagField === "object") {
      return getLocalizedField(tagField, lang);
    }
    const key = String(tagField).trim().toUpperCase();
    if (CAKE_TAG_MAP[key]) {
      return lang === "en" ? CAKE_TAG_MAP[key].en : CAKE_TAG_MAP[key].el;
    }
    return String(tagField);
  }

  const dynamicGridEl = document.getElementById("dynamicCakesGrid");
  const dynamicCountEl = document.getElementById("dynamicCakesCount");
  const toggleManagerBtn = document.getElementById("toggleCakeManagerBtn");
  const managerPanel = document.getElementById("cakeManagerPanel");
  const recentSectionEl = document.getElementById("recentCakesSection");

  function renderDynamicCakes() {
    if (!dynamicGridEl) return;
    const dict = I18N[currentLang];
    const cakes = getAllCakesSortedNewestFirst();

    if (dynamicCountEl) {
      dynamicCountEl.textContent = `${cakes.length} ${dict.dyn_count_suffix}`;
    }

    if (toggleManagerBtn && managerPanel) {
      const isOpen = !managerPanel.hasAttribute("hidden");
      toggleManagerBtn.textContent = isOpen ? dict.dyn_btn_close : dict.dyn_btn_manage;
    }

    if (cakes.length === 0) {
      dynamicGridEl.innerHTML = "";
      return;
    }

    dynamicGridEl.innerHTML = cakes.map((cake, idx) => {
      const titleEl = getLocalizedField(cake.title, "el");
      const titleEn = getLocalizedField(cake.title, "en");
      const displayTitle = currentLang === "en" ? titleEn : titleEl;
      const capEl = getLocalizedField(cake.caption, "el") || `${titleEl} (${formatCakeDate(cake.date, "el")})`;
      const capEn = getLocalizedField(cake.caption, "en") || `${titleEn} (${formatCakeDate(cake.date, "en")})`;
      const dateBadge = formatCakeDate(cake.date, currentLang);
      const tag = getLocalizedCakeTag(cake.tag, currentLang);
      const isNewest = idx === 0;
      const remoteAttr = cake.remote
        ? `data-remote="${escapeHtml(cake.remote)}" onerror="if(this.dataset.remote){this.src=this.dataset.remote;this.removeAttribute('data-remote');}"`
        : "";

      return `
        <figure class="gallery-item dynamic-cake-card" data-cake-id="${escapeHtml(cake.id)}" data-caption-el="${escapeHtml(capEl)}" data-caption-en="${escapeHtml(capEn)}">
          <div class="dynamic-cake-card__media">
            <div class="dynamic-cake-card__badges">
              <span class="cake-date-pill">${escapeHtml(dateBadge)}</span>
              ${isNewest ? `<span class="cake-latest-pill">${escapeHtml(dict.dyn_latest_badge)}</span>` : ""}
            </div>
            <img src="${escapeHtml(cake.src)}" ${remoteAttr} alt="${escapeHtml(displayTitle)}" loading="lazy" />
            <button type="button" class="cake-delete-btn" data-cake-delete="${escapeHtml(cake.id)}">${escapeHtml(dict.dyn_delete_lbl)}</button>
          </div>
          <figcaption>
            <span>${escapeHtml(tag)}</span>
            <strong class="dynamic-cake-card__title">${escapeHtml(displayTitle)}</strong>
          </figcaption>
        </figure>
      `;
    }).join("");

    if (typeof refreshCinemaReveals === "function") {
      setTimeout(refreshCinemaReveals, 30);
    }
  }

  // Set default date picker to today
  const cmDateInput = document.getElementById("cmDate");
  if (cmDateInput && !cmDateInput.value) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    cmDateInput.value = `${yyyy}-${mm}-${dd}`;
  }

  if (toggleManagerBtn && managerPanel) {
    toggleManagerBtn.addEventListener("click", () => {
      const willOpen = managerPanel.hasAttribute("hidden");
      if (willOpen) {
        managerPanel.removeAttribute("hidden");
      } else {
        managerPanel.setAttribute("hidden", "");
      }
      toggleManagerBtn.setAttribute("aria-expanded", String(willOpen));
      if (recentSectionEl) {
        recentSectionEl.classList.toggle("is-managing-cakes", willOpen);
      }
      const dict = I18N[currentLang];
      toggleManagerBtn.textContent = willOpen ? dict.dyn_btn_close : dict.dyn_btn_manage;
    });
  }

  // Compress uploaded local image file so localStorage stays lightweight and fast
  function readImageFileCompressed(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("File read failed"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => resolve(reader.result);
        img.onload = () => {
          const maxDim = 1200;
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", 0.86));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  const addCakeForm = document.getElementById("addCakeForm");
  const cmStatusNote = document.getElementById("cmStatusNote");

  if (addCakeForm) {
    addCakeForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const dict = I18N[currentLang];
      const fileInput = document.getElementById("cmFile");
      const pathInput = document.getElementById("cmPath");
      const dateVal = (document.getElementById("cmDate")?.value || "").trim();
      const titleElVal = (document.getElementById("cmTitleEl")?.value || "").trim();
      const titleEnVal = (document.getElementById("cmTitleEn")?.value || "").trim() || titleElVal;
      const rawTagKey = (document.getElementById("cmTag")?.value || "BESPOKE CAKE").trim().toUpperCase();
      const tagVal = CAKE_TAG_MAP[rawTagKey]
        ? { el: CAKE_TAG_MAP[rawTagKey].el, en: CAKE_TAG_MAP[rawTagKey].en }
        : { el: rawTagKey, en: rawTagKey };

      let imgSrc = (pathInput?.value || "").trim();
      const pickedFile = fileInput?.files && fileInput.files[0];

      if (!imgSrc && !pickedFile) {
        if (cmStatusNote) cmStatusNote.textContent = dict.cm_err_img;
        return;
      }

      if (pickedFile && !imgSrc) {
        imgSrc = await readImageFileCompressed(pickedFile);
      }

      const newCake = {
        id: "cake-" + Date.now(),
        addedAt: Date.now(),
        date: dateVal,
        tag: tagVal,
        src: imgSrc,
        title: { el: titleElVal, en: titleEnVal },
        caption: {
          el: `${titleElVal} — Soltas Coffee & Pastry`,
          en: `${titleEnVal} — Soltas Coffee & Pastry`
        }
      };

      const saved = getSavedLocalCakes();
      saved.unshift(newCake);
      saveLocalCakes(saved);

      if (fileInput) fileInput.value = "";
      if (pathInput) pathInput.value = "";
      const elIn = document.getElementById("cmTitleEl");
      const enIn = document.getElementById("cmTitleEn");
      if (elIn) elIn.value = "";
      if (enIn) enIn.value = "";

      if (cmStatusNote) cmStatusNote.textContent = dict.cm_added_ok;
      renderDynamicCakes();
    });
  }

  // Delete button handler (delegated)
  if (dynamicGridEl) {
    dynamicGridEl.addEventListener("click", (e) => {
      const delBtn = e.target.closest("[data-cake-delete]");
      if (!delBtn) return;
      e.preventDefault();
      e.stopPropagation();
      const targetId = delBtn.getAttribute("data-cake-delete");
      if (!targetId) return;

      const localList = getSavedLocalCakes().filter((c) => c.id !== targetId);
      saveLocalCakes(localList);

      const removedIds = getRemovedCakeIds();
      if (!removedIds.includes(targetId)) {
        removedIds.push(targetId);
        saveRemovedCakeIds(removedIds);
      }
      renderDynamicCakes();
    });
  }

  // Export updated cakes.js for permanent folder / GitHub Pages storage
  const exportCakesBtn = document.getElementById("exportCakesJsBtn");
  if (exportCakesBtn) {
    exportCakesBtn.addEventListener("click", () => {
      const cakes = getAllCakesSortedNewestFirst().map((c) => {
        const clean = {
          id: c.id,
          date: c.date,
          tag: c.tag,
          src: c.src,
          title: c.title,
          caption: c.caption
        };
        if (c.remote) clean.remote = c.remote;
        return clean;
      });
      const content =
        "/* Soltas Coffee & Pastry — Dynamic Cake Gallery Feed (Sorted Newest First) */\n" +
        "window.SOLTAS_CAKES = " + JSON.stringify(cakes, null, 2) + ";\n";
      const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "cakes.js";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      if (cmStatusNote) cmStatusNote.textContent = I18N[currentLang].cm_exported_ok;
    });
  }

  // Reset local overrides back to cakes.js defaults
  const resetCakesBtn = document.getElementById("resetLocalCakesBtn");
  if (resetCakesBtn) {
    resetCakesBtn.addEventListener("click", () => {
      try {
        localStorage.removeItem(CAKES_STORAGE_KEY);
        localStorage.removeItem(REMOVED_CAKES_KEY);
      } catch (_) {}
      if (cmStatusNote) cmStatusNote.textContent = I18N[currentLang].cm_reset_ok;
      renderDynamicCakes();
    });
  }

  applyLanguage(currentLang);
  handleHashChange();

  // =========================================================
  // CINEMATIC SCROLL REVEALS, PARALLAX HERO & PROGRESS BAR
  // =========================================================
  const headerEl = document.getElementById("siteHeader");
  let progressBar = null;
  if (headerEl && !headerEl.querySelector(".cinema-progress")) {
    progressBar = document.createElement("div");
    progressBar.className = "cinema-progress";
    headerEl.appendChild(progressBar);
  }

  const heroScrollCue = document.getElementById("heroScrollCue");
  if (heroScrollCue) {
    heroScrollCue.addEventListener("click", (e) => {
      e.preventDefault();
      const targetSec = document.getElementById("philosophySection");
      if (targetSec) {
        targetSec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  const heroBackdrop = document.querySelector(".hero-cinema__backdrop");

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressBar.style.width = pct + "%";
    }
    // Subtle ambient parallax drift on widescreen hero backdrop
    if (heroBackdrop && scrollTop < window.innerHeight * 1.2) {
      heroBackdrop.style.transform = `translate3d(0, ${scrollTop * 0.22}px, 0)`;
    }
  }, { passive: true });

  // =========================================================
  // V15: STAGGERED SERIF HEADLINES & CURTAIN-WIPE PHOTO REVEALS
  // =========================================================
  const prefersReducedMotion =
    "matchMedia" in window && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const staggerHeadlineSelector = ".display-xl, .display-lg, .display-md";

  function wrapHeadlineWords(el) {
    const children = Array.from(el.childNodes);
    const frag = document.createDocumentFragment();
    let wordIdx = 0;

    children.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const parts = (node.nodeValue || "").split(/(\s+)/);
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const mask = document.createElement("span");
            mask.className = "word-mask";
            const inner = document.createElement("span");
            inner.className = "word-inner";
            inner.style.setProperty("--w-idx", String(wordIdx++));
            inner.textContent = part;
            mask.appendChild(inner);
            frag.appendChild(mask);
          }
        });
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const tagName = node.tagName.toLowerCase();
        if (tagName === "br") {
          frag.appendChild(document.createElement("br"));
          return;
        }
        const parts = (node.textContent || "").split(/(\s+)/);
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const mask = document.createElement("span");
            mask.className = "word-mask";
            const inner = document.createElement(tagName);
            inner.className = (node.className ? node.className + " " : "") + "word-inner";
            inner.style.setProperty("--w-idx", String(wordIdx++));
            inner.textContent = part;
            mask.appendChild(inner);
            frag.appendChild(mask);
          }
        });
      }
    });

    el.innerHTML = "";
    el.appendChild(frag);
  }

  function prepareStaggerHeadlines(retriggerVisible) {
    document.querySelectorAll(staggerHeadlineSelector).forEach((el) => {
      // Skip if already wrapped and language did not overwrite innerHTML
      if (el.querySelector(".word-mask")) return;
      const wasVisible = el.classList.contains("is-visible");
      el.classList.add("stagger-headline");
      wrapHeadlineWords(el);
      if (prefersReducedMotion) {
        el.classList.add("is-visible");
      } else if (wasVisible && retriggerVisible) {
        el.classList.remove("is-visible");
        requestAnimationFrame(() => {
          requestAnimationFrame(() => el.classList.add("is-visible"));
        });
      }
    });
  }

  const curtainVerticalSelector = [
    ".feature-card__img",
    "#galleryGrid .gallery-item",
    ".kids-triptych .gallery-item",
    ".dynamic-cake-card"
  ].join(", ");

  const curtainHorizSelector = [
    ".split-atelier__media",
    ".editorial-row__media",
    ".showcase-media",
    ".location-storefront-card"
  ].join(", ");

  const revealTargetsSelector = [
    ".hero-cinema__copy > *:not(.stagger-headline)",
    ".hero-cinema__seal-col",
    ".hero-cinema__bottom-bar",
    ".manifesto-right > *",
    ".feature-card",
    ".split-atelier__content > *:not(.stagger-headline)",
    ".faq-card",
    ".visit-banner > *",
    ".editorial-row__text > *:not(.stagger-headline)",
    ".step-card",
    ".showcase-copy > *:not(.stagger-headline)",
    ".info-block",
    ".contact-form-card"
  ].join(", ");

  const cinemaObserver = ("IntersectionObserver" in window)
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            cinemaObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -32px 0px" })
    : null;

  function observeOrReveal(el, delayMs) {
    if (delayMs !== undefined && !el.dataset.delayAssigned) {
      el.style.transitionDelay = delayMs + "ms";
      el.dataset.delayAssigned = "1";
    }
    if (prefersReducedMotion || !cinemaObserver) {
      el.classList.add("is-visible");
    } else if (!el.classList.contains("is-visible")) {
      cinemaObserver.observe(el);
    }
  }

  function refreshCinemaReveals() {
    prepareStaggerHeadlines(false);
    const activeView = document.querySelector(".page-view.is-active") || document;

    // 1. Staggered Serif Headlines
    activeView.querySelectorAll(".stagger-headline").forEach((el) => {
      observeOrReveal(el);
    });

    // 2. Editorial Curtain-Wipe Photographs (Horizontal & Vertical)
    activeView.querySelectorAll(curtainHorizSelector).forEach((el) => {
      el.classList.add("curtain-reveal", "curtain-reveal--horiz");
      observeOrReveal(el, 40);
    });

    activeView.querySelectorAll(curtainVerticalSelector).forEach((el, idx) => {
      el.classList.add("curtain-reveal");
      observeOrReveal(el, (idx % 3) * 85);
    });

    // 3. Supporting Editorial Copy & Cards
    activeView.querySelectorAll(revealTargetsSelector).forEach((el, idx) => {
      if (el.classList.contains("stagger-headline") || el.classList.contains("curtain-reveal")) return;
      if (!el.classList.contains("reveal-cinema")) {
        el.classList.add("reveal-cinema");
      }
      observeOrReveal(el, (idx % 3) * 65);
    });
  }

  window.addEventListener("hashchange", () => setTimeout(refreshCinemaReveals, 40));
  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => setTimeout(refreshCinemaReveals, 50));
  });

  prepareStaggerHeadlines(false);
  refreshCinemaReveals();

  // =========================================================
  // V15: AMBIENT RISING ESPRESSO STEAM & WARM PENDANT BOKEH
  // =========================================================
  (function initHeroAmbientFx() {
    const canvas = document.getElementById("heroFxCanvas");
    const heroEl = document.getElementById("heroCinema");
    if (!canvas || !heroEl || prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let isHeroVisible = true;
    let steamWisps = [];
    let bokehMotes = [];

    function createSteamWisp(randomY) {
      const r = Math.min(width, height) * (0.13 + Math.random() * 0.14);
      return {
        x: width * (0.08 + Math.random() * 0.84),
        y: randomY ? height * (0.25 + Math.random() * 0.85) : height + r * 0.65,
        r: r,
        vy: 0.18 + Math.random() * 0.24,
        driftAmp: 0.22 + Math.random() * 0.35,
        driftFreq: 0.0007 + Math.random() * 0.0008,
        phase: Math.random() * Math.PI * 2,
        maxAlpha: 0.032 + Math.random() * 0.038
      };
    }

    function createBokehMote(randomY, idx, total) {
      // Cluster ~40% of warm orbs softly near the upper pendant lamp zone, rest drifting up
      const isPendantHalo = idx < total * 0.38;
      const radius = isPendantHalo
        ? 14 + Math.random() * 34
        : 2.2 + Math.random() * 7.5;
      return {
        x: isPendantHalo
          ? width * (0.32 + Math.random() * 0.62)
          : width * (0.05 + Math.random() * 0.9),
        y: isPendantHalo
          ? height * (0.06 + Math.random() * 0.36)
          : (randomY ? Math.random() * height : height + radius * 2),
        r: radius,
        vy: isPendantHalo ? (0.03 + Math.random() * 0.06) : (0.16 + Math.random() * 0.34),
        vx: (Math.random() - 0.5) * 0.16,
        pulseFreq: 0.0012 + Math.random() * 0.0018,
        phase: Math.random() * Math.PI * 2,
        baseAlpha: isPendantHalo
          ? (0.045 + Math.random() * 0.065)
          : (0.14 + Math.random() * 0.24),
        isHalo: isPendantHalo,
        hueGold: Math.random() > 0.35
      };
    }

    function resizeCanvas() {
      const rect = heroEl.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width || window.innerWidth));
      height = Math.max(420, Math.floor(rect.height || window.innerHeight));
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width < 768;
      const steamCount = isMobile ? 5 : 8;
      const bokehCount = isMobile ? 16 : 26;

      steamWisps = Array.from({ length: steamCount }, () => createSteamWisp(true));
      bokehMotes = Array.from({ length: bokehCount }, (_, i) => createBokehMote(true, i, bokehCount));
    }

    function renderFrame(now) {
      rafId = null;
      if (!isHeroVisible || document.hidden) return;

      const homeView = document.getElementById("view-home");
      if (homeView && !homeView.classList.contains("is-active")) return;

      ctx.clearRect(0, 0, width, height);

      // Layer 1: Soft Rising Espresso Steam Wisps
      for (let i = 0; i < steamWisps.length; i++) {
        const s = steamWisps[i];
        s.y -= s.vy;
        s.x += Math.sin(now * s.driftFreq + s.phase) * s.driftAmp;
        s.r += 0.035;

        const progress = 1 - (s.y + s.r * 0.3) / (height + s.r);
        const fade = Math.sin(Math.max(0, Math.min(1, progress)) * Math.PI);
        const alpha = s.maxAlpha * fade;

        if (s.y < -s.r * 0.85) {
          steamWisps[i] = createSteamWisp(false);
          continue;
        }
        if (alpha <= 0.002) continue;

        const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
        grad.addColorStop(0, `rgba(247, 241, 228, ${alpha.toFixed(4)})`);
        grad.addColorStop(0.48, `rgba(226, 181, 113, ${(alpha * 0.45).toFixed(4)})`);
        grad.addColorStop(1, "rgba(13, 12, 10, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Layer 2: Warm Pendant Amber & Gold Dust Bokeh
      for (let i = 0; i < bokehMotes.length; i++) {
        const m = bokehMotes[i];
        m.y -= m.vy;
        m.x += m.vx + Math.sin(now * 0.0009 + m.phase) * 0.12;

        if (m.isHalo) {
          if (m.y < height * 0.03) m.y = height * 0.38;
        } else if (m.y < -m.r * 2) {
          bokehMotes[i] = createBokehMote(false, i, bokehMotes.length);
          continue;
        }

        const pulse = 0.65 + 0.35 * Math.sin(now * m.pulseFreq + m.phase);
        const alpha = m.baseAlpha * pulse;

        const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r);
        if (m.hueGold) {
          g.addColorStop(0, `rgba(255, 240, 204, ${alpha.toFixed(4)})`);
          g.addColorStop(0.45, `rgba(226, 181, 113, ${(alpha * 0.62).toFixed(4)})`);
          g.addColorStop(1, "rgba(200, 150, 62, 0)");
        } else {
          g.addColorStop(0, `rgba(247, 224, 178, ${(alpha * 0.9).toFixed(4)})`);
          g.addColorStop(0.5, `rgba(200, 142, 58, ${(alpha * 0.5).toFixed(4)})`);
          g.addColorStop(1, "rgba(94, 75, 60, 0)");
        }

        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(renderFrame);
    }

    function startLoop() {
      if (!rafId && isHeroVisible && !document.hidden) {
        rafId = requestAnimationFrame(renderFrame);
      }
    }

    function stopLoop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    resizeCanvas();
    startLoop();

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resizeCanvas();
        startLoop();
      }, 160);
    }, { passive: true });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopLoop();
      else startLoop();
    });

    window.addEventListener("hashchange", () => {
      setTimeout(startLoop, 60);
    });

    if ("IntersectionObserver" in window) {
      const heroObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          isHeroVisible = entry.isIntersecting;
          if (isHeroVisible) startLoop();
          else stopLoop();
        });
      }, { threshold: 0.02 });
      heroObs.observe(heroEl);
    }
  })();

})();
