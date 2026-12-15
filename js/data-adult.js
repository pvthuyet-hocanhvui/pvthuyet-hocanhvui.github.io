// Từ: [tiếng Anh, nghĩa, câu ví dụ, nghĩa câu ví dụ, emoji (tùy chọn)]
DATA.levels.push(
{
  id: "a1", name: "A1 – Sơ cấp", icon: "🌱", kids: false, desc: "Giao tiếp hằng ngày cơ bản",
  topics: [
    { id: "routine", name: "Sinh hoạt hằng ngày", icon: "⏰", words: [
      ["wake up", "thức dậy", "I wake up at six o'clock.", "Tôi thức dậy lúc 6 giờ."],
      ["brush", "đánh (răng), chải", "I brush my teeth every morning.", "Tôi đánh răng mỗi sáng."],
      ["breakfast", "bữa sáng", "I have breakfast at seven.", "Tôi ăn sáng lúc 7 giờ."],
      ["go to work", "đi làm", "I go to work by bus.", "Tôi đi làm bằng xe buýt."],
      ["lunch", "bữa trưa", "We have lunch at noon.", "Chúng tôi ăn trưa lúc 12 giờ."],
      ["study", "học", "I study English every evening.", "Tôi học tiếng Anh mỗi tối."],
      ["dinner", "bữa tối", "We eat dinner together.", "Chúng tôi ăn tối cùng nhau."],
      ["sleep", "ngủ", "I sleep eight hours a night.", "Tôi ngủ 8 tiếng mỗi đêm."]
    ]},
    { id: "shopping", name: "Mua sắm", icon: "🛍️", words: [
      ["price", "giá", "What is the price of this shirt?", "Chiếc áo này giá bao nhiêu?"],
      ["cheap", "rẻ", "This bag is very cheap.", "Chiếc túi này rất rẻ."],
      ["expensive", "đắt", "That phone is too expensive.", "Chiếc điện thoại đó đắt quá."],
      ["buy", "mua", "I want to buy some bread.", "Tôi muốn mua ít bánh mì."],
      ["sell", "bán", "They sell fresh fruit here.", "Họ bán trái cây tươi ở đây."],
      ["customer", "khách hàng", "The customer is waiting.", "Khách hàng đang đợi."],
      ["discount", "giảm giá", "There is a ten percent discount today.", "Hôm nay giảm giá 10%."],
      ["receipt", "hóa đơn", "Can I have a receipt, please?", "Cho tôi xin hóa đơn được không?"]
    ]},
    { id: "travel", name: "Du lịch", icon: "✈️", words: [
      ["ticket", "vé", "I need a train ticket.", "Tôi cần một vé tàu."],
      ["airport", "sân bay", "The airport is far from the city.", "Sân bay cách xa thành phố."],
      ["hotel", "khách sạn", "We stay in a small hotel.", "Chúng tôi ở một khách sạn nhỏ."],
      ["map", "bản đồ", "Do you have a map?", "Bạn có bản đồ không?"],
      ["passport", "hộ chiếu", "Don't forget your passport.", "Đừng quên hộ chiếu của bạn."],
      ["luggage", "hành lý", "My luggage is heavy.", "Hành lý của tôi nặng."],
      ["taxi", "taxi", "Let's take a taxi.", "Chúng ta đi taxi nhé."],
      ["station", "nhà ga, bến", "Where is the bus station?", "Bến xe buýt ở đâu?"]
    ]},
    { id: "feelings", name: "Cảm xúc", icon: "😊", words: [
      ["happy", "vui vẻ", "She is happy today.", "Hôm nay cô ấy vui."],
      ["tired", "mệt", "I am tired after work.", "Tôi mệt sau giờ làm."],
      ["hungry", "đói", "Are you hungry?", "Bạn có đói không?"],
      ["busy", "bận", "He is busy this week.", "Tuần này anh ấy bận."],
      ["angry", "tức giận", "Please don't be angry.", "Xin đừng giận."],
      ["worried", "lo lắng", "I am worried about the exam.", "Tôi lo lắng về kỳ thi."],
      ["excited", "háo hức", "We are excited about the trip.", "Chúng tôi háo hức về chuyến đi."],
      ["bored", "chán", "I feel bored at home.", "Tôi thấy chán khi ở nhà."]
    ]}
  ],
  dialogues: [
    { title: "Ở quán cà phê", icon: "☕", lines: [
      ["A", "Hello! What would you like?", "Xin chào! Bạn muốn dùng gì?"],
      ["B", "I'd like a cup of coffee, please.", "Cho tôi một tách cà phê."],
      ["A", "Hot or iced?", "Nóng hay đá?"],
      ["B", "Iced, please. How much is it?", "Đá nhé. Bao nhiêu tiền vậy?"],
      ["A", "It's two dollars.", "Hai đô la."],
      ["B", "Here you are. Thank you!", "Của bạn đây. Cảm ơn!"]
    ]},
    { title: "Hỏi đường", icon: "🗺️", lines: [
      ["A", "Excuse me, where is the station?", "Xin lỗi, nhà ga ở đâu vậy?"],
      ["B", "Go straight and turn left.", "Đi thẳng rồi rẽ trái."],
      ["A", "Is it far from here?", "Nó có xa đây không?"],
      ["B", "No, it's about five minutes on foot.", "Không, đi bộ khoảng 5 phút."],
      ["A", "Thank you very much!", "Cảm ơn bạn rất nhiều!"],
      ["B", "You're welcome.", "Không có gì."]
    ]},
    { title: "Giới thiệu bản thân", icon: "🤝", lines: [
      ["A", "Hi, I'm Linh. What's your name?", "Chào, mình là Linh. Bạn tên gì?"],
      ["B", "I'm Tom. Nice to meet you.", "Mình là Tom. Rất vui được gặp bạn."],
      ["A", "Where are you from?", "Bạn đến từ đâu?"],
      ["B", "I'm from Canada. And you?", "Mình đến từ Canada. Còn bạn?"],
      ["A", "I'm from Vietnam. I work in Hanoi.", "Mình đến từ Việt Nam. Mình làm việc ở Hà Nội."],
      ["B", "That's great!", "Tuyệt quá!"]
    ]}
  ]
},
{
  id: "a2", name: "A2 – Cơ bản", icon: "🌿", kids: false, desc: "Sức khỏe, công việc, công nghệ",
  topics: [
    { id: "health", name: "Sức khỏe", icon: "🩺", words: [
      ["headache", "đau đầu", "I have a bad headache.", "Tôi bị đau đầu nặng."],
      ["medicine", "thuốc", "Take this medicine twice a day.", "Uống thuốc này hai lần một ngày."],
      ["doctor", "bác sĩ", "You should see a doctor.", "Bạn nên đi khám bác sĩ."],
      ["fever", "sốt", "She has a high fever.", "Cô ấy bị sốt cao."],
      ["healthy", "khỏe mạnh, lành mạnh", "Fruit and vegetables are healthy.", "Trái cây và rau củ rất tốt cho sức khỏe."],
      ["exercise", "tập thể dục", "I exercise three times a week.", "Tôi tập thể dục ba lần một tuần."],
      ["hospital", "bệnh viện", "He works at a big hospital.", "Anh ấy làm việc ở một bệnh viện lớn."],
      ["cough", "ho", "I have a cough and a sore throat.", "Tôi bị ho và đau họng."]
    ]},
    { id: "work", name: "Công việc", icon: "💼", words: [
      ["manager", "quản lý", "My manager is very helpful.", "Quản lý của tôi rất hay giúp đỡ."],
      ["meeting", "cuộc họp", "We have a meeting at ten.", "Chúng ta có cuộc họp lúc 10 giờ."],
      ["salary", "lương", "The salary is paid monthly.", "Lương được trả hằng tháng."],
      ["colleague", "đồng nghiệp", "My colleague helped me with the report.", "Đồng nghiệp đã giúp tôi làm báo cáo."],
      ["interview", "phỏng vấn", "I have a job interview tomorrow.", "Ngày mai tôi có buổi phỏng vấn xin việc."],
      ["schedule", "lịch trình", "Let me check my schedule.", "Để tôi xem lại lịch của mình."],
      ["deadline", "hạn chót", "The deadline is on Friday.", "Hạn chót là thứ Sáu."],
      ["office", "văn phòng", "The office opens at eight.", "Văn phòng mở cửa lúc 8 giờ."]
    ]},
    { id: "tech", name: "Công nghệ", icon: "💻", words: [
      ["website", "trang web", "Visit our website for more information.", "Hãy truy cập trang web của chúng tôi để biết thêm."],
      ["password", "mật khẩu", "I forgot my password.", "Tôi quên mật khẩu rồi."],
      ["download", "tải xuống", "You can download the app for free.", "Bạn có thể tải ứng dụng miễn phí."],
      ["battery", "pin", "My phone battery is low.", "Pin điện thoại của tôi yếu."],
      ["message", "tin nhắn", "I'll send you a message later.", "Lát nữa tôi sẽ nhắn tin cho bạn."],
      ["screen", "màn hình", "The screen is cracked.", "Màn hình bị nứt."],
      ["internet", "mạng internet", "The internet is very slow today.", "Hôm nay mạng rất chậm."],
      ["charger", "sạc", "Can I borrow your charger?", "Tôi mượn sạc của bạn được không?"]
    ]}
  ],
  dialogues: [
    { title: "Đi khám bệnh", icon: "🩺", lines: [
      ["A", "Good morning. What's the problem?", "Chào buổi sáng. Bạn bị sao vậy?"],
      ["B", "I have a headache and a fever.", "Tôi bị đau đầu và sốt."],
      ["A", "How long have you felt like this?", "Bạn bị như vậy bao lâu rồi?"],
      ["B", "Since yesterday evening.", "Từ tối qua."],
      ["A", "Take this medicine and drink a lot of water.", "Hãy uống thuốc này và uống nhiều nước."],
      ["B", "Thank you, doctor.", "Cảm ơn bác sĩ."]
    ]},
    { title: "Phỏng vấn xin việc", icon: "💼", lines: [
      ["A", "Please tell me about yourself.", "Hãy giới thiệu về bản thân bạn."],
      ["B", "I'm a graduate with two years of experience.", "Tôi tốt nghiệp đại học và có hai năm kinh nghiệm."],
      ["A", "Why do you want this job?", "Tại sao bạn muốn công việc này?"],
      ["B", "I want to learn new skills and grow with the company.", "Tôi muốn học kỹ năng mới và phát triển cùng công ty."],
      ["A", "When can you start?", "Khi nào bạn có thể bắt đầu?"],
      ["B", "I can start next Monday.", "Tôi có thể bắt đầu từ thứ Hai tới."]
    ]},
    { title: "Gọi điện đặt bàn", icon: "🍽️", lines: [
      ["A", "Good evening. Blue Sky Restaurant.", "Chào buổi tối. Nhà hàng Blue Sky xin nghe."],
      ["B", "Hello, I'd like to book a table for four.", "Xin chào, tôi muốn đặt bàn cho bốn người."],
      ["A", "What time would you like?", "Anh muốn đặt lúc mấy giờ?"],
      ["B", "At seven o'clock tomorrow evening.", "Lúc 7 giờ tối mai."],
      ["A", "May I have your name, please?", "Cho tôi xin tên của anh?"],
      ["B", "My name is Minh.", "Tên tôi là Minh."]
    ]}
  ]
},
{
  id: "b1", name: "B1 – Trung cấp", icon: "🌳", kids: false, desc: "Diễn đạt ý kiến, môi trường, sự nghiệp",
  topics: [
    { id: "environment", name: "Môi trường", icon: "🌍", words: [
      ["pollution", "ô nhiễm", "Air pollution is a serious problem in big cities.", "Ô nhiễm không khí là vấn đề nghiêm trọng ở các thành phố lớn."],
      ["recycle", "tái chế", "We should recycle plastic bottles.", "Chúng ta nên tái chế chai nhựa."],
      ["climate", "khí hậu", "Climate change affects the whole world.", "Biến đổi khí hậu ảnh hưởng đến cả thế giới."],
      ["energy", "năng lượng", "Solar energy is clean and renewable.", "Năng lượng mặt trời sạch và có thể tái tạo."],
      ["forest", "rừng", "Many animals live in the forest.", "Nhiều loài vật sống trong rừng."],
      ["wildlife", "động vật hoang dã", "We must protect wildlife.", "Chúng ta phải bảo vệ động vật hoang dã."],
      ["waste", "lãng phí; rác thải", "Try not to waste water.", "Hãy cố gắng đừng lãng phí nước."],
      ["protect", "bảo vệ", "We need to protect the environment.", "Chúng ta cần bảo vệ môi trường."]
    ]},
    { id: "career", name: "Học tập & sự nghiệp", icon: "🎓", words: [
      ["achieve", "đạt được", "She worked hard to achieve her goal.", "Cô ấy đã nỗ lực để đạt được mục tiêu."],
      ["improve", "cải thiện", "I want to improve my speaking skills.", "Tôi muốn cải thiện kỹ năng nói."],
      ["experience", "kinh nghiệm", "He has five years of experience.", "Anh ấy có năm năm kinh nghiệm."],
      ["opportunity", "cơ hội", "This job is a great opportunity.", "Công việc này là một cơ hội tuyệt vời."],
      ["skill", "kỹ năng", "Communication is an important skill.", "Giao tiếp là một kỹ năng quan trọng."],
      ["challenge", "thử thách", "Learning a language is a challenge.", "Học một ngôn ngữ là một thử thách."],
      ["responsible", "có trách nhiệm", "She is responsible for the whole team.", "Cô ấy chịu trách nhiệm cho cả nhóm."],
      ["develop", "phát triển", "The company plans to develop a new app.", "Công ty dự định phát triển một ứng dụng mới."]
    ]},
    { id: "opinions", name: "Nêu ý kiến", icon: "💭", words: [
      ["agree", "đồng ý", "I totally agree with you.", "Tôi hoàn toàn đồng ý với bạn."],
      ["disagree", "không đồng ý", "I'm afraid I disagree.", "Tôi e là tôi không đồng ý."],
      ["suggest", "gợi ý, đề xuất", "I suggest taking a taxi.", "Tôi đề nghị đi taxi."],
      ["prefer", "thích hơn", "I prefer tea to coffee.", "Tôi thích trà hơn cà phê."],
      ["opinion", "ý kiến", "In my opinion, it's a good idea.", "Theo ý kiến của tôi, đó là ý hay."],
      ["reason", "lý do", "What is the reason for the delay?", "Lý do của sự chậm trễ là gì?"],
      ["actually", "thực ra", "Actually, I don't like spicy food.", "Thực ra tôi không thích đồ cay."],
      ["although", "mặc dù", "Although it was raining, we went out.", "Mặc dù trời mưa, chúng tôi vẫn ra ngoài."]
    ]}
  ],
  dialogues: [
    { title: "Bàn về môi trường", icon: "🌍", lines: [
      ["A", "Do you think pollution is getting worse?", "Bạn có nghĩ ô nhiễm đang tệ hơn không?"],
      ["B", "Yes, I do. Especially in big cities.", "Có, đặc biệt là ở các thành phố lớn."],
      ["A", "What can we do to help?", "Chúng ta có thể làm gì để giúp?"],
      ["B", "We can recycle more and use public transport.", "Chúng ta có thể tái chế nhiều hơn và đi phương tiện công cộng."],
      ["A", "That's a good suggestion.", "Đó là một gợi ý hay."],
      ["B", "Small actions can make a big difference.", "Những hành động nhỏ có thể tạo nên khác biệt lớn."]
    ]},
    { title: "Đặt phòng khách sạn", icon: "🏨", lines: [
      ["A", "Good afternoon. How can I help you?", "Chào buổi chiều. Tôi có thể giúp gì cho bạn?"],
      ["B", "I'd like to book a double room for three nights.", "Tôi muốn đặt một phòng đôi trong ba đêm."],
      ["A", "Certainly. Would you like a room with a sea view?", "Vâng ạ. Bạn có muốn phòng nhìn ra biển không?"],
      ["B", "Yes, please. Does the price include breakfast?", "Có, cảm ơn. Giá đã bao gồm bữa sáng chưa?"],
      ["A", "Yes, breakfast is included.", "Vâng, đã bao gồm bữa sáng."],
      ["B", "Perfect. I'll take it.", "Tuyệt. Tôi sẽ lấy phòng này."]
    ]},
    { title: "Trao đổi về công việc", icon: "📈", lines: [
      ["A", "How is the new project going?", "Dự án mới đang tiến triển thế nào?"],
      ["B", "It's challenging, but I'm learning a lot.", "Nó khá thử thách nhưng tôi học được nhiều."],
      ["A", "Do you think we can finish before the deadline?", "Bạn nghĩ chúng ta có thể xong trước hạn chót không?"],
      ["B", "I think so, although we need more time for testing.", "Tôi nghĩ là được, mặc dù cần thêm thời gian kiểm thử."],
      ["A", "I'll talk to the manager about it.", "Tôi sẽ nói với quản lý về việc đó."],
      ["B", "Thanks, that would really help.", "Cảm ơn, điều đó sẽ giúp ích rất nhiều."]
    ]}
  ]
}
);
