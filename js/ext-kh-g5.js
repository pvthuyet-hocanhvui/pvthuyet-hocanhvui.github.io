/* Khoa học lớp 5 – bổ sung câu hỏi (phần 1: Đất, Hỗn hợp và dung dịch, Vật liệu, Năng lượng) */
EXT.items("kh", 5, "dat", [
  { q: "Đất được hình thành chủ yếu từ đâu?", choices: ["Nước biển bay hơi", "Khí quyển ngưng tụ", "Đá bị phong hoá lâu dài cùng xác sinh vật phân huỷ"], a: 2, explain: "Đá vụn lâu ngày trộn với mùn từ xác sinh vật tạo thành đất.", emoji: "🪨" },
  { q: "Sắp xếp các hạt theo thứ tự từ to đến nhỏ.", choices: ["Sỏi → cát → sét", "Sét → cát → sỏi", "Cát → sỏi → sét"], a: 0, explain: "Sỏi to nhất, cát nhỏ hơn, hạt sét mịn nhất." },
  { q: "Đúng hay sai: Đất cát giữ nước tốt hơn đất sét.", choices: ["Đúng", "Sai"], a: 1, explain: "Đất sét giữ nước tốt hơn, đất cát thoát nước nhanh." },
  { q: "Bón quá nhiều phân hoá học trong thời gian dài sẽ gây hại gì cho đất?", choices: ["Làm đất chai cứng, giảm sinh vật có ích", "Làm đất tơi xốp mãi mãi", "Làm đất nhiều mùn hơn"], a: 0, explain: "Lạm dụng phân hoá học làm đất chai cứng và hại sinh vật trong đất." },
  { q: "Chất hữu cơ màu sẫm, làm đất màu mỡ có tên là gì? (gõ 1 từ)", answer: "mùn", alts: ["mun", "chất mùn"], explain: "Mùn là chất hữu cơ giúp đất màu mỡ." },
  { q: "Em thấy bạn vứt vỏ chai nhựa xuống vườn trường. Em nên làm gì?", choices: ["Làm theo bạn", "Mặc kệ, không phải việc của mình", "Nhắc bạn nhặt lên và bỏ vào thùng rác"], a: 2, explain: "Nhựa lâu phân huỷ, làm bẩn đất nên cần nhặt bỏ đúng nơi." },
  { q: "Làm ruộng bậc thang ở sườn đồi có tác dụng gì?", choices: ["Làm nước mưa chảy xuống nhanh hơn", "Làm đất bị chai cứng", "Giữ nước và đất, hạn chế xói mòn", "Làm đồi cao thêm"], a: 2, explain: "Các bậc thang làm nước chảy chậm lại nên đất ít bị cuốn trôi." },
  { q: "Đất phù sa ở đồng bằng được bồi đắp bởi dòng gì? (gõ 1 từ)", answer: "sông", alts: ["song", "dòng sông", "con sông"], explain: "Sông mang theo phù sa bồi đắp cho đồng bằng.", emoji: "🌾" },
  { q: "Ngoài việc cung cấp nước và chất khoáng, đất còn có vai trò nào đối với cây?", choices: ["Tạo ra mưa cho cây", "Giữ cho cây đứng vững", "Cung cấp ánh sáng"], a: 1, explain: "Rễ cây bám vào đất nên cây đứng vững." },
  { q: "Trồng luân phiên các loại cây khác nhau trên cùng một mảnh đất giúp gì?", choices: ["Hạn chế đất bạc màu và sâu bệnh", "Làm đất khô cứng", "Làm hết mùn trong đất"], a: 0, explain: "Mỗi loại cây lấy chất dinh dưỡng khác nhau nên đất ít bị cạn kiệt." },
  { q: "Trong các hạt sỏi, cát, sét, hạt nào mịn nhất? (gõ 1 từ)", answer: "sét", alts: ["set", "hạt sét", "đất sét"], explain: "Hạt sét có kích thước rất nhỏ, mịn nhất." },
  { q: "Đúng hay sai: Đất là tài nguyên vô hạn, dùng thế nào cũng không hết.", choices: ["Đúng", "Sai"], a: 1, explain: "Đất bị xói mòn, ô nhiễm hay bạc màu thì không dùng tốt được nữa nên phải bảo vệ." }
]);
EXT.items("kh", 5, "hon-hop-dung-dich", [
  { q: "Hỗn hợp nào có thể tách bằng cách lọc?", choices: ["Nước muối", "Nước và cát", "Nước đường"], a: 1, explain: "Cát không tan nên giấy lọc giữ cát lại." },
  { q: "Đúng hay sai: Nước đường là một dung dịch.", choices: ["Đúng", "Sai"], a: 0, explain: "Đường tan hoàn toàn trong nước tạo thành dung dịch." },
  { q: "Đặc điểm nào đúng với dung dịch?", choices: ["Có hạt lắng xuống đáy khi để yên", "Gồm hai lớp tách biệt rõ", "Đồng nhất, chất tan không lắng xuống"], a: 2, explain: "Chất tan phân bố đều trong dung môi nên không lắng xuống." },
  { q: "Dụng cụ nào dùng để giữ hạt cát lại khi lọc hỗn hợp cát và nước? (gõ 2 từ)", answer: "giấy lọc", alts: ["giay loc", "giấy"], explain: "Giấy lọc cho nước đi qua và giữ cát lại.", emoji: "🧪" },
  { q: "Muốn tách lớp dầu ăn nổi trên mặt nước, cách nào hợp lí?", choices: ["Dùng thìa gạn lớp dầu phía trên", "Đun sôi cho dầu tan", "Cho thêm muối vào"], a: 0, explain: "Dầu không tan và nổi trên nước nên có thể gạn ra." },
  { q: "Chất nào sau đây tan được trong nước?", choices: ["Bột sắt", "Đường", "Dầu ăn"], a: 1, explain: "Đường tan trong nước, bột sắt và dầu ăn thì không." },
  { q: "So với nước lạnh, nước nóng thường hoà tan được lượng đường như thế nào?", choices: ["Ít hơn", "Như nhau", "Nhiều hơn"], a: 2, explain: "Nhiệt độ cao giúp nhiều chất rắn tan nhiều và nhanh hơn." },
  { q: "Quá trình nước biến thành hơi khi phơi nắng ở ruộng muối gọi là gì? (gõ 2 từ)", answer: "bay hơi", alts: ["bay hoi", "sự bay hơi", "bốc hơi", "boc hoi"], explain: "Nước bay hơi, muối ở lại thành tinh thể." },
  { q: "Mở nắp chai nước ngọt có ga thấy nhiều bọt. Bọt đó là khí nào hoà tan trong nước?", choices: ["Ô-xi", "Ni-tơ", "Khí các-bô-níc"], a: 2, explain: "Nước ngọt có ga chứa khí các-bô-níc hoà tan." },
  { q: "Muốn tách bột mịn ra khỏi những cục vón to, ta nên dùng gì?", choices: ["Nam châm", "Cái rây", "Kính lúp"], a: 1, explain: "Rây cho bột mịn lọt qua, giữ lại cục to." },
  { q: "Đúng hay sai: Nước và dầu ăn tạo thành một dung dịch.", choices: ["Đúng", "Sai"], a: 1, explain: "Dầu ăn không tan trong nước nên chỉ tạo hỗn hợp tách lớp." },
  { q: "Cát có tan trong nước không? (gõ: có hoặc không)", answer: "không", alts: ["khong", "ko", "không tan"], explain: "Cát không tan trong nước." }
]);
EXT.items("kh", 5, "vat-lieu", [
  { q: "Thép chủ yếu được tạo ra từ kim loại nào?", choices: ["Nhôm", "Sắt", "Đồng"], a: 1, explain: "Thép là hợp kim chủ yếu của sắt." },
  { q: "Chiếc cốc thuỷ tinh rơi xuống nền gạch sẽ như thế nào?", choices: ["Uốn cong như cao su", "Dễ vỡ vì giòn", "Tan thành nước"], a: 1, explain: "Thuỷ tinh cứng nhưng giòn nên dễ vỡ." },
  { q: "Kim loại nào có màu đỏ nâu, thường dùng làm dây điện? (gõ 1 từ)", answer: "đồng", alts: ["dong", "kim loại đồng"], explain: "Đồng dẫn điện tốt nên dùng làm lõi dây điện.", emoji: "🔌" },
  { q: "Vật liệu nào sau đây có sẵn trong tự nhiên?", choices: ["Nhựa", "Gỗ", "Thuỷ tinh"], a: 1, explain: "Gỗ lấy từ cây; nhựa và thuỷ tinh do con người sản xuất." },
  { q: "Nồi nấu ăn thường làm bằng kim loại vì kim loại có tính chất nào?", choices: ["Cách nhiệt tốt", "Trong suốt", "Dẫn nhiệt tốt, chịu được nhiệt độ cao"], a: 2, explain: "Kim loại truyền nhiệt nhanh nên thức ăn chóng chín." },
  { q: "Cao su tự nhiên được lấy từ đâu?", choices: ["Dầu mỏ", "Mủ cây cao su", "Đất sét"], a: 1, explain: "Người ta rạch vỏ cây cao su để lấy mủ." },
  { q: "Len thường được làm từ lông của con vật nào?", choices: ["Gà", "Cừu", "Cá"], a: 1, explain: "Lông cừu được xe thành sợi len." },
  { q: "Em nên làm gì với chai nhựa đã dùng xong?", choices: ["Thu gom để tái chế", "Đốt ngoài vườn", "Vứt xuống cống"], a: 0, explain: "Tái chế giúp giảm rác thải nhựa." },
  { q: "Trong bê tông cốt thép, các thanh kim loại bên trong thường là gì? (gõ 1 từ)", answer: "thép", alts: ["thep", "sắt thép"], explain: "Thanh thép giúp bê tông chịu lực tốt hơn." },
  { q: "Đúng hay sai: Nhôm bị nam châm hút.", choices: ["Đúng", "Sai"], a: 1, explain: "Chỉ sắt, thép (và một số ít kim loại) bị nam châm hút, nhôm thì không." },
  { q: "Hộp xốp giữ đá lạnh được lâu vì xốp có tính chất nào?", choices: ["Dẫn nhiệt rất tốt", "Dẫn nhiệt kém nên ngăn nhiệt từ ngoài vào", "Hút hết nước đá"], a: 1, explain: "Xốp cách nhiệt nên nhiệt từ bên ngoài khó truyền vào." },
  { q: "Tơ tằm được lấy từ kén của con gì? (gõ 1 từ)", answer: "tằm", alts: ["tam", "con tằm"], explain: "Kén tằm được ươm thành sợi tơ.", emoji: "🐛" }
]);
EXT.items("kh", 5, "nang-luong", [
  { q: "Chiếc đèn pin sáng được nhờ nguồn năng lượng nào?", choices: ["Gió", "Điện từ pin", "Nước chảy"], a: 1, explain: "Pin cung cấp điện năng làm bóng đèn sáng." },
  { q: "Năng lượng Mặt Trời có ưu điểm nào?", choices: ["Không bao giờ cạn kiệt và ít gây ô nhiễm khi sử dụng", "Chỉ dùng được vào ban đêm", "Thải nhiều khói bụi"], a: 0, explain: "Mặt Trời chiếu sáng mỗi ngày, dùng năng lượng này gần như không thải khói bụi." },
  { q: "Dụng cụ dùng để đo nhiệt độ có tên là gì? (gõ 2 từ)", answer: "nhiệt kế", alts: ["nhiet ke"], explain: "Nhiệt kế dùng để đo nhiệt độ.", emoji: "🌡️" },
  { q: "Vật nào dẫn nhiệt kém nhất trong các vật sau?", choices: ["Nhôm", "Len", "Đồng"], a: 1, explain: "Len là vật cách nhiệt, còn nhôm và đồng dẫn nhiệt tốt." },
  { q: "Đúng hay sai: Bóng của vật luôn nằm cùng phía với nguồn sáng.", choices: ["Đúng", "Sai"], a: 1, explain: "Bóng nằm ở phía đối diện với nguồn sáng so với vật." },
  { q: "Trong một ngày nắng, bóng của cột cờ ngắn nhất vào lúc nào?", choices: ["Sáng sớm", "Chiều tối", "Buổi trưa"], a: 2, explain: "Buổi trưa Mặt Trời ở cao nhất nên bóng ngắn nhất." },
  { q: "Rút phích cắm các thiết bị điện khi không dùng lâu có lợi gì?", choices: ["Làm hỏng thiết bị", "Tiết kiệm điện và an toàn hơn", "Tăng tiền điện"], a: 1, explain: "Thiết bị không cắm điện thì không hao điện và an toàn hơn." },
  { q: "Em thấy dây điện đứt rơi xuống đất. Em nên làm gì?", choices: ["Đến gần nhặt lên xem", "Tránh xa và báo ngay cho người lớn", "Dùng tay kéo ra chỗ khác"], a: 1, explain: "Dây điện có thể còn điện, rất nguy hiểm." },
  { q: "Vật nào sau đây là nguồn sáng tự nhiên?", choices: ["Đèn pin", "Mặt Trời", "Chiếc gương"], a: 1, explain: "Mặt Trời tự phát ra ánh sáng; gương chỉ phản chiếu." },
  { q: "Con người lấy năng lượng để hoạt động từ đâu?", choices: ["Từ ánh trăng", "Từ bóng tối", "Từ thức ăn"], a: 2, explain: "Thức ăn cung cấp năng lượng cho cơ thể." },
  { q: "Cho viên đá lạnh vào cốc nước nóng, nước nóng sẽ nóng lên hay lạnh đi? (gõ: nóng lên hoặc lạnh đi)", answer: "lạnh đi", alts: ["lanh di", "lạnh"], explain: "Nhiệt truyền từ nước nóng sang đá nên nước nguội dần." },
  { q: "Đơn vị đo điện năng tiêu thụ trong hoá đơn tiền điện ở nhà là gì? (gõ kí hiệu)", answer: "kWh", alts: ["kwh", "kw/h", "KWH", "kW.h"], explain: "Điện năng tiêu thụ thường tính bằng kilô-oát giờ (kWh)." }
]);
