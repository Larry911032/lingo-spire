/* 語擊高塔 Lingo Spire — 題庫與遊戲資料
   所有題目皆為原創，仿多益（TOEIC）題型。每題的第一個選項是正確答案，遊戲顯示時會打亂順序。
   等級 lv：1 ≈ 300–400 分、2 ≈ 450–550 分、3 ≈ 600–650 分；
   4 ≈ 700–780 分、5 ≈ 800–880 分、6 ≈ 900–990 分（data4–6.js）、7 = 母語程度（data7.js） */
window.LS_DATA = (() => {

/* ---------- 單字：句中填空（Part 5 字彙題） ---------- */
const VOCAB = [
[1,"The meeting has been ___ until next Monday because the manager is sick.",["postponed","purchased","promoted","printed"],"postpone 延期。句意：因為經理生病，會議延到下週一。purchase 購買、promote 升遷／推廣、print 列印。"],
[1,"Please send me the ___ for the office supplies so I can pay it.",["invoice","interview","invitation","instruction"],"invoice 請款單、發票，「付款」的對象。interview 面試、invitation 邀請、instruction 指示。"],
[1,"Our store will be closed on Sunday for ___.",["maintenance","attendance","assistance","appearance"],"maintenance 維修保養，店面因維修而關閉。attendance 出席、assistance 協助、appearance 外觀。"],
[1,"Ms. Chen is ___ for hiring new staff in the sales department.",["responsible","comfortable","available","possible"],"be responsible for 負責……。陳小姐負責業務部的招聘。"],
[1,"The flight to Tokyo was ___ due to heavy snow.",["canceled","contained","connected","collected"],"cancel 取消。due to heavy snow（因為大雪）是取消航班的原因。"],
[1,"Customers can ___ a table online or by phone.",["reserve","remove","repeat","reply"],"reserve a table 訂位。remove 移除、repeat 重複、reply 回覆。"],
[1,"Please keep your ___ in case you want to return the item.",["receipt","recipe","reception","recipient"],"receipt 收據，退貨時需要。recipe 食譜、reception 接待處、recipient 收件人。"],
[1,"The ___ for the marketing position is March 31.",["deadline","headline","guideline","airline"],"deadline 截止期限。應徵行銷職位的截止日是 3/31。"],
[1,"Please read the ___ carefully before using the machine.",["instructions","inspections","intentions","institutions"],"instructions 使用說明。使用機器前要讀說明。inspection 檢查、intention 意圖、institution 機構。"],
[1,"The train will ___ at Platform 3 in five minutes.",["arrive","admire","allow","apply"],"arrive 抵達。arrive at + 地點。admire 欣賞、allow 允許、apply 申請。"],
[1,"I'd like to ___ a meeting with you to discuss the project.",["schedule","scatter","scramble","scrub"],"schedule a meeting 安排會議。scatter 散開、scramble 攀爬／打亂、scrub 刷洗。"],
[1,"The store offers a 10 percent ___ to members.",["discount","account","amount","count"],"discount 折扣。a 10 percent discount 九折。account 帳戶、amount 數量。"],
[1,"Please keep the hotel ___ card with you; you need it to open your room.",["key","menu","post","price"],"key card 房卡。開房門需要房卡。"],
[1,"The new ___ will start working here next week.",["employee","equipment","agenda","receipt"],"employee 員工，才會「開始工作」。equipment 設備、agenda 議程、receipt 收據。"],
[1,"The CEO gave a short ___ at the opening ceremony.",["speech","speed","spice","space"],"give a speech 發表演說。注意 speech / speed 拼字相近。"],
[2,"The sales team ___ its target by 20 percent this quarter.",["exceeded","excused","exchanged","expired"],"exceed 超過。業務團隊本季超標 20%。excuse 原諒、exchange 交換、expire 過期。"],
[2,"Applicants must have at least three years of ___ in accounting.",["experience","experiment","expense","explanation"],"experience 經驗。three years of experience 三年經驗。experiment 實驗、expense 費用。"],
[2,"The company will ___ new software to improve efficiency.",["implement","imitate","impress","inquire"],"implement 實施、導入（系統、政策）。imitate 模仿、impress 使印象深刻、inquire 詢問。"],
[2,"Due to rising costs, the restaurant had to ___ its prices.",["raise","rise","arise","rouse"],"raise 是及物動詞「提高（某物）」，後面接受詞 its prices。rise 是不及物「上升」，不能接受詞。"],
[2,"The conference room is ___ for meetings on weekday mornings.",["available","valuable","reliable","capable"],"available 可使用的、有空的。valuable 貴重的、reliable 可靠的、capable 有能力的。"],
[2,"We received many ___ from customers about the slow delivery.",["complaints","compliments","components","competitors"],"complaint 抱怨、客訴。about the slow delivery（配送太慢）是負面內容。compliment 讚美、component 零件。"],
[2,"Please ___ the attached file and let me know if you have any questions.",["review","retire","refund","recruit"],"review 檢閱。商業 e-mail 常見：Please review the attached file. retire 退休、refund 退款、recruit 招募。"],
[2,"The museum is ___ located near the central train station.",["conveniently","consequently","continuously","confidently"],"conveniently located 地點便利。consequently 因此、continuously 持續地、confidently 自信地。"],
[2,"Ticket holders will be ___ a full refund if the concert is canceled.",["offered","ordered","opened","obeyed"],"be offered a refund 獲得退款。order 訂購、open 打開、obey 服從。"],
[2,"Our quarterly ___ show a steady increase in online sales.",["figures","fingers","features","failures"],"figures 數據、數字。quarterly figures 季度數據。feature 特色、failure 失敗。"],
[2,"Employees who wish to take vacation must get ___ from their supervisor.",["approval","arrival","appeal","approach"],"approval 核准。請假需要主管核准。arrival 抵達、appeal 吸引力／上訴、approach 方法。"],
[2,"Please make sure to ___ the lights before leaving the office.",["turn off","take off","put off","call off"],"turn off 關掉（電器）。take off 起飛／脫下、put off 延期、call off 取消。"],
[2,"The marketing director will ___ the conference call at 10 A.M.",["lead","lend","load","lean"],"lead 主持、帶領。lend 借出、load 裝載、lean 傾斜。"],
[2,"This coupon is ___ until the end of the month.",["valid","vivid","vacant","vague"],"valid 有效的。coupon 優惠券到月底前有效。vivid 鮮明的、vacant 空的、vague 模糊的。"],
[2,"The shipment was ___ because of a problem at the port.",["delayed","delighted","deleted","delegated"],"delay 延誤。港口出問題，貨物被延誤。delighted 高興的、delete 刪除、delegate 委派。"],
[2,"Visitors must ___ at the front desk before entering.",["register","regret","regulate","relax"],"register 登記。訪客進入前要在櫃台登記。regret 後悔、regulate 管制。"],
[2,"The manager asked for a ___ of the budget by Thursday.",["summary","symbol","symptom","sympathy"],"summary 摘要。預算摘要。symbol 符號、symptom 症狀、sympathy 同情。"],
[2,"The seminar was ___ by more than 200 people.",["attended","attached","attempted","attracted"],"attend 出席。研討會有超過 200 人出席（被動）。attach 附上、attempt 嘗試。"],
[2,"The hotel ___ is open 24 hours a day.",["reception","reservation","recession","recreation"],"reception 飯店櫃台、接待處。reservation 預約、recession 經濟衰退、recreation 娛樂。"],
[2,"The package should ___ within three business days.",["arrive","survive","revive","derive"],"arrive 送達。business days 工作天。survive 存活、revive 復甦、derive 衍生。"],
[2,"We are pleased to ___ that Ms. Ford has joined our team.",["announce","pronounce","denounce","renounce"],"announce 宣布。We are pleased to announce... 很高興宣布……（公告常用句）。pronounce 發音。"],
[2,"Please ___ your seat belt while the sign is on.",["fasten","fashion","flatten","finish"],"fasten your seat belt 繫好安全帶（機上廣播常考）。"],
[2,"Our technicians will ___ the air conditioner tomorrow morning.",["inspect","insist","inspire","invent"],"inspect 檢查。技師明早會來檢查冷氣。insist 堅持、inspire 啟發、invent 發明。"],
[3,"The board members ___ agreed to the merger; every single one voted yes.",["unanimously","partially","rarely","hardly"],"unanimously 全體一致地。every single one voted yes 是線索。partially 部分地、rarely 很少、hardly 幾乎不。"],
[3,"The factory had to ___ production because of a shortage of parts.",["suspend","suspect","sustain","suppose"],"suspend 暫停。零件短缺，只好暫停生產。suspect 懷疑、sustain 維持、suppose 認為。"],
[3,"Several candidates were ___ for the position, but only one was hired.",["considered","consisted","contributed","complied"],"be considered for a position 被列入考慮。consist 由……組成、contribute 貢獻、comply 遵守（皆為不及物，不能這樣用被動）。"],
[3,"To ___ the delay, the airline offered passengers free meal vouchers.",["compensate for","comply with","consist of","contribute to"],"compensate for 補償。航空公司發餐券補償延誤。comply with 遵守、consist of 由……組成。"],
[3,"The contract will ___ automatically unless either party cancels it.",["renew","remind","reflect","resign"],"renew 續約。合約會自動續約。remind 提醒、reflect 反映、resign 辭職。"],
[3,"Ms. Lopez was ___ to regional manager after five years with the company.",["promoted","prompted","proposed","protected"],"be promoted to 升職為……。prompt 促使、propose 提議、protect 保護。"],
[3,"All ___ for reimbursement must include original receipts.",["requests","rewards","reminders","rehearsals"],"request for reimbursement 報銷申請。reward 獎勵、reminder 提醒、rehearsal 彩排。"],
[3,"The survey results ___ that most customers prefer online payment.",["indicate","indulge","invest","invite"],"indicate 顯示、指出。調查結果顯示多數顧客偏好線上付款。"],
[3,"The new policy will take ___ on January 1.",["effect","affect","effort","efficiency"],"take effect 生效（固定片語）。affect 是動詞「影響」。"],
[3,"Because of the high demand, the item is temporarily out of ___.",["stock","stack","stuck","stick"],"out of stock 缺貨。stack 一疊、stuck 卡住、stick 棍子。"],
[3,"The company is looking for a ___ supplier of office furniture.",["reliable","relieved","relative","reluctant"],"reliable 可靠的。relieved 鬆一口氣的、relative 相對的／親戚、reluctant 不情願的。"],
[3,"Please ___ from using mobile phones during the presentation.",["refrain","refresh","refuse","reform"],"refrain from + Ving 避免做……。refuse 拒絕，後面直接接 to V，不接 from。"],
[3,"The merger is ___ to be completed by the end of the year.",["expected","expended","expanded","exposed"],"be expected to 預計。expend 花費、expand 擴張、expose 暴露。"],
[3,"Mr. Tanaka is ___ a training session for new hires.",["conducting","convincing","confusing","consuming"],"conduct a training session 舉辦／帶領訓練課程。new hires 新進員工。"],
[3,"Our technicians are ___ trained to handle all types of repairs.",["thoroughly","thirstily","thickly","throughout"],"thoroughly 徹底地、完整地。throughout 是介系詞「遍及」，不能修飾 trained。"],
[3,"Due to ___ demand, the concert has added a second show.",["overwhelming","overlooking","overflowing","overhearing"],"overwhelming demand 壓倒性的需求。因為需求太大加開一場。overlook 忽略、overhear 無意中聽到。"],
[3,"The office will be closed for renovations, and staff will work ___ until March.",["remotely","remarkably","relatively","repeatedly"],"work remotely 遠端工作。remarkably 非常地、relatively 相對地、repeatedly 一再地。"],
[3,"The company's profits rose ___ after the new product launch.",["significantly","signify","signature","significance"],"significantly 顯著地，修飾動詞 rose。signify 表示（動詞）、signature 簽名、significance 重要性（名詞）。"]
];

/* ---------- 單字：字義（單字卡快問） ---------- */
const WORDS = [
["agenda","議程",1,"Let's look at today's agenda."],["itinerary","行程表",2,"Your travel itinerary is attached."],
["brochure","小冊子、簡介",2,"Please take a brochure at the entrance."],["colleague","同事",1,"I had lunch with my colleagues."],
["refund","退款",1,"You can get a full refund within 30 days."],["warehouse","倉庫",2,"The boxes are stored in the warehouse."],
["budget","預算",1,"We are over budget this month."],["client","客戶",1,"I'm meeting a client at noon."],
["contract","合約",1,"Please sign the contract."],["estimate","估價、估計",2,"Can you give me a cost estimate?"],
["inventory","庫存",2,"We check the inventory every Friday."],["merchandise","商品",2,"All merchandise is 20 percent off."],
["negotiate","協商、談判",2,"We negotiated a lower price."],["personnel","全體員工、人事",3,"All personnel must attend the safety meeting."],
["quarterly","每季的",2,"The quarterly report is due next week."],["reimburse","報銷、償還",3,"The company will reimburse your travel costs."],
["revenue","營收",2,"Revenue rose by 10 percent."],["shipment","運送的貨物",2,"The shipment arrived late."],
["subscription","訂閱",2,"I canceled my magazine subscription."],["venue","場地、會場",3,"The venue for the conference has changed."],
["vendor","供應商、小販",3,"We buy paper from a local vendor."],["complimentary","免費贈送的",3,"Guests enjoy a complimentary breakfast."],
["mandatory","強制的、必須的",3,"Attendance at the training is mandatory."],["tentative","暫定的",3,"This is only a tentative schedule."],
["commute","通勤",2,"My commute takes about an hour."],["headquarters","總部",2,"Our headquarters is in Taipei."],
["branch","分公司、分店",1,"She works at the Kaohsiung branch."],["deposit","押金、存款",2,"A security deposit is required."],
["renovation","整修",2,"The lobby is under renovation."],["applicant","申請人、應徵者",2,"We interviewed ten applicants."],
["résumé","履歷",1,"Please send your résumé by e-mail."],["promotion","升遷、促銷",1,"He got a promotion last year."],
["luggage","行李",1,"Please don't leave your luggage unattended."],["supervisor","主管",1,"Ask your supervisor for approval."],
["attendance","出席（人數）",2,"Attendance at the seminar was high."],["department","部門",1,"She works in the sales department."],
["facility","設施",2,"The gym is a new facility for staff."],["appointment","預約、約診",1,"I have a dentist appointment at three."],
["purchase","購買",1,"Thank you for your purchase."],["delivery","配送、送貨",1,"Delivery is free for orders over $50."],
["expense","費用、開支",2,"Keep track of your travel expenses."],["confirm","確認",1,"Please confirm your reservation."],
["temporary","暫時的",2,"This is a temporary office."],["annual","每年的、年度的",2,"The annual meeting is in May."],
["proposal","提案",2,"The client accepted our proposal."],["equipment","設備",1,"The kitchen equipment is new."],
["recruit","招募",2,"We need to recruit more engineers."],["retire","退休",1,"Mr. Kim will retire next year."],
["qualified","合格的、有資格的",3,"She is highly qualified for the job."],["outstanding","未付清的；傑出的",3,"Please pay the outstanding balance."],
["expand","擴大、擴展",2,"The company plans to expand overseas."],["launch","推出、上市",2,"We will launch the new phone in May."],
["feedback","意見回饋",1,"Thanks for your feedback."],["survey","問卷調查",2,"Please complete this short survey."],
["warranty","保固",3,"The laptop has a two-year warranty."],["fare","車資、票價",2,"The bus fare is two dollars."],
["invoice","請款單、發票",2,"The invoice is due in 30 days."],["policy","政策、規定",2,"Please read our return policy."],
["lease","租約",3,"We signed a three-year lease."],["utilities","水電瓦斯等費用",3,"The rent includes utilities."],
["assemble","組裝；集合",3,"The desk is easy to assemble."],["reception","接待處；歡迎會",2,"Please wait at the reception desk."],
["postpone","延期",2,"The game was postponed because of rain."],["available","有空的；可取得的",1,"Is Mr. Lee available now?"],
["efficient","有效率的",2,"The new system is more efficient."],["cancellation","取消",2,"There is a fee for late cancellation."]
];

/* ---------- 文法（Part 5） ---------- */
const GRAMMAR = [
[1,"Mr. Kim ___ to the office by bus every day.",["goes","go","going","gone"],"主詞 Mr. Kim 是第三人稱單數，every day 表習慣 → 現在簡單式 goes。"],
[1,"The store opens ___ 9 A.M.",["at","in","on","by"],"時刻（幾點）用 at。日期／星期用 on，月份年份用 in。"],
[1,"Ms. Lee and ___ will attend the meeting tomorrow.",["I","me","my","mine"],"放在主詞位置要用主格 I。"],
[1,"Please call me ___ you arrive at the airport.",["when","what","which","who"],"when 引導時間子句：「當你抵達機場時」打給我。"],
[1,"This is the ___ hotel in the city.",["most expensive","more expensive","expensive","expensively"],"the + 最高級 + in 範圍：城裡最貴的飯店。"],
[1,"The package was ___ yesterday afternoon.",["delivered","deliver","delivering","delivers"],"包裹「被」送達 → 被動語態 was + 過去分詞 delivered。"],
[1,"We have ___ a new assistant for the office.",["hired","hire","hiring","hires"],"現在完成式：have + 過去分詞 hired。"],
[1,"There ___ many people at the conference last year.",["were","was","are","is"],"last year → 過去式；many people 複數 → were。"],
[1,"Our meeting is ___ Tuesday.",["on","in","at","to"],"星期幾前面用 on。"],
[1,"The manager spoke ___ about the new plan.",["clearly","clear","clearer","clearness"],"修飾動詞 spoke 要用副詞 clearly。"],
[1,"I am looking forward to ___ you next week.",["seeing","see","saw","seen"],"look forward to 的 to 是介系詞，後面接 Ving。"],
[1,"The products are inspected ___ before they are shipped.",["carefully","careful","care","caring"],"修飾動詞 inspected 用副詞 carefully。"],
[1,"This printer is ___ than the old one.",["faster","fastest","more fast","fast"],"有 than → 比較級。單音節形容詞加 -er：faster。"],
[1,"We need to find someone ___ can speak both English and Japanese.",["who","which","whose","what"],"先行詞 someone 是人，關係代名詞當主詞用 who。"],
[1,"Can you tell me ___ the bus station is?",["where","what","who","which"],"間接問句問地點用 where，語序為 where + 主詞 + 動詞。"],
[1,"She ___ an e-mail to the client right now.",["is writing","writes","wrote","written"],"right now 表示正在進行 → 現在進行式 is writing。"],
[1,"The training session lasted ___ three hours.",["for","since","by","at"],"for + 一段時間（three hours）。"],
[1,"There isn't ___ paper left in the printer.",["any","some","many","a"],"否定句用 any；paper 不可數，不用 many 或 a。"],
[2,"The new software is easy to use, ___ it is quite expensive.",["but","so","because","or"],"前後語意相反（好用 vs 很貴）→ but。"],
[2,"If it ___ tomorrow, the picnic will be canceled.",["rains","will rain","rained","raining"],"條件句 if 子句用現在式代替未來式：If it rains, ... will ...。"],
[2,"The employees ___ worked overtime will receive a bonus.",["who","which","whose","whom"],"先行詞 employees 是人，在子句中當主詞 → who。"],
[2,"Ms. Wang has worked here ___ 2019.",["since","for","during","from"],"現在完成式 + since + 時間點（2019 年）。"],
[2,"Mr. Davis has worked here ___ ten years.",["for","since","during","by"],"現在完成式 + for + 一段時間（ten years）。"],
[2,"Please contact ___ if you have any questions.",["us","we","our","ourselves"],"動詞 contact 後面接受格 us。"],
[2,"The project was completed ___ schedule.",["ahead of","in front","before of","prior"],"ahead of schedule 提前完成（固定用法）。"],
[2,"All passengers are required ___ their seat belts.",["to fasten","fastening","fasten","fastened"],"be required to + 原形動詞：被要求做……。"],
[2,"The report was ___ written that everyone understood it.",["so clearly","such clear","so clear","such clearly"],"so + 形容詞／副詞 + that；修飾 written 要用副詞 → so clearly。"],
[2,"Neither the manager ___ the assistant knew the password.",["nor","or","and","but"],"neither A nor B：A 和 B 都不。"],
[2,"The sales figures this year are ___ than last year's.",["higher","highest","high","more high"],"有 than → 比較級 higher。"],
[2,"Ms. Ito suggested ___ the meeting to Thursday.",["moving","to move","move","moved"],"suggest + Ving（建議做……），不接 to V。"],
[2,"By the time we arrived, the meeting ___.",["had already started","has already started","already starts","will start"],"by the time + 過去式 → 主要子句用過去完成式 had p.p.（比「抵達」更早發生）。"],
[2,"The documents ___ on your desk this morning.",["were placed","placed","were placing","placing"],"文件「被」放在桌上 → 被動 were placed。"],
[2,"Each of the employees ___ a laptop.",["has","have","having","are having"],"each of + 複數名詞 → 動詞用單數 has。"],
[2,"The office will be closed ___ the holiday.",["during","while","as","whenever"],"during + 名詞（the holiday）；while 後面要接子句。"],
[2,"Ms. Garcia is ___ for organizing the annual party.",["responsible","responsibility","responsibly","response"],"be 動詞後接形容詞：be responsible for 負責。"],
[2,"The company made a ___ decision to expand overseas.",["strategic","strategy","strategically","strategize"],"冠詞 a 與名詞 decision 之間要放形容詞 strategic。"],
[2,"Please read the contract ___ before signing it.",["thoroughly","thorough","thoroughness","more thorough"],"修飾動詞 read 用副詞 thoroughly（仔細地）。"],
[2,"The ___ of the factory will take about six months.",["expansion","expand","expansive","expanded"],"the ___ of 中間要名詞 → expansion（擴建）。"],
[2,"Our customer service team works ___ to solve problems quickly.",["efficiently","efficient","efficiency","more efficient"],"修飾動詞 works 用副詞 efficiently。"],
[2,"Mr. Brown asked his assistant to ___ the hotel reservation.",["confirm","confirming","confirmed","confirmation"],"ask 人 to + 原形動詞 → confirm。"],
[2,"The manager had the technician ___ the printer.",["repair","repaired","repairing","to repair"],"使役動詞 have + 人 + 原形動詞：讓技師修理印表機。"],
[2,"I will finish the report ___ tomorrow morning.",["by","until","since","for"],"by 表「在……之前（完成）」；until 表「持續到」，不能搭配瞬間完成的 finish。"],
[2,"We will wait ___ the manager returns.",["until","by","during","since"],"wait（持續動作）+ until：一直等到經理回來。"],
[2,"The price includes ___ breakfast and dinner.",["both","either","neither","all"],"both A and B：A 和 B 兩者都。"],
[2,"You can pay ___ by credit card or in cash.",["either","both","neither","whether"],"either A or B：A 或 B 擇一。"],
[2,"The office supplies ___ every Monday.",["are ordered","order","ordering","are ordering"],"辦公用品「被」訂購 → 被動 are ordered。"],
[2,"We have ___ information about the new policy.",["little","few","a few","many"],"information 不可數 → little；few / a few / many 接可數名詞。"],
[3,"___ the bad weather, the event was held as planned.",["Despite","Although","Because","However"],"Despite + 名詞（the bad weather）：儘管。Although 後要接子句。"],
[3,"___ the weather was bad, the event was held as planned.",["Although","Despite","In spite of","Because of"],"後面是完整子句（the weather was bad）→ 連接詞 Although。"],
[3,"The candidate ___ résumé impressed us most will be invited for a second interview.",["whose","who","whom","which"],"候選人「的」履歷 → 所有格關係代名詞 whose。"],
[3,"Had I known about the traffic, I ___ earlier.",["would have left","will leave","had left","would leave"],"與過去事實相反的假設，Had I known = If I had known → 主句 would have p.p.。"],
[3,"Not only ___ the deadline, but she also stayed under budget.",["did she meet","she met","she did meet","met she"],"Not only 放句首要倒裝：Not only + 助動詞 + 主詞 + 動詞。"],
[3,"The committee will decide ___ to approve the proposal.",["whether","if","that","what"],"whether + to V 可以；if 不能直接接 to V。"],
[3,"The meeting room needs ___ before the clients arrive.",["cleaning","clean","cleaned","to clean"],"need + Ving 有被動意味（= needs to be cleaned）。"],
[3,"Rarely ___ such a successful product launch.",["have we seen","we have seen","we saw","seen we"],"否定副詞 Rarely 放句首要倒裝：Rarely have we seen。"],
[3,"The proposal, ___ was submitted last week, is still under review.",["which","that","what","who"],"逗號後的非限定子句不能用 that，指物用 which。"],
[3,"It is essential that every employee ___ the safety guidelines.",["follow","follows","followed","following"],"It is essential that + 主詞 + （should）原形動詞 → follow。"],
[3,"The shipment is expected to arrive ___ two and three days.",["between","among","within","during"],"between A and B：在 A 與 B 之間。"],
[3,"The new branch will be managed by Ms. Silva, ___ has ten years of experience.",["who","which","whom","whose"],"先行詞 Ms. Silva 是人，在子句當主詞 → who。"],
[3,"The more you practice, the ___ your English will become.",["better","best","good","well"],"the + 比較級, the + 比較級：越……就越……。"],
[3,"Mr. Chen is used to ___ long hours during the busy season.",["working","work","worked","works"],"be used to + Ving：習慣於……（to 是介系詞）。"],
[3,"Please let me know if you need ___ information.",["further","farther","furthest","far"],"further information 進一步的資訊；farther 只用於實際距離。"],
[3,"The number of applicants ___ increased this year.",["has","have","are","were"],"the number of（……的數量）主詞是 number → 單數 has。a number of 才接複數。"],
[3,"Only after the contract was signed ___ the project begin.",["did","does","was","has"],"Only after... 放句首要倒裝，過去式用 did + 原形 begin。"]
];

/* ---------- 聽力 Part 2：應答問題（題目只用聽的） ---------- */
const P2 = [
[1,"Where is the nearest bank?",["It's on Main Street.","At nine o'clock.","Yes, I have an account."],"Where 問地點 → 回答地點。"],
[1,"When does the meeting start?",["At two thirty.","In the conference room.","Mr. Lee will lead it."],"When 問時間 → At two thirty。"],
[1,"Who is in charge of the new project?",["Ms. Tanaka is.","It's due next month.","In the main office."],"Who 問人 → 回答人名。in charge of 負責。"],
[1,"How much does this jacket cost?",["It's forty dollars.","It's made of cotton.","About two weeks."],"How much 問價錢 → forty dollars。"],
[1,"Would you like some coffee?",["Yes, with milk, please.","It was a good copy.","In the kitchen."],"提供東西 → Yes, please。注意 coffee / copy 發音陷阱。"],
[1,"Have you finished the sales report?",["Not yet. I'll finish it today.","The sales were good.","He reported it."],"Yes/No 問題，Not yet 也是合理回答。重複字 sales、report 是陷阱。"],
[1,"How long have you worked here?",["About five years.","It's a long way.","I work in sales."],"How long 問多久 → About five years。"],
[1,"When will the new manager arrive?",["Sometime next week.","From the Tokyo branch.","Yes, he will."],"When 問時間；Wh 問句不能用 Yes 回答。"],
[1,"How many people are coming to the dinner?",["About thirty, I think.","At the Italian restaurant.","It starts at seven."],"How many 問數量 → About thirty。"],
[1,"What time does the store close today?",["At eight P.M.","It's close to the station.","Since this morning."],"close（關門）和 close（靠近）同字陷阱。問時間 → At eight。"],
[1,"Where should I put these documents?",["On my desk, please.","Last Thursday.","Ten pages."],"Where 問地點 → On my desk。"],
[1,"How was your trip to London?",["It was very productive.","By train.","Next Tuesday."],"How was... 問感想 → very productive（很有收穫）。By train 是回答交通方式。"],
[2,"Why was the flight delayed?",["Because of the storm.","At gate twelve.","For about two hours."],"Why 問原因 → Because of...。For two hours 是回答多久。"],
[2,"Can you help me move these boxes?",["Sure, where do you want them?","They're in the box office.","I moved last year."],"請求幫忙 → Sure。重複 box、move 是陷阱。"],
[2,"Which printer should I use?",["The one by the window.","Print two copies.","Yes, you should."],"Which 問哪一個 → The one by the window。"],
[2,"Isn't the store open on Sundays?",["No, it's closed on weekends.","Yes, I opened the window.","Some new clothes."],"否定疑問句照事實回答：週末不開 → No。"],
[2,"Should we take a taxi or the subway?",["The subway is faster at this hour.","Yes, we should.","I took it yesterday."],"A or B 選擇題不能用 Yes/No 回答。"],
[2,"Why don't we have lunch together tomorrow?",["That sounds great.","Because I was hungry.","I had a sandwich."],"Why don't we...? 是「提議」不是問原因 → That sounds great。"],
[2,"Who's going to pick up the clients at the airport?",["I think Daniel is.","By three o'clock.","They're from Canada."],"Who 問人 → Daniel。"],
[2,"Did you get my e-mail about the schedule change?",["Yes, I read it this morning.","It's a busy schedule.","The mail carrier comes at noon."],"Yes/No 問題 → Yes, I read it。"],
[2,"The copy machine isn't working again.",["I'll call the repair service.","Two copies, please.","He's working late."],"直述句表抱怨 → 回應解決方法。"],
[2,"How often do you visit the Singapore office?",["About twice a year.","It's a big office.","By plane."],"How often 問頻率 → twice a year。"],
[2,"Would you mind opening the window?",["Not at all.","Yes, it's a new window.","I mind the store."],"Would you mind...? 回答 Not at all 表示「不介意，好的」。"],
[2,"Where did you put the meeting agenda?",["I left it on the table.","We met yesterday.","At ten o'clock."],"Where 問地點 → on the table。"],
[2,"Who should I talk to about my paycheck?",["The payroll department.","I paid by check.","Every two weeks."],"Who 問對象 → payroll department（薪資部門）。check 是陷阱。"],
[2,"Are you coming to the training session tomorrow?",["I'm afraid I have a client meeting.","The train leaves at six.","He trained for a year."],"I'm afraid... 委婉表示不能去。training / train 發音陷阱。"],
[2,"Why is the parking lot so crowded today?",["There's a special event in the building.","About fifty cars.","I parked over there."],"Why 問原因 → 有特別活動。"],
[2,"Could you send me the updated price list?",["I'll e-mail it right away.","It was a long list.","Yes, it's very cheap."],"請求 → 我馬上寄。"],
[2,"Do you know where Ms. Patel's office is?",["It's on the third floor.","Yes, she knows.","An office supply store."],"間接問地點 → third floor。"],
[2,"Who left this umbrella in the lobby?",["I think it's Mr. Ross's.","He left at five.","Leave it open."],"Who 問人 → Mr. Ross's（羅斯先生的）。"],
[2,"Would you prefer a window or an aisle seat?",["An aisle seat, please.","Yes, I would.","The window is open."],"二選一 → 直接選一個。aisle 走道（s 不發音）。"],
[2,"When is the deadline for the proposal?",["It's due this Friday.","The proposal was accepted.","Mr. Kim proposed it."],"When 問時間 → due this Friday。"],
[2,"Why don't you take a break?",["Thanks, I think I will.","Because it broke.","It took an hour."],"Why don't you...? 是建議 → Thanks, I will。break / broke 陷阱。"],
[2,"Where can I get a visitor's pass?",["At the security desk.","For two days.","Yes, you passed."],"Where 問地點 → security desk。"],
[2,"Has the shipment from Germany arrived yet?",["It came in this morning.","The ship is very large.","I've never been to Germany."],"Yes/No 問題，換句話說：It came in = 已到。"],
[3,"Shouldn't we order more paper?",["I already placed an order.","Put them in order, please.","The newspaper is on the desk."],"place an order 下訂單 → 已經訂了。order（順序）是陷阱。"],
[3,"I can't find my company ID card.",["Did you check your car?","The company is large.","I'll find a seat."],"直述句表困擾 → 用反問給建議。"],
[3,"Do you want me to reserve a meeting room, or will you?",["I'll take care of it.","The room is large.","Yes, I do."],"選擇問句 → 我來處理（take care of it）。"],
[3,"The client wants to change the meeting time.",["What time works for them?","Keep the change.","It's a nice meeting room."],"直述句 → 以問句回應確認新時間。change（零錢）陷阱。"],
[3,"Why hasn't the budget been approved yet?",["The director is still reviewing it.","About ten thousand dollars.","Yes, it was approved."],"Why 問原因 → 主管還在審核。"],
[3,"Aren't you going to the trade show in Chicago?",["No, Julia is going instead.","The show starts at eight.","I traded my car."],"否定疑問 → 照事實：不去，Julia 代替。trade 陷阱。"],
[3,"How did the presentation go?",["The clients seemed very interested.","It's on the second floor.","I'll go by taxi."],"How did...go? 問進行得如何 → 客戶很有興趣。"]
];

/* ---------- 聽力 Part 1：照片描述（四個選項都只用聽的） ---------- */
const P1 = [
["一名男子坐在辦公桌前，用筆電打字。",["A man is typing on a laptop.","A man is closing a door.","A man is drinking from a cup.","A man is putting on a jacket."],1,"typing on a laptop 用筆電打字。"],
["一位女子正把紙放進影印機。",["A woman is loading paper into a copier.","A woman is opening an envelope.","A woman is watering some plants.","A woman is talking on the phone."],1,"load paper into 把紙放進……。copier 影印機。"],
["幾個人圍坐在會議桌旁開會。",["Some people are seated around a table.","Some people are walking down the stairs.","Some people are standing in line.","Some people are cleaning a room."],1,"be seated 坐著（Part 1 常見說法）。"],
["書架上整齊排滿了書，畫面裡沒有人。",["Books have been arranged on the shelves.","A man is reading a book.","Some books are being packed into boxes.","A woman is buying a book."],2,"沒有人的照片常用現在完成被動 have been + p.p. 描述狀態。"],
["一名工人站在梯子上修理天花板的燈。",["A worker is standing on a ladder.","A worker is painting a wall.","A worker is carrying a ladder.","A worker is sitting on a bench."],1,"standing on a ladder 站在梯子上。carrying 是陷阱（有出現 ladder 但動作不對）。"],
["機場行李轉盤旁，幾位旅客在等行李。",["Some travelers are waiting for their luggage.","Some suitcases are being loaded onto a plane.","A pilot is boarding an airplane.","Some people are checking in at a counter."],2,"waiting for their luggage 等行李。"],
["服務生正把一盤菜放到客人桌上。",["A server is placing a plate on a table.","A server is writing on a menu board.","A customer is paying the bill.","A chef is cutting vegetables."],1,"place a plate 放盤子。server 服務生。"],
["停車場裡整排停滿車，沒有人。",["Cars are parked in rows.","A car is being washed.","A man is getting into a car.","Some cars are stopped at a traffic light."],1,"parked in rows 一排排停著。沒有人 → 選描述狀態的句子。"],
["兩個人在接待櫃台前握手。",["Two people are shaking hands.","Two people are waving goodbye.","Two people are sitting at a desk.","Two people are carrying a box."],1,"shake hands 握手。"],
["一位女子在白板前做簡報，指著一張圖表。",["A woman is pointing at a chart.","A woman is erasing a whiteboard.","A woman is handing out papers.","A woman is turning off a projector."],2,"point at a chart 指著圖表。erase 擦掉、hand out 分發。"],
["會議室的椅子被疊起來，靠在牆邊。",["Some chairs have been stacked against the wall.","Some people are sitting on chairs.","A man is repairing a chair.","Chairs are being moved outside."],3,"stack 疊放。have been stacked 已被疊好（狀態）；are being moved 是正在被搬（動作），照片中沒有。"],
["一名男子在收銀台把商品放進袋子。",["A man is putting items into a bag.","A man is stocking shelves.","A man is reading a receipt.","A man is pushing a shopping cart."],2,"put items into a bag 把物品放進袋子。stock shelves 上架。"],
["公園長椅上，一名女子在看報紙。",["A woman is reading a newspaper on a bench.","A woman is jogging in a park.","A woman is feeding some birds.","A woman is painting a bench."],1,"reading a newspaper on a bench。"],
["窗邊擺著幾盆植物，窗戶開著。",["Some plants have been placed by a window.","A man is watering the plants.","The window is being cleaned.","Some flowers are being sold."],3,"沒有人在動作 → have been placed（已被擺放）。"],
["兩位同事一起看著電腦螢幕。",["Two colleagues are looking at a monitor.","Two colleagues are leaving the office.","One colleague is fixing a monitor.","Two colleagues are eating lunch."],1,"look at a monitor 看螢幕。"],
["一輛貨車停在倉庫前，有人正在卸貨。",["A truck is being unloaded.","A truck is being repaired.","A truck is parked in a garage.","A driver is washing a truck."],3,"be being unloaded 正在被卸貨（現在進行被動）。"]
];

/* ---------- 聽力 Part 3／4：對話與獨白 ---------- */
const P3 = [
[1,[["W","Hi, I'd like to return this coffee maker. It stopped working after two days."],["M","I'm sorry to hear that. Do you have your receipt?"],["W","Yes, here it is."],["M","Great. Would you like a refund or an exchange?"]],"Why is the woman at the store?",["To return a product","To buy a new phone","To apply for a job","To pick up an order"],"女子一開始就說 I'd like to return this coffee maker → 退貨。"],
[1,[["M","Excuse me, is this the train to Central Station?"],["W","No, this one goes to the airport. You need the train on Platform 4."],["M","Thanks. How often does it come?"],["W","Every ten minutes."]],"Where does the man want to go?",["Central Station","The airport","A hotel","A shopping mall"],"男子問 is this the train to Central Station? → 他要去中央車站。airport 是這班車的目的地，不是他的。"],
[1,[["N","Attention, shoppers. Our store will close in fifteen minutes. Please bring your items to the registers at the front. Don't forget that all winter coats are thirty percent off until Sunday."]],"What is on sale?",["Winter coats","Shoes","Electronics","Groceries"],"all winter coats are thirty percent off → 冬季外套打七折。"],
[1,[["M","Welcome to the Grand Hotel. How can I help you?"],["W","I have a reservation under the name Kim. I'll be staying for three nights."],["M","Let me check. Yes, a single room with an ocean view. Breakfast is served from seven to ten in the lobby restaurant."]],"How long will the woman stay?",["Three nights","One night","A week","Ten days"],"I'll be staying for three nights → 三晚。ten 是早餐時間的陷阱。"],
[2,[["W","Tom, the projector in Meeting Room B isn't working."],["M","Really? The clients arrive in thirty minutes."],["W","Should we move to Room C?"],["M","Good idea. I'll tell the receptionist."]],"What will the man probably do next?",["Talk to the receptionist","Repair the projector","Cancel the meeting","Call the clients"],"最後一句 I'll tell the receptionist → 去告訴櫃台。「接下來做什麼」題通常答案在最後。"],
[2,[["M","Hello, I'm calling about the sales assistant position I saw online."],["W","Thank you for calling. Could you send us your résumé by e-mail?"],["M","Sure. Who should I address it to?"],["W","Please send it to Ms. Rivera in Human Resources."]],"Who is Ms. Rivera?",["An employee in Human Resources","A sales assistant","A customer","The man's manager"],"Ms. Rivera in Human Resources → 人資部門的員工。"],
[2,[["N","Good morning, everyone. Before we begin today's tour of the factory, please put on the safety glasses in the box by the door. Also, please don't touch any of the machines. The tour will take about one hour."]],"What are listeners asked to do first?",["Put on safety glasses","Turn off their phones","Sign a form","Buy tickets"],"Before we begin... please put on the safety glasses → 先戴護目鏡。"],
[2,[["W","Did you hear that the company picnic was moved?"],["M","No, I thought it was this Saturday."],["W","It was, but the forecast says it will rain, so it's now next Saturday."],["M","Okay, I'll update the calendar."]],"Why was the picnic moved?",["Bad weather is expected","The park is closed","The manager is away","Not enough people signed up"],"the forecast says it will rain → 預報會下雨。"],
[2,[["N","Hi, this is Linda from Bright Dental Clinic calling for Mr. Chang. I'm calling to remind you of your appointment tomorrow at three P.M. If you need to reschedule, please call us at least twenty-four hours in advance."]],"Why is the speaker calling?",["To remind someone of an appointment","To cancel a delivery","To offer a job","To ask for payment"],"I'm calling to remind you of your appointment → 提醒預約。"],
[2,[["M","I'm thinking of ordering lunch for the team. Any ideas?"],["W","How about the new sandwich shop on Fifth Avenue? They deliver."],["M","Great. Can you find their menu online?"],["W","Sure, I'll send it to you."]],"What does the woman offer to do?",["Send a menu","Pick up the food","Pay for lunch","Call the team"],"I'll send it to you（it = the menu）→ 寄菜單。"],
[2,[["W","Are you going to the marketing workshop next week?"],["M","I'd like to, but I have to finish the budget report first."],["W","The workshop is recorded, so you can watch it later."],["M","Oh, that's good to know."]],"Why might the man miss the workshop?",["He has to finish a report","He is going on vacation","He is not invited","He has a doctor's appointment"],"I have to finish the budget report first → 要先完成報告。"],
[2,[["M","Excuse me, I ordered the vegetarian pasta, but this has chicken in it."],["W","Oh, I'm so sorry. I'll bring you the correct dish right away."],["M","Thank you."],["W","And your drinks will be free tonight."]],"What will the man receive for free?",["Drinks","Dessert","A pasta dish","A coupon"],"your drinks will be free tonight → 飲料免費。"],
[2,[["N","Attention passengers on Flight 208 to Seoul. The departure gate has been changed from Gate 15 to Gate 22. Boarding will begin in twenty minutes. We apologize for any inconvenience."]],"What has changed?",["The departure gate","The departure time","The destination","The flight number"],"The departure gate has been changed → 登機門改了。"],
[3,[["W","Mr. Hayes, the shipment of laptops won't arrive until Thursday."],["M","But we need them for the new employees starting on Wednesday."],["W","I could borrow a few from the IT department for now."],["M","That would help. Please do that."]],"What problem are the speakers discussing?",["A delivery is late","An employee is sick","A computer is broken","A meeting was canceled"],"won't arrive until Thursday，但週三就需要 → 貨晚到了。"],
[3,[["N","And now for the traffic report. Highway 9 is closed between exits 12 and 15 because of road construction. Drivers are advised to use Route 3 instead. Delays are expected until six P.M."]],"What are drivers advised to do?",["Take a different route","Leave work early","Use public transportation","Drive at night"],"Drivers are advised to use Route 3 instead → 改走別條路。"],
[3,[["N","Thanks for coming, everyone. I'm happy to announce that our online sales increased by twenty-five percent last quarter. To continue this growth, we're hiring two more web designers. If you know anyone qualified, please let me know."]],"What does the speaker ask listeners to do?",["Recommend qualified people","Work on weekends","Design a website","Increase their sales"],"If you know anyone qualified, please let me know → 推薦合適人選。"],
[3,[["W","Hi Raj, could you cover my shift on Friday? I have a family event."],["M","Friday... I'm free in the afternoon but not in the morning."],["W","My shift starts at one, so that works."],["M","Okay, no problem."]],"What does the woman ask the man to do?",["Work in her place on Friday","Attend a family event","Lend her his car","Meet her in the morning"],"cover my shift 代我的班 → 週五代班。"],
[3,[["N","Welcome to the City History Museum. Our guided tour begins on the second floor, where you'll see photographs from the 1900s. Photography is allowed, but please turn off your flash. The gift shop on the first floor closes at five."]],"What are visitors asked to do?",["Turn off their camera flash","Stay on the first floor","Buy a guidebook","Leave by five o'clock"],"please turn off your flash → 關閉閃光燈。five 是禮品店關門時間的陷阱。"]
];

/* ---------- 閱讀 Part 7 ---------- */
const READ = [
[1,"NOTICE\nThe elevator in Building A will be out of service on Saturday, May 10, from 8 A.M. to 2 P.M. for regular maintenance. Please use the stairs or the elevator in Building B. We apologize for the inconvenience.\n— Facilities Management","What will happen on May 10?",["An elevator will be unavailable","Building B will close","A new building will open","Staff will move offices"],"out of service 停止服務 = unavailable（無法使用）。這是換句話說的考法。"],
[1,"Sunrise Fitness — Grand Opening!\nJoin this month and get your first month free. Open 24 hours, with free parking and personal trainers available. Bring a friend and you'll both receive a free water bottle.","What is offered to people who join this month?",["A free month of membership","A free personal trainer","Free parking for a year","A discount on water"],"get your first month free → 第一個月免費。"],
[1,"MEMO\nStarting next Monday, employees must use their ID cards to enter the parking garage. Cards can be picked up at the security office on the first floor between 9 A.M. and 5 P.M. Employees without a card will need to park on the street.","Where can employees get their ID cards?",["At the security office","At the parking garage","At the front entrance","At the HR office"],"Cards can be picked up at the security office → 警衛室領取。"],
[1,"Riverside Library — Hours\nMon–Thu 9:00–20:00\nFri 9:00–17:00\nSat 10:00–16:00\nSun Closed\nNote: The library will be closed on Monday, July 4, for the national holiday.","When can a person visit the library on a Saturday?",["From 10:00 to 16:00","From 9:00 to 20:00","From 9:00 to 17:00","It is closed"],"Sat 10:00–16:00。"],
[1,"Ben (2:05): Has anyone seen the blue folder for the Henderson account?\nAlice (2:06): I think Carlos took it to the meeting room.\nCarlos (2:08): Yes, it's here. I'll bring it back after the meeting ends at 3.","Where is the folder now?",["In the meeting room","On Ben's desk","In Alice's office","At the Henderson company"],"Carlos 說 it's here，而他在會議室。"],
[1,"Weekend Special at Lakeview Rentals\nRent any bicycle for the whole day for only $15. Helmets are included free of charge. Children under 12 must be accompanied by an adult. Reservations are recommended.","What is included at no extra cost?",["Helmets","A guided tour","Lunch","A map"],"free of charge = at no extra cost（免費）。"],
[2,"To: All Staff\nFrom: Karen Liu\nSubject: Lunch Seminar\nOur monthly lunch seminar will be held this Thursday at 12:30 in Room 401. Dr. Mark Evans will talk about managing stress at work. Lunch will be provided, but please sign up by Wednesday so we can order enough food.","Why should staff sign up by Wednesday?",["So that enough food can be ordered","To reserve a parking space","To get a certificate","To meet Dr. Evans privately"],"so we can order enough food → 為了訂足夠的餐點。"],
[2,"Jason (9:15): I'm stuck in traffic. Can you start the client meeting without me?\nMia (9:17): Sure. Should I show them the new design first?\nJason (9:18): Yes, and tell them I'll be there by 10.","At 9:17, what does Mia agree to do?",["Start the meeting","Pick up Jason","Call the client","Change the design"],"Mia 回 Sure，是答應 Jason 的請求：先開始會議。這是 Part 7「意圖題」。"],
[2,"I stayed at the Harbor View Inn for three nights during a business trip. The room was clean and the staff were helpful, but the Wi-Fi was very slow, which made it hard to work. The breakfast buffet was excellent. I would stay again if they improve the Internet.","What did the reviewer complain about?",["The Internet connection","The breakfast","The staff","The cleanliness of the room"],"the Wi-Fi was very slow → 網路連線。"],
[2,"Dear Mr. Ortiz,\nThank you for interviewing with us last week. We were impressed with your experience, and we would like to offer you the position of Marketing Coordinator. Please review the attached contract and return a signed copy by June 15.\nGrace Kim, HR Manager","What is the purpose of the e-mail?",["To offer a job","To schedule an interview","To reject an application","To request a reference"],"we would like to offer you the position → 錄取通知。"],
[2,"Attention Tenants:\nThe water will be shut off on Tuesday from 10 A.M. to noon while plumbers replace pipes on the third floor. We recommend storing some water beforehand. Thank you for your patience.\n— Building Management","Why will the water be shut off?",["Pipes are being replaced","The building is being painted","There is a water shortage","A new tenant is moving in"],"while plumbers replace pipes → 水管更換。"],
[2,"The annual company awards dinner will take place on December 12 at the Plaza Hotel. Employees may bring one guest. Please reply to Ms. Ahmed by November 30 to confirm your attendance and let us know about any food allergies.","What are employees asked to do by November 30?",["Confirm their attendance","Buy a ticket","Nominate a coworker","Book a hotel room"],"reply... by November 30 to confirm your attendance → 確認出席。"],
[3,"Thank you for your order (#4582). Your items will ship within 2 business days. Please note that the desk lamp you ordered is currently out of stock and will be shipped separately next week. You will not be charged for it until it ships.","What is indicated about the desk lamp?",["It will arrive later than the other items","It has been discontinued","It was damaged","It costs more than expected"],"out of stock... shipped separately next week → 會比其他商品晚到。"],
[3,"Part-time Receptionist Wanted\nMapleton Medical Center is looking for a friendly receptionist to work Monday, Wednesday, and Friday mornings. Duties include answering phones, scheduling appointments, and greeting patients. Previous office experience is preferred but not required.","What is NOT mentioned as a duty?",["Ordering medical supplies","Answering phones","Scheduling appointments","Greeting patients"],"NOT 題要逐一刪去：接電話、排預約、接待病人都有提到，沒提到訂醫療用品。"],
[3,"Local bakery Golden Crust announced yesterday that it will open a second location on Pine Street next month. Owner Sofia Marino said the new shop will seat 40 customers and will also serve sandwiches and soups, which are not available at the original location.","What will the new location offer that the original one does not?",["Sandwiches and soups","Fresh bread","Online ordering","Cooking classes"],"sandwiches and soups, which are not available at the original location。"],
[3,"Return Policy\nItems may be returned within 30 days of purchase with the original receipt. Sale items can be exchanged but not refunded. Electronics must be returned in their original packaging.","What is true about sale items?",["They can only be exchanged","They can be returned after 30 days","They do not need a receipt","They must be in their original packaging"],"Sale items can be exchanged but not refunded → 特價品只能換貨。"],
[3,"Hi team,\nThe printer on the fourth floor is being replaced today. Until the new one is installed tomorrow, please use the printer on the third floor. If you need to print something confidential, please ask me for the key to the copy room.\n— Steve","Why might someone ask Steve for a key?",["To print confidential documents","To install a printer","To enter the fourth floor","To get a new computer"],"If you need to print something confidential, ask me for the key。confidential 機密的。"],
[3,"Dear Subscriber,\nDue to rising costs, the price of your monthly magazine subscription will increase from $8 to $10 beginning in September. Subscribers who renew for a full year before August 31 will keep the current price.","How can subscribers avoid the price increase?",["By renewing for a year before August 31","By canceling in September","By paying $10 now","By calling customer service"],"renew for a full year before August 31 will keep the current price。"]
];

/* ---------- 卡牌 ---------- */
/* t: v 單字(攻擊) g 文法(防禦) l 聽力(強力) r 閱讀(輔助)
   e: 效果；u: 升級後效果。dmg 傷害 hits 次數 blk 格擋 draw 抽牌 en 能量 heal 回血 weak 虛弱 vuln 易傷 focus 專注 thorns 反刺 */
const CARDS = {
  slash:   {n:"字詞斬", en:"Word Slash", t:"v", c:1, r:0, e:{dmg:6}, u:{dmg:9}},
  shield:  {n:"文法盾", en:"Syntax Shield", t:"g", c:1, r:0, e:{blk:5}, u:{blk:8}},
  echo:    {n:"聆聽爆擊", en:"Echo Burst", t:"l", c:2, r:0, e:{dmg:11,vuln:1}, u:{dmg:15,vuln:2}},
  skim:    {n:"速讀", en:"Skim", t:"r", c:0, r:0, e:{draw:2}, u:{draw:3}},
  sound:   {n:"聽音辨位", en:"Sound Check", t:"l", c:1, r:0, e:{dmg:5,blk:3}, u:{dmg:7,blk:5}},
  flurry:  {n:"詞彙連擊", en:"Vocab Flurry", t:"v", c:1, r:1, e:{dmg:4,hits:2}, u:{dmg:5,hits:2}},
  stress:  {n:"重音一擊", en:"Stress Strike", t:"v", c:2, r:1, e:{dmg:15}, u:{dmg:20}},
  root:    {n:"字根剖析", en:"Root Split", t:"v", c:1, r:1, e:{dmg:7,vuln:1}, u:{dmg:9,vuln:2}},
  synonym: {n:"同義詞刃", en:"Synonym Edge", t:"v", c:1, r:2, e:{dmg:5,comboX:2}, u:{dmg:7,comboX:2}},
  cram:    {n:"考前衝刺", en:"Cram Session", t:"v", c:0, r:1, e:{dmg:4,draw:1}, u:{dmg:6,draw:1}},
  wall:    {n:"時態屏障", en:"Tense Wall", t:"g", c:2, r:1, e:{blk:13}, u:{blk:18}},
  parry:   {n:"介系詞格擋", en:"Preposition Parry", t:"g", c:1, r:1, e:{blk:5,dmg:5}, u:{blk:7,dmg:7}},
  agree:   {n:"主詞一致", en:"Agreement", t:"g", c:1, r:1, e:{blk:5,draw:1}, u:{blk:7,draw:1}},
  reflex:  {n:"反身代詞", en:"Reflexive Guard", t:"g", c:1, r:2, e:{blk:6,thorns:3}, u:{blk:8,thorns:5}},
  clause:  {n:"子句堡壘", en:"Clause Fortress", t:"g", c:2, r:2, e:{blk:9,weak:2}, u:{blk:12,weak:2}},
  insight: {n:"對話洞察", en:"Dialogue Insight", t:"l", c:1, r:1, e:{weak:2,draw:1}, u:{weak:3,draw:2}},
  wave:    {n:"廣播衝擊", en:"Broadcast Wave", t:"l", c:2, r:1, e:{dmg:9,blk:9}, u:{dmg:12,blk:12}},
  resonate:{n:"回聲共鳴", en:"Resonance", t:"l", c:1, r:2, e:{dmg:8,en:1}, u:{dmg:11,en:1}},
  deep:    {n:"專注聆聽", en:"Deep Listening", t:"l", c:1, r:2, e:{focus:2,power:1}, u:{focus:3,power:1}},
  close:   {n:"精讀", en:"Close Reading", t:"r", c:1, r:1, e:{draw:3}, u:{draw:4}},
  coffee:  {n:"咖啡時間", en:"Coffee Break", t:"r", c:1, r:1, e:{heal:7,exhaust:1}, u:{heal:10,exhaust:1}},
  scan:    {n:"關鍵字掃描", en:"Keyword Scan", t:"r", c:0, r:1, e:{en:1,exhaust:1}, u:{en:2,exhaust:1}},
  notes:   {n:"摘要筆記", en:"Summary Notes", t:"r", c:1, r:1, e:{blk:4,draw:2}, u:{blk:6,draw:2}},
  synth:   {n:"資訊整合", en:"Synthesis", t:"r", c:1, r:2, e:{focus:1,draw:1,power:1}, u:{focus:2,draw:1,power:1}},
  /* ---- 流派卡（v10 新增）：連擊、消耗、能力、聽力、格擋 ---- */
  momentum:{n:"語感爆發", en:"Momentum", t:"v", c:1, r:1, arch:"連擊", e:{dmg:4,comboDmg:2}, u:{dmg:6,comboDmg:3}},
  chain:   {n:"連珠妙語", en:"Chain Phrase", t:"v", c:2, r:2, arch:"連擊", e:{dmg:3,hits:3,comboDmg:1}, u:{dmg:4,hits:3,comboDmg:1}},
  steady:  {n:"穩定輸出", en:"Steady Form", t:"g", c:1, r:1, arch:"連擊", e:{blk:4,comboBlk:2}, u:{blk:5,comboBlk:3}},
  flow:    {n:"心流狀態", en:"Flow State", t:"r", c:1, r:2, arch:"連擊", e:{guard:1,power:1}, u:{guard:1,focus:1,power:1}},
  paraph:  {n:"換句話說", en:"Paraphrase", t:"v", c:1, r:1, arch:"連擊", e:{dmg:6,comboDraw:1}, u:{dmg:8,comboDraw:1}},
  purge:   {n:"清空桌面", en:"Clear the Desk", t:"v", c:1, r:2, arch:"消耗", e:{exAll:6,exhaust:1}, u:{exAll:8,exhaust:1}},
  memo:    {n:"便條速記", en:"Quick Memo", t:"r", c:0, r:1, arch:"消耗", e:{draw:2,exhaust:1}, u:{draw:3,exhaust:1}},
  recycle: {n:"資源回收", en:"Recycle", t:"g", c:1, r:2, arch:"消耗", e:{recycle:3,power:1}, u:{recycle:5,power:1}},
  allin:   {n:"孤注一擲", en:"All In", t:"v", c:2, r:1, arch:"消耗", e:{dmg:20,exhaust:1}, u:{dmg:27,exhaust:1}},
  breath:  {n:"深呼吸", en:"Deep Breath", t:"r", c:0, r:1, arch:"消耗", e:{heal:3,en:1,exhaust:1}, u:{heal:5,en:1,exhaust:1}},
  routine: {n:"晨間例行", en:"Morning Routine", t:"g", c:1, r:1, arch:"能力", e:{mblk:3,power:1}, u:{mblk:5,power:1}},
  preview: {n:"預習", en:"Preview", t:"r", c:1, r:2, arch:"能力", e:{xdraw:1,power:1}, u:{xdraw:1,blk:5,power:1}},
  lexicon: {n:"詞海", en:"Lexicon", t:"v", c:1, r:1, arch:"能力", e:{vboost:3,power:1}, u:{vboost:4,power:1}},
  replay:  {n:"重播鍵", en:"Replay", t:"l", c:1, r:1, arch:"聽力", e:{dmg:4,lcount:3}, u:{dmg:6,lcount:4}},
  eartrain:{n:"耳力訓練", en:"Ear Training", t:"l", c:1, r:2, arch:"聽力", e:{lboost:3,power:1}, u:{lboost:5,power:1}},
  shadow:  {n:"跟讀", en:"Shadowing", t:"l", c:1, r:1, arch:"聽力", e:{dmg:7,weak:1}, u:{dmg:9,weak:2}},
  rebut:   {n:"反駁", en:"Rebuttal", t:"g", c:1, r:1, arch:"格擋", e:{blkDmg:1}, u:{blk:4,blkDmg:1}},
  layers:  {n:"層層把關", en:"Double Check", t:"g", c:2, r:2, arch:"格擋", e:{dblBlk:1,exhaust:1}, u:{blk:5,dblBlk:1,exhaust:1}},
  recap:   {n:"重點回顧", en:"Recap", t:"g", c:1, r:1, arch:"格擋", e:{blk:7,nextEn:1}, u:{blk:9,nextEn:1}},
  outline: {n:"列大綱", en:"Outline", t:"r", c:1, r:1, e:{draw:1,en:1}, u:{draw:2,en:1}},
  critique:{n:"挑語病", en:"Critique", t:"r", c:1, r:2, e:{vuln:2,weak:2,exhaust:1}, u:{vuln:3,weak:3,exhaust:1}},
  citation:{n:"引經據典", en:"Citation", t:"r", c:2, r:2, e:{dmg:10,draw:2}, u:{dmg:14,draw:2}}
};
const STARTER = ["slash","slash","slash","shield","shield","shield","sound","sound","echo","skim"];

/* ---------- 道具 ---------- */
const RELICS = {
  espresso:{n:"濃縮咖啡", d:"每場戰鬥第一回合多 1 點能量。"},
  badge:{n:"員工識別證", d:"每場戰鬥開始時獲得 6 點格擋。"},
  dict:{n:"電子字典", d:"單字卡傷害 +2。"},
  phones:{n:"降噪耳機", d:"聽力卡效果 +25%。"},
  sticky:{n:"便利貼", d:"答錯時卡牌仍保留 70% 效果（原本 40%）。"},
  redpen:{n:"紅筆", d:"文法卡格擋 +2。"},
  watch:{n:"碼錶", d:"快答時間多 4 秒。"},
  pen:{n:"幸運鋼筆", d:"每場戰鬥勝利多得 15 金幣。"},
  pillow:{n:"午睡枕", d:"在休息室回復的生命增加為 45%。"},
  notebook:{n:"單字筆記本", d:"連續答對每滿 4 題，抽 1 張牌。"},
  lamp:{n:"檯燈", d:"閱讀卡額外抽 1 張牌。"},
  mug:{n:"保溫杯", d:"最大生命 +10。"},
  bookmark:{n:"書籤", d:"每場戰鬥第一回合多抽 2 張牌。"},
  highlighter:{n:"螢光筆", d:"每場戰鬥第一次連擊達到 3 時，能量 +1。"},
  cardcase:{n:"名片夾", d:"每場戰鬥開始時專注 +1（攻擊傷害 +1）。"},
  minutes:{n:"會議記錄本", d:"每回合第一次答對時，獲得 3 格擋。"},
  flashcard:{n:"雙語字卡", d:"每場戰鬥第一次答錯時，連擊不會中斷。"},
  planner:{n:"行事曆", d:"戰鬥獎勵多一張卡可以選。"},
  chair:{n:"人體工學椅", d:"在休息室小睡時，最大生命 +4。"},
  piggy:{n:"存錢筒", d:"每進入新的一章，獲得 60 金幣。"}
};

/* ---------- 藥劑（不用答題，直接生效） ---------- */
const POTIONS = {
  energy:{n:"能量飲料", d:"本回合能量 +2。", c:"#ff7a3d"},
  tea:{n:"烏龍濃茶", d:"回復 12 生命。戰鬥外也能喝。", c:"#4fd6b8"},
  mint:{n:"提神薄荷", d:"抽 3 張牌。", c:"#9fc3d8"},
  ink:{n:"紅筆墨水", d:"敵人易傷 2、虛弱 2。", c:"#b3262f"},
  iron:{n:"鋼鐵意志", d:"獲得 12 格擋。", c:"#7a8fa8"},
  spirit:{n:"截稿烈酒", d:"對敵人造成 18 傷害。", c:"#d9b56a"}
};

/* ---------- 敵人 ---------- */
/* moves: a 攻擊 x 次數 b 格擋 s 力量 w 對玩家虛弱 v 對玩家易傷 h 回血 */
const ENEMIES = {
  sticky:{n:"便利貼史萊姆", hp:24, art:"sticky", moves:[{a:6},{a:4,b:5},{s:2,b:3,l:"越貼越緊"}]},
  jam:{n:"卡紙怪", hp:30, art:"jam", moves:[{a:8},{w:2,a:3,l:"噴墨"},{a:4,x:2}]},
  inbox:{n:"未讀信件群", hp:26, art:"inbox", moves:[{a:3,x:3},{a:9},{b:8,s:1,l:"不停湧入"}]},
  wraith:{n:"加班幽靈", hp:34, art:"wraith", moves:[{a:10},{a:6,h:6,l:"吸走精神"},{v:2,a:4,l:"疲勞轟炸"}]},
  clock:{n:"會議鐘擺魔", hp:64, art:"clock", elite:1, moves:[{a:14},{a:4,x:3},{s:3,b:8,l:"會議延長"}]},
  golem:{n:"預算魔像", hp:74, art:"golem", elite:1, moves:[{b:14,a:6},{a:19},{w:2,v:2,l:"刪減預算"}]},
  boss:{n:"截止日君王", hp:170, art:"boss", boss:1, moves:[{s:2,b:10,l:"倒數計時"},{a:18},{a:5,x:4},{w:2,v:2,l:"催稿"},{a:12,b:12}]},
  shredder:{n:"碎紙機獸", hp:32, art:"shredder", moves:[{a:7,x:2},{b:6,a:5},{v:2,a:6,l:"絞碎"}]},
  phone:{n:"響不停電話", hp:28, art:"phone", moves:[{a:4,x:3},{w:1,a:7,l:"奪命連環 call"},{s:2,b:5,l:"未接來電"}]},
  projector:{n:"簡報投影魔", hp:38, art:"projector", moves:[{a:11},{w:2,v:1,l:"刺眼強光"},{a:6,b:8}]},
  stamp:{n:"印章審核官", hp:80, art:"stamp", elite:1, moves:[{a:12,b:6},{v:2,a:8,l:"駁回"},{s:3,a:5,x:2,l:"層層蓋章"}]},
  colossus:{n:"預算巨像", hp:110, art:"golem", boss:1, big:1, moves:[{b:16,a:6},{a:16},{s:2,b:8,l:"追加預算"},{a:5,x:3}]},
  chair:{n:"無盡會議之主", hp:140, art:"clock", boss:1, big:1, moves:[{a:8,x:2},{w:2,v:1,a:6,l:"議程延長"},{s:3,b:12,l:"臨時動議"},{a:22}]}
};
/* 三章：每章的一般敵人、菁英與頭目 */
const ACTS=[
  {n:"文件迷宮", normals:["sticky","jam","inbox","shredder"], elites:["clock","stamp"], boss:"colossus"},
  {n:"會議樓層", normals:["wraith","phone","projector","inbox"], elites:["golem","stamp"], boss:"chair"},
  {n:"頂樓", normals:["jam","wraith","shredder","projector","phone"], elites:["clock","golem","stamp"], boss:"boss"}
];
const NORMALS=ACTS[0].normals, ELITES=ACTS[0].elites;

/* 建立題庫：統一格式 {id,k,lv,...} */
const Q = [];
VOCAB.forEach((x,i)=>Q.push({id:"v"+i,k:"v",lv:x[0],q:x[1],o:x[2],e:x[3]}));
WORDS.forEach((x,i)=>Q.push({id:"m"+i,k:"m",lv:x[2],w:x[0],mean:x[1],ex:x[3]}));
GRAMMAR.forEach((x,i)=>Q.push({id:"g"+i,k:"g",lv:x[0],q:x[1],o:x[2],e:x[3]}));
P2.forEach((x,i)=>Q.push({id:"p2_"+i,k:"p2",lv:x[0],s:x[1],o:x[2],e:x[3]}));
P1.forEach((x,i)=>Q.push({id:"p1_"+i,k:"p1",lv:x[2],scene:x[0],o:x[1],e:x[3]}));
P3.forEach((x,i)=>Q.push({id:"p3_"+i,k:"p3",lv:x[0],d:x[1],q:x[2],o:x[3],e:x[4]}));
READ.forEach((x,i)=>Q.push({id:"r"+i,k:"r",lv:x[0],p:x[1],q:x[2],o:x[3],e:x[4]}));

return {Q, WORDS, CARDS, STARTER, RELICS, POTIONS, ENEMIES, NORMALS, ELITES, ACTS};
})();
/* 高階題庫擴充：data4.js～data7.js 用 LS_ADD 加入 700 分以上與母語程度題目 */
window.LS_ADD = (lv, o, tag = "") => {
  const D = window.LS_DATA, Q = D.Q, P = (k, i) => k + lv + tag + "_" + i;
  (o.VOCAB || []).forEach((x, i) => Q.push({id:P("v", i), k:"v", lv, q:x[0], o:x[1], e:x[2]}));
  (o.WORDS || []).forEach((x, i) => { D.WORDS.push([x[0], x[1], lv, x[2]]); Q.push({id:P("m", i), k:"m", lv, w:x[0], mean:x[1], ex:x[2]}); });
  (o.GRAMMAR || []).forEach((x, i) => Q.push({id:P("g", i), k:"g", lv, q:x[0], o:x[1], e:x[2]}));
  (o.P2 || []).forEach((x, i) => Q.push({id:P("p2_", i), k:"p2", lv, s:x[0], o:x[1], e:x[2]}));
  (o.P1 || []).forEach((x, i) => Q.push({id:P("p1_", i), k:"p1", lv, scene:x[0], o:x[1], e:x[2]}));
  (o.P3 || []).forEach((x, i) => Q.push({id:P("p3_", i), k:"p3", lv, d:x[0], q:x[1], o:x[2], e:x[3]}));
  (o.READ || []).forEach((x, i) => Q.push({id:P("r", i), k:"r", lv, p:x[0], q:x[1], o:x[2], e:x[3]}));
};
