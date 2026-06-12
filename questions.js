const QUESTIONS = [
  {
    "id": 1,
    "question": "關於「個人電腦所使用之記憶體」之敘述，下列何者錯誤？",
    "options": [
      "軟碟與磁帶均屬於輔助記憶體",
      "ROM 常用來存放系統程式",
      "ROM 中之資料僅能存入，不能被讀出",
      "電腦關機後， RAM 內部所儲存之資料會消失"
    ],
    "answer": 3
  },
  {
    "id": 2,
    "question": "下列何者之傳輸速度最快？",
    "options": [
      "電話線",
      "光纖",
      "同軸電纜",
      "雙絞線"
    ],
    "answer": 2
  },
  {
    "id": 3,
    "question": "下列何者為資料傳輸速度的單位？",
    "options": [
      "BPI",
      "CPI",
      "BPS",
      "CPS"
    ],
    "answer": 3
  },
  {
    "id": 4,
    "question": "在 ASCII Code 的表示法中， 下列之大小關係何者錯誤？",
    "options": [
      "A＞B＞C",
      "c ＞b＞a",
      "3＞ 2＞1",
      "p＞g＞e"
    ],
    "answer": 1
  },
  {
    "id": 5,
    "question": "以 ASCII Code 儲存字串\"PC-586\"， 但不包含引號\"， 共需使用多少位元組之記憶體空間？",
    "options": [
      "1",
      "2",
      "3",
      "6"
    ],
    "answer": 4
  },
  {
    "id": 6,
    "question": "在微電腦系統中，要安裝週邊設備時，常在電腦主機板上安插一硬體配件，以便系統和週邊設備能適當溝通，其中該配件名稱為何？",
    "options": [
      "介面卡",
      "讀卡機",
      "繪圖機",
      "掃描器"
    ],
    "answer": 1
  },
  {
    "id": 7,
    "question": "表示 0 到 9 的十進制數值，至少需要幾個二進位位元？",
    "options": [
      "4",
      "3",
      "2",
      "1"
    ],
    "answer": 1
  },
  {
    "id": 8,
    "question": "以「http://www.labor.gov.tw」來表示，則下列何者代表國家或地理區域之網域？",
    "options": [
      "www",
      "labor",
      "gov",
      "tw"
    ],
    "answer": 4
  },
  {
    "id": 9,
    "question": "下列何者可為圖形檔的副檔名？",
    "options": [
      ".HTML",
      ".DOC",
      ".GIF",
      ". EXE"
    ],
    "answer": 3
  },
  {
    "id": 10,
    "question": "下列何者為計算機的心臟，且由控制單元與算術邏輯單元所組成？",
    "options": [
      "ALU",
      "CU",
      "Register",
      "CPU"
    ],
    "answer": 4
  },
  {
    "id": 11,
    "question": "有關「記憶體」之敘述，下列何者錯誤？",
    "options": [
      "隨機存取記憶體（ RAM）可讀取且可寫入",
      "唯讀記憶體（ ROM）只能讀取，但不可寫入",
      "一般而 言，主記憶體指的是 RAM",
      "ROM 儲存應用程式， 且電源關閉後，所儲存的資料將消失"
    ],
    "answer": 4
  },
  {
    "id": 12,
    "question": "設 B=5， C=10 ，則計算 A=B+C 時，控制單元是到何處取出代表 B 及 C 之值，再送到 ALU 相加？",
    "options": [
      "輸入單元",
      "CPU",
      "記憶體",
      "輸出單元"
    ],
    "answer": 3
  },
  {
    "id": 13,
    "question": "CPU 必先將要存取的位址存入何處， 才能到主記憶體中存取資料？",
    "options": [
      "資料暫存器",
      "位址暫存器",
      "輸出單元",
      "指令暫存器"
    ],
    "answer": 2
  },
  {
    "id": 14,
    "question": "1258291 Bytes 約為？",
    "options": [
      "1.2 KB",
      "1.2GB",
      "121KB",
      "1. 2MB"
    ],
    "answer": 4
  },
  {
    "id": 15,
    "question": "以「hello@ mymail.com.tw」來表示，@的左邊「hello」代表的是",
    "options": [
      "個人的網址",
      "個人的姓名",
      "個人的密碼",
      "個人的帳號"
    ],
    "answer": 4
  },
  {
    "id": 16,
    "question": "關於「RAM」之敘述，下列何者錯誤？",
    "options": [
      "儲存的資料能被讀出",
      "電源關掉後，所儲存的資料內容都消失",
      "能寫入資料",
      "與 ROM 的主要差別在於記憶容量大小"
    ],
    "answer": 4
  },
  {
    "id": 17,
    "question": "在接收郵件時， 若郵件上出現「迴紋針」符號，表示此封郵件",
    "options": [
      "為「急件」",
      "為「已刪除」郵件",
      "含有「附加檔案」的郵件",
      "帶有病毒的郵件"
    ],
    "answer": 3
  },
  {
    "id": 18,
    "question": "資料傳輸時可作雙向傳輸，但無法同時雙向傳輸的傳輸方法為何？",
    "options": [
      "單工",
      "半雙工",
      "多工",
      "全雙工"
    ],
    "answer": 2
  },
  {
    "id": 19,
    "question": "下列何者不屬於區域網路的標準？",
    "options": [
      "Ethernet",
      "Token Ring",
      "ARCnet",
      "Seednet"
    ],
    "answer": 4
  },
  {
    "id": 20,
    "question": "在各種多媒體播放程式下，下列何種檔案非屬可播放的音樂檔案類型？",
    "options": [
      "mp3",
      ".wav",
      ".mid",
      ".jpg"
    ],
    "answer": 4
  },
  {
    "id": 21,
    "question": "「十進制數的 17」等於十六進制數的多少？",
    "options": [
      "17",
      "11",
      "10",
      "21"
    ],
    "answer": 2
  },
  {
    "id": 22,
    "question": "作業系統提供了一個介於電腦與使用者之間的一個界面， 其中該作業系統係包含了下列何種功能，使得使用者不需關心檔案之儲存方式與位置？",
    "options": [
      "保護系統",
      "輸出入系統",
      "記憶體管理系統",
      "檔案管理系統"
    ],
    "answer": 4
  },
  {
    "id": 23,
    "question": "印表機通常可以連接在主機的何處？",
    "options": [
      "COM1",
      "COM2",
      "LPT1",
      "Game Port"
    ],
    "answer": 3
  },
  {
    "id": 24,
    "question": "螢幕的信號線插頭須插在主機的何處？",
    "options": [
      "LPT1",
      "顯示卡接頭",
      "Game Port",
      "COM1"
    ],
    "answer": 2
  },
  {
    "id": 25,
    "question": "在接收郵件時， 若郵件上出現紅「！」符號，表示此封郵件為下列何 者？",
    "options": [
      "「急件」",
      "帶有病毒的郵件",
      "含有「附加檔案」的郵件",
      "「已刪除」郵件"
    ],
    "answer": 1
  },
  {
    "id": 26,
    "question": "下列何者不是 CPU 內控制單元的功能？",
    "options": [
      "讀出程式並解釋",
      "控制程式與資料進出主記憶體",
      "計算結果並輸出",
      "啟動處理器內部各單元動作"
    ],
    "answer": 3
  },
  {
    "id": 27,
    "question": "處理機與週邊裝置間之訊息溝通並不通過下列何者？",
    "options": [
      "通道（ Channel）",
      "匯流排（Bus）",
      "界面線路（Interface Circuit）",
      "浮點運算處理器 （Floating Point Coprocessor）"
    ],
    "answer": 4
  },
  {
    "id": 28,
    "question": "繪圖機是屬於何種裝置？",
    "options": [
      "輸出裝置",
      "記憶裝置",
      "處理裝置",
      "輸入裝置"
    ],
    "answer": 1
  },
  {
    "id": 29,
    "question": "雷射印表機是一種",
    "options": [
      "輸出設備",
      "輸入裝置",
      "利用打擊帶印字機器",
      "撞擊式印表機"
    ],
    "answer": 1
  },
  {
    "id": 30,
    "question": "下列何者可以分擔部分 CPU 的浮點計算工作，以提高系統的速度？",
    "options": [
      "快取記憶體控制器（ Cache Controller）",
      "前端處理器（ Front-End Processor）",
      "磁碟控制器（ Disk  Controller）",
      "協同處理機 （Coprocessor）"
    ],
    "answer": 4
  },
  {
    "id": 31,
    "question": "CPU 中的控制單元主要功能在控制電腦的動作，下列何者不是控制單元所執行的動作？",
    "options": [
      "控制",
      "解碼",
      "執行",
      "計算"
    ],
    "answer": 4
  },
  {
    "id": 32,
    "question": "「CPU 80586 」具 64 位元的資料匯流排及 32 位元的位址匯流排，其可定址的最大線性記憶體空間為",
    "options": [
      "1GB",
      "4GB",
      "8GB",
      "16GB"
    ],
    "answer": 2
  },
  {
    "id": 33,
    "question": "Internet 是採用下列何種通訊協定？",
    "options": [
      "TCP/ IP",
      "ISO 的 OSI",
      "X.25",
      "HDLC"
    ],
    "answer": 1
  },
  {
    "id": 34,
    "question": "通常電腦內部表示負的整數是用",
    "options": [
      "2 的補數表示法",
      "8 的補數表示法",
      "10的補數表示法",
      "9 的補數表示法"
    ],
    "answer": 1
  },
  {
    "id": 35,
    "question": "一個邏輯閘，若有任一輸入為 1 時，其輸出為 0， 則此邏輯閘為",
    "options": [
      "XOR 閘",
      "AND 閘",
      "NOR 閘",
      "OR 閘"
    ],
    "answer": 3
  },
  {
    "id": 36,
    "question": "二進制數值 1101001 轉換為十六進制時， 其值為",
    "options": [
      "69",
      "39",
      "8A",
      "7 A"
    ],
    "answer": 1
  },
  {
    "id": 37,
    "question": "磁帶是採用下列何種存取方式？",
    "options": [
      "索引存取",
      "直接存取",
      "循序存取",
      "隨機存取"
    ],
    "answer": 3
  },
  {
    "id": 38,
    "question": "下列何者為撞擊式印表機？",
    "options": [
      "靜電式",
      "噴墨式",
      "點陣式",
      "雷射式"
    ],
    "answer": 3
  },
  {
    "id": 39,
    "question": "「創新小點子」商店，想藉由網際網路（ Internet）提供世界各地的客戶預訂產品， 他們應該架設何種系統？",
    "options": [
      "FTP 伺服器",
      "WWW 伺服器",
      "DNS伺服器",
      "Mail 伺服器"
    ],
    "answer": 2
  },
  {
    "id": 40,
    "question": "所謂「32 位元個人電腦」之 32 位元是指 CPU 的",
    "options": [
      "控制匯流排",
      "位址匯流排",
      "資料匯流排",
      "輸入／ 輸出匯流排"
    ],
    "answer": 3
  },
  {
    "id": 41,
    "question": "電腦最基本的運算方式為何？",
    "options": [
      "加法",
      "除法",
      "減法",
      "乘法"
    ],
    "answer": 1
  },
  {
    "id": 42,
    "question": "下列資料單位何者為由小而大順序排列？",
    "options": [
      "GB TB KB MB",
      "TB MB GB KB",
      "KB MB GB TB",
      "MB KB GB TB"
    ],
    "answer": 3
  },
  {
    "id": 43,
    "question": "英文字母「A」的 10 進制 ASCII 值為 65， 則字母「Q」的 16 進制 ASCII值為",
    "options": [
      "73",
      "81",
      "51",
      "50"
    ],
    "answer": 3
  },
  {
    "id": 44,
    "question": "1101111001 之 2 的補數為下列何者？",
    "options": [
      "1111111001",
      "1101111010",
      "0010000111",
      "0010000110"
    ],
    "answer": 3
  },
  {
    "id": 45,
    "question": "「資料緩衝區（ Data Buffer）」的作用為何？",
    "options": [
      "防止因斷電所造成之資料流失",
      "暫存資料，以做後續處理",
      "增加硬碟（ Hard Disk） 之容量",
      "避免電腦當機"
    ],
    "answer": 2
  },
  {
    "id": 46,
    "question": "在網際網路（ Internet）上，用什麼來識別電腦？",
    "options": [
      "URL",
      "IP Address",
      "computer ID",
      "computer name"
    ],
    "answer": 2
  },
  {
    "id": 47,
    "question": "下列何者會影響電腦執行數值運算的速度？",
    "options": [
      "CPU 的速度",
      "硬式磁碟機存取資料的速度",
      "電流強弱",
      "打字員的打字速度"
    ],
    "answer": 1
  },
  {
    "id": 48,
    "question": "下列何者為主機與週邊設備溝通時不可或缺之管道？",
    "options": [
      "匯流排（ Bus）",
      "音效卡",
      "9 -Pin 接頭",
      "電話線"
    ],
    "answer": 1
  },
  {
    "id": 49,
    "question": "若網址列以「https」作為網址開頭， 則該網站採用下列何種技術建立安全通道？",
    "options": [
      "DES",
      "RSA",
      "SET",
      "SSL"
    ],
    "answer": 4
  },
  {
    "id": 50,
    "question": "下列何者是決定印表機列印品質的最重要因素？",
    "options": [
      "與主機連接介面",
      "DPI （Dot per Inch）的大小",
      "緩衝區（ Buffer）大小",
      "送紙方面"
    ],
    "answer": 2
  },
  {
    "id": 51,
    "question": "下列何種服務可將「Domain Name」對應為「IP Address」？",
    "options": [
      "WINS",
      "DNS",
      "DHCP",
      "Proxy"
    ],
    "answer": 2
  },
  {
    "id": 52,
    "question": "電腦的哪一個部分負責從主記憶體讀取並解釋指令？",
    "options": [
      "控制單元",
      "主記憶體",
      "輸出／ 入單元",
      "算術邏輯單元"
    ],
    "answer": 1
  },
  {
    "id": 53,
    "question": "二進制數值「00001101」之「1 的補數」為何？",
    "options": [
      "11110011",
      "11110010",
      "10001101",
      "00001110"
    ],
    "answer": 2
  },
  {
    "id": 54,
    "question": "評量點矩陣印表機速度的單位是",
    "options": [
      "DPI（ Dot Per Inch）",
      "CPS（Character Per Second）",
      "BPS（Bit Per Second）",
      "BPI（Byte Per Inch）"
    ],
    "answer": 2
  },
  {
    "id": 55,
    "question": "下列何者屬於輸出裝置？",
    "options": [
      "數位板",
      "終端顯示器",
      "鍵盤",
      "滑鼠"
    ],
    "answer": 2
  },
  {
    "id": 56,
    "question": "磁碟機讀寫頭移到正確磁軌所花的時間稱為",
    "options": [
      "找尋時間（ Seek Time）",
      "設定時間（Setting Time）",
      "資料傳輸速率（ Data Transfer Rate）",
      "延遲時間（ Latency）"
    ],
    "answer": 1
  },
  {
    "id": 57,
    "question": "一般高速印表機之印表速度的計量單位為何？",
    "options": [
      "TPI（Track Per Inch）",
      "CPS（Character Per Second）",
      "DPI（Dot Per Inch）",
      "LPS（ Line Per Second）"
    ],
    "answer": 4
  },
  {
    "id": 58,
    "question": "「同位檢查（ Parity Checking）」是一項資料錯誤檢查的技術，下列何者不具有「偶同位性」？",
    "options": [
      "111111110",
      "101110000",
      "011110100",
      "011100001"
    ],
    "answer": 3
  },
  {
    "id": 59,
    "question": "電腦名詞「BBS」是指",
    "options": [
      "電子郵件",
      "電子佈告欄",
      "區域網路",
      "網際網路"
    ],
    "answer": 2
  },
  {
    "id": 60,
    "question": "I/O 裝置、CPU 與記憶體間之資料傳送， 經由系統匯流排傳送，下列何者不是系統匯流排？",
    "options": [
      "資料匯流排",
      "位址匯流排",
      "通用匯流排",
      "控制匯流排"
    ],
    "answer": 3
  },
  {
    "id": 61,
    "question": "微處理器與外部連接之各種訊號匯流排， 何者具有雙向流通性？",
    "options": [
      "資料匯流排",
      "狀態匯流排",
      "控制匯流排",
      "位址匯流排"
    ],
    "answer": 1
  },
  {
    "id": 62,
    "question": "下列何種網路的應用可呈現圖片、語音、動畫的效果？",
    "options": [
      "BBS",
      "Eudora",
      "FTP",
      "WWW"
    ],
    "answer": 4
  },
  {
    "id": 63,
    "question": "在 lnternet 上的每一台電腦主機都有一個唯一的識別號， 這個識別號就是",
    "options": [
      "CPU 編號",
      "帳號",
      "IP 位址",
      "PROXY"
    ],
    "answer": 3
  },
  {
    "id": 64,
    "question": "IP 位址通常是由四組數字所組成的， 每組數字之範圍為何？",
    "options": [
      "0～999",
      "0 ～127",
      "0 ～255",
      "0 ～512"
    ],
    "answer": 3
  },
  {
    "id": 65,
    "question": "十進制數（60. 875） 以二進制表示為何？",
    "options": [
      "110110.111",
      "101110.110",
      "111100.111",
      "110100 .110"
    ],
    "answer": 3
  },
  {
    "id": 66,
    "question": "二進制數 1011 1001 1100 0011 以十六進制表示為何？",
    "options": [
      "C9 E3",
      "A9 D3",
      "B9C3",
      "C 8E4"
    ],
    "answer": 3
  },
  {
    "id": 67,
    "question": "下列何種記憶體內的資料會隨電源中斷而消失？",
    "options": [
      "RAM",
      "ROM",
      "PROM",
      "EPROM"
    ],
    "answer": 1
  },
  {
    "id": 68,
    "question": "一般若要使用 Internet，為了安全性與保密性，必須要有密碼及",
    "options": [
      "帳號",
      "信用卡號",
      "身分證字號",
      "學號 才能進入"
    ],
    "answer": 1
  },
  {
    "id": 69,
    "question": "將軟體程式利用硬體電路方式儲存於 ROM、PROM 或 EPROM 中，此種 「微程式規劃（ Micro-programming）」技術，我們稱之為",
    "options": [
      "硬體",
      "軟電路",
      "軟體",
      "韌體"
    ],
    "answer": 4
  },
  {
    "id": 70,
    "question": "假設某一 CPU 共有 20 條位址線，請問可定址出之實體記憶空間為",
    "options": [
      "1MB",
      "512KB",
      "16 MB",
      "64KB"
    ],
    "answer": 1
  },
  {
    "id": 71,
    "question": "二進位編碼所組成的資料在運用時， 通常會另加一個 bit， 用來檢查資料是否正確， 此 bit 稱為",
    "options": [
      "check bit",
      "extended bit",
      "parity bit",
      "redundancy bit"
    ],
    "answer": 3
  },
  {
    "id": 72,
    "question": "RS- 232C 介面是屬於",
    "options": [
      "序列式介面",
      "顯示介面",
      "搖桿介面",
      "並列式介面"
    ],
    "answer": 1
  },
  {
    "id": 73,
    "question": "在主記憶體中， 提供程式執行輸入或輸出敘述，存取資料記錄的暫時儲存區，稱之為",
    "options": [
      "緩衝區",
      "記錄區",
      "磁區",
      "控制區"
    ],
    "answer": 1
  },
  {
    "id": 74,
    "question": "條碼閱讀機屬於",
    "options": [
      "輸出設備",
      "CPU",
      "輸入設備",
      "記憶設備"
    ],
    "answer": 3
  },
  {
    "id": 75,
    "question": "下列兩個八進位數值之和為何？（ 23.4） +（56.4） =",
    "options": [
      "（66. 0 ）",
      "（102.0 ）",
      "（79. 8 ）",
      "（ 515.10）"
    ],
    "answer": 2
  },
  {
    "id": 76,
    "question": "八進位數值（ 2345.67 ）轉換成十六進位數值為",
    "options": [
      "（59.13）",
      "（95.13 ）",
      "（45 E.DC）",
      "（ 4 E5.DC）"
    ],
    "answer": 4
  },
  {
    "id": 77,
    "question": "「全球資訊網（ World Wide Web）」使用最普遍的是下列何種格式？",
    "options": [
      ".doc",
      ".html",
      ".txt",
      ".dbf"
    ],
    "answer": 2
  },
  {
    "id": 78,
    "question": "二進位數值「01101101」， 其「2 的補數」值為何？",
    "options": [
      "01101101",
      "10010010",
      "10010011",
      "01101110"
    ],
    "answer": 3
  },
  {
    "id": 79,
    "question": "八進位數值（ 456） 轉換成十六進位數值為何？",
    "options": [
      "12 F",
      "12 E",
      "12D",
      "228"
    ],
    "answer": 2
  },
  {
    "id": 80,
    "question": "程式經編譯（ Compile）後，不會產生下列何種輸出？",
    "options": [
      "診斷訊息 （Diagnostic Message）",
      "列印原始程式（ Source Program Listing）",
      "可執行模組（Executable Module）",
      "目的模組（ Object Module）"
    ],
    "answer": 3
  },
  {
    "id": 81,
    "question": "磁碟每一面都由很多同心圓組成，這些同心圓稱為",
    "options": [
      "磁區（ Sector）",
      "磁軌（Track）",
      "磁頭（Head）",
      "磁柱（Cylinder）"
    ],
    "answer": 2
  },
  {
    "id": 82,
    "question": "下列何者是「可程式唯讀記憶體」之縮寫？",
    "options": [
      "PROM",
      "BIOS",
      "RAM",
      "ROM"
    ],
    "answer": 1
  },
  {
    "id": 83,
    "question": "「BIOS（基本輸入輸出系統）」通常儲存於下列何種記憶體中？",
    "options": [
      "軟碟",
      "硬碟",
      "ROM",
      "RAM"
    ],
    "answer": 3
  },
  {
    "id": 84,
    "question": "鍵盤是屬於",
    "options": [
      "輸出設備",
      "輸出媒體",
      "輸入設備",
      "輸入媒體"
    ],
    "answer": 3
  },
  {
    "id": 85,
    "question": "下列何者屬於輔助記憶體？",
    "options": [
      "RS-232 介面卡",
      "算術邏輯單元",
      "控制單元",
      "磁碟機"
    ],
    "answer": 4
  },
  {
    "id": 86,
    "question": "有關「CPU」之描述，下列何者錯誤？",
    "options": [
      "個人電腦的 CPU 一定是 16 位元",
      "CPU 中具有儲存資料能力的是暫存器",
      "一部電腦中可以有二個以上的 CPU",
      "一部電腦的執行速度主要是由 CPU 的處理速度決定"
    ],
    "answer": 1
  },
  {
    "id": 87,
    "question": "「程式計數器（ Program Counter）」的作用為何？",
    "options": [
      "存放錯誤指令的個數",
      "存放資料處理的結果",
      "存放程式指令",
      "存放下一個要被執行的指令位址"
    ],
    "answer": 4
  },
  {
    "id": 88,
    "question": "可以直接被電腦接受的語言是",
    "options": [
      "機器語言",
      "組合語言",
      "C 語言",
      "高階語言"
    ],
    "answer": 1
  },
  {
    "id": 89,
    "question": "以電腦通訊傳輸媒體的傳輸速度而言，下列何種介質最快？",
    "options": [
      "雙絞線",
      "光纖",
      "電話線",
      "同軸電纜"
    ],
    "answer": 2
  },
  {
    "id": 90,
    "question": "在個人電腦中， 磁碟機存取資料時， 下列何者可作為其存取單位？",
    "options": [
      "DPI",
      "Sector",
      "Track",
      "bit"
    ],
    "answer": 2
  },
  {
    "id": 91,
    "question": "下列何者不屬於週邊設備？",
    "options": [
      "印表機",
      "CPU",
      "鍵盤",
      "CD-ROM"
    ],
    "answer": 2
  },
  {
    "id": 92,
    "question": "微秒（ Microseconds）是計量電腦速度的微小時間單位之一， 一微秒等於",
    "options": [
      "千分之一秒",
      "十萬分之一秒",
      "萬分之一秒",
      "百萬分之一秒"
    ],
    "answer": 4
  },
  {
    "id": 93,
    "question": "算術及邏輯單元負責執行所有的運算，而主記憶體與 ALU 之間的資料傳輸，由誰負責監督執行？",
    "options": [
      "監督程式",
      "主記憶體",
      "控制單元",
      "輸入輸出裝置"
    ],
    "answer": 3
  },
  {
    "id": 94,
    "question": "下列何者是「中央處理單元」的英文縮寫？",
    "options": [
      "I/O",
      "PLC",
      "CPU",
      "UPS"
    ],
    "answer": 3
  },
  {
    "id": 95,
    "question": "「資料處理（ Data Processing）」的基本作業是",
    "options": [
      "輸出、處理、輸入",
      "輸入輸出、處理、列印",
      "輸入、處理、輸出",
      "輸入輸出、顯示、列印"
    ],
    "answer": 3
  },
  {
    "id": 96,
    "question": "下列何者不屬於 Internet 的服務？",
    "options": [
      "BBS",
      "WWW",
      "e-mail",
      "RFC"
    ],
    "answer": 4
  },
  {
    "id": 97,
    "question": "將類似資料收集起來於固定時間一起處理的作業方式稱為",
    "options": [
      "連線處理",
      "批次處理",
      "即時處理",
      "分時處理"
    ],
    "answer": 2
  },
  {
    "id": 98,
    "question": "電子計算機的記憶體容量之大小與 2 的次方有關， 所謂 1M 是指 2 的幾次方？",
    "options": [
      "15",
      "10",
      "20",
      "50"
    ],
    "answer": 3
  },
  {
    "id": 99,
    "question": "電源關掉後，記憶體內之資料內容仍然存在的記憶體稱為",
    "options": [
      "RAM",
      "DRAM",
      "SRAM",
      "ROM"
    ],
    "answer": 4
  },
  {
    "id": 100,
    "question": "將電路的所有電子元件，如電晶體、二極體、電阻等，製造在一個矽晶片上之電腦元件稱為",
    "options": [
      "電晶體",
      "真空管",
      "積體電路（Integrated Circuit）",
      "中央處理單元（ CPU）"
    ],
    "answer": 3
  },
  {
    "id": 101,
    "question": "以「http://www.myweb.com.tw」而言，下列何者代表公司的網域？",
    "options": [
      "www",
      "myweb",
      "com",
      "tw"
    ],
    "answer": 2
  },
  {
    "id": 102,
    "question": "若一年以 365 日計算，則須使用多少位元才可表示該數目 365？",
    "options": [
      "1",
      "9",
      "18",
      "2"
    ],
    "answer": 2
  },
  {
    "id": 103,
    "question": "假設電腦係由五大部門所組成，則專門負責電腦系統之指揮及控制的為何？",
    "options": [
      "控制單元",
      "輸出入單元",
      "算術／ 邏輯單元",
      "記憶單元"
    ],
    "answer": 1
  },
  {
    "id": 104,
    "question": "在網際網路的網域組織中，下列敘述何者錯誤？",
    "options": [
      "gov 代表政府機構",
      "edu 代表教育機構",
      "net 代表財團法人",
      "com 代表商業機構"
    ],
    "answer": 3
  },
  {
    "id": 105,
    "question": "在網際網路的網域組織中，下列敘述何者錯誤？",
    "options": [
      "gov 代表政府機構",
      "edu 代表教育機構",
      "org 代表商業機構",
      "mil 代表軍方單位"
    ],
    "answer": 3
  },
  {
    "id": 106,
    "question": "網際網路的 IP 位址長度係由多少位元所組成？",
    "options": [
      "16",
      "32",
      "48",
      "64"
    ],
    "answer": 2
  },
  {
    "id": 107,
    "question": "已知網際網路的 IP 位址係由四組數字所組成，下列表示法何者錯誤？",
    "options": [
      "140.6.36.300",
      "140.6. 20.8",
      "168. 95.182.6",
      "200.100.60.80"
    ],
    "answer": 1
  },
  {
    "id": 108,
    "question": "「MIPS」為下列何者之衡量單位？",
    "options": [
      "印表機之印字速度",
      "CPU 之處理速度",
      "螢幕之解析度",
      "磁碟機之讀取速度"
    ],
    "answer": 2
  },
  {
    "id": 109,
    "question": "假設某一記憶體具有 14 條位址線， 則此記憶體共有多少位址空間？",
    "options": [
      "24KB",
      "24B",
      "16 MB",
      "16KB"
    ],
    "answer": 4
  },
  {
    "id": 110,
    "question": "下列何種軟體是用來作為電腦輔助教學之用？",
    "options": [
      "CAI",
      "CAM",
      "CAE",
      "CAD"
    ],
    "answer": 1
  },
  {
    "id": 111,
    "question": "在電子商務行為中， 下列何者是指消費者個人與消費者個人之間利用網際網路進行商業活動？",
    "options": [
      "B2B",
      "B2C",
      "B2G",
      "C2C"
    ],
    "answer": 4
  },
  {
    "id": 112,
    "question": "下列何者不是通用串列匯流排（ USB）的特？",
    "options": [
      "高傳輸速率",
      "支援熱 插拔（Hot Swapping）功能",
      "支援隨插即用（Plug and Play） 功能",
      "僅能使用於儲存裝置"
    ],
    "answer": 4
  },
  {
    "id": 113,
    "question": "在二進位數系統中，（ 00111100）XOR（ 11000011）的結果為",
    "options": [
      "11111111",
      "00000000",
      "00111100",
      "00001111"
    ],
    "answer": 1
  },
  {
    "id": 114,
    "question": "布林（Boolean）代數的運算中，下列何者不正確？",
    "options": [
      "1+1=1",
      "0+1=1",
      "0+0=0",
      "0+x=0"
    ],
    "answer": 4
  },
  {
    "id": 115,
    "question": "一個邏輯閘，若有任一輸入為 1 時，其輸出為 1， 則此邏輯閘為",
    "options": [
      "AND 閘",
      "OR 閘",
      "NAND 閘",
      "NOR 閘"
    ],
    "answer": 2
  },
  {
    "id": 116,
    "question": "「校務行政管理系統」是屬於",
    "options": [
      "作業系統",
      "工具程式",
      "專案開發軟體",
      "驅動程式"
    ],
    "answer": 3
  },
  {
    "id": 117,
    "question": "下列何者不是磁碟機的資料傳輸介面技術？",
    "options": [
      "IDE",
      "SATA",
      "SCSI",
      "LPT"
    ],
    "answer": 4
  },
  {
    "id": 118,
    "question": "下列何種元件不屬於輔助儲存元件？",
    "options": [
      "光碟",
      "硬碟",
      "隨身碟",
      "記憶體"
    ],
    "answer": 4
  },
  {
    "id": 119,
    "question": "「二進位數 1010101」等於「八進位數」的",
    "options": [
      "123",
      "125",
      "521",
      "522"
    ],
    "answer": 2
  },
  {
    "id": 120,
    "question": "「二進位數 01111」等於「十進位數」的",
    "options": [
      "10",
      "16",
      "15",
      "1000"
    ],
    "answer": 3
  },
  {
    "id": 121,
    "question": "「十進位數 77」等於「八進位數」的",
    "options": [
      "115",
      "116",
      "117",
      "114"
    ],
    "answer": 1
  },
  {
    "id": 122,
    "question": "「十六進位數 7 D1」等於「十進位數」的",
    "options": [
      "2003",
      "2101",
      "2001",
      "2103"
    ],
    "answer": 3
  },
  {
    "id": 123,
    "question": "「十六進位數 1A1B」等於「八進位數」的",
    "options": [
      "977",
      "6684",
      "1123",
      "15033"
    ],
    "answer": 4
  },
  {
    "id": 124,
    "question": "「十六進位數 F0」等於「二進位數」的",
    "options": [
      "00001111",
      "11110000",
      "11000011",
      "00111100"
    ],
    "answer": 2
  },
  {
    "id": 125,
    "question": "「八進位數 123」等於「十進位數」的",
    "options": [
      "83",
      "38",
      "79",
      "97"
    ],
    "answer": 1
  },
  {
    "id": 126,
    "question": "1 個「八進位」的數字可由幾個「二進位」的數字組成",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": 2
  },
  {
    "id": 127,
    "question": "在電腦系統中， 下列有關儲存容量單位之敘述何者錯誤？",
    "options": [
      "1GB=1024 MB",
      "1MB=1024KB",
      "1KB=1024 TB",
      "1TB=1024GB"
    ],
    "answer": 3
  },
  {
    "id": 128,
    "question": "假設某一部個人電腦之記憶體容量為 512 MB， 則該記憶體容量等於",
    "options": [
      "512000KB",
      "1GB",
      "524288KB",
      "2GB"
    ],
    "answer": 3
  },
  {
    "id": 129,
    "question": "若利用 5 bit 來表示整數型態資料，且最左位元 0 代表正數、1 代表負數，負數與正數間互為 1 的補數， 則可表示之範圍為",
    "options": [
      "15~-16",
      "16~-15",
      "15~- 15",
      "16~-16"
    ],
    "answer": 3
  },
  {
    "id": 130,
    "question": "在電腦系統中， 1 個位元組（Byte）由幾個位元（ bit）組成？",
    "options": [
      "4 個",
      "8個",
      "10 個",
      "16 個"
    ],
    "answer": 2
  },
  {
    "id": 131,
    "question": "若利用 8 bit 來表示整數型態資料，且最左位元 0 代表正數、1 代表負數，負數與正數間互為 2 的補數， 則可表示之範圍為",
    "options": [
      "128~- 128",
      "127~-127",
      "127~-128",
      "128~- 127"
    ],
    "answer": 3
  },
  {
    "id": 132,
    "question": "設 A 為 bit，B 為 Record，C 為 Field，D 為 Character，通常在電腦內所佔空間的大小，由小到大之順序為",
    "options": [
      "ABCD",
      "ADCB",
      "ACDB",
      "ACBD"
    ],
    "answer": 2
  },
  {
    "id": 133,
    "question": "下列何者不屬於開放原始碼軟體（ Open Source Software）？",
    "options": [
      "Android",
      "C#",
      "PHP",
      "Python"
    ],
    "answer": 2
  },
  {
    "id": 134,
    "question": "下列何者可將高階語言的程式碼轉換成機器碼？",
    "options": [
      "組譯器（ Assembler）",
      "編譯器（Compiler）",
      "編輯器（ Editor）",
      "直譯器（ Interpreter）"
    ],
    "answer": 2
  },
  {
    "id": 135,
    "question": "下列何者是在某些網頁中插入惡意的 HTML 與 Script 語言，藉此散布惡意程式，或是引發惡意攻擊？",
    "options": [
      "零時差攻擊（ Zero-day Attack）",
      "跨站腳本攻擊（Cross-Site Scripting, XSS）",
      "網站掛馬攻擊",
      "阻斷服務攻擊 （Denial of Service, DoS）"
    ],
    "answer": 2
  },
  {
    "id": 136,
    "question": "下列何者是一般用來表示雷射印表機的列印速度？",
    "options": [
      "DPI（Dot Per Inch）",
      "BPS（Byte Per Second）",
      "PPM（ Page Per Minute）",
      "CPI（Character Per Inch）"
    ],
    "answer": 3
  },
  {
    "id": 137,
    "question": "一般衡量電腦執行速率，主要是比較下列哪一個單元？",
    "options": [
      "輸入單元",
      "輸出單元",
      "記憶單元",
      "中央處理單元"
    ],
    "answer": 4
  },
  {
    "id": 138,
    "question": "IP 位址 200.200.200.200 應該是屬於哪個 Class 的 IP？",
    "options": [
      "Class A",
      "Class B",
      "Class C",
      "Class D"
    ],
    "answer": 3
  },
  {
    "id": 139,
    "question": "下列各專有名詞對照中，何者錯誤？",
    "options": [
      "SOHO：小型家庭辦公室",
      "OA：全球衛星定位系統",
      "FA：工廠自動化",
      "EC：電子商務"
    ],
    "answer": 2
  },
  {
    "id": 140,
    "question": "某遊樂場有一「太空船」遊戲設施， 只要看著螢幕，就有如親臨現場， 相當震撼， 這是使用下列何種技術？",
    "options": [
      "虛擬實境",
      "雷射掃描",
      "感應體溫",
      "眼球虹膜辨識"
    ],
    "answer": 1
  },
  {
    "id": 141,
    "question": "下列何者是「揮發性」記憶體？",
    "options": [
      "DRAM",
      "PROM",
      "EEPROM",
      "flash memory"
    ],
    "answer": 1
  },
  {
    "id": 142,
    "question": "下列何種記憶體是利用紫外線光的照射來清除所儲存的資料？",
    "options": [
      "SRAM",
      "PROM",
      "EPROM",
      "EEPROM"
    ],
    "answer": 3
  },
  {
    "id": 143,
    "question": "PDA、數位相機、隨身碟等消費性電子設備，大多是使用何種儲存媒體？",
    "options": [
      "RAM",
      "ROM",
      "PROM",
      "flash memory"
    ],
    "answer": 4
  },
  {
    "id": 144,
    "question": "有一台數位相機擁有 800 萬像素， 此處「800 萬像素」是指？",
    "options": [
      "內建儲存容量",
      "記憶卡最大容量",
      "最大可拍攝的解析度",
      "照片每一個點的顏成分"
    ],
    "answer": 3
  },
  {
    "id": 145,
    "question": "MP3 是下列何種檔案的壓縮格式？",
    "options": [
      "文字",
      "圖片",
      "音樂",
      "影片"
    ],
    "answer": 3
  },
  {
    "id": 146,
    "question": "使用透明玻璃纖維材質來傳輸資料， 具有體積小、傳輸速度快、訊號不易衰減等特性的傳輸媒介是",
    "options": [
      "光纖",
      "雙絞線",
      "同軸電纜",
      "微波"
    ],
    "answer": 1
  },
  {
    "id": 147,
    "question": "每張 Ethernet 網路卡都編有一個獨一無二的位址， 這個位址稱為「MAC （Media Access Control）位址」， MAC 位址是以",
    "options": [
      "4Bytes",
      "6Bytes",
      "7Bytes",
      "8Bytes 表示"
    ],
    "answer": 2
  },
  {
    "id": 148,
    "question": "某辦公室內有數台電腦，將這些電腦以網路線與集線器（ Hub）連接， 此種連接方式為",
    "options": [
      "匯流排網路",
      "星狀網路",
      "環狀網路",
      "網狀網路"
    ],
    "answer": 2
  },
  {
    "id": 149,
    "question": "ISO 所提出的 OSI 架構共分成幾層？",
    "options": [
      "9",
      "7",
      "5",
      "3"
    ],
    "answer": 2
  },
  {
    "id": 150,
    "question": "具有後進先出（ Last In Fast Out）的資料結構是",
    "options": [
      "堆疊",
      "佇列",
      "樹狀",
      "串列"
    ],
    "answer": 1
  },
  {
    "id": 151,
    "question": "在鐵路局網路訂票系統中的資料處理方式，下列何者不適用？",
    "options": [
      "交談式處理",
      "即時處理",
      "批次處理",
      "分散式處理"
    ],
    "answer": 3
  },
  {
    "id": 152,
    "question": "下列檔案中，何者不是圖片檔案格式？",
    "options": [
      "test.bmp",
      "test.mdb",
      "test.gif",
      "test.tif"
    ],
    "answer": 2
  },
  {
    "id": 153,
    "question": "在 Windows 作業系統中，以手動方式設定 TCP/IP 網路連線，設定項目包含 IP 位址、子網路遮罩及下列何種設備的 IP 位址？",
    "options": [
      "集線器（ Hub）",
      "橋接器（Bridge）",
      "交換器（ Switch）",
      "閘道器（Gateway）"
    ],
    "answer": 4
  },
  {
    "id": 154,
    "question": "一張長 2 英吋、寬 1 英吋的照片，若以解析度為 200dpi 的掃描器掃描進入電腦，該影像的像素為",
    "options": [
      "80000",
      "120000",
      "100000",
      "60000"
    ],
    "answer": 1
  },
  {
    "id": 155,
    "question": "螢幕上的像素是由光的三原組合而成， 下列何者不是三原",
    "options": [
      "紅",
      "綠",
      "藍",
      "白"
    ],
    "answer": 4
  },
  {
    "id": 156,
    "question": "有一份紙本文件經由掃描器轉換影像文件，若要編輯該影像文件的文字部分，應先利用下列何種軟體做辨識？",
    "options": [
      "OCR",
      "Photoshop",
      "MS Word",
      "ADC"
    ],
    "answer": 1
  },
  {
    "id": 157,
    "question": "「10Base T 乙太網路（ Ethernet）」， 其中 10 表示頻寬為多少 Mbps？",
    "options": [
      "1",
      "10",
      "20",
      "100"
    ],
    "answer": 2
  },
  {
    "id": 158,
    "question": "「八進位數 66」等於「二進位數」的",
    "options": [
      "110011",
      "101101",
      "011011",
      "110110"
    ],
    "answer": 4
  },
  {
    "id": 159,
    "question": "下列何者不是 GIF 檔案的特點？",
    "options": [
      "可製成動畫",
      "屬於非破壞性壓縮",
      "可設背景為透明",
      "具高效率的壓縮比"
    ],
    "answer": 4
  },
  {
    "id": 160,
    "question": "電腦中為檢查資料是否正確， 常在每筆資料後增加一個核對位元，此位元稱之為同位檢查位元。請問當資料為 01101111 時，若採偶數同位檢查，則同位檢查位元應為？",
    "options": [
      "1",
      "0",
      "-1",
      "101"
    ],
    "answer": 2
  },
  {
    "id": 161,
    "question": "EBCDIC 碼使用 X 位元表示一個字元， UTF- 16 使用 Y 位元表示一個字元，則 X+Y 等於？",
    "options": [
      "64",
      "32",
      "24",
      "16"
    ],
    "answer": 3
  },
  {
    "id": 162,
    "question": "數位簽章運作流程， 不包含下列何者？",
    "options": [
      "用傳送者的公鑰將訊息摘要加密",
      "用傳送者的公鑰將訊息摘要解密",
      "利用雜湊函數產生訊息摘要",
      "比對訊息摘要"
    ],
    "answer": 1
  },
  {
    "id": 163,
    "question": "下列敘述何者正確？",
    "options": [
      "RSA 是對稱式加密演算法",
      "AES 是對稱式加密法",
      "DES 是非對稱式加密演算法",
      "對稱式加密法是採用不同的金鑰進行加、解密"
    ],
    "answer": 2
  },
  {
    "id": 164,
    "question": "在公開金鑰密碼系統中， A 將機密資料傳給 B，B 應該使用下列何種金鑰來解密？",
    "options": [
      "A 的公開金鑰",
      "A 的私人金鑰",
      "B 的私人金鑰",
      "B 的公開金鑰"
    ],
    "answer": 3
  },
  {
    "id": 165,
    "question": "電子商務之四流，不包含？",
    "options": [
      "商流",
      "物流",
      "金流",
      "訂單流"
    ],
    "answer": 4
  },
  {
    "id": 166,
    "question": "下列何種機制可藉由訂閱方式，即時取得他人部落格的最新內容？",
    "options": [
      "CSS （Cascading Style Sheets）",
      "RSS（Really Simple Syndication）",
      "FTP （File Transfer Protocol）",
      "SET（ Secure Electronic Transaction）"
    ],
    "answer": 2
  },
  {
    "id": 167,
    "question": "下列網路服務預設的 Port Number，何者對應有誤？",
    "options": [
      "HTTP:80",
      "Telnet:23",
      "POP3 :120",
      "FTP:21"
    ],
    "answer": 3
  },
  {
    "id": 168,
    "question": "IPv4 將 IP 分為多少個等級？",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "answer": 2
  },
  {
    "id": 169,
    "question": "行動電話所使用的無線耳機， 最常採用下列何種通訊技術？",
    "options": [
      "WiMAX",
      "RFID",
      "Wi- Fi",
      "Bluetooth"
    ],
    "answer": 4
  },
  {
    "id": 170,
    "question": "通訊軟體 LINE 屬 ISO 所規範的 OSI 架構中的哪一層？",
    "options": [
      "應用層",
      "會議層",
      "傳輸層",
      "表達層"
    ],
    "answer": 1
  },
  {
    "id": 171,
    "question": "小明與弟弟共用家中電腦，小明有些個人的文件檔案不希望被弟弟看到，請問小明可將檔案屬性設定為下列何者？",
    "options": [
      "隱藏",
      "保密",
      "唯讀",
      "保 存"
    ],
    "answer": 1
  },
  {
    "id": 172,
    "question": "行動裝置所使用的記憶體，除了可供讀出與寫入外，在電源關閉後，記憶的資料也不會消失， 下列何種記憶體最符合這項需求？",
    "options": [
      "可程式唯讀記憶體",
      "快閃記憶體",
      "動態隨機存取記憶體",
      "靜態隨機存取記憶體"
    ],
    "answer": 2
  },
  {
    "id": 173,
    "question": "下列何者數值與其他不同？",
    "options": [
      "12",
      "22",
      "10000",
      "18  。 168210"
    ],
    "answer": 3
  },
  {
    "id": 174,
    "question": "對 TB（Tera Byte） 之敘述， 下列何者正確？",
    "options": [
      "1TB=10 億位元組",
      "1TB=220 X 220 Byte",
      "1TB=1024 X 1024 GB",
      "1TB=1024 X 1024 Byte"
    ],
    "answer": 2
  },
  {
    "id": 175,
    "question": "有關勒索病毒的運作原理，下列何者敍述錯誤？",
    "options": [
      "使用非對稱式加密法來達到目的",
      "被勒索者需要取得解密的金鑰才能解開檔案",
      "這是屬於破壞性的攻擊手法",
      "勒索者以握有金鑰來進行威脅"
    ],
    "answer": 3
  },
  {
    "id": 176,
    "question": "下列何種無線傳輸方式，因成本較低、無固定傳輸方向障礙等優點，廣泛應用於手機、平板電腦、無線耳機等周邊設備的傳輸工作？",
    "options": [
      "微波",
      "雷射",
      "藍牙",
      "紅外線"
    ],
    "answer": 3
  },
  {
    "id": 177,
    "question": "下列何者不是 QR-Code 的特？",
    "options": [
      "具容錯能力",
      "能以多種方向掃描",
      "須使用 RFID 感應器讀取",
      "外表成正方形， 角落會有類似「回」字的圖案"
    ],
    "answer": 3
  },
  {
    "id": 178,
    "question": "下列何種連接埠不支援熱插拔？",
    "options": [
      "USB",
      "IDE",
      "e- SATA",
      "IEEE 1394"
    ],
    "answer": 2
  },
  {
    "id": 179,
    "question": "有一個程式需要執行 240 個指令，每個指令平均需要 20ps 來執行，請問這個程式執行的時間約為多少？",
    "options": [
      "2 秒",
      "20 秒",
      "20 毫秒",
      "200 毫秒"
    ],
    "answer": 2
  },
  {
    "id": 180,
    "question": "若某顯示卡最高支援 1024×768 全彩顯示， 則該顯示卡至少需要多少容量的 Video RAM？",
    "options": [
      "2 MB",
      "4 MB",
      "8 MB",
      "16 MB"
    ],
    "answer": 2
  },
  {
    "id": 181,
    "question": "主機板的 SATA 插槽是用來連接下列何種裝置？",
    "options": [
      "硬碟",
      "印表機",
      "鍵盤",
      "顯示卡"
    ],
    "answer": 1
  },
  {
    "id": 182,
    "question": "十進位的 29.5 ，若以十六進位表示， 結果為何？",
    "options": [
      "1D.8",
      "1D. 9",
      "1D.A",
      "1D.B"
    ],
    "answer": 1
  },
  {
    "id": 183,
    "question": "下列何種匯流排決定 CPU 可支援的最大記憶體空間？",
    "options": [
      "資料匯流排",
      "記憶匯流排",
      "位址匯流排",
      "控制匯流排"
    ],
    "answer": 3
  },
  {
    "id": 184,
    "question": "CPU 存取下列何種記憶體的速度最快？",
    "options": [
      "快取記憶體（ Cache Memory）",
      "暫存器（Register）",
      "主記憶體（ RAM）",
      "輔助記憶體（ Auxiliary Memory）"
    ],
    "answer": 2
  },
  {
    "id": 185,
    "question": "CPU 執行一個指令的過程為何？",
    "options": [
      "擷取週期",
      "執行週期",
      "機器週期",
      "儲存週期"
    ],
    "answer": 3
  },
  {
    "id": 186,
    "question": "下列何種內碼可以支援多國語言？",
    "options": [
      "Binary 碼",
      "EBCDIC 碼",
      "BIG-5 碼",
      "Unicode 碼"
    ],
    "answer": 4
  },
  {
    "id": 187,
    "question": "下列何者用來存放中央處理單元常用的指令或資料？",
    "options": [
      "快取記憶體",
      "算術邏輯單元",
      "控制單元",
      "硬碟"
    ],
    "answer": 1
  },
  {
    "id": 188,
    "question": "下列何者為目前電腦晶片發展的主要技術？",
    "options": [
      "真空管",
      "電晶體",
      "二極體",
      "超大型積體電路"
    ],
    "answer": 4
  },
  {
    "id": 189,
    "question": "下列何種介面卡可用來將數位資料轉換成類比訊號並傳送至喇叭？",
    "options": [
      "顯示卡",
      "音效卡",
      "網路卡",
      "數據卡"
    ],
    "answer": 2
  },
  {
    "id": 190,
    "question": "下列何種單位是用來表示 CPU 的執行速度？",
    "options": [
      "GHz",
      "CPS",
      "LPM",
      "Mbytes"
    ],
    "answer": 1
  },
  {
    "id": 191,
    "question": "中央處理單元（ CPU）內部的 ALU 功能為何？",
    "options": [
      "執行資料傳輸",
      "執行加法、減法及邏輯運算",
      "執行中斷程式",
      "執行控制作業"
    ],
    "answer": 2
  },
  {
    "id": 192,
    "question": "若某電腦可定址的最大記憶體容量為 4GB，則該電腦有幾條位址線？",
    "options": [
      "4",
      "8",
      "16",
      "32"
    ],
    "answer": 4
  },
  {
    "id": 193,
    "question": "下列何種記憶體的存取速度最慢？",
    "options": [
      "暫存器",
      "快取記憶體",
      "靜態隨機存取記憶體",
      "動態隨機存取記憶體"
    ],
    "answer": 4
  },
  {
    "id": 194,
    "question": "下列何種連接埠可用來為 MP3 Player、手機等 3C 產品充電？",
    "options": [
      "DVI",
      "PS/2",
      "RJ-45",
      "USB"
    ],
    "answer": 4
  },
  {
    "id": 195,
    "question": "以 ASCII Code 儲存字串\"Harry Potter\"， 若不包含雙引號，則共需使用多少位元組之記憶體空間？",
    "options": [
      "10",
      "12",
      "11",
      "13"
    ],
    "answer": 2
  },
  {
    "id": 196,
    "question": "若一 CPU 的規格為 AMD AM3 Athlon II X4 640 3.0GHz，則此 CPU 的核心數為何？",
    "options": [
      "單核心",
      "雙核心",
      "四核心",
      "六核心"
    ],
    "answer": 3
  },
  {
    "id": 197,
    "question": "若一硬碟的轉速為 5000RPM， 則該硬碟旋轉一圈需要幾秒？",
    "options": [
      "0.002",
      "0.12",
      "0.012",
      "0.025"
    ],
    "answer": 3
  },
  {
    "id": 198,
    "question": "若 CPU 可直接存取 1GB 的記憶體，則該部電腦最少應有幾條位址線？",
    "options": [
      "30",
      "28",
      "24",
      "2"
    ],
    "answer": 1
  },
  {
    "id": 199,
    "question": "若某電腦有 34 條位址線，則此電腦可定址的最大空間為何？",
    "options": [
      "128 MB",
      "512 MB",
      "16GB",
      "8GB"
    ],
    "answer": 3
  },
  {
    "id": 200,
    "question": "若某彩雷射印表機標示為 1200 dpi，下列何者正確？",
    "options": [
      "每分鐘可以列印 1200 個英文字元",
      "最多可以列印出 1200 種不同的顏",
      "每小時可以列印 1200 頁 A4 大小紙張的內容",
      "每一英吋可以列印 1200 個點"
    ],
    "answer": 4
  },
  {
    "id": 201,
    "question": "十進位數的 0.25，以二進位數表示為下列何者？",
    "options": [
      "0.1",
      "0.01",
      "0.001",
      "0.11"
    ],
    "answer": 2
  },
  {
    "id": 202,
    "question": "下列何種連接埠支援隨插即用及熱插拔的功能？",
    "options": [
      "LPT",
      "COM",
      "USB",
      "PS/2"
    ],
    "answer": 3
  },
  {
    "id": 203,
    "question": "下列何種記憶體需要週期性充電？",
    "options": [
      "快閃記憶體",
      "唯讀記憶體",
      "靜態隨機存取記憶體",
      "動態隨機存取記憶體"
    ],
    "answer": 4
  },
  {
    "id": 204,
    "question": "下列何種記憶體具有可重複讀寫及電源關閉時資料仍保留的特性？",
    "options": [
      "DRAM",
      "SRAM",
      "Flash Memory",
      "PROM"
    ],
    "answer": 3
  },
  {
    "id": 205,
    "question": "BIOS 儲存在下列何種記憶體中？",
    "options": [
      "隨機存取記憶體",
      "唯讀記憶體",
      "輔助記憶體",
      "快取記憶體"
    ],
    "answer": 2
  },
  {
    "id": 206,
    "question": "下列何者為快取記憶體（ Cache Memory） 的主要功能？",
    "options": [
      "作為輔助記憶體",
      "可以降低主記憶體的成本",
      "可以增進程式的整體執行速度",
      "可以減少輔助記憶體的空間需求"
    ],
    "answer": 3
  },
  {
    "id": 207,
    "question": "若某桌上型電腦的 CPU 規格為 Intel Core 2 Duo E6700 2.67GHz，則 2.67是表示 CPU 的何種規格？",
    "options": [
      "內部記憶體容量",
      "出廠序號",
      "時脈頻率",
      "電源電壓"
    ],
    "answer": 3
  },
  {
    "id": 208,
    "question": "CPU 可從下列何者找到下一個要執行的指令之所在位址？",
    "options": [
      "指令暫存器 （IR）",
      "旗標暫存器（ FR）",
      "程式計數器（ PC）",
      "位址暫存器 （MAR）"
    ],
    "answer": 3
  },
  {
    "id": 209,
    "question": "下列何種惡意程式是具有感染其他檔案的特性？",
    "options": [
      "電腦蠕蟲",
      "電腦病毒",
      "特洛伊木馬",
      "後門程式"
    ],
    "answer": 2
  },
  {
    "id": 210,
    "question": "下列何者十進位數值為兩個二進位數值 101.01 及 111.11 相加的結果？",
    "options": [
      "12.5",
      "12",
      "13",
      "13.75"
    ],
    "answer": 3
  },
  {
    "id": 211,
    "question": "下列何者不是主機板的 I/O 連接埠？",
    "options": [
      "USB",
      "DVI",
      "CPU",
      "PS/2"
    ],
    "answer": 3
  },
  {
    "id": 212,
    "question": "某廠商推出 64 位元 CPU，該 64 位元所代表的意義為何？",
    "options": [
      "可定址的主記憶體容量",
      "CPU 的工作頻率",
      "CPU 的字組長度",
      "L1 快取記憶體的位元數"
    ],
    "answer": 3
  },
  {
    "id": 213,
    "question": "關於免費軟體（ freeware）之敘述， 下列何者錯誤？",
    "options": [
      "部分軟體會在程式中鑲入廣告",
      "部分軟體發布者希望能獲得自願性資助",
      "免費軟體一定安全",
      "仍受著作權保護"
    ],
    "answer": 3
  },
  {
    "id": 214,
    "question": "HomeRF 無線網路規範家庭設備與藍芽（ Bluetooth）是在下列何種頻段上通訊？",
    "options": [
      "25 MHz",
      "2 .4GHz",
      "1GHz",
      "100 MHz"
    ],
    "answer": 2
  },
  {
    "id": 215,
    "question": "小英使用手機利用業者服務， 想找出距離自己 100 公尺內的停車場，這種應用屬於下列何者？",
    "options": [
      "行動推播",
      "無線傳銷",
      "行動定位",
      "無線接取"
    ],
    "answer": 3
  },
  {
    "id": 216,
    "question": "下列何者不是 QR Code 主要的應用面？",
    "options": [
      "將機密資訊加密",
      "下載商家折價卷",
      "自動取得網站上的推銷資訊",
      "將數位內容下載至手機"
    ],
    "answer": 1
  },
  {
    "id": 217,
    "question": "IPv6 是以何者方式來表示其位址？",
    "options": [
      "32 個 8 進位",
      "16 個 16 進位",
      "32 個 10 進位",
      "32 個 16 進位"
    ],
    "answer": 4
  },
  {
    "id": 218,
    "question": "具有第四代行動通訊技術標準（ 4G） 的行動裝置， 使用者在高速移動狀態下傳輸速率可達多少 bps？",
    "options": [
      "100 M",
      "200 M",
      "400 M",
      "600 M"
    ],
    "answer": 1
  },
  {
    "id": 219,
    "question": "要測試電腦本機網路卡是否正常，可執行下列何種指令測試？",
    "options": [
      "ping 127.0.0.1",
      "ping 126. 0.0.1",
      "ping 255.0.0. 1",
      "ping 245.0.0.1"
    ],
    "answer": 1
  },
  {
    "id": 220,
    "question": "電腦傳輸介面 USB 3. 0 的最高傳輸速度規格是 USB 2.0 的幾倍？",
    "options": [
      "10",
      "20",
      "8",
      "2"
    ],
    "answer": 1
  },
  {
    "id": 221,
    "question": "個人電腦的插孔顏，依 PC 99 規格書建議，「麥克風插孔」是何種顏 ？",
    "options": [
      "黃",
      "淺藍",
      "粉紅",
      "青綠"
    ],
    "answer": 3
  },
  {
    "id": 222,
    "question": "觸控螢幕屬電腦四大單元中何者？",
    "options": [
      "記憶單元",
      "算術邏輯單元",
      "輸出/輸入單元",
      "控制單元"
    ],
    "answer": 3
  },
  {
    "id": 223,
    "question": "有關大數據（ Big Data）之敘述，下列何者正確？",
    "options": [
      "具大量、高速、多變等特性",
      "皆為結構化資料，不會有非結構化資料",
      "不包含影片及電子郵件等資料",
      "不需考慮資料來源的合法性"
    ],
    "answer": 1
  },
  {
    "id": 224,
    "question": "進行大數據（ Big Data）分析時，通常應該使用多少資料來分析？",
    "options": [
      "盡量使用全部資料",
      "最近儲存時間的 30 %資料",
      "單筆資料量較大的前 30 %資料",
      "變化量較快的 30%資料"
    ],
    "answer": 1
  },
  {
    "id": 225,
    "question": "有關 Hadoop 之敘述，下列何者正確？",
    "options": [
      "HDFS 是循序運算框架",
      "MapReduce 是分散式檔案系統",
      "Sqoop 支援關聯式資料庫與 Hadoop 之間的資料轉換",
      "HBase 是關聯式資料庫"
    ],
    "answer": 3
  },
  {
    "id": 226,
    "question": "預設情況下， Hadoop 的分散式檔案系統（ HDFS）會將資料檔案分割後的每個小塊複製成幾份複本（ replica）？",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": 2
  },
  {
    "id": 227,
    "question": "關於 Apache Spark 運作之敘述，下列何者正確？",
    "options": [
      "非常不適合用於機器學習演算法",
      "程式只能在磁碟內做運算",
      "程式只能在記憶體內做運算",
      "能將資料加載至叢集記憶體內，並可多次對其進行查詢"
    ],
    "answer": 4
  },
  {
    "id": 228,
    "question": "下列何者是 Hadoop3. 0 內建的資料庫？",
    "options": [
      "CouchDB",
      "Neo 4j",
      "FlockDB",
      "HBase"
    ],
    "answer": 4
  },
  {
    "id": 229,
    "question": "有關 HBase 資料庫之敘述，下列何者正確？",
    "options": [
      "沒有開放程式碼",
      "可執行於 HDFS 檔案系統之上",
      "只可透過 SQL 來存取資料",
      "屬於關聯式資料庫的一種"
    ],
    "answer": 2
  },
  {
    "id": 230,
    "question": "大數據（Big Data）的 3Vs 中， 與資料輸出入速度有關的是何者？",
    "options": [
      "Volume",
      "Velocity",
      "Variety",
      "Veracity"
    ],
    "answer": 2
  },
  {
    "id": 231,
    "question": "大數據（Big Data） 資料來源種類包羅萬象，最簡單分類為結構化與非結構化。非結構化資料從早期的文字資料類型，已擴展到網路影片、視訊、音樂、圖片等， 複雜的非結構化資料類型造成儲存、探勘、分析的困難。這樣的特性指的是？",
    "options": [
      "Volume",
      "Velocity",
      "Variety",
      "Value"
    ],
    "answer": 3
  },
  {
    "id": 232,
    "question": "大數據（Big Data） 分析中的”大量數據”，指的是哪個特性？",
    "options": [
      "Volume",
      "Velocity",
      "Variety",
      "Veracity"
    ],
    "answer": 1
  },
  {
    "id": 233,
    "question": "大數據（Big Data） 分析的標的來源為何？",
    "options": [
      "原始數據（Raw Data）",
      "依據統計理論取樣本",
      "隨機取夠多樣本即可",
      "分類取樣本"
    ],
    "answer": 1
  },
  {
    "id": 234,
    "question": "大數據（Big Data） 對於即時性的資料可以快速加入分析，這特性指的是？",
    "options": [
      "Volume",
      "Velocity",
      "Variety",
      "Veracity"
    ],
    "answer": 2
  },
  {
    "id": 235,
    "question": "大數據（Big Data） 分析方式中，最能夠直觀呈現大數據特點的方法是？",
    "options": [
      "可視化分析（ Visibility Analysis）",
      "資料探勘（Data Mining）",
      "資料管理分析（Data Management Analysis）",
      "預測性分析（ Predictive Analysis）"
    ],
    "answer": 1
  },
  {
    "id": 236,
    "question": "大數據（Big Data） 分析因為採用原始數據（ Raw Data）處理，常常會發現以前因為科技所限制而忽略的資料，這類資料稱為",
    "options": [
      "千兆級資料（ Peta data）",
      "交互式資料（ Interaction data）",
      "灰資料（Gray data）",
      "暗資料（Dark data）"
    ],
    "answer": 4
  },
  {
    "id": 237,
    "question": "常用於大數據（ Big Data）分析工具 Hadoop 中的 MapReduce 架構主要是執行哪一項功能？",
    "options": [
      "運算處理（Process）",
      "互動（Interaction）",
      "儲存 （Store）",
      "叢集（ Cluster）"
    ],
    "answer": 1
  },
  {
    "id": 238,
    "question": "大數據（Big Data） 分析技術中，常使用 NoSQL 資料庫， 下列哪一個是屬於 NoSQL 資料庫軟體？",
    "options": [
      "PostgreSQL",
      "Sybase",
      "MariaDB",
      "MongoDB"
    ],
    "answer": 4
  },
  {
    "id": 239,
    "question": "對於適用大數據分析的叢集運算框架 Apache Spark 專案中，下列哪項組件是專做分散式機器學習的？",
    "options": [
      "Spark SQL",
      "Spark Streaming",
      "Spark MLlib",
      "GraphX"
    ],
    "answer": 3
  },
  {
    "id": 240,
    "question": "下列何者程式語言支援 Apache Spark 叢集運算框架？",
    "options": [
      "Python",
      "prolog",
      "FORTRAN",
      "Auto ISP"
    ],
    "answer": 1
  },
  {
    "id": 241,
    "question": "下列何者是 iPhone 所使用的作業系統？",
    "options": [
      "iOS",
      "Windows",
      "Android",
      "Unix"
    ],
    "answer": 1
  },
  {
    "id": 242,
    "question": "下列何者是開放手機聯盟（ Open Handset Alliance）所領導與開發的智慧裝置作業系統？",
    "options": [
      "Linux",
      "Windows",
      "Android",
      "Unix"
    ],
    "answer": 3
  },
  {
    "id": 243,
    "question": "下列何者可以讓智慧裝置透過人造衛星來完成持有者位置的定位？",
    "options": [
      "GPS晶片",
      "加速計",
      "陀螺儀",
      "氣壓計"
    ],
    "answer": 1
  },
  {
    "id": 244,
    "question": "智慧裝置透過 Google Maps 之類的電子地圖服務， 將地址轉換成為經度與緯度的過程稱之為何？",
    "options": [
      "Geocoding",
      "Reverse geocoding",
      "Finding",
      "Searching"
    ],
    "answer": 1
  },
  {
    "id": 245,
    "question": "智慧裝置透過 Google Maps 之類的電子地圖服務， 將經度與緯度轉換成為地址的過程稱之為何？",
    "options": [
      "Geocoding",
      "Reverse geocoding",
      "Finding",
      "Searching"
    ],
    "answer": 2
  },
  {
    "id": 246,
    "question": "開發智慧手機程式時，若希望先在個人電腦上做程式的測試， 而非直接使用智慧型手機來做測試，那麼應該在個人電腦中安裝何者？",
    "options": [
      "手機模擬器",
      "手機驅動程式",
      "手機同步軟體",
      "手機韌體"
    ],
    "answer": 1
  },
  {
    "id": 247,
    "question": "MIT App Inventor 2. 0 中，可以使用下列何種方塊來讀取變數的值？",
    "options": [
      "get",
      "set to",
      "initialize global name to",
      "while"
    ],
    "answer": 1
  },
  {
    "id": 248,
    "question": "MIT App Inventor 2. 0 中，可以使用下列何種方塊來建立整體變數？",
    "options": [
      "get",
      "set to",
      "initialize global name to",
      "while"
    ],
    "answer": 3
  },
  {
    "id": 249,
    "question": "MIT App Inventor 2. 0 中，若希望透過數值變數之初始值、結束值，以及增加值的指定來完成某些方塊的多次執行，應該使用下列何種方塊？",
    "options": [
      "get",
      "for each from to",
      "set to",
      "do"
    ],
    "answer": 2
  },
  {
    "id": 250,
    "question": "對於車載通訊發展之敘述，下列何者正確？",
    "options": [
      "應用電子、通信、資訊與感測等技術，以整合人、路、車的管理策略",
      "車載通訊用越多將致使交通越惡化",
      "提供定時批次（ batch）資訊以增進運輸系統的安全、效率及舒適性",
      "車載通訊只運用於車輛內裝之科技通訊技術"
    ],
    "answer": 1
  },
  {
    "id": 251,
    "question": "對於 Bank 4.0 帶來的轉變，下列敘述何者正確？",
    "options": [
      "須增設更多實體人工 櫃台",
      "大量運用大數據來分析顧客需求",
      "全面撤除傳統線下（ offline）實體交易服務",
      "提供更多服務人員處理銀行收付服務"
    ],
    "answer": 2
  },
  {
    "id": 252,
    "question": "下列何者是 Web 3.0 與 Web 2. 0 的差異？",
    "options": [
      "分享內容服務",
      "社群互動服務",
      "語意解析服務",
      "入口網站"
    ],
    "answer": 3
  },
  {
    "id": 253,
    "question": "Web 2.0 與 Web 3.0 的比較， 下列何者正確？",
    "options": [
      "Web 2. 0 強調個人的網路世界，Web 3.0 則強調讀寫互動",
      "Web 2. 0 發展分享內容， Web 3.0 則發展靜態內容",
      "Web 2. 0 分析使用者行為， Web 3.0 則以標籤、關鍵字分類",
      "Web 2. 0 發展部落格網路， Web 3. 0 則發展語意化的網路"
    ],
    "answer": 4
  },
  {
    "id": 254,
    "question": "有關智慧交通之敘述，下列何者正確？",
    "options": [
      "可以運用感測器與攝影機來即時分析路況",
      "未經使用者許可之下，仍蒐集行車裝置紀錄來分析路況",
      "運用車間通訊的主要目標是拉遠車輛間的距離",
      "運用智慧交通誘導方式無法降低塞車機率"
    ],
    "answer": 1
  },
  {
    "id": 255,
    "question": "IBM 於 2009 年提出下列何種概念， 可視為物聯網的雛型？",
    "options": [
      "行動地球",
      "智慧地球",
      "智慧城市",
      "感知城市"
    ],
    "answer": 2
  },
  {
    "id": 256,
    "question": "有關物聯網之敘述， 下列何者正確？",
    "options": [
      "透過物聯網蒐集的少量資訊也能發揮顯著價值",
      "物聯網可賦予智慧給物件， 並擁有與其他物件或人溝通的能力",
      "網路層主流關鍵技術包含雲端運算、巨量資料分析、資料探勘、商業智慧（BI）",
      "物聯網的英文名稱為 Interconnection of Things（ IoT）"
    ],
    "answer": 2
  },
  {
    "id": 257,
    "question": "主動式標籤的特性為何？",
    "options": [
      "不需要電源就可主動回傳資料至讀取器",
      "通常需要裝配電池才可回傳資料至讀取器",
      "主動回傳資料至讀取器是採用散射技術",
      "不會回傳資料至讀取器只能由讀取器自行讀取"
    ],
    "answer": 2
  },
  {
    "id": 258,
    "question": "Zig Bee 在媒體存取層與實體層是採用下列何種標準協定？",
    "options": [
      "IEEE 802.15. 4",
      "IEEE 802. 11n",
      "IEEE 802.3",
      "IEEE 802.20"
    ],
    "answer": 1
  },
  {
    "id": 259,
    "question": "下列何者屬於智慧交通的一環？",
    "options": [
      "測速照相裝置",
      "智慧型號誌控制系統",
      "汽車防竊裝置",
      "物流管理系統"
    ],
    "answer": 2
  },
  {
    "id": 260,
    "question": "下列何者是智慧電網所設計的目的？",
    "options": [
      "提高核能發電量",
      "提高電價",
      "管理使用端電量",
      "提供無線上網"
    ],
    "answer": 3
  },
  {
    "id": 261,
    "question": "悠遊卡使用下列何種感測技術？",
    "options": [
      "Bluetooth",
      "RFID",
      "Wi-Fi",
      "GPS"
    ],
    "answer": 2
  },
  {
    "id": 262,
    "question": "智慧型手機使用下列何種感測器偵測方向及速度？",
    "options": [
      "三軸加速計",
      "紅外線",
      "超音波",
      "無線射頻"
    ],
    "answer": 1
  },
  {
    "id": 263,
    "question": "歐洲電信標準協會（ ETSI）將物聯網分為哪三個階層？",
    "options": [
      "感知層、網路層、應用層",
      "連結層、網路層、應用層",
      "感知層、傳輸層、應用層",
      "感知層、網路層、連結層"
    ],
    "answer": 1
  },
  {
    "id": 264,
    "question": "下列何者為物聯網的英文名稱？",
    "options": [
      "Interconnection of Things",
      "Internet of Things",
      "Internet of Telecommunications",
      "Interconnection of Telecommunications"
    ],
    "answer": 2
  },
  {
    "id": 265,
    "question": "有關物聯網之敘述， 下列何者正確？",
    "options": [
      "無須具備自我組織的能力",
      "IPv4可以滿足物聯網的所有技術需求",
      "只能透過無線網路傳輸訊息",
      "每個物件要有可獨立定址的網路位址，以互聯互通"
    ],
    "answer": 4
  },
  {
    "id": 266,
    "question": "下列廠商何者最早提出物聯網的概念？",
    "options": [
      "Google",
      "HP",
      "IBM",
      "Microsoft"
    ],
    "answer": 3
  },
  {
    "id": 267,
    "question": "有關物聯網之應用層的敘述， 下列何者正確？",
    "options": [
      "提供物與物之間的訊號傳輸",
      "可用於感測溫溼度",
      "負責將感測的資訊傳到雲端",
      "可提供智慧生活的應用"
    ],
    "answer": 4
  },
  {
    "id": 268,
    "question": "下列何者為物聯網之感知層的技術？",
    "options": [
      "條碼資訊傳播架構",
      "VoIP 網路",
      "無線射頻識別",
      "IP 網路"
    ],
    "answer": 3
  },
  {
    "id": 269,
    "question": "下列何者為台灣政府推動的物聯網相關計畫？",
    "options": [
      "E- Taiwan",
      "N-Taiwan",
      "U- Taiwan",
      "A- Taiwan"
    ],
    "answer": 3
  },
  {
    "id": 270,
    "question": "下列何項資安威脅就是以密碼鎖住硬碟資料，讓使用者無法使用該資料？",
    "options": [
      "勒索軟體",
      "DDOS 攻擊",
      "XSS 攻擊",
      "網路釣魚"
    ],
    "answer": 1
  },
  {
    "id": 271,
    "question": "關於資訊安全之敘述，下列何者正確？",
    "options": [
      "資訊安全是資訊人員的事情， 其他人不用理會",
      "資訊安全主要議題就是防毒軟體的選用",
      "資訊安全是管理議題， 技術層面為輔助性議題",
      "只要電腦安裝防毒軟體，就符合資訊安全"
    ],
    "answer": 3
  },
  {
    "id": 272,
    "question": "如何判斷這個資訊安不安全， 從 High Level 角度可以以何者來判斷？",
    "options": [
      "CIA Triad",
      "防火牆強度",
      "資訊機密性強度",
      "防毒軟體的評價"
    ],
    "answer": 1
  },
  {
    "id": 273,
    "question": "資訊安全三要素 CIA，其中 C 指的是？",
    "options": [
      "機密性",
      "完整性",
      "可用性",
      "可鑑別性"
    ],
    "answer": 1
  },
  {
    "id": 274,
    "question": "資訊安全三要素 CIA，其中 I 指的是？",
    "options": [
      "機密性",
      "完整性",
      "可用性",
      "不可否認性"
    ],
    "answer": 2
  },
  {
    "id": 275,
    "question": "資訊安全三要素 CIA，其中 A 指的是？",
    "options": [
      "機密性",
      "完整性",
      "可用性",
      "存取權控制"
    ],
    "answer": 3
  },
  {
    "id": 276,
    "question": "在資訊安全中， 個人資料被揭露（ disclosure），是破壞資訊安全 CIA 中的哪一個要素？",
    "options": [
      "機密性",
      "完整性",
      "可用性",
      "存取權控制"
    ],
    "answer": 1
  },
  {
    "id": 277,
    "question": "在資訊安全中， 個人資料被破壞（ destruction），是破壞資訊安全 CIA 中的哪一個要素？",
    "options": [
      "機密性",
      "完整性",
      "可用性",
      "可鑑別性"
    ],
    "answer": 3
  },
  {
    "id": 278,
    "question": "關於 3A 認證協定， 下列何項協定是目前使用率最高的協定？",
    "options": [
      "RADIUS",
      "TACACS",
      "TACACS＋",
      "HWTACACS"
    ],
    "answer": 1
  },
  {
    "id": 279,
    "question": "關於 3A 認證協定， 下列何項協定採用 UDP 網路協定？",
    "options": [
      "RADIUS",
      "TACACS",
      "TACACS＋",
      "HWTACACS"
    ],
    "answer": 1
  },
  {
    "id": 280,
    "question": "下列何項技術可有效阻擋跨網站腳本 XSS（Cross-Site Scripting）的攻 擊？",
    "options": [
      "運用 cookies 資料判斷網站安全性",
      "禁用 cookies",
      "網頁內容安全政策 CSP（Content Security Policy）規範",
      "只允許 POST 機制"
    ],
    "answer": 3
  },
  {
    "id": 281,
    "question": "在資訊安全中， 個人資料被竄改（ alteration）， 是破壞資訊安全 CIA 中的何項要素？",
    "options": [
      "機密性",
      "完整性",
      "可用性",
      "不可否認性"
    ],
    "answer": 2
  },
  {
    "id": 282,
    "question": "對於公司而言， 任何機密資訊未經授權前都無法被看到， 是符合資訊安全 CIA 中的何項要素？",
    "options": [
      "機密性",
      "完整性",
      "可用性",
      "可鑑別性"
    ],
    "answer": 1
  },
  {
    "id": 283,
    "question": "下列何項攻擊是利用簡訊吸引受害者按下進入假網站？",
    "options": [
      "魚叉式網路釣魚 （Spear phishing）",
      "網路捕鯨（Whaling）",
      "複製型釣魚攻擊（ Clone phishing）",
      "網路釣魚簡訊和網路釣魚電話（ Smishing and vishing）"
    ],
    "answer": 4
  },
  {
    "id": 284,
    "question": "駭客偽造大量正常連接主機的用戶 IP，並發送錯誤數據， 迫使主機斷開與這些 IP 的連接， 導致擁有這些 IP 的用戶無法正常訪問主機。這類型攻擊稱為？",
    "options": [
      "IP Spoofing",
      "Do S",
      "Information Explosion",
      "Reflection attack"
    ],
    "answer": 1
  },
  {
    "id": 285,
    "question": "駭客發送大量帶有被害者 IP 地址的數據包給攻擊主機，導致被攻擊主機對 IP 地址源做出大量回應，造成拒絕服務。這類型攻擊稱為？",
    "options": [
      "XSS",
      "SQL injection",
      "DRDoS",
      "IP Spoofing"
    ],
    "answer": 3
  },
  {
    "id": 286,
    "question": "在資訊安全中， 對一已發生之行動或事件的證明， 使該行動或事件往後不能被否認的能力，是屬於下列何種特性？",
    "options": [
      "Access Control（ 存取權限控制）",
      "Non-repudiation（不可否認性）",
      "Authentication（ 鑑別性）",
      "Confidentiality（機密性）"
    ],
    "answer": 2
  },
  {
    "id": 287,
    "question": "下列何種攻擊方式是採用 TCP 三向交（Three Way Handshake） 的漏洞進行攻擊的？",
    "options": [
      "XSS",
      "DDoS",
      "SQL injection",
      "Phishing"
    ],
    "answer": 2
  },
  {
    "id": 288,
    "question": "對於公司而言， 應該要確保資料不被未授權的人修改，以及確保資料處理的過程是安全且合規的是符合資訊安全 CIA 中的何種要素？",
    "options": [
      "機密性",
      "完整性",
      "可用性",
      "不可否認性"
    ],
    "answer": 2
  },
  {
    "id": 289,
    "question": "下列何項攻擊是駭客透過修改 SQL 語句， 改變語意， 達成竊取或破壞資料的行為？",
    "options": [
      "XSS",
      "DDoS",
      "SQL injection",
      "Phishing"
    ],
    "answer": 3
  },
  {
    "id": 290,
    "question": "對於公司而言， 資料已經取得授權可以即時且不間斷讀取或使用資料， 是符合資訊安全 CIA 中的何種要素？",
    "options": [
      "機密性",
      "完整性",
      "可用性",
      "存取權控制"
    ],
    "answer": 3
  },
  {
    "id": 291,
    "question": "對於用戶安全常使用 3A 認證，下列何項不包含在 3A 技術中？",
    "options": [
      "Authentication",
      "Authorization",
      "Accounting",
      "Audit"
    ],
    "answer": 4
  },
  {
    "id": 292,
    "question": "主動式 DDoS 緩解服務與 MDR 威脅偵測應變服務是為解決資訊安全五大威脅的何項威脅？",
    "options": [
      "網路安全",
      "系統安全",
      "應用程式安全",
      "雲端運算安全"
    ],
    "answer": 1
  },
  {
    "id": 293,
    "question": "找尋專業可靠的公有雲服務、自建雲服務或建立混合雲服務是為解決資訊安全五大威脅的何項威脅？",
    "options": [
      "網路安全",
      "系統安全",
      "應用程式安全",
      "雲端運算安全"
    ],
    "answer": 4
  },
  {
    "id": 294,
    "question": "下列何項資安技術是運用防火牆加強資訊安全？",
    "options": [
      "隱藏",
      "存取控制",
      "密碼學",
      "系統癱瘓"
    ],
    "answer": 2
  },
  {
    "id": 295,
    "question": "下列何項技術不屬於資安技術？",
    "options": [
      "隱藏",
      "存取控制",
      "密碼學",
      "系統癱瘓"
    ],
    "answer": 4
  },
  {
    "id": 296,
    "question": "在網站中，攻擊者通過引導已認證的用戶執行未經授權的更改用戶帳戶設置或修改數據操作。這樣的攻擊是屬於下列何項？",
    "options": [
      "點擊劫持 Clickjacking）",
      "跨站請求偽造（ CSRF,Cross- Site Request Forgery）",
      "跨站腳本攻擊（ XSS,Cross-Site Scripting）",
      "分散式阻斷服務攻擊 （DDoS,Distributed Denial of Service）"
    ],
    "answer": 2
  },
  {
    "id": 297,
    "question": "下列何種攻擊是以簡訊通知優惠，並提供假網站連結騙取網站的帳密？",
    "options": [
      "XSS",
      "DDo S",
      "SQL injection",
      "Phishing"
    ],
    "answer": 4
  },
  {
    "id": 298,
    "question": "數位浮水印是採用下列何項資安技術？",
    "options": [
      "隱藏",
      "存取控制",
      "密碼學",
      "系統癱瘓"
    ],
    "answer": 1
  },
  {
    "id": 299,
    "question": "下列何者是解決 Do S 攻擊的根本作法？",
    "options": [
      "關閉被攻擊網站",
      "查清楚攻擊網站網址，拒絕該網站提出的連線需求",
      "不用管， 時間久了就會恢復正常",
      "停機一段時間再開機就好了"
    ],
    "answer": 2
  },
  {
    "id": 300,
    "question": "下列何項攻擊是利用 iframe、frame、XMLHttpRequest 等方式， 以使用者身分執行管理、加好友或發私信等操作？",
    "options": [
      "SQL Injection 攻擊",
      "DDOS攻擊",
      "XSS 攻擊",
      "零時差攻擊"
    ],
    "answer": 3
  },
  {
    "id": 301,
    "question": "下列何項不是網路使用者最擔心的資安問題？",
    "options": [
      "個資外流",
      "病毒入侵",
      "電腦電池無法使用",
      "病毒碼過期"
    ],
    "answer": 3
  },
  {
    "id": 302,
    "question": "區塊鏈的公開帳本無法解決下列何項資訊安全問題？",
    "options": [
      "去中心化",
      "不可變性",
      "透明性",
      "勒索攻擊"
    ],
    "answer": 4
  },
  {
    "id": 303,
    "question": "區塊鏈的上鏈動作是採用下列何項資安技術？",
    "options": [
      "隱藏",
      "存取控制",
      "密碼學",
      "系統癱瘓"
    ],
    "answer": 3
  },
  {
    "id": 304,
    "question": "數位簽章是採用下列何項資安技術？",
    "options": [
      "隱藏",
      "存取控制",
      "密碼學",
      "系統癱瘓"
    ],
    "answer": 3
  },
  {
    "id": 305,
    "question": "勒索軟體的攻擊是運用下列何項資安技術？",
    "options": [
      "隱藏",
      "存取控制",
      "密碼學",
      "零知識證明"
    ],
    "answer": 3
  },
  {
    "id": 306,
    "question": "若小新想在手機中研發有關銀髮族居家跌倒偵測的 APP，則小新的手機須具備下列何種感測器？",
    "options": [
      "陀螺儀",
      "近場通訊模組",
      "高度計",
      "紅外線感測器"
    ],
    "answer": 1
  },
  {
    "id": 307,
    "question": "若小明想建置一台可接 5 顆硬碟的主機， 則採用下列何種介面最適合？",
    "options": [
      "SCSI",
      "AT BUS",
      "IDE",
      "ESDI"
    ],
    "answer": 1
  },
  {
    "id": 308,
    "question": "下列何種類型的記憶體或儲存裝置會因為電源中斷而流失資料？",
    "options": [
      "硬碟",
      "光碟",
      "唯讀記憶體（ ROM）",
      "隨機存取記憶體（ RAM）"
    ],
    "answer": 4
  },
  {
    "id": 309,
    "question": "下列何種雲端服務架構提供使用者一個開發或執行應用軟體的服務，包括作業系統、程式語言的執行環境、資料庫及網頁伺服器等？",
    "options": [
      "SaaS （Service as a Service）",
      "Haa S（Hardware as a Service）",
      "IaaS （Infrastructure as a Service）",
      "PaaS（Platform as a Service）"
    ],
    "answer": 4
  },
  {
    "id": 310,
    "question": "若檔案儲存在硬碟的不連續磁區上， 為提升硬碟的讀取效能， 則應定期執行下列何者？",
    "options": [
      "磁碟清理程式",
      "磁碟掃瞄程式",
      "磁碟壓縮程式",
      "磁碟重組程式"
    ],
    "answer": 4
  },
  {
    "id": 311,
    "question": "小新的手機儲存空間為 4GB， 若每一個視訊檔案大小都為 300 MB， 則他的手機最多可以儲存多少個視訊檔案？",
    "options": [
      "12",
      "13",
      "14",
      "19"
    ],
    "answer": 2
  },
  {
    "id": 312,
    "question": "有關電腦常用單位之敘述，下列何者錯誤？",
    "options": [
      "bit 為電腦處理的最小單位",
      "DPI 為螢幕解析度的單位",
      "MIPS 為印表機列印速度的單位",
      "RPM 為硬碟轉速的單位"
    ],
    "answer": 3
  },
  {
    "id": 313,
    "question": "電腦硬體結構可分為五大單元，下列何者負責指令解碼的任務？",
    "options": [
      "輸入單元",
      "算術邏輯單元",
      "控制單元",
      "記憶單元"
    ],
    "answer": 3
  },
  {
    "id": 314,
    "question": "下列何種介面不支援熱插拔（ hot swapping）的功能？",
    "options": [
      "IDE",
      "IEEE 1394",
      "SCSI",
      "USB"
    ],
    "answer": 1
  },
  {
    "id": 315,
    "question": "下列何種記憶體存取資料的速度最快？",
    "options": [
      "虛擬記憶體",
      "動態隨機存取記憶體",
      "快取記憶體",
      "可程式唯讀記憶體"
    ],
    "answer": 3
  },
  {
    "id": 316,
    "question": "Apple Pay 行動支付是使用下列何種技術？",
    "options": [
      "Bluetooth",
      "GPS",
      "NFC",
      "Zig Bee"
    ],
    "answer": 3
  },
  {
    "id": 317,
    "question": "比特幣（Bitcoin）及以太幣（ Ether）主要是使用下列何種技術？",
    "options": [
      "AI",
      "AR",
      "Blockchain",
      "IoT"
    ],
    "answer": 3
  },
  {
    "id": 318,
    "question": "CPU 執行一個指令的過程稱為？",
    "options": [
      "執行週期（ execution cycle）",
      "擷取週期（fetching cycle）",
      "機器週期（ machine cycle）",
      "運算週期 （computing cycle）"
    ],
    "answer": 3
  },
  {
    "id": 319,
    "question": "CPU 執行抓取資料時，讀取記憶體的先後順序？",
    "options": [
      "快取記憶體、主記憶體、輔助記憶體",
      "主記憶體、輔助記憶體、快取記憶體",
      "快取記憶體、輔助記憶體、主記憶體",
      "主記憶體、快取記憶體、輔助記憶體"
    ],
    "answer": 1
  },
  {
    "id": 320,
    "question": "若消費者使用外送服務 APP 訂購餐點，外送員到店家領取餐點再送到指定地址，則此種電子商務模式為？",
    "options": [
      "O 2O",
      "P2 P",
      "B2B",
      "P2 O"
    ],
    "answer": 1
  },
  {
    "id": 321,
    "question": "下列何者資料儲存量最大？",
    "options": [
      "230 KB",
      "220 MB",
      "210 GB",
      "10TB"
    ],
    "answer": 4
  },
  {
    "id": 322,
    "question": "下列何者不屬於物聯網的階層架構？",
    "options": [
      "感知層",
      "網路層",
      "應用層",
      "實體層"
    ],
    "answer": 4
  },
  {
    "id": 323,
    "question": "下列何者為高速公路計費系統 e Tag 所使用的技術？",
    "options": [
      "Bluetooth",
      "RFID",
      "Wi- Fi",
      "ZigBee"
    ],
    "answer": 2
  },
  {
    "id": 324,
    "question": "若某台個人電腦是 64 位元， 則其每一個字組（ word）用幾個 Byte 表示？",
    "options": [
      "2",
      "4",
      "8",
      "64"
    ],
    "answer": 3
  },
  {
    "id": 325,
    "question": "有關記憶體之敘述， 下列何者正確？",
    "options": [
      "電腦使用者可在 ROM 讀取及寫入資料",
      "DRAM 主要用作快取記憶體（ Cache Memory）",
      "當關閉電腦電源時，DRAM 的資料不會隨之消失",
      "SRAM 存取資料的速度比 DRAM 快"
    ],
    "answer": 4
  },
  {
    "id": 326,
    "question": "小明手機簡訊有中獎領取的網址連結，若點入此連結會洩漏輸入的帳號密碼，則此種詐騙手法屬於下列何者？",
    "options": [
      "網路釣魚",
      "字典攻擊",
      "殭屍網路",
      "阻絕服務"
    ],
    "answer": 1
  },
  {
    "id": 327,
    "question": "下列何種作業系統屬於開放原始碼？",
    "options": [
      "Andriod",
      "iOS",
      "Mac OS",
      "Windows"
    ],
    "answer": 1
  },
  {
    "id": 328,
    "question": "電腦使用下列何種連接埠連接顯示器時， 無需額外使用音源線連接螢幕，即可同時傳送聲音？",
    "options": [
      "USB",
      "HDMI",
      "DVI",
      "D- Sub"
    ],
    "answer": 2
  },
  {
    "id": 329,
    "question": "下列何種網路通訊協定能夠自動分配 IP 位址？",
    "options": [
      "FTP",
      "DNS",
      "DHCP",
      "SMTP"
    ],
    "answer": 3
  },
  {
    "id": 330,
    "question": "若某一 CPU 的工作頻率為 100 MHz，且執行某一個指令需要 2 個時脈週期，則此 CPU 的執行速度為多少 MIPS？",
    "options": [
      "2",
      "50",
      "100",
      "200"
    ],
    "answer": 2
  },
  {
    "id": 331,
    "question": "下列何者為甲＝（ 1E）、乙＝（ 72） 、丙＝（11111）  三個數值的大小 1682 關係？",
    "options": [
      "甲＝乙＝丙",
      "乙＞丙＞甲",
      "乙＞甲＞丙",
      "甲＞乙＞丙"
    ],
    "answer": 2
  },
  {
    "id": 332,
    "question": "下列何者不是電腦病毒的傳播途徑？",
    "options": [
      "電子郵件",
      "唯讀記憶體（ ROM）",
      "隨身碟",
      "社群軟體"
    ],
    "answer": 2
  },
  {
    "id": 333,
    "question": "一張點陣圖的影像大小為 800* 1200 像素，若要列印為 4 英吋 6 英吋的照片，則此張影像的列印解析度應設定為多少像素/ 英吋？",
    "options": [
      "100",
      "200",
      "400",
      "800"
    ],
    "answer": 2
  },
  {
    "id": 334,
    "question": "CPU 的組成不包含下列何者？",
    "options": [
      "時脈",
      "輔助記憶體",
      "控制單元",
      "暫存器 。 11800 電腦軟體應用 丙級 工作項目 02：應用軟體使用"
    ],
    "answer": 2
  },
  {
    "id": 335,
    "question": "下列何者可以增加電腦文書檔案管理的效率？",
    "options": [
      "頁首設定",
      "頁碼設定",
      "有系統的檔名命名規則",
      "粗體字"
    ],
    "answer": 3
  },
  {
    "id": 336,
    "question": "在進行文章編修時， 下列何項設定不會直接影響文章編修的操作？",
    "options": [
      "螢幕 彩檔的設定",
      "插入（Insert）/覆蓋（Replace）的設定",
      "左右邊界設定",
      "定位鍵（Tab）設定"
    ],
    "answer": 1
  },
  {
    "id": 337,
    "question": "在 Open Office 套裝軟體內， 下列何種軟體屬於文書處理軟體？",
    "options": [
      "Writer",
      "Impress",
      "Calc",
      "Draw"
    ],
    "answer": 1
  },
  {
    "id": 338,
    "question": "在 Open Office 套裝軟體內， 下列何種軟體屬於簡報軟體？",
    "options": [
      "Writer",
      "Impress",
      "Calc",
      "Draw"
    ],
    "answer": 2
  },
  {
    "id": 339,
    "question": "下列何者不是作業系統？",
    "options": [
      "Windows",
      "Oracle",
      "Unix",
      "Linux"
    ],
    "answer": 2
  },
  {
    "id": 340,
    "question": "下列何套電子郵件系統還能兼具有「管理行事曆」的功能？",
    "options": [
      "Outlook Express",
      "Netscape",
      "Outlook",
      "cc:Mail"
    ],
    "answer": 3
  },
  {
    "id": 341,
    "question": "下列何種軟體不可以直接把檔案轉換為網頁？",
    "options": [
      "Acrobat Reader",
      "Word",
      "Photo Impact",
      "PowerPoint"
    ],
    "answer": 1
  },
  {
    "id": 342,
    "question": "下列何種行為在 Internet 環境中是違法的？",
    "options": [
      "交友",
      "販賣非法軟體",
      "下載自由軟體",
      "聊天"
    ],
    "answer": 2
  },
  {
    "id": 343,
    "question": "下列何套軟體為電子郵件軟體？",
    "options": [
      "Word",
      "Excel",
      "Outlook",
      "Visio"
    ],
    "answer": 3
  },
  {
    "id": 344,
    "question": "如果想把電子郵件寄送給許多人，卻又不想讓收件者彼此之間知道您寄給哪些人， 可以利用下列何項功能做到？",
    "options": [
      "副本",
      "加密",
      "密件副本",
      "做不到"
    ],
    "answer": 3
  },
  {
    "id": 345,
    "question": "為了讓郵件在傳送過程中不被駭客破壞， 內容不輕易被檢視， 可以藉由電子郵件系統內何項功能來達成？",
    "options": [
      "壓縮",
      "反駭客",
      "密件副本",
      "加密"
    ],
    "answer": 4
  },
  {
    "id": 346,
    "question": "如果想防止青少年進入一些像是情或是暴力等網站，可以在瀏覽器上設定下列何項功能？",
    "options": [
      "沒有這項功能",
      "加密",
      "分級",
      "分類"
    ],
    "answer": 3
  },
  {
    "id": 347,
    "question": "在 Microsoft Word 環境中，若同時按下[Ctrl]+[O]鍵， 則會執行下列何種動作？",
    "options": [
      "開新檔案",
      "開啟舊檔",
      "關閉檔案",
      "儲存檔案"
    ],
    "answer": 2
  },
  {
    "id": 348,
    "question": "在 Microsoft Word 環境中，若希望將一份文件重複列印 3 份， 並自動按份數依序印出，則可在「檔案/ 列印」選項下選取下列何項功能來達成目的？",
    "options": [
      "反序列印",
      "幕後列印",
      "自動分頁",
      "雙面列印"
    ],
    "answer": 3
  },
  {
    "id": 349,
    "question": "在 Microsoft Word 環境中，若要以一個預先建置完成的通訊錄檔案來大量製作信封上的郵寄標籤，下列何種製作方法最簡便？",
    "options": [
      "合併列印",
      "範本",
      "版面設定",
      "表格"
    ],
    "answer": 1
  },
  {
    "id": 350,
    "question": "若在 Microsoft Word 環境中執行合併列印的動作時，由「插入合併欄位」功能所插入的欄位變數名稱「地址」會被下列何種符號框起來？",
    "options": [
      "?地址?",
      "{地址}",
      "[地址]",
      "«地址»"
    ],
    "answer": 4
  },
  {
    "id": 351,
    "question": "有關 Microsoft Word 之「欄」的敘述，下列何者錯誤？",
    "options": [
      "段落文字以欄寬做為換行的基準",
      "可對不同的節設定不同的欄格式",
      "先選定部分文 字，再進行欄格式設定， Word 會在選定範圍前後位置插入分節符號",
      "欄格式的設定只在直書情況下進行，橫書則不可"
    ],
    "answer": 4
  },
  {
    "id": 352,
    "question": "在 Microsoft Word 之「檔案/ 列印」功能選項中，若只要列印第 2 頁至第 8頁時，應在對話盒中之「頁面」方框中輸入？",
    "options": [
      "2~8",
      "2 -8",
      "2 ,8",
      "2 :8"
    ],
    "answer": 2
  },
  {
    "id": 353,
    "question": "若在 Microsoft Word 環境中要使用二種不同格式的頁碼時，必須在不同頁碼之文件中插入下列何種符號？",
    "options": [
      "分頁",
      "分欄",
      "分節",
      "文字換行分 隔"
    ],
    "answer": 3
  },
  {
    "id": 354,
    "question": "下列應用軟體中，何者不具有文書處理功能？",
    "options": [
      "Microsoft Word",
      "Microsoft Access",
      "Word Pad",
      "OpenOffice Writer"
    ],
    "answer": 2
  },
  {
    "id": 355,
    "question": "在 Microsoft Word 之「檔案/ 另存新檔」功能選項中，無法將檔案儲存為下列何種副檔名？",
    "options": [
      ".pdf",
      ".dotx",
      ".rtf",
      ". pptx"
    ],
    "answer": 4
  },
  {
    "id": 356,
    "question": "有關 Microsoft Word 之「表格」的敘述， 下列何者錯誤？",
    "options": [
      "表格內之數字資料可以被運算",
      "表格內之數字資料可以被排序",
      "表格內不可以有圖形",
      "表格內之儲存格可以被分割或合併"
    ],
    "answer": 3
  },
  {
    "id": 357,
    "question": "在 Microsoft Word 之「版面配置」索引標籤內的「直書/ 橫書」功能選項中，下列何種類型的資料無法達到「直書/ 橫書」的功能？",
    "options": [
      "繁體中文字",
      "簡體中文字",
      "半形英文字",
      "全形英文字"
    ],
    "answer": 3
  },
  {
    "id": 358,
    "question": "在 Microsoft Word 的操作環境中，若要同時選取某一段文章的第二行第 3至第 6 個字與第三行第 3 至第 6 個字，可先按下哪一個鍵，再將滑鼠移至第二行第 3 個字按住滑鼠，並拉動滑鼠至第三行第 6 個字即可完成選取的動作？",
    "options": [
      "Ctrl 鍵",
      "Alt 鍵",
      "Shift 鍵",
      "Tab 鍵"
    ],
    "answer": 2
  },
  {
    "id": 359,
    "question": "有關 Microsoft Word 之敘述， 下列何者錯誤？",
    "options": [
      "若某一段落被設定為 「固定行高」且「行高 12 點」， 而此段落的中文字卻被設定為「大小 24點」，則文字的上半部不會顯示出來",
      "可以將圖片插入在文件的頁首區域內",
      "具有「Web 版面配置」模式，可檢視文件的網頁外觀",
      "建立表格時最多只能設定 48 個欄位"
    ],
    "answer": 4
  },
  {
    "id": 360,
    "question": "有關 Microsoft Word 之敘述， 下列何者錯誤？",
    "options": [
      "無法為文字設定註解",
      "可以改變檔案內容的顯示比例",
      "可以製作具有多欄的檔案內容",
      "可以使用書籤快速跳至所定義的位置處"
    ],
    "answer": 1
  },
  {
    "id": 361,
    "question": "在 Microsoft Word 中，有關「索引標籤、群組」之敘述， 下列何者錯誤？",
    "options": [
      "可新增索引標籤",
      "可調整「檔案」索引標籤的位置",
      "可隱藏預設的索引標籤",
      "不能隱藏預設的群組"
    ],
    "answer": 2
  },
  {
    "id": 362,
    "question": "在 Microsoft Word 中，下列何者不是「文字效果」所提供的效果？",
    "options": [
      "陰影",
      "反射",
      "光暈",
      "立體旋轉"
    ],
    "answer": 4
  },
  {
    "id": 363,
    "question": "在 Microsoft Word 中，若要從重疊的浮動圖片中， 選取整張被其他圖片所覆蓋的圖片，在不移動圖片的情形下，運用下列何項功能最為便捷？",
    "options": [
      "選取物件",
      "選取⑤格",
      "進階尋找",
      "尋找"
    ],
    "answer": 2
  },
  {
    "id": 364,
    "question": "在 Microsoft Word 中，「螢幕擷取畫面」功能可以擷取下列何種視⑤畫面？",
    "options": [
      "所有最大化的視⑤",
      "所有未最小化的開啟視⑤",
      "除 Word 檔案本視⑤外， 其餘所有最大化的視⑤",
      "除 Word 檔案本視⑤外，其餘所有未最小化的開啟視⑤"
    ],
    "answer": 4
  },
  {
    "id": 365,
    "question": "在 Microsoft Word 中，下列何項合併列印可使用「更新標籤」功能？",
    "options": [
      "信件",
      "信封",
      "標籤",
      "目錄"
    ],
    "answer": 3
  },
  {
    "id": 366,
    "question": "在 Microsoft Word 中，下列何項合併列印功能，不能使用目前文件作為主文件？",
    "options": [
      "信件",
      "網頁",
      "目錄",
      "電子郵件訊息"
    ],
    "answer": 2
  },
  {
    "id": 367,
    "question": "在 Microsoft Word 中，要將文件中的英文字母快速改為全形的字母，可使用下列何項功能？",
    "options": [
      "字型",
      "大小寫轉換",
      "放大字型",
      "亞洲方式配置"
    ],
    "answer": 2
  },
  {
    "id": 368,
    "question": "在 Microsoft Word 中，若要翻譯特定的英文字，可按住下列何種按鍵， 再以滑鼠左鍵在單字上按一下， 結果就會出現在「參考資料」⑤格內？",
    "options": [
      "Alt",
      "Ctrl",
      "Shift",
      "Tab"
    ],
    "answer": 1
  },
  {
    "id": 369,
    "question": "在 Microsoft Word 中，根據 Word 預設值，圖片會在儲存檔案時，以下列何種解析度來壓縮影像？",
    "options": [
      "300 ppi",
      "220 ppi",
      "150ppi",
      "96ppi"
    ],
    "answer": 2
  },
  {
    "id": 370,
    "question": "在 Microsoft Word 中，合併列印的「電子郵件訊息」，透過下列何種軟體來寄送電子郵件？",
    "options": [
      "Facebook",
      "Gmail",
      "Outlook",
      "LINE"
    ],
    "answer": 3
  },
  {
    "id": 371,
    "question": "在 Microsoft Word 中，佈景主題為一組格式設定選項，下列何者不是「佈景主題」所組成的項目？",
    "options": [
      "彩",
      "字型",
      "效果",
      "圖片"
    ],
    "answer": 4
  },
  {
    "id": 372,
    "question": "在 Microsoft Word 中，下列何種功能不會改變文字間的間距？",
    "options": [
      "最適文字大小",
      "字元比例",
      "字元間距",
      "分散對齊"
    ],
    "answer": 2
  },
  {
    "id": 373,
    "question": "在 Microsoft Word 中，若選取文件中的部分文字將其分為二欄，則 Word會自動在文件中加入下列何種符號？",
    "options": [
      "分節符號",
      "分欄符號",
      "分行符號",
      "定位符號"
    ],
    "answer": 1
  },
  {
    "id": 374,
    "question": "在 Microsoft Word 中，在整頁模式時若要將頁首頁尾區域展開，可在紙張上、下邊緣如何操作？",
    "options": [
      "按滑鼠左鍵兩下",
      "按滑鼠左鍵一下",
      "以滑鼠左鍵往上拖曳",
      "以滑鼠左鍵往下拖曳"
    ],
    "answer": 1
  },
  {
    "id": 375,
    "question": "在 Microsoft Word 中，「圖片效果」不具有下列何項效果？",
    "options": [
      "光暈",
      "填滿",
      "浮凸",
      "立體旋轉"
    ],
    "answer": 2
  },
  {
    "id": 376,
    "question": "在 Microsoft Word 中，下列何者不是「設定圖片格式」的「反射」效果可調整之項目？",
    "options": [
      "大小",
      "距離",
      "模糊",
      "對比"
    ],
    "answer": 4
  },
  {
    "id": 377,
    "question": "在 Microsoft Word 中，製作「目錄」時， 下列何者可作為「項目資料來源」？",
    "options": [
      "標號",
      "項目標記",
      "書籤",
      "樣式"
    ],
    "answer": 4
  },
  {
    "id": 378,
    "question": "在 Microsoft Word 中，製作紙張方向為直向及橫向同時存在的文件時， 需在文件中插入下列何種符號？",
    "options": [
      "分欄符號",
      "分節符號（ 下一頁）",
      "分頁符號（接續本頁）",
      "文字換行分隔符號"
    ],
    "answer": 2
  },
  {
    "id": 379,
    "question": "Mac OS 使用幾個點的多指觸控左右滑動來切換全螢幕操作視⑤？",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 4
  },
  {
    "id": 380,
    "question": "Mac OS 中的 iWork 不包含以下何種應用軟體？",
    "options": [
      "Keynote",
      "Pages",
      "Numbers",
      "Words"
    ],
    "answer": 4
  },
  {
    "id": 381,
    "question": "Mac OS 研發程式最常使用 Xcode IDE， 其所使用的語言是？",
    "options": [
      "Java",
      "C#",
      "Objective-C",
      "C++"
    ],
    "answer": 3
  },
  {
    "id": 382,
    "question": "下列何種程式語言依然還保存 pointer 的概念？",
    "options": [
      "Java",
      "C#",
      "Objective-C",
      "Basic"
    ],
    "answer": 3
  },
  {
    "id": 383,
    "question": "下列何者是開放文檔格式（ OpenDocument Format） 所規範的簡報檔案副檔名？",
    "options": [
      ".ppt",
      ".pptx",
      ".odt",
      ".odp"
    ],
    "answer": 4
  },
  {
    "id": 384,
    "question": "下列何者是開放文檔格式（ OpenDocument Format） 所規範的文件檔案副檔名？",
    "options": [
      ".doc",
      ".docx",
      ".odt",
      ".odp"
    ],
    "answer": 3
  },
  {
    "id": 385,
    "question": "下列何者是開放文檔格式（ OpenDocument Format） 所規範的試算表檔案副檔名？",
    "options": [
      ".xls",
      ".xlsx",
      ".odt",
      ". ods"
    ],
    "answer": 4
  },
  {
    "id": 386,
    "question": "下列何者是開放文檔格式（ OpenDocument Format） 所規範的資料庫檔案副檔名？",
    "options": [
      ".dbf",
      ".mdb",
      ".accdb",
      ".odb"
    ],
    "answer": 4
  },
  {
    "id": 387,
    "question": "在文書處理軟體 Microsoft Word 2019 中， 選取文字後，要在文字加上圓圈符號， 可使用下列哪一項功能？",
    "options": [
      "字元框線",
      "圍繞文字",
      "頁面框線",
      "表格"
    ],
    "answer": 2
  },
  {
    "id": 388,
    "question": "在 Word 中，若要切換到預覽列印， 則預設值為按下列哪一種組合按鍵？",
    "options": [
      "Ctrl＋Alt＋R",
      "Ctrl＋Alt＋I",
      "Ctrl＋Alt＋K",
      "Ctrl＋Alt＋M 。 11800 電腦軟體應用 丙級 工作項目 03：系統軟體使用 1. (3 ) 下列何者是指電腦中所使用的中文字型， 是依每一筆劃的起點、方向以及終點等資料儲存？ ①矩陣法 ②點字法 ③線段法 ④字根法 。 2. (1) 關於「中文內碼」的說明，下列何者正確？ ①一字一碼，長度一定 ②一字一碼， 長度不定 ③一字多碼，長度一定 ④一字多碼，長度不定 。 3. (2 ) 電腦中， 一個 24×24 點的中文字型， 在記憶體中共佔用了多少位元組？ ① 48 ② 72 ③64 ④24 。 4. (1) 目前中文內碼（ BIG- 5）中， 使用兩個位元組，其高位元組十六進位值均大於下列何值？ ①80 ②10 ③40 ④F0 。 5. (3 ) 下列何者是多人多工的作業系統？ ①Windows ②CP/ M ③UNIX ④MS-DOS 。 6. (3 ) 在「命令提示字元」下，無法執行下列何種格式檔案？ ①.BAT 檔 ②.EXE檔 ③.SYS 檔 ④.COM 檔 。 7. (1) 下列何種印表機一定無法列印中文字？ ①菊輪式印表機 ②噴墨式印表機 ③雷射印表機 ④點陣式印表機 。 8. (3 ) 下列何種副檔名的檔案其內容包含控制硬體操作的裝置資訊或指令檔？ ① exe ②bat ③inf ④tmp 。 9. (3 ) 在 Windows 作業系統中，按下電源按鈕時，下列何者功能可設定為休眠？ ①個人化 ②輕鬆存取 ③電源選項 ④更新與安全性 。 10. (2) 使用下列何組按鍵， 可以顯示「開始」功能表？ ①Alt+Shift ②Ctrl+Esc ③Ctrl+Alt ④Alt+Esc 。 11. (3) 當要離開 Windows 作業系統並關閉電腦，下列何種方式正確？ ①按 PC上的 Reset 鍵 ②按鍵盤上 ESC 鍵 ③使用開始功能表的電腦關機指令 ④按 Ctrl+Alt+Delete 鍵"
    ],
    "answer": 2
  },
  {
    "id": 389,
    "question": "在 Windows 作業系統之裝置管理員內發現有任何裝置與別的裝置發生衝突，會在該裝置前面顯示何種符號？",
    "options": [
      "問號",
      "驚歎號",
      "打Ｘ",
      "錢幣符號"
    ],
    "answer": 2
  },
  {
    "id": 390,
    "question": "作業系統的主要功能為記憶體管理、處理機管理、設備管理及下列何項？",
    "options": [
      "資料管理",
      "I/ O 管理",
      "中文管理",
      "程式管理"
    ],
    "answer": 2
  },
  {
    "id": 391,
    "question": "下列作業中，何項並非作業系統所提供之功能？",
    "options": [
      "分時作業（ Time-sharing）",
      "多工作業（ Multitasking）",
      "程式翻譯作業（ Language Translation）",
      "多工程式作業（ Multi-programming）"
    ],
    "answer": 3
  },
  {
    "id": 392,
    "question": "作業系統（Operating System） 之主要目的，是為了幫助使用者更有效率及更方便的使用電腦的硬體資源，下列何項不是一種作業系統的名稱？",
    "options": [
      "Windows",
      "Linux",
      "PL/1",
      "UNIX"
    ],
    "answer": 3
  },
  {
    "id": 393,
    "question": "在 Linux 作業系統中， 若要查看其他指令用途及說明，可使用下列何種指令？",
    "options": [
      "more",
      "man",
      "make",
      "mkdir"
    ],
    "answer": 2
  },
  {
    "id": 394,
    "question": "下列敘述何者錯誤？",
    "options": [
      "BCD 碼使用一組 4 位元表示一個十進位制的數字",
      "通用漢字標準交換碼為目前我國之國家標準交換碼",
      "ASCII 碼為常用的文數字資料的編碼",
      "BIG-5 碼是中文的外碼"
    ],
    "answer": 4
  },
  {
    "id": 395,
    "question": "在中文資料處理中， 兩種不同資料之傳送過程必須靠下列何種碼來傳送？",
    "options": [
      "輸入碼",
      "內碼",
      "交換碼",
      "輸出碼"
    ],
    "answer": 3
  },
  {
    "id": 396,
    "question": "下列何者負責監督電腦系統工作？",
    "options": [
      "作業系統",
      "套裝程式",
      "應用程式",
      "編譯程式"
    ],
    "answer": 1
  },
  {
    "id": 397,
    "question": "對於 Windows 作業系統的「開始」鈕操作介面敘述，下列何者正確？",
    "options": [
      "只具有功能表",
      "只具有動態磚功能",
      "可以在「個人化」進行顯示應用程式清單的設定",
      "不能設定為全螢幕顯示"
    ],
    "answer": 3
  },
  {
    "id": 398,
    "question": "在 Linux 作業系統下，使用何種指令可以顯示目前的目錄？",
    "options": [
      "makdir",
      "fg",
      "pwd",
      "cat"
    ],
    "answer": 3
  },
  {
    "id": 399,
    "question": "下列何種中文輸入法與拆碼無關？",
    "options": [
      "行列輸入法",
      "手寫輸入法",
      "大易輸入法",
      "倉頡輸入法"
    ],
    "answer": 2
  },
  {
    "id": 400,
    "question": "在 Windows 作業系統的「命令提示字元」視⑤中，下列敘述何者錯誤？",
    "options": [
      "根目錄（Root）也是一個目錄，而且不能被刪除",
      "VER 指令用於顯示 Windows 版本",
      "RMDIR 所欲刪除之目錄必須是個空目錄，否則將會拒絕刪除",
      "如果根目錄下沒有 USR 這個子目錄（ Subdirectory）， 就不能執行 MD\\USR\\ABC"
    ],
    "answer": 4
  },
  {
    "id": 401,
    "question": "何者為 Internet 的遠端登入（ login） 功能？",
    "options": [
      "telnet",
      "ping",
      "cmd",
      "crd"
    ],
    "answer": 1
  },
  {
    "id": 402,
    "question": "數據機傳輸資料的速率之單位為何？",
    "options": [
      "bps（bit per second）",
      "Bps （Byte per second）",
      "Mps（ Mega per second）",
      "Gps（Giga per second）"
    ],
    "answer": 1
  },
  {
    "id": 403,
    "question": "「注音輸入法」是依照文字的什麼輸入？",
    "options": [
      "字形",
      "字根",
      "字義",
      "字音"
    ],
    "answer": 4
  },
  {
    "id": 404,
    "question": "下列系統何者可幫助使用者管理硬體資源，使電腦發揮最大的效能？",
    "options": [
      "作業系統",
      "媒體",
      "資料系統",
      "編修系統"
    ],
    "answer": 1
  },
  {
    "id": 405,
    "question": "下列敘述何者錯誤？",
    "options": [
      "程式執行、檔案存取等皆屬於作業系統服務範疇",
      "COBOL 及 BASIC 皆屬於作業系統軟體",
      "電腦系統包含硬體、作業系 統、應用程式及使用者",
      "作業系統目的是為了更方便和更有效率的使用電腦"
    ],
    "answer": 2
  },
  {
    "id": 406,
    "question": "下列何者符合程式多工處理（ Multiprogramming） 的工作原理？",
    "options": [
      "處理完一件工作後，才處理下一件工作",
      "電腦一次可以處理多個工作 （Process）， 但同一時段內只處理一件工作中的一部分",
      "同時段內處理所有工作的輸出入動作（ I/O Operation）",
      "電腦同時段內可處理多件工作"
    ],
    "answer": 2
  },
  {
    "id": 407,
    "question": "使用直譯器（ Interpreter） 將程式翻譯成機器語言的方式， 下列敘述何者正確？",
    "options": [
      "直譯器與編譯器（ Compiler）翻譯方式一樣",
      "先翻譯成目的碼再執行之",
      "在鍵入程式的同時，立即翻譯並執行",
      "依行號順序，依序翻譯並執行"
    ],
    "answer": 4
  },
  {
    "id": 408,
    "question": "下列何者不屬於系統軟體？",
    "options": [
      "公用程式（ Utility）",
      "作業系統 （Operating System）",
      "會計系統（ Accounting System）",
      "編譯程式 （Compiler）"
    ],
    "answer": 3
  },
  {
    "id": 409,
    "question": "在安裝介面卡時，若 PC 內已有其他介面卡，則應該注意 I/O 位址、IRQ及下列何項是否相衝突？",
    "options": [
      "DMA",
      "Baud Rate",
      "Packet Size",
      "Frame Size"
    ],
    "answer": 1
  },
  {
    "id": 410,
    "question": "下列敘述何者正確？",
    "options": [
      "編譯器（Compiler）可編譯應用程式， 故屬於應用軟體",
      "物流管理系統軟體屬於應用軟體",
      "作業系統不能編譯程式，所以不是系統軟體",
      "作業系統（Operation System）可以編譯程式， 所以屬於系統軟體"
    ],
    "answer": 2
  },
  {
    "id": 411,
    "question": "下列何者是一種高速的數位電話服務，可提高使用者連接 Internet 或公司區域網路（LAN）的速度？",
    "options": [
      "ADSL",
      "ISDN",
      "ISBN",
      "ETHERNET"
    ],
    "answer": 2
  },
  {
    "id": 412,
    "question": "在 Linux 作業系統中，發送電子郵件之指令為？",
    "options": [
      "mail",
      "vi",
      "mv",
      "vc"
    ],
    "answer": 1
  },
  {
    "id": 413,
    "question": "下列何者具有「動態連結函式庫及支援動態資料交換」功能？",
    "options": [
      "IDE",
      "OCR",
      "OLE",
      "OEM"
    ],
    "answer": 3
  },
  {
    "id": 414,
    "question": "以下何者為 CD 音效的取樣頻率？",
    "options": [
      "44. 1KHz",
      "22.05KHz",
      "11.025KHz",
      "33.75 KHz"
    ],
    "answer": 1
  },
  {
    "id": 415,
    "question": "在 Windows 作業系統電腦開機時， 想要同時執行某一程式， 可以將該程式放在下列何處？",
    "options": [
      "啟動",
      "協助工具",
      "個人化",
      "系統"
    ],
    "answer": 1
  },
  {
    "id": 416,
    "question": "在 Windows 作業系統中，對於檔案的管理是採用何種結構？",
    "options": [
      "環狀",
      "樹狀",
      "網狀",
      "線狀"
    ],
    "answer": 2
  },
  {
    "id": 417,
    "question": "「台灣學術網路」簡稱為何？",
    "options": [
      "TANET",
      "TELNET",
      "INTERNET",
      "SEEDNET"
    ],
    "answer": 1
  },
  {
    "id": 418,
    "question": "下列何者不是作業系統的功能？",
    "options": [
      "輸出／ 入裝置的管理",
      "處理程序的管理",
      "輸入法的管理",
      "記憶體的管理"
    ],
    "answer": 3
  },
  {
    "id": 419,
    "question": "銀行每半年一次的計息工作， 適合使用下列何種作業方式？",
    "options": [
      "即時處理作業",
      "交談式處理作業",
      "批次處理作業",
      "平行式處理作業"
    ],
    "answer": 3
  },
  {
    "id": 420,
    "question": "硬碟結構中的系統區，檔案的真實位置被完整記錄在下列何區？",
    "options": [
      "硬碟分割區",
      "檔案配置區",
      "根目錄區",
      "啟動區"
    ],
    "answer": 2
  },
  {
    "id": 421,
    "question": "在 Windows 作業系統環境下，要使用 2 個顯示器分別顯示不同的軟體視 ⑤，則要在「多部顯示器」表單選取下列何項功能？",
    "options": [
      "延伸這些顯示器",
      "在這些顯示器上同步顯示",
      "只在 1 顯示",
      "只在 2 顯示"
    ],
    "answer": 1
  },
  {
    "id": 422,
    "question": "在系統軟體中， 透過軟體與輔助儲存裝置來擴展主記憶體容量，使數個大型程式得以同時放在主記憶體內執行的技術是？",
    "options": [
      "抽取式硬碟 （Removable Disk）",
      "虛擬磁碟機（ Virtual Disk）",
      "延伸記憶體 （Extended Memory）",
      "虛擬記憶體（ Virtual Memory）"
    ],
    "answer": 4
  },
  {
    "id": 423,
    "question": "有關「符合綠環保電腦的條件」之敘述，下列何者錯誤？",
    "options": [
      "必須是省電的",
      "必須符合人體工學",
      "必須是低污染， 低輻射",
      "必須是木製外殼"
    ],
    "answer": 4
  },
  {
    "id": 424,
    "question": "以下何種內碼可以涵蓋世界各種不同文字？",
    "options": [
      "ASCII",
      "BIG- 5",
      "UNICODE",
      "EBCDIC"
    ],
    "answer": 3
  },
  {
    "id": 425,
    "question": "在 Windows 作業系統預設狀態，下列何種操作可以顯示快顯功能表？",
    "options": [
      "按一下滑鼠左鍵",
      "按二下滑鼠左鍵",
      "按一下滑鼠右鍵",
      "按一下滑鼠左鍵並拖曳"
    ],
    "answer": 3
  },
  {
    "id": 426,
    "question": "在 Windows 作業系統中，如果要更改桌面圖示的大小， 可以執行下列何種設定？",
    "options": [
      "調整解析度",
      "調整亮度",
      "校正彩",
      "設定自訂文字大小"
    ],
    "answer": 1
  },
  {
    "id": 427,
    "question": "在 Windows 作業系統之中文輸入法中， 要開啟或關閉中文輸入法，預設值為按下列何種按鍵？",
    "options": [
      "Ctrl+Space",
      "Ctrl+Shift",
      "Shift+Space",
      "Ctrl+Alt"
    ],
    "answer": 1
  },
  {
    "id": 428,
    "question": "在 Windows 作業系統中，內建防火牆（ Firewall）之功能敘述，下列何者錯誤？",
    "options": [
      "可阻擋未設定為例外的應用程式與網際網路連接",
      "可偵測或停用電腦上的病毒及蠕蟲",
      "可記錄連線至電腦的所有成功、失敗相關資訊",
      "可阻擋 DDo S 網際網路之攻擊"
    ],
    "answer": 4
  },
  {
    "id": 429,
    "question": "下列何者是合法的一致性命名慣例 UNC（ Uniform Naming Convention）？",
    "options": [
      "\\\\BYTE\\program",
      "\\\\COM\\ document\\",
      "H:\\ XCD\\program",
      "\\\\DATA\\G:\\"
    ],
    "answer": 2
  },
  {
    "id": 430,
    "question": "下列何種服務是組織建立公開金鑰基礎結構（ PKI），並提供公開金鑰密碼編譯、數位憑證及數位簽章功能？",
    "options": [
      "系統工具",
      "憑證服務",
      "協助工具服務",
      "保密服務"
    ],
    "answer": 2
  },
  {
    "id": 431,
    "question": "在 Windows 作業系統中，要切換不同「虛擬桌面」，可以按下何種組合鍵？",
    "options": [
      "+Ctrl+右方向鍵",
      "+Ctrl+下方向鍵",
      "+Ctrl+L",
      "+Ctrl+R"
    ],
    "answer": 1
  },
  {
    "id": 432,
    "question": "在 Windows 作業系統中，欲將檔案上傳到微軟雲端硬碟，可用下列何種軟體？",
    "options": [
      "OneDrive",
      "CloudDrive",
      "Up Load",
      "UpDrive"
    ],
    "answer": 1
  },
  {
    "id": 433,
    "question": "在 Windows 作業系統預設狀態，要新增「虛擬桌面」可以按下哪個組合鍵？",
    "options": [
      "+Ctrl+D",
      "+Ctrl+A",
      "+Ctrl+C",
      "+Ctrl+L"
    ],
    "answer": 1
  },
  {
    "id": 434,
    "question": "在 Windows 作業系統中，內建壓縮檔案與資料夾功能， 壓縮後的預設副檔名為何？",
    "options": [
      "zip",
      "arj",
      "tgz",
      "tar"
    ],
    "answer": 1
  },
  {
    "id": 435,
    "question": "在 Windows 作業系統之 Microsoft Edge 軟體中， 在網址列輸入查詢關鍵字，會啟動何種預設的搜尋服務？",
    "options": [
      "Bing",
      "Xing",
      "Ging",
      "Fing"
    ],
    "answer": 1
  },
  {
    "id": 436,
    "question": "在 Windows 作業系統中，如何查看 CPU 現在的使用效能？",
    "options": [
      "系統",
      "排定的工作",
      "協助工具選項",
      "工作管理員"
    ],
    "answer": 4
  },
  {
    "id": 437,
    "question": "在 Windows 作業系統中，何種軟體不能插入圖片？",
    "options": [
      "WordPad",
      "記事本",
      "Excel",
      "Power Point"
    ],
    "answer": 2
  },
  {
    "id": 438,
    "question": "下列何者不是作業系統？",
    "options": [
      "UNIX",
      "LINUX",
      "DBASE",
      "Windows"
    ],
    "answer": 3
  },
  {
    "id": 439,
    "question": "在 Windows 作業系統中，下列何種功能可用來選擇要安裝的語言？",
    "options": [
      "字型",
      "鍵盤",
      "系統",
      "時間與語言"
    ],
    "answer": 4
  },
  {
    "id": 440,
    "question": "在 Windows 作業系統中，執行「複製」、「剪下」指令所得的資料， 再執行「貼上」至目的位置前，其資料會暫存在哪裡？",
    "options": [
      "剪貼簿",
      "記事本",
      "控制台",
      "檔案總管"
    ],
    "answer": 1
  },
  {
    "id": 441,
    "question": "電腦網路通訊時，通訊雙方必須遵守的資料格式與時序稱為什麼？",
    "options": [
      "通訊協定",
      "安全協定",
      "資訊協定",
      "網路協定"
    ],
    "answer": 1
  },
  {
    "id": 442,
    "question": "在 Windows 作業系統中，要切換微軟中文輸入法的中文/英文輸入模式，應該使用何鍵？",
    "options": [
      "Alt",
      "Ctrl",
      "Shift",
      "Tab"
    ],
    "answer": 3
  },
  {
    "id": 443,
    "question": "同樣像素的圖片（例如： 800x600），使用何種檔案格式儲存，所佔用的磁碟空間最多？",
    "options": [
      "JPG",
      "PNG",
      "GIF",
      "BMP"
    ],
    "answer": 4
  },
  {
    "id": 444,
    "question": "如果電腦的速度變慢，增加下列何者的容量或速度大小將不會加快電腦反應速度？",
    "options": [
      "CPU",
      "隨機存取記憶體",
      "虛擬記憶體",
      "光碟機"
    ],
    "answer": 4
  },
  {
    "id": 445,
    "question": "下列何種字型於放大或縮小後不失真？",
    "options": [
      "向量型",
      "點陣型",
      "平面型",
      "立體型"
    ],
    "answer": 1
  },
  {
    "id": 446,
    "question": "在 Windows 作業系統中，若工作列的通知區域顯示 OneDrive 的圖示為圓形箭頭，表示 OneDrive 處於何種狀態？",
    "options": [
      "暫停同步處理",
      "帳號被封鎖",
      "同步處理完畢",
      "正在進行同步處理"
    ],
    "answer": 4
  },
  {
    "id": 447,
    "question": "在 Windows 作業系統中，下列何種功能可用來同時顯示不同時區的時間？",
    "options": [
      "時間與語言",
      "個人化",
      "裝置",
      "輕鬆存取"
    ],
    "answer": 1
  },
  {
    "id": 448,
    "question": "在 Windows 作業系統中，要關閉「虛擬桌面」可以按下列何種組合鍵？",
    "options": [
      "+Ctrl+F1",
      "+Ctrl+F4",
      "+Ctrl+F8",
      "+Ctrl+F9"
    ],
    "answer": 2
  },
  {
    "id": 449,
    "question": "下列何者不是磁碟檔案配置格式？",
    "options": [
      "FAT16",
      "FAT32",
      "NTFS",
      "FETS"
    ],
    "answer": 4
  },
  {
    "id": 450,
    "question": "下列何種圖案於放大或縮小後不失真？",
    "options": [
      "點陣圖",
      "向量圖",
      "矩陣圖",
      "立體圖"
    ],
    "answer": 2
  },
  {
    "id": 451,
    "question": "在 Windows 作業系統中，可以同時顯示不同時區的時間，最多可以顯示幾個？",
    "options": [
      "2",
      "3",
      "4",
      "沒有限制"
    ],
    "answer": 2
  },
  {
    "id": 452,
    "question": "集線器（HUB）不包括下列何者？",
    "options": [
      "主動式（ Active）",
      "被動式 （Passive）",
      "智慧型（ Intelligent）",
      "積極型（Aggressive）"
    ],
    "answer": 4
  },
  {
    "id": 453,
    "question": "下列何者是 IBM 公司所產生的作業系統？",
    "options": [
      "OS X",
      "Linux",
      "Android",
      "OS 2"
    ],
    "answer": 4
  },
  {
    "id": 454,
    "question": "在 Windows Server 作業系統中，可以讓使用者直接在電腦網路上架設 Web 網站伺服器的軟體為何？",
    "options": [
      "ASP",
      "PHP",
      "IIS",
      "My SQL"
    ],
    "answer": 3
  },
  {
    "id": 455,
    "question": "在 Windows 作業系統中，要利用「工作檢視」來管理視⑤及桌面，可以按下何種組合鍵來開啟？",
    "options": [
      "+Tab",
      "+Ctrl",
      "+Alt",
      "+Shift"
    ],
    "answer": 1
  },
  {
    "id": 456,
    "question": "在 Internet 上做什麼是違法的？",
    "options": [
      "股票交易",
      "基金買賣",
      "下載未授權檔案",
      "用 LINE 聊天"
    ],
    "answer": 3
  },
  {
    "id": 457,
    "question": "下列何種類型的電腦效能最佳？",
    "options": [
      "個人電腦",
      "工作站",
      "中大型電腦",
      "超級電腦"
    ],
    "answer": 4
  },
  {
    "id": 458,
    "question": "對於在 Internet 上的電腦而言，具有辨識獨一無二身分的資訊為何？",
    "options": [
      "IP位址",
      "使用者名稱",
      "使用者密碼",
      "住家地址"
    ],
    "answer": 1
  },
  {
    "id": 459,
    "question": "下列何種記憶體或輔助記憶體存取速度最快？",
    "options": [
      "SRAM",
      "DRAM",
      "Hard Disk",
      "USB 碟"
    ],
    "answer": 1
  },
  {
    "id": 460,
    "question": "網路使用權限不包括下列何者？",
    "options": [
      "Administrators",
      "Guest",
      "Remote Desktop Users",
      "Anyone"
    ],
    "answer": 4
  },
  {
    "id": 461,
    "question": "下列何種副檔名的檔案對電腦來說是多餘的，刪除也不影響其原本運作？",
    "options": [
      "exe",
      ". tmp",
      ".bat",
      ".ini"
    ],
    "answer": 2
  },
  {
    "id": 462,
    "question": "連接電腦後不需重新啟動電腦即可使用的設備，為具有何種特性？",
    "options": [
      "plug and play",
      "input and output",
      "all in one",
      "pull and play"
    ],
    "answer": 1
  },
  {
    "id": 463,
    "question": "下列何者為 Windows 作業系統之內建瀏覽器？",
    "options": [
      "Microsoft Edge",
      "Microsoft Page",
      "Microsoft line",
      "Microsoft Home"
    ],
    "answer": 1
  },
  {
    "id": 464,
    "question": "下列何種網路之連接規格的速率最快？",
    "options": [
      "MODEM 撥接",
      "ADSL",
      "T1",
      "T3"
    ],
    "answer": 4
  },
  {
    "id": 465,
    "question": "計算電腦記憶體（含輔助記憶體）容量大小的單位，下列何者最大？",
    "options": [
      "GB",
      "MB",
      "KB",
      "TB"
    ],
    "answer": 4
  },
  {
    "id": 466,
    "question": "何者非網路服務通訊協定？",
    "options": [
      "HTTP",
      "NNTP",
      "POP",
      "Netscape"
    ],
    "answer": 4
  },
  {
    "id": 467,
    "question": "在 Linux 作業系統中，使用何種指令可以複製檔案或目錄？",
    "options": [
      "mkdir",
      "cp",
      "alias",
      "echo"
    ],
    "answer": 2
  },
  {
    "id": 468,
    "question": "下列何者為網際網路服務提供商的英文縮寫？",
    "options": [
      "ASP",
      "PHP",
      "ISP",
      "DSP"
    ],
    "answer": 3
  },
  {
    "id": 469,
    "question": "想要使用 Giga- Fast Ethernet 至少要使用下列何種網路纜線等級？",
    "options": [
      "Category 4",
      "Category 4t",
      "Category 5",
      "Category 5e"
    ],
    "answer": 4
  },
  {
    "id": 470,
    "question": "下列何種電信服務的頻寬最大？",
    "options": [
      "T1",
      "T3",
      "E1",
      "STM-1"
    ],
    "answer": 4
  },
  {
    "id": 471,
    "question": "大多數的 Linux 作業系統中， man page 指令以何種形式呈現資訊？",
    "options": [
      "使用以 X 為基礎的自訂應用程式",
      "使用 less 程式",
      "使用 Mozilla 網頁瀏覽器",
      "使用 Vi 編輯器"
    ],
    "answer": 2
  },
  {
    "id": 472,
    "question": "下列何者不屬於系統程式（ System Program）？",
    "options": [
      "Compiler",
      "Linker",
      "Microsoft Office",
      "Loader"
    ],
    "answer": 3
  },
  {
    "id": 473,
    "question": "在 Linux 作業系統中，如果想要儲存 ifconfig 的執行結果至文字檔 （file.txt），以供未來參考， 同時想要覆蓋掉已存在的檔案資料，該如何下指令？",
    "options": [
      "ifconfig ＞＞ file.txt",
      "ifconfig ＜ file.txt",
      "ifconfig | file.txt",
      "ifconfig ＞ file.txt"
    ],
    "answer": 4
  },
  {
    "id": 474,
    "question": "Linux 作業系統使用者在 bash 下輸入 kill -9 2013 指令，假設該指令有 效，則可能的執行結果為何？",
    "options": [
      "切斷 TCP port 2013 的網路連結",
      "要求程序 ID 為 2013 的伺服器，重新載入設定檔",
      "顯示訊號為 2013 的程序， 過去九天被終止的數量",
      "終結或停止程序 ID 為 2013 的程式"
    ],
    "answer": 4
  },
  {
    "id": 475,
    "question": "下列何種目錄是 Linux 作業系統預設的資料暫存或快取的儲存目錄？",
    "options": [
      "/home",
      "/usr",
      "/boot",
      "/var"
    ],
    "answer": 4
  },
  {
    "id": 476,
    "question": "Linux 作業系統的 ls 指令可以顯示檔案或目錄的屬性，其中共有 10 個屬性，若第一個屬性顯示為「b」則表示為？",
    "options": [
      "周邊設備",
      "檔案",
      "目錄",
      "連結"
    ],
    "answer": 1
  },
  {
    "id": 477,
    "question": "在 Linux 作業系統中，可以按下哪一個組合鍵來中斷目前程式的執行？",
    "options": [
      "Ctrl+b",
      "Ctrl+c",
      "Ctrl+d",
      "Ctrl+z"
    ],
    "answer": 2
  },
  {
    "id": 478,
    "question": "下列哪個 Linux 作業系統之指令無法用來改變檔案的權限？",
    "options": [
      "bc",
      "chmod",
      "chgrp",
      "chown"
    ],
    "answer": 1
  },
  {
    "id": 479,
    "question": "下列何種檔案系統的單一檔案之大小上限為 4GB？",
    "options": [
      "ext 2",
      "ext 3",
      "FAT32",
      "NTFS"
    ],
    "answer": 3
  },
  {
    "id": 480,
    "question": "在 Linux 作業系統中，若是 test.sh 檔案屬性為「-rwxr-xr--」， 要將檔案屬性改為「- r- xr-xr-x」，下列何種指令可以完成？",
    "options": [
      "chmod u=rx test.sh",
      "chmod 755 test.sh",
      "chmod 555 test.sh",
      "chmod o-x test.sh"
    ],
    "answer": 3
  },
  {
    "id": 481,
    "question": "在 Windows 作業系統中，要取得免費遊戲軟體， 可以經由下列何種內建軟體中取得？",
    "options": [
      "市集",
      "OneDrive",
      "控制台/遊戲",
      "露天"
    ],
    "answer": 1
  },
  {
    "id": 482,
    "question": "QR code 有提供「回」字定位點，所以可以任何角度掃描。請問一個正常 QR Code 應該提供幾個定位點？",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": 2
  },
  {
    "id": 483,
    "question": "LCD 規格中「燭光/ 平方公尺」所指的是？",
    "options": [
      "對比率",
      "亮度",
      "可視角度",
      "反應時間"
    ],
    "answer": 2
  },
  {
    "id": 484,
    "question": "Mac OSX 中，擷取全螢幕畫面的快捷鍵為何？",
    "options": [
      "PrintScreen",
      "Command+PrintScreen",
      "Command+Shift+3",
      "Command+Shift+Print Screen"
    ],
    "answer": 3
  },
  {
    "id": 485,
    "question": "Mac OSX 中，強制重新啟動的快捷鍵為何？",
    "options": [
      "直接按下電源按鈕即可",
      "按住電源按鈕 5 秒",
      "按住電源按鈕 1. 5 秒",
      "Command+Control+電源按 鈕"
    ],
    "answer": 4
  },
  {
    "id": 486,
    "question": "直接把光纖接到用戶的家中之網路技術是？",
    "options": [
      "FTTH",
      "Cable Modem",
      "ADSL",
      "Ethernet"
    ],
    "answer": 1
  },
  {
    "id": 487,
    "question": "作業系統的搶救回復（ recovery）機制中，檢查點（ checkpoint）的作用是？",
    "options": [
      "檢查系統狀態的一致性",
      "加速系統回復的效率",
      "解決磁碟毀損後的回復問題",
      "改善資料異動執行的效率"
    ],
    "answer": 2
  },
  {
    "id": 488,
    "question": "下列何種區域網路標準，傳輸速率最慢？",
    "options": [
      "ATM",
      "Ethernet",
      "ARCnet",
      "FDDI"
    ],
    "answer": 3
  },
  {
    "id": 489,
    "question": "請問組譯程式（ Assembler） 與虛擬運算指令（ Pseudo operation）的關係為何？",
    "options": [
      "組譯程式是用來連結虛擬運算指令",
      "虛擬運算指令可以編譯組譯程式",
      "虛擬運算指令編寫成的程式就是組譯程式",
      "組譯程式可用來編譯虛擬運算指令寫成的程式"
    ],
    "answer": 4
  },
  {
    "id": 490,
    "question": "下列何者不是智慧型手機作業系統？",
    "options": [
      "iOS",
      "Android",
      "Mongo",
      "Symbian"
    ],
    "answer": 3
  },
  {
    "id": 491,
    "question": "在 Linux 作業系統中，想要顯示目前已掛載檔案系統磁碟的 inode 使用狀況指令為何？",
    "options": [
      "df – i",
      "su – I",
      "free – i",
      "du – I"
    ],
    "answer": 1
  },
  {
    "id": 492,
    "question": "在 Linux 作業系統中，查看目前的網路設定指令為何？",
    "options": [
      "ipconfig",
      "ifconfig",
      "ipsetting",
      "ifsetting"
    ],
    "answer": 2
  },
  {
    "id": 493,
    "question": "在 Linux 作業系統中，修改檔案擁有者指令為何？",
    "options": [
      "chmod",
      "modown",
      "chown",
      "modch"
    ],
    "answer": 3
  },
  {
    "id": 494,
    "question": "下列有關 140. 92.18. 10/25 網段之敘述， 何者是不正確的？",
    "options": [
      "可用 IP 數量 為 126 個",
      "subnet mask：255. 255.255.128",
      "network：140.92.18.0",
      "broadcast： 140.92.18 .128"
    ],
    "answer": 4
  },
  {
    "id": 495,
    "question": "在 Linux 作業系統中，/var/ test 是一個擁有下層檔案及子資料夾的資料 夾，想要刪除/ var/test 的指令為何？",
    "options": [
      "del/var/test/*",
      "rm - rf / var/ test",
      "del -Rf / var/test/*",
      "rm - rf /var/test/*"
    ],
    "answer": 2
  },
  {
    "id": 496,
    "question": "關於固態硬碟 SSD（ Solid State Disk） 之敘述，下列何者錯誤？",
    "options": [
      "無須驅動馬達、承軸或旋轉頭裝置， 具有低耗電、低熱能的優點",
      "比起傳統的標準機械硬碟來說， SSD 所能承受的操作衝擊耐受度較高",
      "採用 DRAM 或 Flash 取代傳統硬碟的碟片， 讀寫速度快",
      "SSD 資料儲存密度高，故價格/每單位儲存容量也比傳統硬碟便宜"
    ],
    "answer": 4
  },
  {
    "id": 497,
    "question": "關於 XML（eXtensible Markup Language） 之敘述， 下列何者錯誤？",
    "options": [
      "XML 提供一個跨平台、跨網路、跨程式語言的資料描述格式",
      "XML 和 HTML 一樣，都只能使用事先定義的標籤（ tag）",
      "DTD 是用來規範 XML文件的格式",
      "XSL 用來提供 XML 套用排版樣式之功能"
    ],
    "answer": 2
  },
  {
    "id": 498,
    "question": "下列何者是使得 Java 程式能夠完成跨平台（ cross platform）運作的主要機制？",
    "options": [
      "例外處理",
      "多執行緒（multi- thread）",
      "虛擬機器",
      "物件導向"
    ],
    "answer": 3
  },
  {
    "id": 499,
    "question": "下列有關作業系統的操作中， 何者是不需要使用系統呼叫（ system call）？",
    "options": [
      "計算費伯納西數列（ Fibonacci sequence）",
      "刪除一個行程 （kill process）",
      "開啟一個檔案（ open file）",
      "在螢幕上印出一些文字 （screen output）"
    ],
    "answer": 1
  },
  {
    "id": 500,
    "question": "有關資料傳輸的介面，根據官方所公布的規格，下列何者傳輸速度最快？",
    "options": [
      "SATA3",
      "eSATA",
      "USB3. 0",
      "IEEE 1394b"
    ],
    "answer": 1
  },
  {
    "id": 501,
    "question": "有關「雲端運算」技術概念之敘述， 下列何者正確？",
    "options": [
      "在電腦上進行雲狀式的數學運算",
      "空軍在雲層中利用電腦進行運算",
      "兩台電腦以藍芽互相傳送機密性資料",
      "透過網路連線取得遠端主機提供的服務"
    ],
    "answer": 4
  },
  {
    "id": 502,
    "question": "下列何者的傳輸媒介不是使用光纖？",
    "options": [
      "1000BaseT",
      "1000Base SX",
      "FDDI",
      "10Base F"
    ],
    "answer": 1
  },
  {
    "id": 503,
    "question": "下列行動通訊網路系統中，何者可提供之資料傳輸速率最快？",
    "options": [
      "GSM （Global System for Mobile communications ）",
      "GPRS（General Packet Radio Service）",
      "HSDPA（High-Speed Downlink Packet Access）",
      "IS-95（ Interim Standard 95 ）"
    ],
    "answer": 3
  },
  {
    "id": 504,
    "question": "下列何者不是目前 ISP（ Internet Service Provider）所提供的服務？",
    "options": [
      "撥接上網",
      "提供作業系統安裝",
      "提供個人網頁",
      "提供電子郵件信箱"
    ],
    "answer": 2
  },
  {
    "id": 505,
    "question": "當使用者將 PC 開機時，下列敘述何者正確？",
    "options": [
      "部分的作業系統從磁碟被複製到記憶體",
      "部分的作業系統從記憶體被複製到磁碟",
      "部分的作業系統被編譯",
      "部分的作業系統被重新複寫"
    ],
    "answer": 1
  },
  {
    "id": 506,
    "question": "辦公室中有數部電腦，將這些電腦以網路線與集線器（ Hub） 連接，以網路實體線路拓樸的概念來看， 此種連接方式稱為？",
    "options": [
      "匯流排網路",
      "網狀網路",
      "環狀網路",
      "星狀網路"
    ],
    "answer": 4
  },
  {
    "id": 507,
    "question": "IPv6 位址是使用 128 bit 的長度來標示電腦所在位址，所可以容許的位址個數是 IPv 4 位址（位址長度為 32bit） 的幾倍？",
    "options": [
      "4",
      "96",
      "24",
      "296"
    ],
    "answer": 4
  },
  {
    "id": 508,
    "question": "下列何者是不合法的 IPv6 位址寫法？",
    "options": [
      "1001::25 de::cade",
      "1001:0DB8 :0 :0:0:0 :1482:57ab",
      "1001:0d8 b:85a3:083 d:1319 :82ae:0360 :7455",
      "1001:DB8 :2de::e 46"
    ],
    "answer": 1
  },
  {
    "id": 509,
    "question": "IPv4 中提供使用私有 IP 位址空間的網路， 例如 192.168.0.0 - 192.168.255.255 的區塊，下列何者是 IPv6 私有 IP 位址空間的寫法？",
    "options": [
      "FE80::1",
      "FEC0 ::2",
      "FF02::A001",
      "FF02 ::1:FF00:0101:0202"
    ],
    "answer": 2
  },
  {
    "id": 510,
    "question": "在 MAC OS 中使用「遠端桌面連線用戶端」的預設連接埠為？",
    "options": [
      "8080",
      "3389",
      "3660",
      "5900"
    ],
    "answer": 2
  },
  {
    "id": 511,
    "question": "GNU/ Linux 的最高系統管理員帳號是？",
    "options": [
      "administrator",
      "admin",
      "root",
      "supervisor"
    ],
    "answer": 3
  },
  {
    "id": 512,
    "question": "在 Linux 作業系統中，可以使用 bash Shell Script 來撰寫簡單的 Script 程式。撰寫判斷結構指令時，使用 if 敘述開頭，結束敘述的指令為何？",
    "options": [
      "then",
      "end",
      "endif",
      "fi"
    ],
    "answer": 4
  },
  {
    "id": 513,
    "question": "在 Windows 作業系統中，若要更改顯示器的視⑤外框彩， 應在「個人化」按哪一個選項？",
    "options": [
      "背景",
      "音效",
      "彩",
      "佈景主題"
    ],
    "answer": 3
  },
  {
    "id": 514,
    "question": "在 Windows 作業系統中的「WordPad」軟體在預設狀況下， 無法將資料儲存成下列哪一種檔案類型？",
    "options": [
      "txt",
      "pdf",
      "rtf",
      "odt"
    ],
    "answer": 2
  },
  {
    "id": 515,
    "question": "在 Windows 作業系統中，使用 Windows Defender 程式不能夠執行下列哪一個操作？",
    "options": [
      "定時掃描電腦",
      "電腦設定檔備份復原",
      "防護惡意或間諜程式",
      "偵測電腦病毒"
    ],
    "answer": 2
  },
  {
    "id": 516,
    "question": "下列何種作業系統無法在 PC 個人電腦上使用？",
    "options": [
      "Windows",
      "Windows Server",
      "VAX- 11",
      "Linux"
    ],
    "answer": 3
  },
  {
    "id": 517,
    "question": "在 Windows 作業系統中，若按下 Print Screen 鍵後， 下列敘述何者正確？",
    "options": [
      "將螢幕目前所顯示的畫面儲存至剪貼簿內",
      "將螢幕目前所顯示的畫面由印表機印出",
      "將目前所執行的視⑤畫面儲存至剪貼簿內",
      "將目前所執行的視⑤畫面由印表機印出"
    ],
    "answer": 1
  },
  {
    "id": 518,
    "question": "在 Windows 作業系統之「檔案總管」， 若要更改檔案的屬性，則應在選取這個檔案後，按一下滑鼠右鍵，在快顯功能表中選取哪一個指令？",
    "options": [
      "編輯",
      "傳送到",
      "開啟",
      "內容"
    ],
    "answer": 4
  },
  {
    "id": 519,
    "question": "在 Windows 作業系統之「檔案總管」， 若選取 C 磁碟中的一個資料夾，然後拖曳至 D 磁碟中，則會執行下列哪一個動作？",
    "options": [
      "搬移",
      "複製",
      "剪下",
      "刪除"
    ],
    "answer": 2
  },
  {
    "id": 520,
    "question": "在 Windows 作業系統之「檔案總管」， 若選取 C 磁碟中的一個檔案， 然後拖曳至桌面上，則會執行下列哪一個動作？",
    "options": [
      "這個操作不被允許",
      "將檔案內容顯示桌面上",
      "將這個檔案刪除",
      "將這個檔案搬移到桌面上"
    ],
    "answer": 4
  },
  {
    "id": 521,
    "question": "若要移除被安裝在 Windows 作業系統中的套裝軟體，則採用下列何種處理方法最適當？",
    "options": [
      "刪除桌面上的捷徑",
      "刪除程式集中的選項",
      "刪除該套裝軟體的資料夾",
      "利用控制台的「新增/移除程式」"
    ],
    "answer": 4
  },
  {
    "id": 522,
    "question": "在 Windows 作業系統之中文輸入狀態下，若要在螢幕上顯示「符號小鍵盤」，則預設值為按下列何種組合按鍵？",
    "options": [
      "Ctrl＋Alt＋,",
      "Ctrl＋Alt＋M",
      "Ctrl＋Alt＋K",
      "Ctrl＋Alt＋L"
    ],
    "answer": 1
  },
  {
    "id": 523,
    "question": "在 Windows 作業系統之中文輸入狀態下，若要切換不同的輸入法，則預設值為按下列何種組合按鍵？",
    "options": [
      "Ctrl＋Space",
      "Ctrl＋Shift",
      "Shift＋Space",
      "Ctrl＋Alt"
    ],
    "answer": 2
  },
  {
    "id": 524,
    "question": "在 Windows 作業系統之中文輸入狀態下，若要切換全型輸入與半形輸入，則預設值為按下列何種組合按鍵？",
    "options": [
      "Ctrl＋Space",
      "Ctrl＋Shift",
      "Shift＋ Space",
      "Ctrl＋Alt"
    ],
    "answer": 3
  },
  {
    "id": 525,
    "question": "同一顯示器，設定下列哪一種螢幕解析度，圖片呈現尺寸最小？",
    "options": [
      "640× 480",
      "800×600",
      "1024×768",
      "1280×960"
    ],
    "answer": 4
  },
  {
    "id": 526,
    "question": "在 Windows 作業系統中，若在視⑤的標題列上連按滑鼠左鍵二下，則可完成下列何種操作？",
    "options": [
      "視⑤最小化",
      "關閉視⑤",
      "移動視⑤位置",
      "視⑤最大化或還原成原來大小"
    ],
    "answer": 4
  },
  {
    "id": 527,
    "question": "在 Windows 作業系統中，若要依裝置類型來檢視電腦中硬體裝置的狀態，則應該查看何者？",
    "options": [
      "遠端設定",
      "裝置管理員",
      "系統保護",
      "效能"
    ],
    "answer": 2
  },
  {
    "id": 528,
    "question": "在 Windows 作業系統中所使用的 True Type 字型， 其檔案類型為下列何者？",
    "options": [
      ".sys",
      ".ttf",
      ". ini",
      ".fon"
    ],
    "answer": 2
  },
  {
    "id": 529,
    "question": "在 Windows 作業系統中，用來搜尋硬碟，並列出可以安全刪除的暫時檔、資源回收筒與不必要的程式檔，以協助釋放硬碟空間，可以使用下列何種程式？",
    "options": [
      "磁碟清理",
      "磁碟掃描",
      "磁碟壓縮",
      "磁碟重組"
    ],
    "answer": 1
  },
  {
    "id": 530,
    "question": "在 Windows 作業系統中，若要檢視系統的完整組態資訊，包含硬體資源、軟體環境等，則可以使用下列何者？",
    "options": [
      "系統監視程式",
      "系統資訊",
      "電腦",
      "檔案總管"
    ],
    "answer": 2
  },
  {
    "id": 531,
    "question": "在 Windows 作業系統之「檔案總管」， 若要以滑鼠選取不連續的檔案，則必須要配合下列何種按鍵？",
    "options": [
      "Ctrl 鍵",
      "Alt 鍵",
      "Shift 鍵",
      "Tab 鍵"
    ],
    "answer": 1
  },
  {
    "id": 532,
    "question": "在 Windows 作業系統中，檔案命名不可使用下列何種字元？",
    "options": [
      "~",
      "-",
      "?",
      "."
    ],
    "answer": 3
  },
  {
    "id": 533,
    "question": "在 Windows 作業系統中，若要更改桌面背景，則可以使用「設定」的何種功能？",
    "options": [
      "顯示",
      "個人化",
      "系統",
      "彩管理"
    ],
    "answer": 2
  },
  {
    "id": 534,
    "question": "在 Windows 作業系統中，若要擷取某一個工作中的視⑤畫面成為一個圖案，應按一下哪一個（組）按鍵？",
    "options": [
      "Print Screen",
      "Alt＋Print Screen",
      "Ctrl＋Print Screen",
      "Shift＋Print Screen"
    ],
    "answer": 2
  },
  {
    "id": 535,
    "question": "在 Windows 作業系統中，若要查詢本機電腦在網路上的 TCP/ IP 組態設定值，應使用哪一個指令？",
    "options": [
      "ipconfig",
      "ping",
      "route",
      "telnet"
    ],
    "answer": 1
  },
  {
    "id": 536,
    "question": "在 Windows 作業系統中，用來偵測本端主機和遠端主機間的網路是否為連線狀態， 可以使用以下哪一個指令？",
    "options": [
      "ipconfig",
      "ping",
      "route",
      "cmd"
    ],
    "answer": 2
  },
  {
    "id": 537,
    "question": "在 Windows 作業系統預設狀態，若要對硬碟進行格式化，則該硬碟可使用之檔案格式為下列哪一種？",
    "options": [
      "ext3",
      "NTFS",
      "EFS",
      "DOS"
    ],
    "answer": 2
  },
  {
    "id": 538,
    "question": "在 Windows 作業系統之「檔案總管」， 若刪除一個檔案時， 不想讓檔案移至資源回收筒內，則應使用下列哪一個（ 組）按鍵？",
    "options": [
      "Delete",
      "Shift＋ Delete",
      "Alt＋Delete",
      "Ctrl＋Delete"
    ],
    "answer": 2
  },
  {
    "id": 539,
    "question": "在 Windows 作業系統中，若要關閉作用中的視⑤，則可以使用下列何種 （組）按鍵？",
    "options": [
      "F4",
      "Shift＋F4",
      "Alt＋F4",
      "Ctrl＋F4"
    ],
    "answer": 3
  },
  {
    "id": 540,
    "question": "在 Windows 作業系統中，若要將自己的照片設定成桌面的圖案，則應在 「個人化」視⑤按下何種選項？",
    "options": [
      "背景",
      "音效",
      "彩",
      "螢幕保護裝置"
    ],
    "answer": 1
  },
  {
    "id": 541,
    "question": "下列軟體「Windows、Android、Avira AntiVirus、iOS、Kaspersky、 Firefox、Ubuntu」中，共有幾種屬於系統軟體？",
    "options": [
      "2",
      "4",
      "6",
      "7"
    ],
    "answer": 2
  },
  {
    "id": 542,
    "question": "在 Windows 作業系統中，若要擷取整個螢幕成為一個圖案， 則應按下列何種（組） 按鍵？",
    "options": [
      "Print Screen",
      "Alt＋P",
      "Ctrl＋P",
      "Ctrl＋Print Screen"
    ],
    "answer": 1
  },
  {
    "id": 543,
    "question": "在 Windows 作業系統中，若要移除一個硬體的設定值， 則應在下列何處操作？",
    "options": [
      "裝置管理員",
      "使用者帳戶",
      "個人化",
      "輕鬆存取中心"
    ],
    "answer": 1
  },
  {
    "id": 544,
    "question": "在 Windows 作業系統中的「檔案總管」，若要檢視檔案的修改日期， 則應選擇下列何種檢視模式？",
    "options": [
      "清單",
      "詳細資料",
      "小圖示",
      "並排"
    ],
    "answer": 2
  },
  {
    "id": 545,
    "question": "在 Windows 作業系統中，若要查看網路上有哪些電腦提供共用的資源，則應使用下列何種指令？",
    "options": [
      "net ver",
      "net use",
      "net view",
      "net init"
    ],
    "answer": 3
  },
  {
    "id": 546,
    "question": "在 Windows 作業系統中，若要同時調整系統日期與時間，則應如何操作？",
    "options": [
      "在「本機」上按下滑鼠右鍵，再選「內容」設定",
      "執行「DATE」指令",
      "執行「TIME」指令",
      "執行「設定/時間與語言」"
    ],
    "answer": 4
  },
  {
    "id": 547,
    "question": "在 Windows 作業系統中的「檔案總管」，若選取一個檔案後，再選取傳送到「隨身碟名稱（隨身碟代號：）」（例如 Transcend（H：）），則其功能相當於執行下列何者？",
    "options": [
      "在隨身碟中建立一個指到這個檔案的捷徑",
      "複製這個檔案到隨身碟",
      "由隨身碟中複製這個檔案到硬碟",
      "搬移這個檔案到隨身碟"
    ],
    "answer": 2
  },
  {
    "id": 548,
    "question": "在 Windows 作業系統之「檔案總管」的「搜尋」功能中，下列何者敘述錯誤？",
    "options": [
      "可指定要尋找檔案的資料夾",
      "可指定要尋找檔案的大小範圍",
      "可指定要尋找檔案的屬性",
      "可指定要尋找檔案的修改日期範圍"
    ],
    "answer": 3
  },
  {
    "id": 549,
    "question": "在 Windows 作業系統中，若點擊 Chrome 視⑤的「最小化」按鈕，則該視 ⑤在螢幕上會有何改變？",
    "options": [
      "縮小到桌面",
      "縮小到工作列",
      "縮小並隨即關閉",
      "縮小到功能表"
    ],
    "answer": 2
  },
  {
    "id": 550,
    "question": "在 Windows 作業系統的「網路和共用中心」，無法分享區域網路的何項？",
    "options": [
      "資料夾的檔案",
      "印表機",
      "伺服器",
      "數據機"
    ],
    "answer": 4
  },
  {
    "id": 551,
    "question": "在 Windows 作業系統中，下列何種應用程式可繪製圖形？",
    "options": [
      "Microsoft Edge",
      "小畫家",
      "快速助手",
      "記事本"
    ],
    "answer": 2
  },
  {
    "id": 552,
    "question": "下列何者不是在安裝 Windows 作業系統時，必須要注意的要素？",
    "options": [
      "是否已安裝音效卡",
      "記憶體容量是否足夠",
      "CPU 速度是否為 1GHz 以上",
      "硬碟可用空間是否足夠"
    ],
    "answer": 1
  },
  {
    "id": 553,
    "question": "在 Windows 作業系統中，要開啟另一個檔案總管視⑤， 需先按住何種按鍵，並在工作列的資料夾圖示上按滑鼠左鍵？",
    "options": [
      "Ctrl",
      "Shift",
      "Alt",
      "F8"
    ],
    "answer": 2
  },
  {
    "id": 554,
    "question": "在 Windows 作業系統中，「檔案名稱」不能含有下列何種字元？",
    "options": [
      "_",
      "*",
      "!",
      "＄"
    ],
    "answer": 2
  },
  {
    "id": 555,
    "question": "在 Windows 作業系統中，若已經同時執行多個程式，但想透過按鍵方式來選擇其中某一個程式成為使用中應用程式，下列何者操作正確？",
    "options": [
      "先按住 Ctrl 鍵， 再利用 Tab 鍵來依序切換到所要的應用程式",
      "先按住 Alt 鍵，再利用 Tab 鍵來依序切換到所要的應用程式",
      "先按住 Tab 鍵， 再利用 Ctrl 鍵來依序切換到所要的應用程式",
      "先按住 Tab 鍵， 再利用 Alt 鍵來依序切換到所要的應用程式"
    ],
    "answer": 2
  },
  {
    "id": 556,
    "question": "若在 Windows 作業系統開啟 5 個應用程式，且要各自使用不同的輸入 法，下列敘述何者正確？",
    "options": [
      "無法做到",
      "最多只能使用 2 種輸入法",
      "最多可使用 4 種輸入法",
      "可達成使用 5 種輸入法"
    ],
    "answer": 4
  },
  {
    "id": 557,
    "question": "在 Windows 作業系統中，若在「本機」圖示上按滑鼠右鍵， 並選取快顯功能表中的「內容」選項，則會出現下列何種項目？",
    "options": [
      "關於",
      "儲存體",
      "顯示器",
      "音效"
    ],
    "answer": 1
  },
  {
    "id": 558,
    "question": "在 Windows 作業系統中，「步驟收錄程式」預設是以下列何種形式記錄操作步驟？",
    "options": [
      "文字",
      "截圖",
      "影片",
      "文字及截圖"
    ],
    "answer": 4
  },
  {
    "id": 559,
    "question": "在 Windows 作業系統中，想要擷取螢幕畫面上的某一區域， 下列何者正確？",
    "options": [
      "同時按下 Alt＋Prt Sc 鍵",
      "可使用內建的「剪取工具」",
      "一定要另外購買安裝畫面擷取應用程式",
      "於所要擷取區域按滑鼠右鍵， 並選取快顯功能表中的「複製」選項"
    ],
    "answer": 2
  },
  {
    "id": 560,
    "question": "在 Windows 作業系統中，在印表機的「印表機內容」選擇「連接埠」，下列何者不會出現於連接埠選單？",
    "options": [
      "LPT1:",
      "FILE:",
      "PS/2:",
      "COM1:"
    ],
    "answer": 3
  },
  {
    "id": 561,
    "question": "在登入 Windows 作業系統時， 所輸入密碼的大小寫與原設定不符，會有下列何種結果？",
    "options": [
      "可正常登入作業系統",
      "以安全模式登入作業系統",
      "要求重新輸入密碼",
      "關閉作業系統並重新開機"
    ],
    "answer": 3
  },
  {
    "id": 562,
    "question": "在 Windows 作業系統中，下列何種操作可保留原帳號使用者之工作內容，且可切換到另一個使用者帳號？",
    "options": [
      "登入",
      "切換使用者",
      "登出",
      "重新啟 動"
    ],
    "answer": 2
  },
  {
    "id": 563,
    "question": "在 Windows 作業系統中，檔案屬性不包含下列何者？",
    "options": [
      "唯讀",
      "隱藏",
      "共享",
      "系統"
    ],
    "answer": 3
  },
  {
    "id": 564,
    "question": "有關 Windows 作業系統中「檔案總管」之敘述， 下列何者錯誤？",
    "options": [
      "具有檔案複製功能",
      "可設定檔案檢視模式",
      "具有搜尋功能",
      "具有分割硬碟磁區功能"
    ],
    "answer": 4
  },
  {
    "id": 565,
    "question": "在 Windows 作業系統中，下列何種功能可暫時將記憶體（ RAM）中的資訊存到硬碟，且讓系統處於待命及省電的狀態？",
    "options": [
      "關機",
      "安全模式",
      "休眠模式",
      "重新啟動"
    ],
    "answer": 3
  },
  {
    "id": 566,
    "question": "有關 Windows 「造字程式」之敘述，下列何者正確？",
    "options": [
      "可指定與現有輸入法連結",
      "無法匯入點陣字型檔",
      "只能設定使用 UNICODE 字碼",
      "無法造出向量字型"
    ],
    "answer": 1
  },
  {
    "id": 567,
    "question": "若要利用 Windows 連接上 Internet，則必須設定下列何種網路通訊協定？",
    "options": [
      "IPX/ SPX",
      "NetBUEI",
      "TCP/ IP",
      "DLC"
    ],
    "answer": 3
  },
  {
    "id": 568,
    "question": "在 Windows 作業系統中，若在桌面的空白區域按滑鼠右鍵， 並選取快顯功能表的「個人化」選項，則會開啟下列何種項目？",
    "options": [
      "語言",
      "滑鼠",
      "背景",
      "顯示器"
    ],
    "answer": 3
  },
  {
    "id": 569,
    "question": "在 Windows 作業系統中，若設定資料夾為共享，且限定允許可檢視但不可變更檔案資料， 則使用權限應設定為下列何者？",
    "options": [
      "完全控制",
      "變更",
      "讀取",
      "讀取/寫入"
    ],
    "answer": 3
  },
  {
    "id": 570,
    "question": "在 Windows 作業系統之「Windows 系統管理工具」中， 不具備下列何種功能？",
    "options": [
      "系統資訊",
      "磁碟清理",
      "工作管理員",
      "重組並最佳化磁碟機"
    ],
    "answer": 3
  },
  {
    "id": 571,
    "question": "在 Windows 作業系統中，若要變更開始功能表的設定， 則須在「設定」視 ⑤中選取下列何者？",
    "options": [
      "個人化",
      "更新與安全性",
      "系統",
      "應用程式"
    ],
    "answer": 1
  },
  {
    "id": 572,
    "question": "在 Windows 作業系統中，若按一下滑鼠左鍵，卻出現快顯功能表，其可能原因為下列何者？",
    "options": [
      "滑鼠故障",
      "在「設定/裝置/滑鼠」之「選取主要按 鈕」被設定為「右」",
      "滑鼠的驅動程式設定有誤",
      "開啟觸控螢幕時，觸控點周圍顯示視覺回饋"
    ],
    "answer": 2
  },
  {
    "id": 573,
    "question": "在 Windows 作業系統中，若因經常進行複製及刪除檔案，造成檔案存取效率不佳， 則可執行下列何種程式來提升效能？",
    "options": [
      "磁碟壓縮程式",
      "磁碟掃描工具",
      "重組並最佳化磁碟機",
      "病毒掃描程式"
    ],
    "answer": 3
  },
  {
    "id": 574,
    "question": "在 Windows 作業系統之「命令提示字元」，下列哪一對指令之功能不相同？",
    "options": [
      "CHDIR 與 CD",
      "MKDIR 與 MD",
      "RENAME 與 REN",
      "VERIFY 與 VER"
    ],
    "answer": 4
  },
  {
    "id": 575,
    "question": "在 Windows 作業系統的「命令提示字元」視⑤中， 下達「COPY C:\\ TEST.ABC D:\\*. TXT」指令後，下列敘述何者正確？",
    "options": [
      "D 磁碟會產生檔名為 TEST.ABC 的檔案",
      "C 磁碟檔名為 TEST.ABC 的檔案將會不存在",
      "D 磁碟會產生檔名為 TEST. TXT 的檔案",
      "C 磁碟會產生檔名為 TEST.TXT 的檔案"
    ],
    "answer": 3
  },
  {
    "id": 576,
    "question": "在 Windows 作業系統之「命令提示字元」，下列何者不是可執行檔的副檔名？",
    "options": [
      "bat",
      "exe",
      "com",
      "prg"
    ],
    "answer": 4
  },
  {
    "id": 577,
    "question": "在 Windows 作業系統之「命令提示字元」，若使用 DEL 命令刪除某個檔案時，螢幕出現「存取被拒」訊息， 則表示此要被刪除檔案的屬性包含下列何者？",
    "options": [
      "共享（ Shared） 檔案",
      "系統（ System）檔案",
      "隱藏 （Hidden） 檔案",
      "唯讀（Read-Only）檔案"
    ],
    "answer": 4
  },
  {
    "id": 578,
    "question": "在 Windows 作業系統中，若執行「開始」功能表的「登出」選項，則會執行下列何種動作？",
    "options": [
      "關閉 Windows",
      "重新啟動 Windows",
      "可讓新使用者登入",
      "讓電腦暫停運作進入省電模式"
    ],
    "answer": 3
  },
  {
    "id": 579,
    "question": "在 Windows 作業系統中，下列何者不是「微軟注音」輸入法內定的鍵盤排列方式？",
    "options": [
      "標準",
      "倚天",
      "IBM",
      "王安"
    ],
    "answer": 4
  },
  {
    "id": 580,
    "question": "在 Windows 作業系統中，「Windows Media Player」無法播放下列何種格式的檔案？",
    "options": [
      "AVI",
      "WAV",
      "RMVB",
      "MID"
    ],
    "answer": 3
  },
  {
    "id": 581,
    "question": "在 Windows 作業系統的檔案總管視⑤中， 可透過下列何種組合鍵選取全部資料夾及檔案？",
    "options": [
      "Alt＋A",
      "F1＋A",
      "Ctrl＋A",
      "Shift＋A"
    ],
    "answer": 3
  },
  {
    "id": 582,
    "question": "在 Windows 作業系統中，有關「語音錄音機」敘述，下列何者正確？",
    "options": [
      "可執行混音處理",
      "可錄製電腦播放的聲音",
      "可儲存為 midi 檔",
      "可加入迴音效果"
    ],
    "answer": 2
  },
  {
    "id": 583,
    "question": "在 Windows 作業系統中，若要開啟「執行」視⑤， 則預設組合鍵為下列何者？",
    "options": [
      "Win＋R",
      "Win＋Q",
      "Win＋X",
      "Win＋M"
    ],
    "answer": 1
  },
  {
    "id": 584,
    "question": "在 Windows 作業系統中，「Windows Media Player」不具備下列何種功 能？",
    "options": [
      "擷取音樂",
      "播放音樂 CD",
      "轉錄成 MP4 檔案",
      "觀看網路電視的串流視訊"
    ],
    "answer": 3
  },
  {
    "id": 585,
    "question": "在 Windows 作業系統中，若要在桌面新增「本機」圖示，可於桌面的空白處按滑鼠右鍵， 選取快顯功能表的「個人化」選項，並需在下列何種項目下進行設定？",
    "options": [
      "背景",
      "彩",
      "鎖定畫面",
      "佈景主題"
    ],
    "answer": 4
  },
  {
    "id": 586,
    "question": "在 Windows 作業系統中，可使用下列何種程式讓使用者登入時，自動執行所指定的程式？",
    "options": [
      "資源監視器",
      "工作排程器",
      "執行",
      "同步中心"
    ],
    "answer": 2
  },
  {
    "id": 587,
    "question": "在 Windows 作業系統中，「Windows Defender」的功能為何？",
    "options": [
      "變更此電腦的佈景主題",
      "變更使用者帳戶設定和密碼",
      "檢查是否有軟體及驅動程式更新",
      "協助保護您的電腦不受「惡意程式」的攻擊"
    ],
    "answer": 4
  },
  {
    "id": 588,
    "question": "在 Windows 作業系統中，從何處可以還原已被刪除的檔案？",
    "options": [
      "控制台",
      "資源回收筒",
      "我的文件",
      "系統還原"
    ],
    "answer": 2
  },
  {
    "id": 589,
    "question": "在 Windows 作業系統中，「小畫家」所編輯的內容預設儲存成何種格式的檔案？",
    "options": [
      ".jpeg",
      ".gif",
      ".bmp",
      ".png"
    ],
    "answer": 4
  },
  {
    "id": 590,
    "question": "在 Windows 作業系統中，使用下列何者可檢視電腦硬體狀態？",
    "options": [
      "裝置管理員",
      "使用者帳戶",
      "地區及語言選項",
      "協助工具選項"
    ],
    "answer": 1
  },
  {
    "id": 591,
    "question": "在 Windows 作業系統之「檔案總管」， 使用下列何種功能鍵可以更改檔案或資料夾的名稱？",
    "options": [
      "F1",
      "F2",
      "F3",
      "F4"
    ],
    "answer": 2
  },
  {
    "id": 592,
    "question": "在 Windows 作業系統中，下列何者功能不包含於「記事本」？",
    "options": [
      "更改字型大小",
      "變換字型",
      "字型樣式為粗體",
      "選擇文字顏"
    ],
    "answer": 4
  },
  {
    "id": 593,
    "question": "在 Windows 作業系統中，關於「帳戶」之說明， 下列何者錯誤？",
    "options": [
      "一台電腦中可建立多個使用者帳戶",
      "使用者帳戶不一定要設密碼",
      "建立密碼可防止電腦病毒入侵",
      "電腦系統管理員有權限刪除其它使用者帳戶"
    ],
    "answer": 3
  },
  {
    "id": 594,
    "question": "使用下列何者可將已安裝之應用程式從電腦中移除？",
    "options": [
      "使用設定之「應用程式」",
      "清理資源回收筒",
      "在桌面上刪除捷徑",
      "從開始畫面取消釘選"
    ],
    "answer": 1
  },
  {
    "id": 595,
    "question": "在 Windows 作業系統中，一個新的硬碟須做下列何項工作才能開始使用？",
    "options": [
      "初始化",
      "系統化",
      "格式化",
      "清除化"
    ],
    "answer": 3
  },
  {
    "id": 596,
    "question": "在 Windows 作業系統中，若要以滑鼠選取連續多個檔案， 滑鼠先點選第一個檔案後，再按住下列何鍵， 並用滑鼠點選要選取的最後一個檔案？",
    "options": [
      "Ctrl",
      "Shift",
      "Alt",
      "Tab"
    ],
    "answer": 2
  },
  {
    "id": 597,
    "question": "在 Windows 作業系統中，「檔案總管」以何種檢視狀態呈現，可同時顯示所有磁碟容量的大小？",
    "options": [
      "小圖示",
      "大圖示",
      "詳細資料",
      "清單"
    ],
    "answer": 3
  },
  {
    "id": 598,
    "question": "在 Windows 作業系統中，有關使用「命令提示字元」查看目錄資訊之敘述，下列何者錯誤？",
    "options": [
      "「\\」代表根目錄",
      "「..」代表上一層",
      "「C:\\」代表 C 硬碟根目錄",
      "「.」代表下一層"
    ],
    "answer": 4
  },
  {
    "id": 599,
    "question": "在 Windows 作業系統中，「資源回收筒」最大容量為何？",
    "options": [
      "10MB",
      "依磁碟容量固定百分比",
      "依磁碟容量等級固定大小",
      "依磁碟容量可自訂大小"
    ],
    "answer": 4
  },
  {
    "id": 600,
    "question": "在 Windows 作業系統中，使用一段時間後儲存大檔案效率逐漸變差， 為改善效率， 適合針對原磁碟機作下列何項合理處理？",
    "options": [
      "重組並最佳化磁碟機",
      "修護磁碟機",
      "磁碟清理",
      "磁碟檢查錯誤"
    ],
    "answer": 1
  },
  {
    "id": 601,
    "question": "下列何種作業系統最大的特點是開放原始程式碼給所有使用者？",
    "options": [
      "Linux",
      "Windows",
      "macOS X",
      "iOS"
    ],
    "answer": 1
  },
  {
    "id": 602,
    "question": "在 Windows 作業系統時，若尚未進入 Windows 作業系統之前，按下列何種功能鍵，可以選擇進入安全模式？",
    "options": [
      "F4",
      "F8",
      "F10",
      "F12"
    ],
    "answer": 2
  },
  {
    "id": 603,
    "question": "在 Windows 作業系統中，內建何種多媒體播放工具，可以進行播放音樂 CD 及 DVD 影音檔案的功能？",
    "options": [
      "iTunes",
      "Power DVD",
      "iKala",
      "Windows Media Player"
    ],
    "answer": 4
  },
  {
    "id": 604,
    "question": "下列敘述何者正確？",
    "options": [
      "Linux 作業系統不支援 TCP/IP 通訊協定，因此無法用來架設網站",
      "在 Windows 作業系統中，滑鼠左右鍵的用法已經固 定，不可以被修改",
      "在 Windows 作業系統中，能夠同時播放. mid 與.wav檔的音效",
      "「多媒體電腦」是指電腦同時應用到多個新聞媒體的採訪報導"
    ],
    "answer": 3
  },
  {
    "id": 605,
    "question": "在 Windows 作業系統中，內建可觀賞和錄製電視節目軟體為何？",
    "options": [
      "遠端桌面連線",
      "Windows Movie Maker",
      "Windows Media Player",
      "Windows Media Center"
    ],
    "answer": 4
  },
  {
    "id": 606,
    "question": "有關 UNIX 作業系統之基本指令敘述，下列何者正確？",
    "options": [
      "cd 用於顯示目錄內容",
      "ls 用於查詢工作目錄",
      "chmod 用於改變檔案許可權",
      "man 用於顯示現在目錄的路徑"
    ],
    "answer": 3
  },
  {
    "id": 607,
    "question": "下列何者不是Windows 作業系統之桌面背景圖片可使用的檔案類型？",
    "options": [
      "bmp",
      ".gif",
      ".jpg",
      ".dwg"
    ],
    "answer": 4
  },
  {
    "id": 608,
    "question": "有關 UNIX 作業系統之敘述， 下列何者錯誤？",
    "options": [
      "cd 用於查詢工作目錄",
      "檔名大小寫是相異的",
      "mkdir 用於建立目錄",
      "vi 為該作業系統最常見的文字編輯器"
    ],
    "answer": 1
  },
  {
    "id": 609,
    "question": "UNIX 和 Windows 作業系統之比較敘述， 下列何者錯誤？",
    "options": [
      "UNIX 廣泛使用於企業伺服器中， Windows 用於個人電腦",
      "Windows 會分辨指令的英文字母大小寫， UNIX 不會分辨",
      "關於日誌式的檔案系統， Windows 只支援 NTFS，UNIX 可以支援多種檔案系統",
      "Windows 以副檔名分類檔案類型，UNIX 則無此規則"
    ],
    "answer": 2
  },
  {
    "id": 610,
    "question": "在作業系統中進行檔案複製或刪除， 屬於下列何種程序？",
    "options": [
      "程序管理",
      "檔案管理",
      "網路管理",
      "資源管理"
    ],
    "answer": 2
  },
  {
    "id": 611,
    "question": "有關微軟 Windows 作業系統之敘述， 下列何者錯誤？",
    "options": [
      "Windows Server支援多人多工",
      "Windows 為伺服器作業系統",
      "Windows 可用於 PC 及 NB",
      "具分配管理電腦資源的功能"
    ],
    "answer": 2
  },
  {
    "id": 612,
    "question": "下列何種作業系統不支援多點觸控？",
    "options": [
      "macOS",
      "Ubuntu",
      "Android",
      "MS DOS"
    ],
    "answer": 4
  },
  {
    "id": 613,
    "question": "在作業系統中刪除系統檔案時，會立即跳出警告訊息，這是屬於何種類型的管理程序？",
    "options": [
      "資源管理",
      "檔案管理",
      "程序管理",
      "錯誤偵測"
    ],
    "answer": 4
  },
  {
    "id": 614,
    "question": "有關 Windows 作業系統之敘述，下列何者錯誤？",
    "options": [
      "可管理主記憶體",
      "提供程式執行環境，並可控制程式執行",
      "具 GUI 及文字介面",
      "屬於單工作業系統"
    ],
    "answer": 4
  },
  {
    "id": 615,
    "question": "有關 Windows 作業系統之操作敘述， 下列何者正確？",
    "options": [
      "透過 Ctrl＋Alt＋ Delete 組合鍵可選擇工作管理員",
      "隨身碟位置一定在磁碟 C 槽",
      "Windows 之系統資料一定在磁碟 D 槽",
      "透過 Ctrl＋Shift 組合鍵可選擇 「開始」功能表"
    ],
    "answer": 1
  },
  {
    "id": 616,
    "question": "有關 Linux 作業系統之敘述， 下列何者錯誤？",
    "options": [
      "屬於自由軟體",
      "可支援多人多工作業環境",
      "只有文字命令介面",
      "屬於開放原始碼"
    ],
    "answer": 3
  },
  {
    "id": 617,
    "question": "下列何者不是 Windows 作業系統中「工作管理員」的功能？",
    "options": [
      "查詢整體 CPU 使用率",
      "顯示應用程式使用記憶體狀態",
      "顯示驅動程式的版本",
      "結束執行中的應用程式"
    ],
    "answer": 3
  },
  {
    "id": 618,
    "question": "有關作業系統之敘述，下列何者錯誤？",
    "options": [
      "Windows 是由 Microsoft 所開發",
      "iOS 是由 Apple 所開發的智慧型手機作業系統",
      "Android 不支援多點觸控功能",
      "Android 是以 Linux 為基礎開發而成"
    ],
    "answer": 3
  },
  {
    "id": 619,
    "question": "下列何者不屬於系統軟體？",
    "options": [
      "作業系統",
      "編譯器",
      "直譯器",
      "資料庫軟體"
    ],
    "answer": 4
  },
  {
    "id": 620,
    "question": "在 Windows 作業系統中，下列何種按鍵方式可擷取工作中視⑤畫面？",
    "options": [
      "Print Screen",
      "Alt＋PrintScreen",
      "Ctrl＋Print Screen",
      "Alt＋Ctrl＋ Print Screen 。 11800 電腦軟體應用 丙級 工作項目 04：資訊安全"
    ],
    "answer": 2
  },
  {
    "id": 621,
    "question": "下列何者為預防電腦犯罪最應做之事項？",
    "options": [
      "資料備份",
      "建立資訊安全管制系統",
      "維修電腦",
      "和警局連線"
    ],
    "answer": 2
  },
  {
    "id": 622,
    "question": "關於「防治天然災害威脅資訊安全措施」，下列何者不適宜？",
    "options": [
      "設置防災監視中心",
      "經常清潔不用除濕",
      "設置不斷電設備",
      "設置空調設備"
    ],
    "answer": 2
  },
  {
    "id": 623,
    "question": "下列何者不屬於資訊安全的威脅？",
    "options": [
      "天然災害",
      "人為過失",
      "存取控制",
      "機件故障"
    ],
    "answer": 3
  },
  {
    "id": 624,
    "question": "下列何者屬於惡意破壞？",
    "options": [
      "人為怠慢",
      "擅改資料內容",
      "系統軟體有誤",
      "系統操作錯誤"
    ],
    "answer": 2
  },
  {
    "id": 625,
    "question": "在資訊安全的種類中，有關媒體出入管制項目，是屬於下列何者的重要項目之一？",
    "options": [
      "實體安全",
      "資料安全",
      "程式安全",
      "系統安全"
    ],
    "answer": 1
  },
  {
    "id": 626,
    "question": "下列哪一項為解決勒索病毒最根本的方法？",
    "options": [
      "安裝防毒軟體",
      "定期離線備份成不同版本",
      "使用合法軟體",
      "使用異地線上即時同步備援"
    ],
    "answer": 2
  },
  {
    "id": 627,
    "question": "電腦病毒的侵入是屬於？",
    "options": [
      "機件故障",
      "天然災害",
      "惡意破壞",
      "人為過失"
    ],
    "answer": 3
  },
  {
    "id": 628,
    "question": "使用同步式雲端儲存服務，下列哪一項可以有效解決勒索病毒？",
    "options": [
      "檔案在本地端儲存時即上傳雲端儲存",
      "雲端設置自動資料複本功能， 有任何更新即複製到遠端另一台儲存設備",
      "版本控制",
      "雲端儲存裝置加裝防毒軟 體"
    ],
    "answer": 3
  },
  {
    "id": 629,
    "question": "「減少因系統元件當機的影響」是屬於？",
    "options": [
      "變更管理",
      "能量管理",
      "復原管理",
      "績效管理"
    ],
    "answer": 3
  },
  {
    "id": 630,
    "question": "災變復原計劃， 不包括下列何者之參與？",
    "options": [
      "程式設計人員",
      "非組織內之使用人員",
      "系統操作人員",
      "資料處理人員"
    ],
    "answer": 2
  },
  {
    "id": 631,
    "question": "資料備份的常見做法為尋找第二安全儲存空間，其作法不包括？",
    "options": [
      "尋求專業儲存公司合作",
      "存放另一堅固建築物內",
      "儲存在同一部電腦上",
      "使用防火保險櫃"
    ],
    "answer": 3
  },
  {
    "id": 632,
    "question": "災害復原階段， 首要的工作為何？",
    "options": [
      "軟體的重置",
      "環境的重置",
      "系統的重置",
      "資料的重置"
    ],
    "answer": 2
  },
  {
    "id": 633,
    "question": "為了防止資料庫遭破壞後無法回復， 除了定期備份外，尚須做下列哪一件事？",
    "options": [
      "管制使用",
      "人工記錄",
      "隨時記錄變動日誌（ Log）檔",
      "程式修 改"
    ],
    "answer": 3
  },
  {
    "id": 634,
    "question": "下列何者不是資訊系統安全之措施？",
    "options": [
      "備份（Backup）",
      "稽核（ Audit）",
      "測試（ Testing）",
      "識別（ Identification）"
    ],
    "answer": 3
  },
  {
    "id": 635,
    "question": "下列哪一項不屬於區塊鏈技術可以達到的安全效果？",
    "options": [
      "運用時間戳記來記錄交易",
      "以資料切割分開存放在不同主機",
      "使用橢圓曲線法來進行複雜加密處理",
      "將資料建成鏈狀， 再以雜湊來建構資料集與資料集之關鏈"
    ],
    "answer": 2
  },
  {
    "id": 636,
    "question": "下列何者是錯誤的「系統安全」措施？",
    "options": [
      "加密保護機密資料",
      "系統管理者統一保管使用者密碼",
      "使用者不定期更改密碼",
      "網路公用檔案設定成 「唯讀」"
    ],
    "answer": 2
  },
  {
    "id": 637,
    "question": "下列何者是錯誤的「保護資料」措施？",
    "options": [
      "機密檔案由專人保管",
      "資料檔案與備份檔案保存在同磁碟機",
      "定期備份資料庫",
      "留下重要資料的使用紀錄"
    ],
    "answer": 2
  },
  {
    "id": 638,
    "question": "下列何者是錯誤的「電腦設備」管理辦法？",
    "options": [
      "所有設備專人管理",
      "定期保養設備",
      "允許使用者因個人方便隨意搬移設備",
      "使用電源穩壓器"
    ],
    "answer": 3
  },
  {
    "id": 639,
    "question": "下列哪一項無法有效避免電腦災害發生後的資料安全防護？",
    "options": [
      "經常對磁碟作格式化動作（ Format）",
      "經常備份磁碟資料",
      "在執行程式過程中，重要資料分別存在硬碟及碟片上",
      "備份檔案存放於不同地點"
    ],
    "answer": 1
  },
  {
    "id": 640,
    "question": "下列哪一項動作進行時，重新開機會造成檔案被破壞的可能性？",
    "options": [
      "程式正在計算",
      "程式等待使用者輸入資料",
      "程式從磁碟讀取資料",
      "程式正在對磁碟寫資料"
    ],
    "answer": 4
  },
  {
    "id": 641,
    "question": "若某公司內部存在 100 名員工、50 部個人電腦、20 部印表機、且運作時須特定軟體「Windows」方可運作，則至少應採購幾套此一特定軟體的授權？",
    "options": [
      "20 套",
      "1 套",
      "100 套",
      "50 套"
    ],
    "answer": 4
  },
  {
    "id": 642,
    "question": "身分證字號的最後一碼是用來做為下列哪一種檢驗？",
    "options": [
      "範圍",
      "總數",
      "檢查號碼的正確性",
      "一致性"
    ],
    "answer": 3
  },
  {
    "id": 643,
    "question": "確保電腦電源穩定的裝置是？",
    "options": [
      "保護設備",
      "網路系統",
      "空調系統",
      "不斷電系統"
    ],
    "answer": 4
  },
  {
    "id": 644,
    "question": "下列何者不屬於保護電腦資料的安全措施？",
    "options": [
      "工作人員意外險",
      "電路安全系統",
      "投保產物險",
      "消防設施"
    ],
    "answer": 1
  },
  {
    "id": 645,
    "question": "「電腦機房設置空調」的目的為下列何者？",
    "options": [
      "避免機房空氣污染",
      "避免電腦及附屬設備過熱",
      "提供參觀的來賓使用",
      "提供工作人員使用"
    ],
    "answer": 2
  },
  {
    "id": 646,
    "question": "對電腦犯罪之敘述， 下列何者錯誤？",
    "options": [
      "犯罪容易察覺",
      "採用手法較隱藏",
      "高技術性的犯罪活動",
      "與一般傳統犯罪活動不同"
    ],
    "answer": 1
  },
  {
    "id": 647,
    "question": "網路系統中資料安全的第一道保護措施為何？",
    "options": [
      "使用者密碼",
      "目錄名稱",
      "使用者帳號",
      "檔案屬性"
    ],
    "answer": 1
  },
  {
    "id": 648,
    "question": "為了避免電腦中重要資料意外被刪除，我們應該？",
    "options": [
      "嚴禁他人使用該部電腦",
      "安裝保全系統",
      "將資料內容全部列印為報表",
      "定期備份"
    ],
    "answer": 4
  },
  {
    "id": 649,
    "question": "為了避免文字檔案被任何人讀出，可進行加密（ Encrypt） 的動作。在加密時一般是給予該檔案？",
    "options": [
      "存檔的空間",
      "個人所有權",
      "Key",
      "Userid"
    ],
    "answer": 3
  },
  {
    "id": 650,
    "question": "在電腦術語中常用的「UPS」， 其主要功能為何？",
    "options": [
      "消除靜電",
      "傳送資料",
      "防止電源中斷",
      "備份資料"
    ],
    "answer": 3
  },
  {
    "id": 651,
    "question": "對於「防範電腦犯罪的措施」中，下列何者不正確？",
    "options": [
      "避免採用開放系統架構",
      "加強門禁管制",
      "資料檔案加密",
      "明確劃分使用者權限"
    ],
    "answer": 1
  },
  {
    "id": 652,
    "question": "下列何種類型的資訊安全威脅最難預防？",
    "options": [
      "人為疏失",
      "機械故障",
      "天然災害",
      "蓄意破壞"
    ],
    "answer": 4
  },
  {
    "id": 653,
    "question": "關於「唯讀檔案」之特性，下列何者錯誤？",
    "options": [
      "能變更其內容",
      "用 DIR 命令可看到其檔案名稱",
      "不可用 DEL 刪除",
      "能看到其內容"
    ],
    "answer": 1
  },
  {
    "id": 654,
    "question": "下列哪一項是區塊鏈用來達到認證的機制？",
    "options": [
      "電子憑證",
      "共識決",
      "密碼",
      "Kerberos 認證機制"
    ],
    "answer": 2
  },
  {
    "id": 655,
    "question": "為了防止因資料安全疏失所帶來的災害， 一般可將資訊安全概分為下列哪四類？",
    "options": [
      "實體安全， 網路安全，病毒安全，系統安全",
      "實體安全，法律安全，程式安全，系統安全",
      "實體安全， 資料安全，人員安全，電話安全",
      "實體安全，資料安全，程式安全， 系統安全"
    ],
    "answer": 4
  },
  {
    "id": 656,
    "question": "資訊安全的性質為何？",
    "options": [
      "既不是技術問題，也不是管理問題",
      "純屬技術問題，無關管理問題",
      "純屬管理問題，無關技術問題",
      "不但是技術問 題，且是管理問題"
    ],
    "answer": 4
  },
  {
    "id": 657,
    "question": "一般資訊中心為確保電腦作業而採取各種防護的措施，而防護的項目有四項，下列哪一項不在這四項之內？",
    "options": [
      "實體",
      "資料",
      "系統",
      "上機紀錄"
    ],
    "answer": 4
  },
  {
    "id": 658,
    "question": "有關「電腦安全防護的措施」之敘述，下列哪一項是同時針對「實體」及 「資料」的防護措施？",
    "options": [
      "人員定期輪調",
      "保留日誌檔",
      "不斷電系統",
      "管制上機次數與時間"
    ],
    "answer": 3
  },
  {
    "id": 659,
    "question": "對於「資訊中心的安全防護措施」之敘述，下列何者錯誤？",
    "options": [
      "資訊中心的電源設備必有穩壓器及不斷電系統",
      "機房應選用耐火、絕緣、散熱性良好的材料",
      "四份以上的資料備份，並一起收妥以防遺失",
      "需要資料管制 室，做為原始資料的驗收、輸出報表的整理及其他相關資料保管"
    ],
    "answer": 3
  },
  {
    "id": 660,
    "question": "關於「資訊中心的安全防護措施」之敘述，下列何者錯誤？",
    "options": [
      "重要檔案每天備份四份以上，並分別存放",
      "設置煙及熱度感測器等設備， 以防災害發生",
      "雖是不同部門， 資料也可以相互交流，以便相互支援合作，順利完成工作",
      "加裝穩壓器及不斷電系統（ UPS）"
    ],
    "answer": 3
  },
  {
    "id": 661,
    "question": "主要的硬體安全防護措失，下列何者錯誤？",
    "options": [
      "虛擬電腦系統（ Virtual machine）",
      "記憶體的保護",
      "上線密碼（ Login-Password）",
      "核心設計 （Kernel design）"
    ],
    "answer": 3
  },
  {
    "id": 662,
    "question": "關於「防火牆」之敘述，下列何者錯誤？",
    "options": [
      "防火牆無法防止內賊對內的侵害，根據經驗， 許多入侵或犯罪行為都是自己人或熟知內部網路佈局的人做的",
      "防火牆基本上只管制封包的流向， 它無法偵測出外界假造的封包，任何人皆可製造假的來源住址的封包",
      "防火牆無法確保連線的可信度， 一旦連線涉及外界公眾網路，極有可能被竊聽或劫奪，除非連線另行加密保護",
      "防火牆可以防止病毒的入侵"
    ],
    "answer": 4
  },
  {
    "id": 663,
    "question": "下列何者不是「數位簽名」的功能之一？",
    "options": [
      "證明了信的來源",
      "做為信件分類之用",
      "可檢測信件是否遭竄改",
      "發信人無法否認曾發過信"
    ],
    "answer": 2
  },
  {
    "id": 664,
    "question": "下列何者不是常見的「Web 安全協定」之一？",
    "options": [
      "私人通訊技術（ PCT）協定",
      "安全超文字傳輸協定（ S-HTTP）",
      "電子佈告欄（ BBS） 傳輸協定",
      "安全電子交易（ SET）協定"
    ],
    "answer": 3
  },
  {
    "id": 665,
    "question": "下列何者是一個用來存放與管理通訊錄及我們在網路上付費的信用卡資 料，以確保交易時各項資料的儲存或傳送時的隱密性與安全性？",
    "options": [
      "電子錢包",
      "商店伺服器",
      "付款轉接站",
      "認證中心"
    ],
    "answer": 1
  },
  {
    "id": 666,
    "question": "下列何者是網路安全之原則？",
    "options": [
      "寫下你的密碼",
      "密碼中最好包含字母及非字母字元",
      "用你名字或帳號當作密碼",
      "用你個人的資料當作密碼"
    ],
    "answer": 2
  },
  {
    "id": 667,
    "question": "如果一個僱員必須被停職，他的網路存取權應在何時被關閉？",
    "options": [
      "停職後一週",
      "停職後二週",
      "給予他停職通知前",
      "不需關閉"
    ],
    "answer": 3
  },
  {
    "id": 668,
    "question": "離開座位的時候正確的電腦安全習慣是",
    "options": [
      "啟動已設定密碼之螢幕保護程式",
      "關掉電腦螢幕電源",
      "為節省時間， 連線網路下載大量資料",
      "保持開機狀態，節省重新開機時間"
    ],
    "answer": 1
  },
  {
    "id": 669,
    "question": "有關於「弱點法則」之敘述， 下列何者錯誤？",
    "options": [
      "舊的弱點攻擊重新發生的主要原因，多來自組織單位重新安裝佈署機器後未能立即修補",
      "有心人士利用弱點的入侵攻擊行為，大約只有 20 % 的少部分比率是發生在重要弱點的頭二個半衰期",
      "安全弱點半衰期指的是一個重要的弱點，每隔一般時間 後，發現有此弱點的系統將會減半",
      "常見的嚴重弱點一年內會被另一個新發現的弱點取代"
    ],
    "answer": 2
  },
  {
    "id": 670,
    "question": "下列何者不是使用即時通訊軟體應有的正確態度？",
    "options": [
      "不輕易開啟接收的檔案",
      "不任意安裝來路不明的程式",
      "對不認識的網友開啟視訊功能以示友好",
      "不輕信陌生網友的話"
    ],
    "answer": 3
  },
  {
    "id": 671,
    "question": "「Cross-site scripting 攻擊」無法達到下列何種行為？",
    "options": [
      "強迫瀏覽者轉址",
      "取得網站伺服器控制權",
      "偷取瀏覽者 cookie",
      "騙取瀏覽者輸入資料"
    ],
    "answer": 2
  },
  {
    "id": 672,
    "question": "對於「零時差攻擊（ zero-day attack）」之敘述， 下列何者正確？",
    "options": [
      "在軟體弱點被發現， 但尚未有任何修補方法前所出現的對應攻擊行為",
      "在午夜 12 點（ 零點） 發動攻擊的一種病毒行為",
      "弱點掃描與攻擊發生在同一天的一種攻擊行為",
      "攻擊與修補發生在同一天的一種網路事件"
    ],
    "answer": 1
  },
  {
    "id": 673,
    "question": "「資料外洩」是破壞了「資訊安全」中的哪一面向？",
    "options": [
      "可用性 （Availability）",
      "機密性（Confidentiality）",
      "不可否認性（ Non-repudiation）",
      "完整性（Integrity）"
    ],
    "answer": 2
  },
  {
    "id": 674,
    "question": "不使用未經驗證合格之電腦屬於哪一種風險對策？",
    "options": [
      "破解",
      "降低",
      "接受",
      "迴避"
    ],
    "answer": 4
  },
  {
    "id": 675,
    "question": "下列敘述何者正確？",
    "options": [
      "資訊安全的問題人人都應該注意",
      "我的電腦中沒有重要資料所以不需注意資訊安全的問題",
      "為了怕忘記， 所以密碼愈簡單易記愈好",
      "網路上的免費軟體應多多下載，以擴充電腦的功能"
    ],
    "answer": 1
  },
  {
    "id": 676,
    "question": "有關於「弱點」之敘述，下列何者錯誤？",
    "options": [
      "弱點是一種使用者操作上的錯誤或瑕疵",
      "弱點存在與暴露可能導致有心人士利用作為入侵途徑",
      "弱點可能導致程式運作出現非預期結果而造成程式效能上的損失或進一步的權益損害",
      "管理員若未能即時取得弱點資訊與修正檔將導致被入侵的可能性增加"
    ],
    "answer": 1
  },
  {
    "id": 677,
    "question": "「資訊安全」的三個面向不包含下列何者？",
    "options": [
      "機密性（Confidentiality）",
      "可用性（Availability）",
      "不可否認性（ Non- repudiation）",
      "完整性 （Integrity）"
    ],
    "answer": 3
  },
  {
    "id": 678,
    "question": "可過濾、監視網路上的封包與通聯狀況， 達到保護電腦的軟體為何？",
    "options": [
      "防毒軟體",
      "防火牆",
      "瀏覽器",
      "即時通"
    ],
    "answer": 2
  },
  {
    "id": 679,
    "question": "資安事件的防護機制可採取下列哪一方式？",
    "options": [
      "DIY（ 執行、檢查、回報）",
      "TINA（ 測試、保險、協商、執行）",
      "PIRR（預防、保險、回應、復原）",
      "PDRR（ 預防、偵測、回應、復原）"
    ],
    "answer": 4
  },
  {
    "id": 680,
    "question": "社交工程造成資訊安全極大威脅的原因在於下列何者？",
    "options": [
      "破壞資訊服務可用性，使企業服務中斷",
      "隱匿性高，不易追查惡意者",
      "惡意人士不需要具備頂尖的電腦專業技術即可輕易地避過了企業的軟硬體安全防護",
      "利用通訊埠掃描（ Port Scan）方式，無從防範"
    ],
    "answer": 3
  },
  {
    "id": 681,
    "question": "政府機關公務內部網路系統資訊遭竊的最主要威脅來自下列何者？",
    "options": [
      "社交工程與位址假造",
      "社交工程與零時差攻擊結合",
      "國際恐怖分子與國內政治狂熱者",
      "實體安全防護不佳"
    ],
    "answer": 2
  },
  {
    "id": 682,
    "question": "遇到不明人士要進入管制區域的最好處理方式是下列何者？",
    "options": [
      "因為是來往洽公人員，所以沒關係",
      "可能是長官巡視，就幫他開門",
      "立即阻止其進入，通知檢警調單位協助處理",
      "瞭解其來意，通知相關人員陪同進入"
    ],
    "answer": 4
  },
  {
    "id": 683,
    "question": "下列何者不是「虛擬私人網路（ VPN，Virtual Private Network）」採用的技術原理？",
    "options": [
      "穿隧技術",
      "加解密技術",
      "備援技術",
      "使用者與設備身分鑑別技術"
    ],
    "answer": 3
  },
  {
    "id": 684,
    "question": "如何最有效建立員工資訊安全意識？",
    "options": [
      "從工作中建立",
      "懲罰",
      "獎勵",
      "定期提醒與教育訓練"
    ],
    "answer": 4
  },
  {
    "id": 685,
    "question": "對需考慮資訊安全的公司或單位，下列何者是屬於進出公司必要進行安全管制的可攜式設備或可攜式儲存媒體？",
    "options": [
      "手機、隨身碟、平板電腦、投影機",
      "手機、隨身碟、筆記型電腦、投影機",
      "手機、隨身碟、平板電腦、筆記型電腦",
      "隨身碟、平板電腦、筆記型電腦、投影機"
    ],
    "answer": 3
  },
  {
    "id": 686,
    "question": "對於使用可攜式儲存媒體（光碟或隨身碟）的風險描述， 下列何者有誤？",
    "options": [
      "只要不開啟其中內容，就算已連接到電腦上，也是安全的",
      "容易將電腦病毒、木馬程式傳回自己或其他的電腦",
      "媒體容易遺失",
      "儲存其中的資料易遭竊取或竄改"
    ],
    "answer": 1
  },
  {
    "id": 687,
    "question": "下列何者不是防範電子郵件社交工程的有效措施？",
    "options": [
      "安裝防毒軟體，確實更新病毒碼",
      "確認信件是否來自來往單位",
      "取消信件預覽功能",
      "制訂企業資訊安全政策，禁止使用非法郵件軟體"
    ],
    "answer": 4
  },
  {
    "id": 688,
    "question": "下列哪一項攻擊無法藉由過濾輸入參數來防禦？",
    "options": [
      "Directory listing",
      "SQL injection",
      "Cross site scripting",
      "Command injection"
    ],
    "answer": 1
  },
  {
    "id": 689,
    "question": "某企業為因應潮流並提升其企業對資訊系統的安全防護， 決定導入最新的 ISMS 國際驗證標準，請問它應該導入的驗證標準是什麼？",
    "options": [
      "ISO/IEC 17799:2005",
      "ISO/IEC 27001",
      "BS7799 part 1",
      "ISO 9001:2000"
    ],
    "answer": 2
  },
  {
    "id": 690,
    "question": "下列對安裝作業系統時的安全考量， 何者為不適當的處理？",
    "options": [
      "作業系統軟體的合法性",
      "作業系統修補套件的安裝處理",
      "作業系統軟體的破解版備份",
      "預設環境設定中不安全因素的修改檢驗"
    ],
    "answer": 3
  },
  {
    "id": 691,
    "question": "下列何者是好的電子郵件使用習慣？",
    "options": [
      "收到信件趕快打開或執行郵件中的附檔",
      "利用電子郵件傳遞機密資料",
      "使用電子郵件大量寄發廣告信",
      "不輕易將自己的電子郵件位址公佈與網站中"
    ],
    "answer": 4
  },
  {
    "id": 692,
    "question": "「社交工程（ social engineering）」是一種利用下列何種特性所發展出來的攻擊手法？",
    "options": [
      "通訊協定的弱點",
      "人際互動與人性弱點",
      "作業系統的漏洞",
      "違反資料機密性（ Confidentiality） 的要求"
    ],
    "answer": 2
  },
  {
    "id": 693,
    "question": "透過網路入侵別人的電腦，破壞或竊取資料謀利者，一般稱之為何？",
    "options": [
      "人客",
      "海客",
      "駭客",
      "害客"
    ],
    "answer": 3
  },
  {
    "id": 694,
    "question": "下列敘述何者錯誤？",
    "options": [
      "跨站指令碼不但影響伺服主機，甚至會導致瀏覽者受害",
      "SQL injection 是一種攻擊網站資料庫的手法",
      "跨目錄存取是因為程式撰寫不良",
      "存放網頁應用程式的系統安裝最新系統修補程式後，便不會存有弱點"
    ],
    "answer": 4
  },
  {
    "id": 695,
    "question": "在 ISMS 的稽核報告中，不滿足標準條款規定的， 稱之為何？",
    "options": [
      "不符合事項（non-conformance）",
      "缺失事項（ defect）",
      "不足事項（ deficient）",
      "建議事項（ recommend）"
    ],
    "answer": 1
  },
  {
    "id": 696,
    "question": "下列何者不是「資料隱碼攻擊（ SQL injection）」的特性？",
    "options": [
      "為使用者而非開發程式者造成",
      "造成資料庫資料遭竄改或外洩",
      "主要原因為程式缺乏輸入驗證",
      "可跳過驗證並入侵系統"
    ],
    "answer": 1
  },
  {
    "id": 697,
    "question": "系統安全漏洞發生的主要原因為何？",
    "options": [
      "硬體速度過慢",
      "系統程式開發之疏失",
      "電腦儲存空間不足",
      "電源供應不穩定"
    ],
    "answer": 2
  },
  {
    "id": 698,
    "question": "資訊安全是必須保護資訊資產的哪些特性？",
    "options": [
      "機密性、方便性、可讀性",
      "完整性、可攜性、機動性",
      "機動性、可用性、完整性",
      "可用性、完整性、機密性"
    ],
    "answer": 4
  },
  {
    "id": 699,
    "question": "在公共環境中使用自己的筆記型電腦若偵測到可用的無線網路時應該如何處置？",
    "options": [
      "馬上連線使用",
      "確認自己是否有使用權並瞭解其安全保護機制再決定是否使用",
      "無線網路不易監聽所以可以放心傳送重要的資訊",
      "只要確認自己的筆記型電腦的資料傳輸是經過加密的，就可放心使用"
    ],
    "answer": 2
  },
  {
    "id": 700,
    "question": "有關「防火牆」之敘述，下列何者正確？",
    "options": [
      "企業使用，個人電腦中無法使用",
      "有了防火牆，電腦即可得到絕對的安全防護",
      "防火牆如果沒有合適的設定則無法發揮過濾阻擋功效",
      "防火牆可以修補系統的安全漏洞"
    ],
    "answer": 3
  },
  {
    "id": 701,
    "question": "下列哪一項不屬於「社交工程攻擊」手法？",
    "options": [
      "郵件仿冒或偽裝",
      "針對帳號密碼採行字典攻擊法",
      "網路釣魚",
      "電話詐騙個人資訊"
    ],
    "answer": 2
  },
  {
    "id": 702,
    "question": "下列哪一項區塊鏈技術之敘述錯誤？",
    "options": [
      "使用最少的資源來達到最安全的效果",
      "仰賴多台網路主機來協助產生區塊",
      "區塊是以被雜的加密和雜湊演算法來執行",
      "每一項交易都需要進行資料認證"
    ],
    "answer": 1
  },
  {
    "id": 703,
    "question": "從資訊安全的角度而言，下列哪一種作法是不適當的？",
    "options": [
      "轉寄信件時將前寄件人的收件名單引入信件中",
      "不在網站中任意留下自己的私密資料",
      "不使用電子郵件傳遞機密文件",
      "使用防毒軟體保護自己的電腦"
    ],
    "answer": 1
  },
  {
    "id": 704,
    "question": "下列何者不是資訊安全要維護的資訊特性？",
    "options": [
      "保密性",
      "完整性",
      "可用性",
      "可讀性"
    ],
    "answer": 4
  },
  {
    "id": 705,
    "question": "下列何者不是資訊安全威脅的攻擊目的？",
    "options": [
      "侵入",
      "竄改或否認",
      "阻斷服務",
      "獲得歸屬感"
    ],
    "answer": 4
  },
  {
    "id": 706,
    "question": "下列何者不是資料隱碼攻擊（ SQL Injection）的防禦方法？",
    "options": [
      "對字串過濾並限制長度",
      "加強資料庫權限管理， 不以系統管理員帳號連結資料庫",
      "對使用者隱藏資料庫管理系統回傳的錯誤訊息，以免攻擊者獲得有用資訊",
      "在程式碼中標示註解"
    ],
    "answer": 4
  },
  {
    "id": 707,
    "question": "下列何者不是通關密碼的破解方法？",
    "options": [
      "窮舉攻擊",
      "字典攻擊",
      "彩虹表攻擊",
      "RGB 攻擊"
    ],
    "answer": 4
  },
  {
    "id": 708,
    "question": "下列何者不可能是後門攻擊的後門產生途徑？",
    "options": [
      "軟體開發者忘記移除的維護後門",
      "攻擊者植入的後門",
      "管理人員安裝的遠端控制軟體",
      "軟體開發者打開的客廳後門"
    ],
    "answer": 4
  },
  {
    "id": 709,
    "question": "下列何者不是入侵偵測與防禦系統（ IDPS）的安全事件偵測方法？",
    "options": [
      "比對惡意攻擊的特徵",
      "分析異常的網路活動",
      "偵測異常的通訊協定狀態",
      "確認使用者的權限"
    ],
    "answer": 4
  },
  {
    "id": 710,
    "question": "下列何者不是網路安全漏洞的可能來源？",
    "options": [
      "軟體的瑕疵",
      "使用者的不良使用習慣",
      "多種軟/ 硬體結合而產生的問題",
      "圍牆與機房之間的距離很大"
    ],
    "answer": 4
  },
  {
    "id": 711,
    "question": "下列何種作法無法強化網頁伺服器的安全？",
    "options": [
      "伺服器只安裝必要的功能模組",
      "封鎖不良使用者的 IP",
      "使用防火牆使其只能於組織內部存取",
      "組織的所有電腦均使用 Intel CPU"
    ],
    "answer": 4
  },
  {
    "id": 712,
    "question": "下列關於實體安全防禦措施的說明， 何者不正確？",
    "options": [
      "在事前， 實體安全防禦措施要達到嚇阻效果，讓攻擊者知難而退",
      "在事件發生中， 實體安全防禦措施應能儘量拖延入侵者的行動",
      "在偵測到入侵事件後，實體安全防禦措施須能儘量記錄犯罪證據， 以為事後追查與起訴的憑據",
      "在事件發生 中，實體安全防禦措施要達到嚇阻效果， 讓攻擊者知難而退"
    ],
    "answer": 4
  },
  {
    "id": 713,
    "question": "企業的防火牆通常不應該拒絶下列哪種封包？",
    "options": [
      "外部進入的 telnet 封包",
      "外部進入但位址標示為內部的封包",
      "外部進入的 HTTP 封包",
      "外部進入且目的位址是防火牆的封包"
    ],
    "answer": 3
  },
  {
    "id": 714,
    "question": "下列何者不是發生電腦系統記憶體滲漏（ Memory Leak） 的可能肇因？",
    "options": [
      "作業系統有錯誤",
      "應用程式有錯誤",
      "網路卡故障",
      "驅動程式有錯誤"
    ],
    "answer": 3
  },
  {
    "id": 715,
    "question": "下列何種協定可以讓組織在區域網路內使用私人 IP，而在公開網路上共用一個外部 IP？",
    "options": [
      "VLAN",
      "DMZ",
      "VPN",
      "NAT"
    ],
    "answer": 4
  },
  {
    "id": 716,
    "question": "下列何者最能確保通訊資料的安全性？",
    "options": [
      "壓縮資料",
      "備份資料",
      "分割資料",
      "加密資料"
    ],
    "answer": 4
  },
  {
    "id": 717,
    "question": "公開金鑰密碼系統中，要讓資料傳送時以亂碼呈現，並且傳送者無法否認其傳送行為，需要使用哪兩個金鑰同時加密才能達成？",
    "options": [
      "傳送者及接收者的私鑰",
      "傳送者及接收者的公鑰",
      "接收者的私鑰及傳送者的公鑰",
      "接收者的公鑰及傳送者的私鑰"
    ],
    "answer": 4
  },
  {
    "id": 718,
    "question": "下列何者可以在使用者不知情的情況下收集密碼？",
    "options": [
      "按鍵記錄器",
      "鍵盤驅動程式",
      "藍芽接收器",
      "滑鼠驅動程式"
    ],
    "answer": 1
  },
  {
    "id": 719,
    "question": "包含可辨識單字的密碼，容易受到哪種類型的攻擊？",
    "options": [
      "DDo S 攻擊",
      "字典攻擊",
      "雜湊攻擊",
      "回放攻擊"
    ],
    "answer": 2
  },
  {
    "id": 720,
    "question": "如果您是某地方法院的資訊管理師， 某位自稱王書記官的使用者來電要求變更密碼，您應該優先做何種處置？",
    "options": [
      "提供新的密碼",
      "驗證使用者的身分",
      "替使用者更換電腦",
      "中斷使用者電腦的網路連線"
    ],
    "answer": 2
  },
  {
    "id": 721,
    "question": "入侵偵測方法中，相較於特徵偵測（ Signature-Based Detection）及異常偵測（Anomaly-Based Detection） 的好處為何？",
    "options": [
      "偵測比較準確",
      "可以偵測未知的威脅",
      "速度較快",
      "可以做到即時偵測"
    ],
    "answer": 2
  },
  {
    "id": 722,
    "question": "下列何者不是加密方法？",
    "options": [
      "AES",
      "DES",
      "NAS",
      "RSA"
    ],
    "answer": 3
  },
  {
    "id": 723,
    "question": "下列哪種方法可以有效降低入侵偵測系統（ IDS）的誤判機率？",
    "options": [
      "優化通知的優先順序",
      "將已知有風險者記入黑名單，已知安全者記入白名單",
      "更多元的警示方式",
      "修改 IDS，讓它更符合組織的安全政策"
    ],
    "answer": 2
  },
  {
    "id": 724,
    "question": "相較於特徵比對法， 下列何者是使用探索法防毒軟體的優點？",
    "options": [
      "對於識別已知惡意程式相當有效",
      "擅長偵測已知病毒的變形、變種",
      "可有效降低誤殺率",
      "可以偵測全新的病毒"
    ],
    "answer": 4
  },
  {
    "id": 725,
    "question": "下列何者沒有 Redundancy？",
    "options": [
      "RAID 0",
      "RAID 1",
      "RAID 10",
      "RAID 3"
    ],
    "answer": 1
  },
  {
    "id": 726,
    "question": "下列何種駭客手法是在 DNS 伺服器插入錯誤訊息，藉以將網站訪問者引導到其它網站？",
    "options": [
      "DNS-Poisoning",
      "DNS-Hijacking",
      "DNS-Cracking",
      "DNS- Injection"
    ],
    "answer": 1
  },
  {
    "id": 727,
    "question": "下列何種措施有害於資訊安全？",
    "options": [
      "使用者的使用權限均相同",
      "定期保存日誌檔",
      "設置密碼",
      "資料備份"
    ],
    "answer": 1
  },
  {
    "id": 728,
    "question": "Windows 作業系統不可以替下列何者指定 NTFS 權限？",
    "options": [
      "副檔名",
      "檔案",
      "資料夾",
      "子資料夾"
    ],
    "answer": 1
  },
  {
    "id": 729,
    "question": "下列何者不是企業常用來防止駭客入侵內部網路的措施？",
    "options": [
      "定期更換使用者密碼",
      "電腦加裝掃毒軟體且定期更新版本",
      "定期進行資料備份",
      "在內部網路與外部網路間建構防火牆"
    ],
    "answer": 3
  },
  {
    "id": 730,
    "question": "有關網路防火牆（ Firewall） 之敘述，下列何者正確？",
    "options": [
      "用來防止駭客入侵的防護機制",
      "壓縮與解壓縮技術",
      "資料加解密技術",
      "電子商務的線上付款機制"
    ],
    "answer": 1
  },
  {
    "id": 731,
    "question": "下列敘述何者錯誤？",
    "options": [
      "販賣盜版軟體是違法的行為",
      "電腦病毒不可能經由光碟片來感染",
      "使用並定期更新防毒軟體可以降低感染電腦病毒的機會",
      "惡意製作並散播電腦病毒是違法的行為"
    ],
    "answer": 2
  },
  {
    "id": 732,
    "question": "有關數位憑證之敘述，下列何者正確？",
    "options": [
      "只能由警察局核發",
      "可用來辨識認證對象的身分",
      "自然人憑證不屬於數位憑證",
      "自然人憑證只有公司行號能申請，個人無法申請"
    ],
    "answer": 2
  },
  {
    "id": 733,
    "question": "使用防火牆有助於防範下列何種駭客的攻擊？",
    "options": [
      "零時差攻擊",
      "網路釣魚",
      "阻斷服務攻擊",
      "邏輯炸彈"
    ],
    "answer": 3
  },
  {
    "id": 734,
    "question": "駭客發現軟體的安全漏洞後， 趁廠商尚未進行修補時，立刻進行攻擊， 這種手法稱為？",
    "options": [
      "零時差攻擊",
      "Bot Net 攻擊",
      "木馬攻擊",
      "Do S 攻擊"
    ],
    "answer": 1
  },
  {
    "id": 735,
    "question": "駭客遙控大量的「殭屍電腦」來濫發垃圾郵件、竊取他人個資等不法行 為，這種手法稱為？",
    "options": [
      "木馬攻擊",
      "BotNet 攻擊",
      "零時差攻擊",
      "網路釣魚攻擊"
    ],
    "answer": 2
  },
  {
    "id": 736,
    "question": "下列何種觀念敘述不正確？",
    "options": [
      "使用防毒軟體仍需經常更新病毒碼",
      "不可隨意開啟不明來源電子郵件的附加檔案",
      "重要資料燒錄於光碟儲存，可避免受病毒感染及破壞",
      "將資料備份於不同的資料夾內，可確保資料安 全"
    ],
    "answer": 4
  },
  {
    "id": 737,
    "question": "下列何種攻擊針對特定主機不斷且持續發出大量封包，藉以癱瘓系統？",
    "options": [
      "木馬攻擊",
      "網路蠕蟲攻擊",
      "阻斷服務（ DoS） 攻擊",
      "隱私竊取"
    ],
    "answer": 3
  }
];