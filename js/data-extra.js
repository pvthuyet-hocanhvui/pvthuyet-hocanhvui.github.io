/* Dữ liệu tiếng Anh bổ sung: thêm chủ đề, từ vựng và hội thoại cho các cấp độ */
// Từ: [tiếng Anh, nghĩa, câu ví dụ, nghĩa câu ví dụ, emoji]
// Hội thoại: [người nói "A"|"B", tiếng Anh, tiếng Việt]
(function () {
const add = (id, topics, dialogues) => {
  const lv = DATA.levels.find((l) => l.id === id);
  if (!lv) return;
  for (const t of topics || []) if (!lv.topics.some((x) => x.id === t.id)) lv.topics.push(t);
  lv.dialogues.push(...(dialogues || []));
};

/* ===== Bé lớp 1 ===== */
add("kid1", [
  { id: "transport", name: "Phương tiện", icon: "🚗", words: [
    ["taxi", "xe taxi", "The taxi is yellow.", "Chiếc taxi màu vàng.", "🚕"],
    ["bus", "xe buýt", "I go to school by bus.", "Con đi học bằng xe buýt.", "🚌"],
    ["bike", "xe đạp", "I ride my bike.", "Con đạp xe đạp của con.", "🚲"],
    ["boat", "con thuyền", "The boat is on the river.", "Con thuyền ở trên sông.", "⛵"],
    ["helicopter", "máy bay trực thăng", "The helicopter is loud.", "Máy bay trực thăng rất ồn.", "🚁"],
    ["plane", "máy bay", "The plane can fly.", "Máy bay biết bay.", "✈️"],
    ["truck", "xe tải", "The truck is big.", "Chiếc xe tải to.", "🚚"],
    ["motorbike", "xe máy", "My dad has a motorbike.", "Bố con có một chiếc xe máy.", "🏍️"]
  ]},
  { id: "park", name: "Công viên", icon: "🌳", words: [
    ["tree", "cái cây", "The tree is tall.", "Cái cây cao.", "🌳"],
    ["flower", "bông hoa", "I see a flower.", "Con thấy một bông hoa.", "🌼"],
    ["swing", "cái xích đu", "I like the swing.", "Con thích cái xích đu.", "🛝"],
    ["squirrel", "con sóc", "The squirrel is in the tree.", "Con sóc ở trên cây.", "🐿️"],
    ["pond", "cái ao", "The ducks are in the pond.", "Những chú vịt ở trong ao.", "🏞️"],
    ["bench", "ghế đá", "Sit on the bench.", "Hãy ngồi trên ghế đá.", "🪑"],
    ["grass", "cỏ", "The grass is green.", "Cỏ màu xanh lá.", "🌱"],
    ["butterfly", "con bướm", "The butterfly is pretty.", "Con bướm thật đẹp.", "🦋"]
  ]}
], [
  { title: "Đi công viên", icon: "🌳", lines: [
    ["A", "Let's go to the park!", "Mình đi công viên nhé!"],
    ["B", "Yes! I want to fly a kite.", "Được! Mình muốn thả diều."],
    ["A", "Look at the butterfly.", "Nhìn con bướm kìa."],
    ["B", "It is so pretty!", "Nó đẹp quá!"],
    ["A", "Do you like the swing?", "Bạn có thích xích đu không?"],
    ["B", "Yes, I do.", "Có, mình thích."]
  ]}
]);

/* ===== Bé lớp 2 ===== */
add("kid2", [
  { id: "g2-transport", name: "Phương tiện", icon: "🚌", words: [
    ["taxi", "xe taxi", "We take a taxi to the airport.", "Chúng con đi taxi ra sân bay.", "🚕"],
    ["helicopter", "máy bay trực thăng", "The helicopter is loud.", "Máy bay trực thăng rất ồn.", "🚁"],
    ["ship", "tàu thủy", "The ship is on the sea.", "Con tàu ở trên biển.", "🚢"],
    ["scooter", "xe trượt", "I ride my scooter in the park.", "Con trượt xe ở công viên.", "🛴"],
    ["ambulance", "xe cứu thương", "The ambulance is fast.", "Xe cứu thương chạy nhanh.", "🚑"],
    ["fire truck", "xe cứu hỏa", "The fire truck is red.", "Xe cứu hỏa màu đỏ.", "🚒"],
    ["road", "con đường", "The road is wide.", "Con đường rộng.", "🛣️"],
    ["bridge", "cây cầu", "We cross the bridge.", "Chúng con đi qua cây cầu.", "🌉"]
  ]},
  { id: "g2-jobs", name: "Nghề nghiệp", icon: "👩‍⚕️", words: [
    ["doctor", "bác sĩ", "My aunt is a doctor.", "Dì con là bác sĩ.", "👩‍⚕️"],
    ["teacher", "giáo viên", "Our teacher is kind.", "Cô giáo của chúng con hiền.", "👩‍🏫"],
    ["farmer", "nông dân", "The farmer grows rice.", "Bác nông dân trồng lúa.", "🧑‍🌾"],
    ["cook", "đầu bếp", "The cook makes soup.", "Đầu bếp nấu canh.", "🧑‍🍳"],
    ["driver", "tài xế", "The driver is careful.", "Bác tài xế rất cẩn thận.", "🧑‍✈️"],
    ["singer", "ca sĩ", "She is a good singer.", "Cô ấy hát rất hay.", "🎤"],
    ["police officer", "cảnh sát", "The police officer helps us.", "Chú cảnh sát giúp chúng con.", "👮"],
    ["firefighter", "lính cứu hỏa", "The firefighter is brave.", "Chú lính cứu hỏa rất dũng cảm.", "🧑‍🚒"]
  ]}
], [
  { title: "Bố mẹ làm nghề gì?", icon: "👨‍👩‍👧", lines: [
    ["A", "What does your dad do?", "Bố bạn làm nghề gì?"],
    ["B", "He is a driver.", "Bố mình là tài xế."],
    ["A", "And your mom?", "Còn mẹ bạn?"],
    ["B", "She is a doctor.", "Mẹ mình là bác sĩ."],
    ["A", "That is great!", "Tuyệt quá!"],
    ["B", "I want to be a teacher.", "Mình muốn làm giáo viên."]
  ]}
]);

/* ===== Bé lớp 3 ===== */
add("kid3", [
  { id: "transport", name: "Phương tiện", icon: "🚌", words: [
    ["taxi", "xe taxi", "We take a taxi to the airport.", "Chúng con đi taxi ra sân bay.", "🚕"],
    ["helicopter", "máy bay trực thăng", "The helicopter flies over the city.", "Máy bay trực thăng bay trên thành phố.", "🚁"],
    ["ship", "tàu thủy", "The ship is on the sea.", "Con tàu đang ở trên biển.", "🚢"],
    ["scooter", "xe trượt", "I ride my scooter after school.", "Con trượt xe sau giờ học.", "🛴"],
    ["ambulance", "xe cứu thương", "The ambulance goes to the hospital.", "Xe cứu thương đi tới bệnh viện.", "🚑"],
    ["bridge", "cây cầu", "The bridge is very long.", "Cây cầu rất dài.", "🌉"],
    ["road", "con đường", "Look left and right on the road.", "Hãy nhìn trái và phải trên đường.", "🛣️"],
    ["traffic light", "đèn giao thông", "Stop at the red traffic light.", "Hãy dừng lại ở đèn giao thông đỏ.", "🚦"]
  ]},
  { id: "jobs", name: "Nghề nghiệp", icon: "👩‍⚕️", words: [
    ["dentist", "nha sĩ", "The dentist checks my teeth.", "Nha sĩ kiểm tra răng của con.", "🦷"],
    ["cook", "đầu bếp", "The cook makes delicious soup.", "Đầu bếp nấu món canh ngon.", "🧑‍🍳"],
    ["artist", "họa sĩ", "The artist paints a picture.", "Họa sĩ vẽ một bức tranh.", "🧑‍🎨"],
    ["postman", "người đưa thư", "The postman brings a letter.", "Bác đưa thư mang đến một lá thư.", "📮"],
    ["singer", "ca sĩ", "She wants to be a singer.", "Cô ấy muốn trở thành ca sĩ.", "🎤"],
    ["policeman", "chú cảnh sát", "The policeman helps the children.", "Chú cảnh sát giúp các em nhỏ.", "👮"],
    ["firefighter", "lính cứu hỏa", "The firefighter is very brave.", "Chú lính cứu hỏa rất dũng cảm.", "🧑‍🚒"],
    ["pilot", "phi công", "My uncle is a pilot.", "Chú con là phi công.", "👨‍✈️"]
  ]}
], [
  { title: "Em muốn làm nghề gì?", icon: "🌟", lines: [
    ["A", "What do you want to be?", "Bạn muốn làm nghề gì?"],
    ["B", "I want to be a pilot.", "Mình muốn làm phi công."],
    ["A", "Why do you like it?", "Vì sao bạn thích nghề đó?"],
    ["B", "Because I like planes.", "Vì mình thích máy bay."],
    ["A", "That sounds great!", "Nghe tuyệt quá!"],
    ["B", "What about you?", "Còn bạn thì sao?"]
  ]}
]);

/* ===== Bé lớp 4 ===== */
add("kid4", [
  { id: "g4_transport", name: "Giao thông", icon: "🚦", words: [
    ["traffic", "giao thông", "There is a lot of traffic at five o'clock.", "Lúc 5 giờ có rất nhiều xe cộ.", "🚗"],
    ["crossing", "chỗ qua đường", "Cross the road at the zebra crossing.", "Hãy qua đường ở vạch kẻ đường.", "🚸"],
    ["helmet", "mũ bảo hiểm", "Always wear a helmet.", "Luôn luôn đội mũ bảo hiểm.", "⛑️"],
    ["seat belt", "dây an toàn", "Fasten your seat belt.", "Hãy thắt dây an toàn.", "🚘"],
    ["subway", "tàu điện ngầm", "She goes to work by subway.", "Cô ấy đi làm bằng tàu điện ngầm.", "🚇"],
    ["airport", "sân bay", "The airport is far from my house.", "Sân bay cách xa nhà mình.", "🛫"],
    ["pavement", "vỉa hè", "Walk on the pavement.", "Hãy đi trên vỉa hè.", "🚶"],
    ["corner", "góc đường", "Turn left at the corner.", "Rẽ trái ở góc đường.", "↰"]
  ]},
  { id: "g4_health", name: "Sức khỏe", icon: "🩺", words: [
    ["headache", "đau đầu", "I have a headache.", "Mình bị đau đầu.", "🤕"],
    ["toothache", "đau răng", "He has a toothache.", "Bạn ấy bị đau răng.", "🦷"],
    ["fever", "sốt", "She has a fever.", "Bạn ấy bị sốt.", "🌡️"],
    ["cough", "ho", "I have a bad cough.", "Mình ho nhiều.", "😷"],
    ["medicine", "thuốc", "Take this medicine twice a day.", "Hãy uống thuốc này hai lần một ngày.", "💊"],
    ["healthy", "khỏe mạnh", "Fruit is healthy food.", "Trái cây là thức ăn tốt cho sức khỏe.", "🥗"],
    ["rest", "nghỉ ngơi", "You should rest at home.", "Bạn nên nghỉ ngơi ở nhà.", "🛌"],
    ["dentist", "nha sĩ", "I go to the dentist.", "Mình đi khám nha sĩ.", "🦷"]
  ]}
], [
  { title: "Khi bị ốm", icon: "🤒", lines: [
    ["A", "What's the matter with you?", "Bạn bị làm sao vậy?"],
    ["B", "I have a headache and a fever.", "Mình bị đau đầu và sốt."],
    ["A", "You should see a doctor.", "Bạn nên đi khám bác sĩ."],
    ["B", "Yes, I will go this afternoon.", "Ừ, chiều nay mình sẽ đi."],
    ["A", "Take some medicine and rest.", "Hãy uống thuốc và nghỉ ngơi."],
    ["B", "Thank you for your advice.", "Cảm ơn lời khuyên của bạn."]
  ]}
]);

/* ===== Bé lớp 5 ===== */
add("kid5", [
  { id: "g5-transport", name: "Đi lại và du lịch", icon: "🧳", words: [
    ["luggage", "hành lý", "Her luggage is very heavy.", "Hành lý của cô ấy rất nặng.", "🧳"],
    ["passport", "hộ chiếu", "Don't forget your passport.", "Đừng quên hộ chiếu của bạn.", "🛂"],
    ["ticket", "vé", "I bought two train tickets.", "Mình đã mua hai vé tàu.", "🎫"],
    ["platform", "sân ga", "The train leaves from platform two.", "Tàu rời từ sân ga số hai.", "🚉"],
    ["journey", "chuyến đi", "The journey took three hours.", "Chuyến đi mất ba giờ.", "🧭"],
    ["destination", "điểm đến", "Our destination is Da Nang.", "Điểm đến của chúng mình là Đà Nẵng.", "📍"],
    ["delay", "chậm trễ", "The flight had a delay.", "Chuyến bay bị chậm.", "⏳"],
    ["map", "bản đồ", "I use a map to find the hotel.", "Mình dùng bản đồ để tìm khách sạn.", "🗺️"],
  ]},
  { id: "g5-environment", name: "Môi trường", icon: "🌍", words: [
    ["recycle", "tái chế", "We recycle paper and bottles.", "Chúng mình tái chế giấy và chai lọ.", "♻️"],
    ["rubbish", "rác", "Put the rubbish in the bin.", "Hãy bỏ rác vào thùng.", "🗑️"],
    ["pollution", "ô nhiễm", "Pollution is bad for our health.", "Ô nhiễm có hại cho sức khỏe.", "🏭"],
    ["clean", "sạch sẽ", "We should keep the beach clean.", "Chúng ta nên giữ bãi biển sạch.", "🧹"],
    ["save", "tiết kiệm", "We should save water and electricity.", "Chúng ta nên tiết kiệm nước và điện.", "💧"],
    ["plant", "trồng cây", "We plant trees at school.", "Chúng mình trồng cây ở trường.", "🌱"],
    ["protect", "bảo vệ", "We must protect the Earth.", "Chúng ta phải bảo vệ Trái Đất.", "🌎"],
    ["litter", "xả rác", "Do not litter in the park.", "Đừng xả rác trong công viên.", "🚯"]
  ]}
], [
  { title: "Giữ gìn môi trường", icon: "🌍", lines: [
    ["A", "What can we do to protect the environment?", "Chúng ta có thể làm gì để bảo vệ môi trường?"],
    ["B", "We can recycle paper and plastic bottles.", "Chúng ta có thể tái chế giấy và chai nhựa."],
    ["A", "We should not litter in the park.", "Chúng ta không nên xả rác ở công viên."],
    ["B", "And we should save water.", "Và chúng ta nên tiết kiệm nước."],
    ["A", "Let's plant more trees at school.", "Hãy trồng thêm cây ở trường nhé."],
    ["B", "Great idea! I will help you.", "Ý hay đấy! Mình sẽ giúp bạn."]
  ]}
]);

/* ===== A1 ===== */
add("a1", [
  { id: "food-drink", name: "Ăn uống", icon: "🍜", words: [
    ["menu", "thực đơn", "Can I see the menu, please?", "Cho tôi xem thực đơn được không?"],
    ["order", "gọi món", "We would like to order now.", "Chúng tôi muốn gọi món bây giờ."],
    ["delicious", "ngon", "The soup is delicious.", "Món canh rất ngon."],
    ["bill", "hóa đơn thanh toán", "Can we have the bill, please?", "Cho chúng tôi xin hóa đơn."],
    ["vegetable", "rau củ", "I eat vegetables every day.", "Tôi ăn rau mỗi ngày."],
    ["spicy", "cay", "This dish is too spicy for me.", "Món này cay quá đối với tôi."],
    ["thirsty", "khát nước", "I am thirsty. Can I have some water?", "Tôi khát. Cho tôi xin ít nước nhé?"],
    ["snack", "đồ ăn vặt", "I have a snack at four o'clock.", "Tôi ăn vặt lúc 4 giờ."]
  ]},
  { id: "home-life", name: "Nhà cửa", icon: "🏠", words: [
    ["apartment", "căn hộ", "We live in a small apartment.", "Chúng tôi sống trong một căn hộ nhỏ."],
    ["bedroom", "phòng ngủ", "My bedroom is on the second floor.", "Phòng ngủ của tôi ở tầng hai."],
    ["kitchen", "nhà bếp", "She is cooking in the kitchen.", "Cô ấy đang nấu ăn trong bếp."],
    ["furniture", "đồ nội thất", "The furniture is new.", "Đồ nội thất còn mới."],
    ["neighbor", "hàng xóm", "My neighbor is very friendly.", "Hàng xóm của tôi rất thân thiện."],
    ["rent", "thuê", "I rent a room near my office.", "Tôi thuê một phòng gần văn phòng."],
    ["clean", "dọn dẹp", "I clean the house on Sunday.", "Tôi dọn nhà vào Chủ nhật."],
    ["lamp", "đèn bàn", "Please turn on the lamp.", "Làm ơn bật đèn bàn lên."]
  ]},
  { id: "jobs-a1", name: "Nghề nghiệp", icon: "💼", words: [
    ["engineer", "kỹ sư", "My brother is an engineer.", "Anh trai tôi là kỹ sư."],
    ["nurse", "y tá", "She works as a nurse.", "Cô ấy làm y tá."],
    ["waiter", "phục vụ bàn", "The waiter is very polite.", "Người phục vụ rất lịch sự."],
    ["driver", "tài xế", "He is a taxi driver.", "Anh ấy là tài xế taxi."],
    ["salesperson", "nhân viên bán hàng", "She is a salesperson in a shop.", "Cô ấy là nhân viên bán hàng ở một cửa hàng."],
    ["student", "học sinh, sinh viên", "I am a university student.", "Tôi là sinh viên đại học."],
    ["company", "công ty", "He works for a big company.", "Anh ấy làm cho một công ty lớn."],
    ["job", "công việc", "What is your job?", "Công việc của bạn là gì?"]
  ]},
  { id: "family-friends", name: "Gia đình và bạn bè", icon: "👨‍👩‍👧", words: [
    ["husband", "chồng", "Her husband is a doctor.", "Chồng cô ấy là bác sĩ."],
    ["wife", "vợ", "His wife teaches English.", "Vợ anh ấy dạy tiếng Anh."],
    ["cousin", "anh chị em họ", "My cousin lives in Hue.", "Anh họ của tôi sống ở Huế."],
    ["parents", "bố mẹ", "I live with my parents.", "Tôi sống cùng bố mẹ."],
    ["married", "đã kết hôn", "My sister is married.", "Chị gái tôi đã kết hôn."],
    ["roommate", "bạn cùng phòng", "My roommate is from Japan.", "Bạn cùng phòng của tôi đến từ Nhật Bản."],
    ["visit", "thăm", "I visit my grandmother every weekend.", "Tôi thăm bà vào mỗi cuối tuần."],
    ["birthday", "sinh nhật", "Today is my friend's birthday.", "Hôm nay là sinh nhật của bạn tôi."]
  ]},
  { id: "weather-season", name: "Thời tiết", icon: "⛅", words: [
    ["temperature", "nhiệt độ", "The temperature is thirty degrees.", "Nhiệt độ là ba mươi độ."],
    ["forecast", "dự báo", "The forecast says it will rain.", "Dự báo nói trời sẽ mưa."],
    ["umbrella", "cái ô", "Take an umbrella with you.", "Hãy mang theo ô nhé."],
    ["season", "mùa", "Summer is my favorite season.", "Mùa hè là mùa tôi thích nhất."],
    ["humid", "ẩm ướt", "It is hot and humid today.", "Hôm nay trời nóng và ẩm."],
    ["freezing", "lạnh cóng", "It is freezing outside.", "Ngoài trời lạnh cóng."],
    ["fog", "sương mù", "There is thick fog this morning.", "Sáng nay có sương mù dày đặc."],
    ["lightning", "tia chớp", "I am afraid of lightning.", "Tôi sợ tia chớp."]
  ]}
], [
  { title: "Gọi món ở nhà hàng", icon: "🍜", lines: [
    ["A", "Are you ready to order?", "Quý khách đã sẵn sàng gọi món chưa?"],
    ["B", "Yes. I'd like the chicken soup.", "Rồi. Tôi muốn món canh gà."],
    ["A", "Would you like something to drink?", "Quý khách có muốn uống gì không?"],
    ["B", "A glass of orange juice, please.", "Cho tôi một ly nước cam."],
    ["A", "Anything else?", "Còn gì nữa không ạ?"],
    ["B", "No, that's all. Thank you.", "Không, vậy là đủ. Cảm ơn bạn."]
  ]},
  { title: "Nói về nghề nghiệp", icon: "💼", lines: [
    ["A", "What do you do?", "Bạn làm nghề gì?"],
    ["B", "I'm an engineer. And you?", "Mình là kỹ sư. Còn bạn?"],
    ["A", "I'm a nurse at a hospital.", "Mình là y tá ở một bệnh viện."],
    ["B", "Do you like your job?", "Bạn có thích công việc của mình không?"],
    ["A", "Yes, I love helping people.", "Có, mình thích giúp đỡ mọi người."],
    ["B", "That's wonderful.", "Thật tuyệt vời."]
  ]}
]);

/* ===== A2 ===== */
add("a2", [
  { id: "hobbies", name: "Sở thích", icon: "🎨", words: [
    ["hobby", "sở thích", "My hobby is taking photos.", "Sở thích của tôi là chụp ảnh."],
    ["gardening", "làm vườn", "My father enjoys gardening.", "Bố tôi thích làm vườn."],
    ["jogging", "chạy bộ", "I go jogging every morning.", "Tôi chạy bộ mỗi sáng."],
    ["painting", "vẽ tranh", "She is good at painting.", "Cô ấy vẽ tranh rất giỏi."],
    ["collect", "sưu tầm", "He collects old coins.", "Anh ấy sưu tầm tiền xu cổ."],
    ["concert", "buổi hòa nhạc", "We went to a concert last night.", "Tối qua chúng tôi đã đi nghe hòa nhạc."],
    ["relax", "thư giãn", "I listen to music to relax.", "Tôi nghe nhạc để thư giãn."],
    ["interested", "quan tâm, hứng thú", "I am interested in history.", "Tôi quan tâm đến lịch sử."]
  ]},
  { id: "housing", name: "Nơi ở", icon: "🏡", words: [
    ["landlord", "chủ nhà", "The landlord lives next door.", "Chủ nhà sống ở bên cạnh."],
    ["address", "địa chỉ", "Could you give me your address?", "Bạn có thể cho tôi địa chỉ của bạn không?"],
    ["balcony", "ban công", "We have breakfast on the balcony.", "Chúng tôi ăn sáng trên ban công."],
    ["suburb", "vùng ngoại ô", "They live in a quiet suburb.", "Họ sống ở một vùng ngoại ô yên tĩnh."],
    ["comfortable", "thoải mái", "This sofa is very comfortable.", "Chiếc ghế sofa này rất thoải mái."],
    ["expensive", "đắt", "Houses in the city are expensive.", "Nhà ở thành phố rất đắt."],
    ["move", "chuyển nhà", "We will move next month.", "Tháng sau chúng tôi sẽ chuyển nhà."],
    ["repair", "sửa chữa", "We need to repair the roof.", "Chúng tôi cần sửa mái nhà."]
  ]},
  { id: "transport-a2", name: "Phương tiện", icon: "🚆", words: [
    ["commute", "đi làm hằng ngày", "My commute takes forty minutes.", "Việc đi làm của tôi mất bốn mươi phút."],
    ["traffic jam", "tắc đường", "I was late because of a traffic jam.", "Tôi đến muộn vì tắc đường."],
    ["platform", "sân ga", "The train leaves from platform three.", "Tàu rời từ sân ga số ba."],
    ["single ticket", "vé một chiều", "One single ticket to Hanoi, please.", "Cho tôi một vé một chiều đi Hà Nội."],
    ["return ticket", "vé khứ hồi", "I'd like a return ticket.", "Tôi muốn mua vé khứ hồi."],
    ["fuel", "nhiên liệu", "The car needs more fuel.", "Chiếc xe cần thêm nhiên liệu."],
    ["pedestrian", "người đi bộ", "Pedestrians must use the crossing.", "Người đi bộ phải đi qua vạch qua đường."],
    ["delayed", "bị hoãn, trễ", "My flight is delayed.", "Chuyến bay của tôi bị trễ."]
  ]},
  { id: "restaurant-a2", name: "Nhà hàng và nấu ăn", icon: "🍳", words: [
    ["recipe", "công thức nấu ăn", "This recipe is easy to follow.", "Công thức này dễ làm theo."],
    ["ingredient", "nguyên liệu", "You need five ingredients.", "Bạn cần năm nguyên liệu."],
    ["boil", "luộc, đun sôi", "Boil the eggs for ten minutes.", "Hãy luộc trứng mười phút."],
    ["fry", "chiên, rán", "Fry the fish for five minutes.", "Hãy chiên cá trong năm phút."],
    ["reservation", "đặt chỗ trước", "I have a reservation for two.", "Tôi đã đặt bàn cho hai người."],
    ["tip", "tiền boa", "We left a small tip.", "Chúng tôi để lại một ít tiền boa."],
    ["dessert", "món tráng miệng", "What is your favorite dessert?", "Món tráng miệng bạn thích nhất là gì?"],
    ["taste", "nếm, vị", "It tastes sweet and sour.", "Nó có vị chua ngọt."]
  ]},
  { id: "education", name: "Học tập", icon: "📚", words: [
    ["course", "khóa học", "I am taking an English course.", "Tôi đang học một khóa tiếng Anh."],
    ["exam", "kỳ thi", "I have an exam on Friday.", "Tôi có một kỳ thi vào thứ Sáu."],
    ["homework", "bài tập về nhà", "I always do my homework at night.", "Tôi luôn làm bài tập vào buổi tối."],
    ["practice", "luyện tập", "You need to practice every day.", "Bạn cần luyện tập mỗi ngày."],
    ["grade", "điểm số", "She got a good grade in maths.", "Cô ấy được điểm tốt môn Toán."],
    ["subject", "môn học", "Which subject do you like best?", "Bạn thích môn học nào nhất?"],
    ["university", "đại học", "He studies at a famous university.", "Anh ấy học ở một trường đại học nổi tiếng."],
    ["graduate", "tốt nghiệp", "She will graduate next year.", "Năm sau cô ấy sẽ tốt nghiệp."]
  ]}
], [
  { title: "Nói về sở thích", icon: "🎨", lines: [
    ["A", "What do you do in your free time?", "Lúc rảnh bạn làm gì?"],
    ["B", "I like painting and listening to music.", "Mình thích vẽ tranh và nghe nhạc."],
    ["A", "Are you interested in sports?", "Bạn có quan tâm đến thể thao không?"],
    ["B", "Yes, I go jogging every morning.", "Có, mình chạy bộ mỗi sáng."],
    ["A", "That's a good habit.", "Đó là một thói quen tốt."],
    ["B", "It helps me relax.", "Nó giúp mình thư giãn."]
  ]},
  { title: "Thuê nhà", icon: "🏡", lines: [
    ["A", "I'm calling about the apartment for rent.", "Tôi gọi về căn hộ cho thuê."],
    ["B", "Yes, it has two bedrooms and a balcony.", "Vâng, nó có hai phòng ngủ và một ban công."],
    ["A", "How much is the rent?", "Tiền thuê là bao nhiêu?"],
    ["B", "It's three hundred dollars a month.", "Ba trăm đô la một tháng."],
    ["A", "Can I come and see it tomorrow?", "Ngày mai tôi đến xem được không?"],
    ["B", "Of course. Please come at ten.", "Được chứ. Mời bạn đến lúc 10 giờ."]
  ]}
]);

/* ===== B1 ===== */
add("b1", [
  { id: "media", name: "Truyền thông", icon: "📰", words: [
    ["article", "bài báo", "I read an interesting article about robots.", "Tôi đã đọc một bài báo thú vị về robot."],
    ["headline", "tiêu đề tin", "The headline caught my attention.", "Tiêu đề đó thu hút sự chú ý của tôi."],
    ["broadcast", "phát sóng", "The match will be broadcast live.", "Trận đấu sẽ được phát sóng trực tiếp."],
    ["influence", "ảnh hưởng", "Social media can influence young people.", "Mạng xã hội có thể ảnh hưởng đến giới trẻ."],
    ["reliable", "đáng tin cậy", "Is this website a reliable source?", "Trang web này có phải nguồn đáng tin không?"],
    ["advertisement", "quảng cáo", "That advertisement is very creative.", "Quảng cáo đó rất sáng tạo."],
    ["subscribe", "đăng ký theo dõi", "I subscribe to several channels.", "Tôi đăng ký theo dõi vài kênh."],
    ["opinion poll", "thăm dò ý kiến", "The opinion poll shows a clear result.", "Cuộc thăm dò ý kiến cho kết quả rõ ràng."]
  ]},
  { id: "relationships", name: "Các mối quan hệ", icon: "🤝", words: [
    ["trust", "tin tưởng", "Good friends trust each other.", "Những người bạn tốt tin tưởng nhau."],
    ["argue", "tranh cãi", "They argued about money.", "Họ đã tranh cãi về tiền bạc."],
    ["apologize", "xin lỗi", "I apologized for being late.", "Tôi đã xin lỗi vì đến muộn."],
    ["support", "ủng hộ, hỗ trợ", "My family always supports me.", "Gia đình luôn ủng hộ tôi."],
    ["get along", "hòa thuận", "I get along well with my colleagues.", "Tôi hòa thuận với các đồng nghiệp."],
    ["jealous", "ghen tị", "She felt jealous of her friend's success.", "Cô ấy ghen tị với thành công của bạn."],
    ["respect", "tôn trọng", "We should respect different opinions.", "Chúng ta nên tôn trọng những ý kiến khác nhau."],
    ["relationship", "mối quan hệ", "A good relationship needs honesty.", "Một mối quan hệ tốt cần sự trung thực."]
  ]},
  { id: "travel-problems", name: "Sự cố khi du lịch", icon: "🧳", words: [
    ["cancel", "hủy", "The airline cancelled our flight.", "Hãng hàng không đã hủy chuyến bay của chúng tôi."],
    ["refund", "hoàn tiền", "Can I get a refund for this ticket?", "Tôi có thể được hoàn tiền vé này không?"],
    ["lost property", "đồ thất lạc", "I went to the lost property office.", "Tôi đã đến phòng đồ thất lạc."],
    ["complain", "phàn nàn", "He complained about the noisy room.", "Anh ấy phàn nàn về căn phòng ồn."],
    ["accommodation", "chỗ ở", "We booked our accommodation online.", "Chúng tôi đã đặt chỗ ở trực tuyến."],
    ["itinerary", "lịch trình chuyến đi", "Our itinerary includes three cities.", "Lịch trình của chúng tôi gồm ba thành phố."],
    ["miss", "lỡ (chuyến)", "We missed the last train.", "Chúng tôi đã lỡ chuyến tàu cuối."],
    ["compensation", "tiền bồi thường", "They offered us compensation.", "Họ đã đề nghị bồi thường cho chúng tôi."]
  ]},
  { id: "money", name: "Tiền bạc", icon: "💰", words: [
    ["budget", "ngân sách", "We have a tight budget this month.", "Tháng này chúng tôi có ngân sách eo hẹp."],
    ["afford", "đủ khả năng chi trả", "I can't afford a new laptop.", "Tôi không đủ tiền mua máy tính mới."],
    ["debt", "khoản nợ", "He is trying to pay off his debt.", "Anh ấy đang cố trả hết khoản nợ."],
    ["income", "thu nhập", "Her income has increased this year.", "Thu nhập của cô ấy đã tăng trong năm nay."],
    ["invest", "đầu tư", "He invests in small businesses.", "Anh ấy đầu tư vào các doanh nghiệp nhỏ."],
    ["save up", "để dành", "I want to save up for a holiday.", "Tôi muốn để dành tiền cho một kỳ nghỉ."],
    ["bargain", "món hời", "This jacket was a real bargain.", "Chiếc áo khoác này đúng là một món hời."],
    ["spend", "tiêu", "Don't spend too much on food.", "Đừng tiêu quá nhiều cho ăn uống."]
  ]},
  { id: "habits", name: "Thói quen và lối sống", icon: "🏃", words: [
    ["routine", "thói quen hằng ngày", "I follow a strict morning routine.", "Tôi theo một thói quen buổi sáng nghiêm ngặt."],
    ["balance", "cân bằng", "It is important to balance work and life.", "Cân bằng giữa công việc và cuộc sống là quan trọng."],
    ["stress", "căng thẳng", "Exercise helps reduce stress.", "Tập thể dục giúp giảm căng thẳng."],
    ["lifestyle", "lối sống", "He has a healthy lifestyle.", "Anh ấy có lối sống lành mạnh."],
    ["quit", "bỏ (thói quen)", "My uncle quit smoking last year.", "Chú tôi đã bỏ thuốc lá năm ngoái."],
    ["habit", "thói quen", "Reading before bed is a good habit.", "Đọc sách trước khi ngủ là một thói quen tốt."],
    ["schedule", "lịch trình", "I have a busy schedule this week.", "Tuần này tôi có lịch trình bận rộn."],
    ["motivation", "động lực", "I need more motivation to study.", "Tôi cần thêm động lực để học."]
  ]}
], [
  { title: "Phàn nàn khi đi du lịch", icon: "🧳", lines: [
    ["A", "Excuse me, there is a problem with my room.", "Xin lỗi, phòng của tôi có vấn đề."],
    ["B", "I'm sorry to hear that. What's wrong?", "Tôi rất tiếc. Có chuyện gì vậy?"],
    ["A", "The air conditioner doesn't work.", "Máy lạnh không hoạt động."],
    ["B", "I'll send someone to repair it right away.", "Tôi sẽ cho người đến sửa ngay."],
    ["A", "Could I change to another room?", "Tôi đổi sang phòng khác được không?"],
    ["B", "Certainly. I apologize for the inconvenience.", "Tất nhiên rồi. Tôi xin lỗi vì sự bất tiện này."]
  ]},
  { title: "Lập kế hoạch tiết kiệm", icon: "💰", lines: [
    ["A", "I want to save up for a trip to Japan.", "Mình muốn để dành tiền cho chuyến đi Nhật."],
    ["B", "How much do you need?", "Bạn cần bao nhiêu?"],
    ["A", "About two thousand dollars.", "Khoảng hai nghìn đô la."],
    ["B", "Then you should make a monthly budget.", "Vậy bạn nên lập ngân sách hằng tháng."],
    ["A", "Good idea. I'll spend less on eating out.", "Ý hay. Mình sẽ tiêu ít hơn cho việc ăn ngoài."],
    ["B", "Small changes can make a big difference.", "Những thay đổi nhỏ có thể tạo khác biệt lớn."]
  ]}
]);
})();
