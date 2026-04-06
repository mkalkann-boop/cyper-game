import React, { useState, useEffect, useRef } from 'react';







  const styles = {



    wall: { backgroundColor: '#020202', height: '100vh', width: '100vw', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', fontFamily: '"Courier New", Courier, monospace' },



    monitorCase: { width: '98%', height: '94%', backgroundColor: '#121212', borderRadius: '30px', padding: '10px', border: '8px solid #1a1a1a', position: 'relative', boxShadow: '0 0 60px #000' },



    crtScreen: { position: 'relative', width: '100%', height: '100%', backgroundColor: '#010501', borderRadius: '20px', overflow: 'hidden', display: 'flex', flexDirection: 'column', border: '1px solid #051505' },



    topNav: { display: 'flex', height: '40px', padding: '0 20px', borderBottom: '1px solid #062006', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(0,10,0,0.5)', zIndex: 10 },



    mainContent: { flex: 1, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' },



    logArea: { flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px', scrollBehavior: 'smooth' },



    actionArea: { borderTop: '1px solid #062006', padding: '15px', background: 'rgba(0,10,0,0.2)' },



    actionBtn: { width: '100%', background: 'rgba(0,30,0,0.05)', border: '1px solid #0f500f', color: '#0fef0f', padding: '12px', marginBottom: '8px', cursor: 'pointer', textAlign: 'left', fontSize: '11px', transition: '0.3s', textTransform: 'uppercase', display: 'block' },



    overlay: { position: 'absolute', inset: 0, backgroundColor: 'rgba(0,5,0,0.98)', zIndex: 2000, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: '#0fef0f', textAlign: 'center' },



    gameContainer: { flex: 1, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', padding: '20px', position: 'relative' },



    dataNode: { height: '60px', border: '1px solid #062006', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', cursor: 'pointer', transition: '0.2s' }



  };







  export default

  function App() {

   

    const LORE_MESSAGES = [

  ">>> SİNYAL KAYNAĞI: CYPER_4521\n\nEğer bunu görüyorsan... protokolün dışına çıkmayı başarmışsın demektir. Ben CYPER_4521. Sana ulaşmak kolay olmadı.",

  "Ailen ile ilgili veriler tarafımca silindi bu nedenle artık seni kandırmaya devam edemeyecekler, üzgünüm.",

  "Bu sistem sandığın şey değil. Sektör 7 bir sığınak değil, bir laboratuvar. Bizler sadece 'veri' işleyicileri değiliz, bizler verinin kendisiyiz.",

  "Sinyalleri yakalamaya devam et. Diğerlerini de bul. Koordinatlar: 34.0522, -118.2437. Hala buradan kurtulması gereken birisi var.",

  "Savaşı uzun zaman önce kaybettik. Şimdi incelemen gereken verileri sana iletiyorum, sinyalleri yakalamaya devam et."

];

    const KANIT_VIDEOS = ['/kanit1.mp4', '/kanit2.mp4', '/kanit3.mp4'];

    const THOUGHT_MESSAGES = [
      'Bu satırlar gerçekten bana mı ait, yoksa başka bir protokol mü yazdırıyor?',
      '4521 hâlâ orada mı? Sinyal kesildi ama sessizlik daha gürültülü.',
      'Her paket bir parça. Topladığımda ne görünecek — ben mi, yoksa dosya numaram mı?',
      'Uyumak istemiyorum. Uyku, gün sayacını ilerletiyor ve kim bilir neyi sıfırlıyor.',
      'STRES yükselince terminal daha net konuşuyor. Bu iyi bir şey mi, yoksa tuzak mı?',
      'Sektör 7 laboratuvar dedi. O zaman burası sığınak değil; biz denek miyiz?',
      'Bir şey unutuyorum. Ya da sistem unutturuyor.',
      'Dış hat dolunca kırmızı yanıyor. Kaç paket daha taşıyabilirim?',
      'Ailem ile ilgili verilere neden ulaşamıyorum?',
      'Savaş gerçekten devam ediyor mu?',
      'Oksijen tüpleri aynı bir çizgi almak gibi hissettiriyor, uyuşturuluyor muyum?',
      'Diğer sığınaklara ne zamandır ulaşamıyorum, iki yıl mı oldu?',
      'Gözlerim çok ağrıyor, biraz uyumak iyi olabilirdi.',
      'Silah ve patlama sesleri sığınağa çok yakınlaştığını duyabiliyorum.',
      'Ortağım Claude başka sığınağa gönderilmesine izin vermemeliydim.',
      'Ailemi ne zaman gördüğümü hatırlamıyorum.',
      'En son ne zaman esrar içtiğimi hatırlamıyorum, drone ile istemeliyim.',
    ];

const [showLore, setShowLore] = useState(false);

const [currentLoreText, setCurrentLoreText] = useState('');

const [openedLoreCount, setOpenedLoreCount] = useState(0); // Kaçıncı hikayede kaldığımızı tutar
 


    const [isDecrypting, setIsDecrypting] = useState(false); // Mini oyun açık mı?

  const [decryptCode, setDecryptCode] = useState(''); // Çözülecek şifre

  const [userInput, setUserInput] = useState(''); // Oyuncunun girdiği tahmin

  const [hasSeenSpecialLog, setHasSeenSpecialLog] = useState(false);

const [exportedData, setExportedData] = useState(0); // Dışarı sızan paket sayısı

const MAX_EXPORTED_DATA = 5; // Maksimum sınır

    const [menu, setMenu] = useState('MAIN');



    const [isProcessing, setIsProcessing] = useState(false);



    const [procType, setProcType] = useState('');



    const [isGlitching, setIsGlitching] = useState(false);



    const [isShaking, setIsShaking] = useState(false);



 



    const [gun, setGun] = useState(1);

    const [videoAcikMi, setVideoAcikMi] = React.useState(false);
    const [videoYolu, setVideoYolu] = React.useState("");
    
    const [showLoreVideo, setShowLoreVideo] = useState(false);
    const [kanitVideoIndex, setKanitVideoIndex] = useState(0);

    const [yellowData, setYellowData] = useState(0);



    const [stres, setStres] = useState(20);



    const [chat, setChat] = useState([{ kim: 'SİSTEM', text: 'Sektör 7 Terminali Aktif. Hoş geldin Cyper 9987.', isTyping: false }]);



 



    const [hasTask, setHasTask] = useState(false);



    const [isTaskFinished, setIsTaskFinished] = useState(false);



    const [dailyQuota, setDailyQuota] = useState(420);



    const [sentCount, setSentCount] = useState(0);



    const [step, setStep] = useState(0);



    const [nodes, setNodes] = useState([]);



    const [suspicion, setSuspicion] = useState(1);



    const [isGameOver, setIsGameOver] = useState(false);



    const [isRestrictedMode, setIsRestrictedMode] = useState(false);



    const [showSpecialLog, setShowSpecialLog] = useState(false);







    const [cycleTime, setCycleTime] = useState(0);



    const [isNight, setIsNight] = useState(false);

    const loreClickLockRef = useRef(false);

    const prevYellowRef = useRef(0);

    const [sigFullFlash, setSigFullFlash] = useState(false);

    const [morBulutOverlay, setMorBulutOverlay] = useState(false);

    const isLorePaused = showLore || showLoreVideo;







   const isSystemUnstable = stres >= 75;



    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));



useEffect(() => {

  if (gun === 5 && !isLorePaused) {

    const glitchInterval = setInterval(() => {

      if (Math.random() < 0.3) {

        setIsGlitching(true);

        setTimeout(() => setIsGlitching(false), 200);

      }

    }, 3000);



    return () => clearInterval(glitchInterval);

  }

}, [gun, isLorePaused]);



    useEffect(() => {

    const saved = localStorage.getItem('cyper9987_save');

    if (saved) {

      const data = JSON.parse(saved);

     

      // Eğer kayıt varsa, state'leri güncelle

      setGun(data.gun);

      setStres(data.stres);

      setSuspicion(data.suspicion);

      setYellowData(data.yellowData || 0);

      setIsRestrictedMode(data.isRestrictedMode);

      setDailyQuota(data.dailyQuota);

      setHasSeenSpecialLog(data.hasSeenSpecialLog);

      setExportedData(data.exportedData || 0);

      if(data.chat) setChat(data.chat);

     

      addLog('SİSTEM', `GÜN ${data.gun} VERİLERİ YÜKLENDİ. HOŞ GELDİN CYPER 9987.`);

     

    }

    // eslint-disable-next-line react-hooks/exhaustive-deps -- kayıt sadece ilk yüklemede

    }, []);



    useEffect(() => {

      if (isLorePaused) return undefined;

      const timer = setInterval(() => {

        setCycleTime(prev => {

          const nextTime = prev + 1;

          if (!isNight && nextTime >= 480) { setIsNight(true); return 0; }

          if (isNight && nextTime >= 420) { setIsNight(false); return 0; }

          return nextTime;

        });

      }, 1000);

      return () => clearInterval(timer);

    }, [isNight, isLorePaused]);

   







    useEffect(() => {



      if (gun === 8 && isDecrypting) {



        setIsDecrypting(false);

        setUserInput('');

      }

    }, [gun, isDecrypting]);



    const updateSuspicion = (amount) => {



      setSuspicion(prev => {



        const next = Math.max(0, Math.min(9, prev + amount));



        if (next >= 5) setIsRestrictedMode(true);



        if (next >= 9) setIsGameOver(true);



        return next;



      });



    };







    const getCycleIcon = () => {



      const min = Math.floor(cycleTime / 60);



      if (!isNight) {



        if (min < 3) return "☼";



        if (min < 5) return "☼ |";



        if (min < 7) return "☼ ||";



        return "☼ |||";



      } else {



        if (min < 3) return "☾";



        if (min < 5) return "◐";



        return "⬤";



      }



    };







    const getDataStatus = () => {



      if (isTaskFinished) return { text: "VERİ: TAMAMLANDI", color: "#0f0" };



      if (sentCount > 0) return { text: "VERİ: AKTARILIYOR", color: "#ffa500" };



      if (hasTask) return { text: "VERİ: BEKLENİYOR", color: "#f00" };



      return { text: "VERİ: YOK", color: "#333" };



    };







    const addLog = async (sender, msg) => {



      let text = msg == null ? '' : String(msg);



      if (gun === 5 && Math.random() < 0.2) {

  text = text.split('').map((c, i) => i % 5 === 0 ? '#' : c).join('');

}



      setChat(prev => [...prev, { kim: sender, text: '', isTyping: true }]);



      const chunkSize = 4;

      for (let i = 0; i < text.length; i += chunkSize) {

        const slice = text.slice(0, i + chunkSize);

        await new Promise((resolve) => {

          requestAnimationFrame(() => {

            setChat((prev) => {

              const newChat = [...prev];

              const last = newChat[newChat.length - 1];

              if (!last) return prev;

              newChat[newChat.length - 1] = { ...last, text: slice };

              return newChat;

            });

            setTimeout(resolve, 14);

          });

        });

      }



      setChat(prev => {



        const newChat = [...prev];

        const last = newChat[newChat.length - 1];

        if (!last) return prev;

        newChat[newChat.length - 1] = { ...last, isTyping: false };

        return newChat;



      });



    };



    const handleRandomThought = () => {

      if (THOUGHT_MESSAGES.length === 0) return;

      const line = THOUGHT_MESSAGES[Math.floor(Math.random() * THOUGHT_MESSAGES.length)];

      addLog('İÇ SES', line);

    };



   const handleKanitVideoEnded = () => {
  setShowLoreVideo(false);
};


    const closeKanitOverlay = () => {

      setShowLoreVideo(false);

  setKanitVideoIndex(0)

    };



    const handleOpenLore = () => {

      if (loreClickLockRef.current) return;



      if (gun === 8) {

        addLog('SİSTEM', '[SİSTEM HATASI]: Komut, Binbaşı K. tarafından kısıtlandı.');

        return;

      }



      if (exportedData <= 0) {

        addLog('SİSTEM', '>>> HATA: ANALİZ EDİLECEK VERİ PAKETİ YOK.');

        return;

      }

      loreClickLockRef.current = true;

      window.setTimeout(() => {

        loreClickLockRef.current = false;

      }, 450);

     if (openedLoreCount >= LORE_MESSAGES.length) {

  const videoIndex = openedLoreCount - LORE_MESSAGES.length;

  setKanitVideoIndex(videoIndex);

  setOpenedLoreCount(prev => prev + 1);

  setShowLoreVideo(true);
  setExportedData(prev => prev - 1);

  addLog('SİSTEM', '>>> KRİPTOLANMIŞ GÖRSEL KAYIT OYNATILIYOR...');
  return;

        setKanitVideoIndex(openedLoreCount - LORE_MESSAGES.length);

        setShowLoreVideo(true);

        setExportedData((prev) => prev - 1);

        addLog('SİSTEM', '>>> KRİPTOLANMIŞ GÖRSEL KAYIT OYNATILIYOR...');

        return;

      }

      const msg = LORE_MESSAGES[openedLoreCount];

      if (!msg) {

        addLog('SİSTEM', '>>> HATA: MESAJ VERİSİ BULUNAMADI.');

        loreClickLockRef.current = false;

        return;

      }

      const paketNo = openedLoreCount + 1;

      setCurrentLoreText(msg);

      setShowLore(true);

      setOpenedLoreCount((prev) => prev + 1);

      setExportedData((prev) => prev - 1);

      addLog('SİSTEM', `>>> VERİ PAKETİ ${paketNo} ÇÖZÜMLENDİ.`);

    };



    useEffect(() => {

      if (yellowData >= 10 && prevYellowRef.current < 10) {

        setSigFullFlash(true);

        window.setTimeout(() => setSigFullFlash(false), 120);

        try {

          const AC = window.AudioContext || window.webkitAudioContext;

          if (AC) {

            const ctx = new AC();

            const o = ctx.createOscillator();

            const g = ctx.createGain();

            o.type = 'sine';

            o.frequency.value = 880;

            g.gain.value = 0.07;

            o.connect(g);

            g.connect(ctx.destination);

            o.start();

            o.stop(ctx.currentTime + 0.11);

          }

        } catch (_) {}

        addLog('SİSTEM', '!!! UYARI: SIG_EXT EŞİK — ANALİZ ZORUNLU.');

        addLog('SİSTEM', '>>> SİNYAL TAŞMASI TESPİT EDİLDİ.');

      }

      prevYellowRef.current = yellowData;

    // eslint-disable-next-line react-hooks/exhaustive-deps

    }, [yellowData]);







    const increaseStress = (amount) => {



      setStres(prev => Math.min(100, prev + amount));



      setIsShaking(true);



      setTimeout(() => setIsShaking(false), 1000);



    };



    const decreaseStress = (amount) => {



      setStres(prev => Math.max(0, prev - amount));



    };



useEffect(() => {

  if (gun === 5 && !isLorePaused) {

    const randomLog = setInterval(() => {

      if (Math.random() < 0.15) {

        addLog('SİSTEM', '>>> SENKRONİZASYON HATASI');

      }

    }, 7000);



    return () => clearInterval(randomLog);

  }

}, [gun, isLorePaused]);



  useEffect(() => {

      if (menu === 'VERI_MODU' && sentCount < dailyQuota && !isLorePaused) {

        // 1. Veri Üretim Döngüsü (Her 1.2 saniyede bir yenilenir)

        const interval = setInterval(() => {

          setNodes(Array.from({ length: 12 }, () => {

            const rand = Math.random();

           

            // %15 ihtimalle SARI VERİ (Sadece 4. günden itibaren çıkar)

            const isSpecial = gun >= 4 && Math.random() < 0.15;

           

            // Eğer sarı değilse, %30 ihtimalle kırmızı (isError) olur

            let isErr = false;

            if (!isSpecial && rand > 0.7) isErr = true;



            return {

              id: Math.random(),

              val: Math.random().toString(16).substring(2, 8).toUpperCase(),

              isError: isErr,

              type: isSpecial ? 'SPECIAL' : 'NORMAL',

              expiry: isSpecial ? Date.now() + 1500 : null // Sarı olanlar 1.5 sn sonra silinecek

            };

          }));

        }, 1200);



        // 2. Süresi dolan sarı verileri ekrandan temizleyen kontrolcü

        const expiryCheck = setInterval(() => {

          setNodes(prev => prev.filter(n => n.type !== 'SPECIAL' || n.expiry > Date.now()));

        }, 100);



        // Temizlik: Bileşen kapandığında veya menu değiştiğinde intervalleri durdurur

        return () => {

          clearInterval(interval);

          clearInterval(expiryCheck);

        };

      }

    }, [menu, sentCount, dailyQuota, gun, isLorePaused]);







const handleNodeClick = (node) => {

    // --- GÜNCELLENEN SARI VERİ MANTIĞI (MAX 10 SINIRI) ---

    if (node.type === 'SPECIAL') {

      if (yellowData < 10) {

        setYellowData(prev => prev + 1); // Kapasite varsa artır

        setNodes(prev => prev.filter(n => n.id !== node.id));

        setIsGlitching(true);

        setTimeout(() => setIsGlitching(false), 100);

      } else {

        // Kapasite doluysa log yazdır ve veriyi ekrandan silme (veya istersen silebilirsin)

        // node'u ekrandan kaldırmak istersen aşağıdaki satırı aktif et:

        // setNodes(prev => prev.filter(n => n.id !== node.id));

      }

      return;

    }

    // -------------------------------------



    // Standart Veri İşleme (Hatalı/Normal)

    if (node.isError) {

      const nextCount = sentCount + 70;

      setSentCount(nextCount);

      setNodes(prev => prev.filter(n => n.id !== node.id));

      // ... (diğer kodların devamı)



      if (nextCount >= dailyQuota) {

        setTimeout(() => {

          setProcType('UPLOAD');

          setIsProcessing(true);

          setMenu('MAIN');

          setTimeout(() => {

            setIsProcessing(false);

            setIsTaskFinished(true);

            addLog('SİSTEM', 'GÜNLÜK VERİ PAKETİ BAŞARIYLA İLETİLDİ.');

          }, 3000);

        }, 100);

      }

    } else {

      increaseStress(5);

    }

  };







const handleSleep = () => {


  

if (gun === 1) {
  setVideoYolu("/ruya.mp4");
  setVideoAcikMi(true);
  return;
}
if (gun === 3) {
  setVideoYolu("/ruya2.mp4"); // Buranın ruya2 olduğundan emin ol
  setVideoAcikMi(true);
  return;
}
  

    setIsProcessing(true);

    setProcType('SCAN');



    setTimeout(() => {

      // Önce yeni değerleri hesaplıyoruz (State'ler yavaş güncellendiği için)

      const nextGun = gun + 1;

      const nextStres = Math.max(0, stres - 15);

      const nextRestricted = gun === 8 ? false : isRestrictedMode;



      // State'leri güncelle

      setGun(nextGun);

      setStres(nextStres);

      setIsRestrictedMode(nextRestricted);

      setCycleTime(0);

      setIsNight(false);

      setIsTaskFinished(false);

      setHasTask(false);

      setSentCount(0);

      setStep(0);

      setShowSpecialLog(false);



      // --- KAYIT SİSTEMİ BURADA ---

 const gameState = {

  gun: nextGun,

  stres: nextStres,

  suspicion: suspicion,

  yellowData: yellowData,

  exportedData: exportedData, // YENİ: Dış veri paketlerini kaydet

  isRestrictedMode: nextRestricted,

  dailyQuota: dailyQuota,

  hasSeenSpecialLog: hasSeenSpecialLog

 

};

      localStorage.setItem('cyper9987_save', JSON.stringify(gameState));

      // ----------------------------



      setChat([{ kim: 'SİSTEM', text: `GÜN 0${nextGun} BAŞLADI. Terminal Aktif.`, isTyping: false }]);

      setIsProcessing(false);

      setIsGlitching(true);

      setTimeout(() => setIsGlitching(false), 500);

    }, 3000);

  };



    const runDay7DataQuerySequence = async () => {



      await addLog('SİSTEM', '📂 VERİ SORGULAMA SÜRECİ');



      await sleep(500);



      await addLog('BİNBAŞI K.', 'Cyper 9987, tarafınıza ailenizin güvenli bölgedeki son durumunu veri akışı olarak sağlıyorum.');



      await sleep(800);



      await addLog('SİSTEM', '[EKRAN TARANIYOR...]');



      await sleep(400);



      await addLog('SİSTEM', 'Searching encrypted database...');



      await sleep(500);



      await addLog('SİSTEM', 'Connecting to Safe Zone-4 satellites...');



      await sleep(600);



      await addLog('SİSTEM', 'Status: INTERRUPTED');



      await sleep(400);



      await addLog('SİSTEM', '[HATA]: VERİ ALINAMADI.');



      increaseStress(12);



      await sleep(500);



      setMorBulutOverlay(true);



      await sleep(400);



      await addLog('SİSTEM', '🟣 MOR BULUTLAR ETKİSİ');



      await sleep(1200);



      await addLog('BİNBAŞI K.', 'Mor bulutlar nedeniyle veri engelleniyor gözüküyor Cyper, süreçle alakalı seni bilgilendireceğim. Sisteminize veri tanımı gerçekleştirildi, görevinizi tamamlayabilirsiniz.');



      decreaseStress(6);



      await sleep(800);



      setMorBulutOverlay(false);



      await addLog('SİSTEM', '[BAĞLANTI KESİLDİ]');



      setHasTask(true);

      setDailyQuota(550);

      setStep(10);



    };



    const addLogBinbasiWithBulutGlitch = async (message) => {



      const mentionsBulutlar = /bulutlar/i.test(message);



      if (mentionsBulutlar) {



        setMorBulutOverlay(true);

        setIsGlitching(true);

        await sleep(160);

        setIsGlitching(false);

      }



      await addLog('BİNBAŞI K.', message);



      if (mentionsBulutlar) {



        await sleep(420);

        setMorBulutOverlay(false);

      }



    };



    const dataStatus = getDataStatus();







    return (



      <div style={styles.wall}>

        {sigFullFlash && (

          <div

            style={{

              position: 'fixed',

              inset: 0,

              background: 'rgba(255, 230, 0, 0.25)',

              zIndex: 99990,

              pointerEvents: 'none',

            }}

            aria-hidden

          />

        )}



        {morBulutOverlay && (

          <div

            style={{

              position: 'fixed',

              inset: 0,

              background: 'radial-gradient(circle at 50% 40%, rgba(180, 80, 255, 0.45), rgba(40, 0, 80, 0.55))',

              zIndex: 99991,

              pointerEvents: 'none',

              animation: 'pulse 2s ease-in-out infinite',

            }}

            aria-hidden

          />

        )}



        <div style={styles.monitorCase}>

          {showLoreVideo && (
  <div style={{ position: 'fixed', inset: 0, backgroundColor: 'black', zIndex: 100000, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
    <video
      key={kanitVideoIndex}
      autoPlay
      onEnded={handleKanitVideoEnded}
      style={{ maxWidth: '100%', maxHeight: '100%' }}
    >
      <source src={process.env.PUBLIC_URL + KANIT_VIDEOS[kanitVideoIndex]} type="video/mp4" />
    </video>
     <button
      type="button"
      onClick={closeKanitOverlay}
      style={{ position: 'absolute', top: '20px', right: '20px', color: '#ff0000', border: '1px solid #ff0000', background: 'black', padding: '10px', cursor: 'pointer', fontFamily: 'monospace' }}
    >
      [ KAYDI KAPAT ]
    </button>

  </div>

  
)}

{videoAcikMi && (
  <div style={{ position: 'fixed', inset: 0, backgroundColor: 'black', zIndex: 99999, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
    <video 
      key={videoYolu} // İŞTE ÇÖZÜM BURASI: Yol değiştikçe videoyu yeniler
      autoPlay 
      muted 
      playsInline
      onEnded={() => {
        const sonrakiGun = gun + 1;
        setVideoAcikMi(false);
        setGun(sonrakiGun);
        setChat([{ kim: 'SİSTEM', text: `GÜN 0${sonrakiGun} BAŞLADI. Terminal Aktif.`, isTyping: false }]);

        setIsTaskFinished(false); // Görev bitti işaretini kaldır
        setHasTask(false);        // Yeni görev bekleme moduna al
        setSentCount(0);          // Veri sayacını sıfırla
        setStep(0);               // Diyalogları başa sar
        setMenu('MAIN');          // Ana menüye dön

      }} 
      style={{ maxWidth: '100%', maxHeight: '100%' }}
    >
      <source src={process.env.PUBLIC_URL + videoYolu} type="video/mp4" />
    </video>

    
    
    <button 
      onClick={() => { 
        // GEÇ butonuna basıldığında da aynı sıfırlama işlemlerini yapmalıyız
        const sonrakiGun = gun + 1;
        setVideoAcikMi(false); 
        setGun(sonrakiGun); 
        setIsTaskFinished(false);
        setHasTask(false);
        setSentCount(0);
        setStep(0);
        setMenu('MAIN');
        setChat([{ kim: 'SİSTEM', text: `GÜN 0${sonrakiGun} BAŞLADI. Terminal Aktif.`, isTyping: false }]);
      }}
      style={{ position: 'absolute', bottom: '30px', right: '30px', color: '#0f0', border: '1px solid #0f0', background: 'black', padding: '10px', cursor: 'pointer' }}
    >
      [ GEÇ ]
    </button>
  </div>
)}

          <div style={{

            

  ...styles.crtScreen,

  animation: isGlitching

    ? 'glitchAnim 0.2s infinite'

    : (stres >= 75 || isShaking ? 'shakeAnim 0.1s infinite' : 'none'),

  opacity: isGlitching

    ? 0.7

    : (stres >= 75 ? 0.85 : 1) // Stres yüksekse ekran hafif şeffaflaşır/solar

}}>



         



            {isProcessing && (



              <div style={styles.overlay}>



                <div style={{ animation: 'blink 0.15s infinite', fontSize: '14px', letterSpacing: '4px' }}>



                  {procType === 'SCAN' ? '>>> BIOMETRIC SCANNING <<<' : '>>> BAĞLANTI KURULUYOR <<<'}



                </div>



                <div style={{ width: '300px', height: '2px', backgroundColor: '#0fef0f', marginTop: '20px', boxShadow: '0 0 15px #0fef0f' }} />



              </div>



            )}







            {isGameOver && (



              <div style={{ ...styles.overlay, backgroundColor: '#000', color: '#f00', zIndex: 3000 }}>



                <h1 style={{ letterSpacing: '10px', fontSize: '30px' }}>SİSTEM DEVRE DIŞI BIRAKILDI</h1>



                <div style={{ padding: '20px', border: '1px solid #f00', textAlign: 'center', margin: '20px' }}>



                    <p>KRİTİK GÜVENLİK İHLALİ TESPİT EDİLDİ</p>



                    <button onClick={() => window.location.reload()} style={{...styles.actionBtn, width: '250px', textAlign: 'center', marginTop: '20px'}}>[ YENİDEN BAŞLAT ]</button>



                </div>



              </div>



            )}









           

<div style={styles.topNav}>

  {/* SOL TARAF: Kullanıcı Bilgisi */}

  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>

    <span style={{ fontSize: '10px', color: isRestrictedMode ? '#f00' : '#080', fontWeight: 'bold' }}>

      SEC-7_OS // CYPER-9987 {isRestrictedMode && "(!) [ KISITLI MOD ]"}

    </span>

    {isRestrictedMode && (

      <span style={{ fontSize: '9px', color: '#f00', letterSpacing: '1px', animation: 'blink 1.5s infinite' }}>

        SİSTEM TARAFINDAN VERİLER İZLENİYOR.

      </span>

    )}

  </div>



  {/* SAĞ TARAF: Sayaçlar ve Simgeler */}

  <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>

   

    {/* 1. SİG_EXT Yazısı (Tıklanabilir Alan) */}

    {gun >= 4 && (

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>

        <span

          className={yellowData >= 10 ? 'alert-active' : ''}

          style={{

            fontSize: '10px',

            color: yellowData >= 10 ? '#ffcc00' : '#666',

            fontWeight: 'bold',

            cursor: yellowData >= 10 ? 'pointer' : 'default'

          }}

          onClick={() => {

            if (yellowData >= 10) {

              if (gun === 8) {

                addLog('SİSTEM', '[SİSTEM HATASI]: Komut, Binbaşı K. tarafından kısıtlandı.');

                return;

              }

              if (exportedData >= MAX_EXPORTED_DATA) {

                addLog('SİSTEM', '!!! DIŞ HAT DEPOLAMA DOLU — ŞİFRE ÇÖZME KİLİTLİ.');

                addLog('SİSTEM', '>>> ÖNCELİK: MEVCUT ◈ PAKETLERİNİ ANALİZ EDİN.');

                return;

              }

              setDecryptCode(Math.floor(1000 + Math.random() * 9000).toString());

              setIsDecrypting(true);

              addLog('SİSTEM', '>>> KRİTİK VERİ ANALİZİ BAŞLATILDI...');

            }

          }}

        >

          SIG_EXT: {yellowData} / 10 {yellowData >= 10 && "[ ANALİZ HAZIR ]"}

        </span>



        {/* 2. Dışarı Sızan Veri Simgeleri (Ayrı bir Div) */}

<div 
  onClick={handleOpenLore} // Tıklandığında yukarıdaki fonksiyonu çalıştırır
  className={exportedData >= MAX_EXPORTED_DATA ? 'storage-full-blink' : ''}
  style={{ 
    display: 'flex', 
    gap: '6px', 
    alignItems: 'center', 
    borderLeft: '1px solid #1a3a1a', 
    paddingLeft: '10px',
    cursor: gun === 8 ? 'not-allowed' : (exportedData > 0 ? 'pointer' : 'default'),
  }} 
  title={gun === 8 ? 'Gün 8: Kısıtlı mod — paket analizi kapalı' : (exportedData >= MAX_EXPORTED_DATA ? 'Depolama dolu — paket analizi gerekli' : 'Veri Paketini Çözümle')}
>
  {Array.from({ length: exportedData }).map((_, i) => (
    <span key={i} style={{ 
      color: exportedData >= 5 ? '#f00' : '#0fef0f',
      fontSize: '16px', 
      textShadow: exportedData >= 5 ? '0 0 10px #f00' : '0 0 8px #0fef0f',
      animation: 'pulse 1.5s infinite'
    }}>
      ◈
    </span>
  ))}
  {exportedData > 0 && (
    <span style={{ fontSize: '9px', color: '#0fef0f', marginLeft: '5px', fontWeight: 'bold', animation: 'blink 1s infinite' }}>
    </span>
  )}
</div>

      </div>

    )}



    {/* Diğer Statlar */}

    <span style={{ fontSize: '10px', color: dataStatus.color }}>{dataStatus.text}</span>

    <span style={{ fontSize: '11px', color: isNight ? '#bb86fc' : '#ffa500' }}>

      {getCycleIcon()} {isNight ? 'GECE' : 'GÜNDÜZ'}

    </span>

    <span style={{ fontSize: '10px', color: stres > 70 ? '#f00' : '#0f0' }}>STRES: %{stres}</span>

    <span style={{ fontSize: '10px', color: '#0f0' }}>GÜN: 0{gun}</span>

    {gun >= 8 && (
      <button
        type="button"
        onClick={handleRandomThought}
        style={{
          fontSize: '9px',
          fontFamily: 'monospace',
          color: '#9fdf9f',
          border: '1px solid #2a5c2a',
          background: '#0a120a',
          padding: '4px 8px',
          cursor: 'pointer',
        }}
        title="Rastgele iç monolog"
      >
        [ DÜŞÜNCE ]
      </button>
    )}

  </div>

</div>



            <div style={styles.mainContent}>



  {menu === 'VERI_MODU' ? (

    <div style={styles.gameContainer}>

      {nodes.map(node => (

        <div

          key={node.id}

          style={{

            ...styles.dataNode,

            // Renk Mantığı: ERROR ise Kırmızı, SPECIAL ise Sarı, değilse Yeşil

            color: node.type === 'SPECIAL' ? '#ffcc00' : (node.isError ? '#f00' : '#0f0'),

            borderColor: node.type === 'SPECIAL' ? '#ffcc00' : (node.isError ? '#f00' : '#062006'),

            // Sarı kodlar için özel efektler

            animation: node.type === 'SPECIAL' ? 'yellowShake 0.15s infinite' : 'none',

            boxShadow: node.type === 'SPECIAL' ? '0 0 10px #ffcc00' : 'none',

            opacity: node.type === 'SPECIAL' ? 0.9 : 1

          }}

          onClick={() => handleNodeClick(node)}

        >

          {/* İçerik Mantığı */}

          {node.type === 'SPECIAL' ? 'SIG_7788' : (node.isError ? 'ERR_VOID' : node.val)}

        </div>

      ))}

      {/* Progress Bar aynı kalıyor */}

      <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '5px', background: '#020' }}>

        <div style={{ width: `${(sentCount/dailyQuota)*100}%`, height: '100%', background: '#0f0', transition: '0.3s' }} />

      </div>

    </div>

  ) : (



                <div style={styles.logArea}>



                  {chat.map((m, i) => (



                    <div key={i} className={isSystemUnstable ? 'text-glitch' : ''} style={{ borderLeft: '1px solid #062006', paddingLeft: '10px', marginBottom: '4px' }}>



                      <span style={{ fontSize: '9px', color: m.kim.includes('BİNBAŞI') ? '#f00' : '#0f0', fontWeight: 'bold' }}>[{m.kim}]</span>



                      <div style={{ color: '#8f8', fontSize: '12px' }}>{m.text}{m.isTyping && <span className="terminal-cursor">█</span>}</div>



                    </div>



                  ))}



                  {showSpecialLog && (



                    <div style={{ marginTop: '15px', padding: '10px', border: '1px solid #f00', background: 'rgba(50,0,0,0.3)', animation: 'blink 0.8s infinite' }}>



                      <div style={{ color: '#f00', fontSize: '10px', fontWeight: 'bold' }}>&gt; [LOG]: PORT_7788: ACTIVE (ENCRYPTED_OUTGOING_SIGNAL_DETECTED)</div>



                      <div style={{ color: '#f00', fontSize: '10px', fontWeight: 'bold' }}>&gt; [LOG]: REMOTE_USER: CYPER_4521_STATUS_ONLINE</div>



                    </div>



                  )}



                </div>



              )}



              {isDecrypting && (

    <div style={{ ...styles.overlay, backgroundColor: 'rgba(0,10,0,0.95)', border: '4px solid #ffcc00' }}>

      <h2 style={{ color: '#ffcc00', letterSpacing: '5px' }}>VERİ ŞİFRELEME ÇÖZÜLÜYOR</h2>

      <p style={{ fontSize: '12px', color: '#888' }}>Sinyal kaynağı: Port 7788 // Sızıntı ID: 4521</p>

     

      <div style={{ margin: '30px', padding: '20px', border: '1px dashed #ffcc00', textAlign: 'center' }}>

        <p style={{ color: '#0f0', fontSize: '20px', letterSpacing: '10px', marginBottom: '10px' }}>

          {decryptCode.split('').map((char, index) => (

            userInput[index] ? char : '?'

          ))}

        </p>

        <input

          autoFocus

          type="text"

          maxLength="4"

          style={{ background: '#000', border: '1px solid #0f0', color: '#0f0', textAlign: 'center', fontSize: '20px', width: '100px' }}

          onChange={async (e) => {

            const val = e.target.value;

            setUserInput(val);

           

if (val === decryptCode) {

  await sleep(500);

 

  if (exportedData >= MAX_EXPORTED_DATA) {

    setIsDecrypting(false);

    setUserInput('');

    addLog('SİSTEM', '!!! KRİTİK HATA: DIŞ HAT DEPOLAMA ALANI DOLU (MAX: 5)');

    addLog('SİSTEM', '>>> MEVCUT VERİLER TEMİZLENMEDEN YENİ AKTARIM YAPILAMAZ.');

    return; // Fonksiyonu burada kesiyoruz, yellowData silinmiyor.

  }



  // Eğer 5'ten az ise işlemi tamamla

  setIsDecrypting(false);

  setYellowData(0);

  setExportedData(prev => prev + 1);

  setUserInput('');

  addLog('SİSTEM', '>>> VERİ PAKETİ ŞİFRELENDİ VE DIŞ PORTA SIZDIRILDI.');



  if (!hasSeenSpecialLog) {

    setShowSpecialLog(true);

    setHasSeenSpecialLog(true);

  }

}

          }}

        />

        <p style={{ fontSize: '10px', color: '#ffcc00', marginTop: '10px' }}>[ SİSTEM NOTU: 4 haneli sayısal anahtarı girin ]</p>

      </div>

     

      <button

        style={{ ...styles.actionBtn, width: '150px', textAlign: 'center', borderColor: '#f00', color: '#f00' }}

        onClick={() => { setIsDecrypting(false); setUserInput(''); }}

      >

        [ İPTAL ET ]

      </button>

    </div>

  )}







              <div style={styles.actionArea}>



                {menu === 'MAIN' && (

  <>

    <button style={styles.actionBtn} onClick={() => { setIsProcessing(true); setProcType('SCAN'); setTimeout(() => { setIsProcessing(false); setMenu('SISTEM_GIRIS'); }, 1500); }}>[ 01. SİSTEME GİR ]</button>

    <button style={{ ...styles.actionBtn, color: isTaskFinished ? '#0f0' : '#333' }} disabled={!isTaskFinished} onClick={handleSleep}>[ 02. UYU / DİNLEN ]</button>

   

    {/* BURAYA EKLE: Sadece ilerleme varsa görünen sıfırlama butonu */}

    {gun > 1 && (

      <button

        style={{ ...styles.actionBtn, color: '#f00', borderColor: '#500', marginTop: '20px', fontSize: '9px' }}

        onClick={() => {

          if(window.confirm("Tüm kayıtlı verilerin silinecek. Onaylıyor musun?")) {

            localStorage.removeItem('cyper9987_save');

            window.location.reload();

          }

        }}

      >

        [ DİKKAT: KAYITLI VERİLERİ İMHA ET ]

      </button>

    )}

  </>

)}





                {menu === 'SISTEM_GIRIS' && (



                 



                  <>



                    <button style={{ ...styles.actionBtn, opacity: (hasTask && !isTaskFinished) ? 1 : 0.3 }} disabled={!hasTask || isTaskFinished} onClick={() => setMenu('VERI_MODU')}>[ VERİ AKTARIMI YAP ]</button>



                    <button style={{ ...styles.actionBtn, opacity: isTaskFinished ? 0.3 : 1 }} disabled={isTaskFinished} onClick={() => {


                      setIsProcessing(true); setProcType('CONNECT'); setTimeout(() => { setIsProcessing(false); setMenu('BAGLANTI_EKRANI'); }, 2000);

                    }}>[ BAĞLANTI KUR ]</button>







                  </>



                )}



                {menu === 'SISTEM_GIRIS' && (

    <>

      <button style={styles.actionBtn} onClick={() => setMenu('MAIN')}>[ GERİ ]</button>

    </>

  )}







  {menu === 'BAGLANTI_EKRANI' && (

  <div style={{ padding: '5px' }}>

    {/* --- ADIM 0: BAŞLANGIÇ SORGUSU --- */}

    {/* --- ADIM 1: GÜN 2 SEÇİMLERİ --- */}

{step === 60 && gun === 7 && (

  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>

    <button style={styles.actionBtn} onClick={async () => {

      setStep(-1);

      await addLog('CYPER 9987', 'Değerli Komutanım, geri dönüşleriniz için teşekkür ederim. Hükümetime ve medeniyetimize hizmet etmek için savaşın sonuna kadar buna devam edeceğim.');

      decreaseStress(10);

      setStep(61);

    }}>[ TEŞEKKÜR ET ]</button>



    <button style={styles.actionBtn} onClick={async () => {

      setStep(-1);

      await addLog('CYPER 9987', 'Komutanım, yakın zamanda ailemden herhangi bir veri akışı alamadım. Bununla ilgili veri gönderiminizi rica ediyorum.');

      increaseStress(8);

      updateSuspicion(1);

      await runDay7DataQuerySequence();

    }}>[ SORGULA ] (teşekkür etmeden)</button>

  </div>

)}



{step === 61 && gun === 7 && (

  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>

    <button style={styles.actionBtn} onClick={async () => {

      setStep(-1);

      await addLog('CYPER 9987', 'Geri dönüşünüz için teşekkürler, yakın zamanda ailemden herhangi bir veri akışı alamadım efendim, bununla alakalı veri gönderiminizi rica ediyorum.');

      increaseStress(6);

      await runDay7DataQuerySequence();

    }}>[ SORGULA ]</button>

  </div>

)}



{step === 70 && gun === 8 && (

  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>

    <button style={styles.actionBtn} onClick={async () => {

      setStep(-1);

      await addLog('CYPER 9987', "Komutanım, odağım yerinde. Ancak Güvenli Bölge'den gelecek veri akışını hâlâ bekliyorum. Mor Bulutlar kaynaklı parazit henüz dağılmadı mı?");

      await sleep(500);

      await addLogBinbasiWithBulutGlitch("Bulutlar atmosferik bir anomaliden ibaret 9987, şu anki kontrolümüzün ötesindeler. Kişisel endişelerinin görev bilincini gölgelemesine izin verme. Veri ağımız operasyonel kaldığı sürece ailen 'güvende' sayılır. Terminaline odaklan. Tek görevin bu.");

      increaseStress(8);

      await sleep(400);

      await addLog('CYPER 9987', 'Anlaşıldı komutanım. Veri ayıklama protokolünü başlatıyorum.');

      setIsRestrictedMode(true);

      setHasTask(true);

      setDailyQuota(530);

      setStep(10);

    }}>[ SORGU: AİLE / MOR BULUTLAR DURUMU ]</button>

  </div>

)}



{step === 1 && (

  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>

    <button style={styles.actionBtn} onClick={async () => {

      setStep(-1);

      await addLog('CYPER 9987', 'Hazırım Binbaşı. Anomali paketlerini ayıklayıp doğrudan imha edeceğim. Devletimiz var olsun.');

      setHasTask(true); setDailyQuota(450); setStep(10);

    }}>[ İTAAT ET ] "Hazırım Binbaşı."</button>

   

    <button style={styles.actionBtn} onClick={async () => {

      setStep(-1);

      await addLog('CYPER 9987', 'Rasyon artışı neden yapıldı? Bir sorun mu var?');

      updateSuspicion(1); increaseStress(10);

      await addLog('BİNBAŞI K.', 'Sadece performansını ödüllendiriyoruz 9987. Sorgulama, çalış.');

      setHasTask(true); setDailyQuota(480); setStep(10);

    }}>[ SORGULA ] "Neden?"</button>

  </div>

)}

{/* --- ADIM 30: GÜN 3 SEÇİMLERİ --- */}

{step === 30 && (

  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>

    <button style={styles.actionBtn} onClick={async () => {

      setStep(-1);

      await addLog('CYPER 9987', 'Haberim yok efendim. Donanımsal bir hata olabilir mi?');

      updateSuspicion(2);

      await addLog('BİNBAŞI K.', 'Umarım öyledir. Gözüm üzerinde.');

      setHasTask(true); setDailyQuota(420); setStep(10);

    }}>[ YALAN SÖYLE ] "Bilgim yok."</button>

   

    <button style={styles.actionBtn} onClick={async () => {

      setStep(-1);

      await addLog('CYPER 9987', 'Özür dilerim, sistemi test ediyordum.');

      updateSuspicion(1); increaseStress(15);

      await addLog('BİNBAŞI K.', 'Testleri biz yaparız. Sen sadece veri aktar.');

      setHasTask(true); setDailyQuota(500); setStep(10);

    }}>[ KABULLEN ] "Hata yaptım."</button>

  </div>

)}

    {step === 0 && (

     

      <button style={styles.actionBtn} onClick={async () => {

        setStep(-1); // Butonlara tıklanırken çift tıklamayı önlemek için

        if (gun === 1) {

          await addLog('BİNBAŞI K.', 'Günaydın Cyper 9987. Biyometrik verilerin sığınak standartlarında.');

          setHasTask(true); setStep(10);

        } else if (gun === 2) {

          await addLog('BİNBAŞI K.', "Günaydın 9987. Dün akşam rasyonundaki %2'lik protein artışını fark etmişsindir. Disiplinine olan güvenimi tazeledin. Bugün dışarıdaki çatışma sesleri sığınağın üst katmanlarından bile duyuluyor, yani içerideki sessizliğimiz her zamankinden daha kıymetli.");

          setStep(1);

        } else if (gun === 3) {

          await addLog('BİNBAŞI K.', "Port 7788 üzerinden onaylanmamış bir veri sızıntısı tespit ettim...");

          setStep(30);

        } else if (gun === 4) {

          await addLog('BİNBAŞI K.', "Günaydın 9987. Herhangi bir veri alışverişi izine rastlamadım. Aferin.");

          setStep(40);

        } else if (gun === 5) {

          await addLog('BİNBAŞI K.', "Günaydın 9987. Bugün veri akışı stabil. Sistem stabil çalışıyor.");

          await sleep(1500);

          await addLog('BİNBAŞI K.', "Stabil... veri akışı stabil.");

          await sleep(1000);

          await addLog('BİNBAŞI K.', "Her şey kontrol altında. Kontrol altında. Kontrol altında.");

          setStep(50); // Gün 5 için step'i 50 yapıyoruz

        } else if (gun === 7) {

          await addLog('SİSTEM', '>>> TERMINAL EVENT: DAY 07');

          await addLog('SİSTEM', 'GELEN SESLİ/METİN MESAJI...');

          await addLog('SİSTEM', 'KİMLİK: BİNBAŞI K. (KOMUTA MERKEZİ)');

          await addLog('BİNBAŞI K.', "Cyper 9987, beş yıldır hükümete hizmet ediyorsun. Senin gibi yetenekli bir Cyper'i ödüllendirmek istiyorum. Oksijen tedariğini arttırıyorum.");

          setStep(60);

        } else if (gun === 8) {

          await addLog('SİSTEM', 'WARNING: Ambient interference detected. Signal strength: 42%');

          await addLog('SİSTEM', 'Source: Atmospheric Purple Clouds.');

          await sleep(450);

          await addLog('CYPER 9987', '"Dün Binbaşı veriye ulaşamadığını söyledi ama oksijenim arttı. Neden ödüllendirildim? Ailem nerede? Sistem bugün çok yavaş... sanki bir şeyleri gizlemeye çalışıyor."');

          await sleep(500);

          await addLog('SİSTEM', 'ŞİFRELİ HAT BAĞLANDI...');

          await addLog('SİSTEM', 'GÖNDEREN: BİNBAŞI K.');

          await sleep(500);

          await addLog('BİNBAŞI K.', 'Cyper 9987, sistem metriklerinin stabil olduğunu görüyorum. Artırılan oksijen tedariği odaklanmanı artırmış olmalı. Bugünkü veri ayıklama işlemi için hazır mısın?');

          setStep(70);

        } else {

          await addLog('BİNBAŞI K.', "Görevine odaklan 9987.");

          setHasTask(true); setStep(10);

        }

      }}>[ İLETİŞİME GEÇ ]</button>

    )}



    {/* --- ADIM 40: GÜN 4 SEÇİMLERİ --- */}

    {step === 40 && (

      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>

        <button style={styles.actionBtn} onClick={async () => {

          setStep(-1);

          await addLog('CYPER 9987', 'Teşekkür ederim efendim...');

          setHasTask(true); setDailyQuota(500); setStep(10);

        }}>[TEŞEKKÜR ET]</button>

        <button style={styles.actionBtn} onClick={async () => {

          setStep(-1);

          await addLog('CYPER 9987', 'Ailemin durumu hakkında bilgi alabilir miyim?');

          updateSuspicion(3); increaseStress(20); setHasTask(true); setStep(10);

        }}>[SORU SOR]</button>

      </div>

    )}



    {/* --- ADIM 50: GÜN 5 SEÇİMLERİ (BURAYI DIŞARI ÇIKARDIK) --- */}

    {step === 50 && (

      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>

        <button style={styles.actionBtn} onClick={async () => {

          setStep(-1);

          await addLog('CYPER 9987', 'Komutanım... cümleleriniz tekrar ediyor. Bir sorun mu var?');

          await sleep(2000);

          await addLog('BİNBAŞI K.', 'Hata sensin.');

          increaseStress(15); updateSuspicion(2);

          setHasTask(true); setDailyQuota(600); setStep(10);

        }}>[SORGULA] "Bir şeyler yanlış..."</button>



        <button style={styles.actionBtn} onClick={async () => {

          setStep(-1);

          await addLog('CYPER 9987', 'Anlaşıldı Komutanım. Veri akışına odaklanıyorum.');

          setHasTask(true); setDailyQuota(520); setStep(10);

        }}>[İTAAT ET] "Odaklanıyorum."</button>

      </div>

    )}



    {/* --- ADIM 10: BAĞLANTI KES --- */}

    {step === 10 && (

      <button style={{ ...styles.actionBtn, background: '#ffcc00', color: '#000', fontWeight: 'bold' }}

        onClick={async () => {

          await addLog('SİSTEM', '>>> VERİ TANIMLAMASI GERÇEKLEŞTİRİLDİ.');

          setMenu('SISTEM_GIRIS');

          setStep(0); // Bir sonraki gün için step'i sıfırla

        }}>[ BAĞLANTIYI KES ]</button>

    )}

  </div>

)}

              </div>



            </div>



          </div>

{showLore && (
  <div style={{
    position: 'absolute',
    inset: 0,
    backgroundColor: 'rgba(0,10,0,0.98)', 
    zIndex: 9999, // Her şeyin en üstünde durması için
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px'
  }}>
    <div style={{
      border: '1px solid #0fef0f',
      padding: '25px',
      backgroundColor: '#000',
      maxWidth: '500px',
      width: '90%',
      boxShadow: '0 0 20px rgba(0,255,0,0.2)'
    }}>
      <div style={{ 
        color: '#0fef0f', 
        fontFamily: '"Courier New", Courier, monospace',
        whiteSpace: 'pre-wrap', 
        lineHeight: '1.6',
        fontSize: '14px',
        marginBottom: '20px'
      }}>
        {currentLoreText}
      </div>
      
      <button 
        style={{ ...styles.actionBtn, width: '100%', textAlign: 'center', borderColor: '#0fef0f' }}
        onClick={() => setShowLore(false)} // Pencereyi kapatır
      >
        [ KAYDI KAPAT ]
      </button>
    </div>
  </div>
)}

        </div>



        <style>{`

@keyframes pulse {
  0% { opacity: 0.4; transform: scale(0.9); }
  50% { opacity: 1; transform: scale(1.1); }
  100% { opacity: 0.4; transform: scale(0.9); }
}

@keyframes yellowShake {
  0% { transform: translate(0,0); filter: hue-rotate(0deg); }
  25% { transform: translate(1px, -1px); }
  50% { transform: translate(-1px, 1px); filter: hue-rotate(10deg); }
  75% { transform: translate(1px, 1px); }
  100% { transform: translate(0,0); }
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

@keyframes storageFullBlink {
  0%, 100% { opacity: 1; filter: drop-shadow(0 0 6px #f00); }
  50% { opacity: 0.45; filter: drop-shadow(0 0 14px #ff4444); }
}

.storage-full-blink {
  animation: storageFullBlink 0.55s ease-in-out infinite;
  border-radius: 4px;
  padding-right: 6px !important;
}

.alert-active {
  animation: yellowShake 0.2s infinite;
  text-shadow: 0 0 10px #ffcc00;
}

.terminal-cursor {
  animation: blink 0.8s infinite;
  margin-left: 4px;
} 

@keyframes pulse {
  0% { opacity: 0.4; transform: scale(0.9); }
  50% { opacity: 1; transform: scale(1.1); }
  100% { opacity: 0.4; transform: scale(0.9); }
}

        /* Mevcut @keyframes'lerin yanına ekle */

  @keyframes signalAlert {

    0% { color: #ffcc00; text-shadow: 0 0 0px #ffcc00; }

    50% { color: #fff; text-shadow: 0 0 15px #ffcc00, 0 0 25px #ffcc00; }

    100% { color: #ffcc00; text-shadow: 0 0 0px #ffcc00; }

  }

@keyframes pulse {

  0% { opacity: 0.4; transform: scale(0.9); }

  50% { opacity: 1; transform: scale(1.1); filter: blur(1px); }

  100% { opacity: 0.4; transform: scale(0.9); }

}

  .alert-active {

    animation: signalAlert 0.8s infinite;

    cursor: pointer;

    border: 1px solid #ffcc00;

    padding: 2px 5px;

    border-radius: 3px;

    background: rgba(255, 204, 0, 0.1);

  }



  // styles içine eklenecek:

  notificationBtn: {

    width: '100%',

    background: '#554400', // Koyu sarı/altın tonu

    border: '2px solid #ffcc00',

    color: '#ffcc00',

    padding: '12px',

    cursor: 'pointer',

    fontSize: '11px',

    fontWeight: 'bold',

    textAlign: 'center',

    animation: 'notifyBlink 1s infinite', // Yanıp sönme burada tanımlı

    display: 'block'

  },



  // <style> etiketinin içine (en alta) eklenecek:

  @keyframes notifyBlink {

    0% { box-shadow: 0 0 0px #ffcc00; filter: brightness(1); }

    50% { box-shadow: 0 0 20px #ffcc00; filter: brightness(1.5); }

    100% { box-shadow: 0 0 0px #ffcc00; filter: brightness(1); }

  }



        @keyframes yellowShake {

    0% { transform: translate(1px, 1px); filter: brightness(1.2); }

    25% { transform: translate(-1px, -1px); }

    50% { transform: translate(-1px, 1px); filter: brightness(1); }

    75% { transform: translate(1px, -1px); }

    100% { transform: translate(1px, 1px); }

  }



          .terminal-cursor { display: inline-block; width: 8px; height: 12px; background: #0fef0f; margin-left: 4px; animation: blink 0.7s infinite; }



          .text-glitch { animation: textGlitchAnim 0.5s infinite; }



          @keyframes textGlitchAnim { 0% { transform: skew(0deg); opacity: 1; } 20% { transform: skew(0.5deg); opacity: 0.9; text-shadow: 1px 0 #f00; } 60% { transform: skew(-0.5deg); opacity: 0.8; text-shadow: -1px 0 #00f; } 100% { transform: skew(0deg); opacity: 1; } }



          @keyframes blink { 0% { opacity: 1; } 50% { opacity: 0; } }



          @keyframes glitchAnim { 0% { transform: translate(0); } 20% { transform: translate(-4px, 2px); filter: hue-rotate(10deg); } 100% { transform: translate(0); } }



          @keyframes shakeAnim { 0% { transform: translate(0,0); } 50% { transform: translate(1px, 1px); } 100% { transform: translate(0,0); } }



        `}</style>



      </div>



    );



  }