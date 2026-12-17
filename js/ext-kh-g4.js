/* Khoa học lớp 4 – bổ sung câu hỏi (Kết nối tri thức với cuộc sống) */

/* ===== Nước ===== */
EXT.items("kh", 4, "nuoc", [
  { q: "Mưa được tạo thành khi nào?", choices: ["Các giọt nước trong mây lớn dần, nặng lên rồi rơi xuống", "Mặt Trời làm mây tan thành khói", "Gió thổi nước biển bay thẳng lên trời"], a: 0, explain: "Các giọt nước nhỏ trong mây gộp lại thành giọt lớn, đủ nặng thì rơi xuống thành mưa.", emoji: "🌧️" },
  { q: "Quần áo ướt phơi ngoài nắng khô dần là do hiện tượng nào?", choices: ["Sự ngưng tụ", "Sự bay hơi", "Sự đông đặc"], a: 1, explain: "Nước trong quần áo bay hơi thành hơi nước vào không khí nên quần áo khô dần.", emoji: "👕" },
  { q: "Nước đá có đặc điểm nào sau đây?", choices: ["Chảy lan ra theo vật chứa", "Không nhìn thấy được", "Có hình dạng xác định"], a: 2, explain: "Nước ở thể rắn (nước đá) có hình dạng xác định." },
  { q: "Nước ở thể lỏng không có hình dạng nhất định.", choices: ["Đúng", "Sai"], a: 0, explain: "Nước lỏng có hình dạng của vật chứa nó.", emoji: "🥛" },
  { q: "Cho vài giọt dầu ăn vào cốc nước, khuấy đều rồi để yên. Dầu ăn sẽ thế nào?", choices: ["Tan hoàn toàn trong nước", "Chìm xuống đáy cốc", "Nổi lên trên mặt nước, không tan"], a: 2, explain: "Dầu ăn không tan trong nước và nổi lên trên mặt nước.", emoji: "🫗" },
  { q: "Nước đá tan chảy hoàn toàn sẽ thành nước ở thể gì? (gõ 1 từ)", answer: "lỏng", alts: ["thể lỏng", "long", "the long"], explain: "Nước đá tan chảy thành nước ở thể lỏng." },
  { q: "Nước lỏng biến thành nước đá gọi là sự gì? (gõ 1 từ)", answer: "đông đặc", alts: ["sự đông đặc", "dong dac", "su dong dac"], explain: "Nước lỏng chuyển sang thể rắn gọi là sự đông đặc.", emoji: "🧊" },
  { q: "Thứ tự đúng của vòng tuần hoàn nước là gì?", choices: ["Mưa → bay hơi → ngưng tụ thành mây", "Bay hơi → ngưng tụ thành mây → mưa", "Ngưng tụ thành mây → mưa → bay hơi trước"], a: 1, explain: "Nước bay hơi, hơi nước gặp lạnh ngưng tụ thành mây, rồi rơi xuống thành mưa.", emoji: "🔄" },
  { q: "Dấu hiệu nào cho thấy nước có thể bị ô nhiễm?", choices: ["Nước đục, có mùi hôi hoặc có váng bẩn", "Nước trong, không mùi", "Nước mát và không màu"], a: 0, explain: "Nước đục, có mùi hôi, có váng bẩn là dấu hiệu nước bị ô nhiễm." },
  { q: "Nước có vai trò gì đối với cơ thể con người?", choices: ["Giúp cơ thể trao đổi chất và điều hoà thân nhiệt", "Chỉ làm cho miệng đỡ khô", "Không cần thiết nếu đã ăn no"], a: 0, explain: "Nước tham gia quá trình trao đổi chất và giúp cơ thể điều hoà nhiệt độ.", emoji: "💧" },
  { q: "Nước tồn tại ở mấy thể? (gõ 1 số)", answer: "3", alts: ["ba", "3 thể"], explain: "Nước có ba thể: rắn, lỏng và khí." },
  { q: "Sáng sớm, ta thấy những giọt nước nhỏ đọng trên lá cây. Đó là do đâu?", choices: ["Hơi nước trong không khí gặp lạnh ngưng tụ", "Lá cây tự sinh ra nước", "Nước đá trên trời rơi xuống"], a: 0, explain: "Về đêm trời lạnh, hơi nước trong không khí ngưng tụ thành giọt nước trên lá.", emoji: "🍃" }
]);

/* ===== Không khí ===== */
EXT.items("kh", 4, "khong-khi", [
  { q: "Úp ngược một cốc rỗng, ấn thẳng xuống chậu nước. Nước có vào đầy cốc không?", choices: ["Có, nước vào đầy cốc ngay", "Không, vì không khí trong cốc chiếm chỗ", "Không, vì cốc làm nước biến mất"], a: 1, explain: "Không khí chiếm chỗ trong cốc nên nước không vào đầy được.", emoji: "🥛" },
  { q: "Khí chiếm khoảng một phần năm thể tích không khí là khí gì? (gõ tên khí)", answer: "ô-xi", alts: ["oxi", "o-xi", "khí ô-xi", "khí oxi", "ô xi", "o xi"], explain: "Khí ô-xi chiếm khoảng một phần năm thể tích không khí." },
  { q: "Khi quang hợp, cây xanh hấp thụ khí nào? (gõ tên khí)", answer: "các-bô-níc", alts: ["cacbonic", "các-bô-nic", "khí các-bô-níc", "cac-bo-nic", "các bô níc", "cac bo nic"], explain: "Cây xanh hấp thụ khí các-bô-níc và thải ra khí ô-xi.", emoji: "🌿" },
  { q: "Gió rất mạnh, kèm mưa lớn, có thể gây đổ cây, tốc mái nhà gọi là gì? (gõ 1 từ)", answer: "bão", alts: ["cơn bão", "bao"], explain: "Bão là gió rất mạnh kèm mưa lớn.", emoji: "🌪️" },
  { q: "Khi có bão, em nên làm gì để an toàn?", choices: ["Ra sân xem gió thổi", "Ở trong nhà chắc chắn, tránh xa cửa kính", "Leo lên cây tránh nước"], a: 1, explain: "Trong bão cần ở trong nhà chắc chắn và tránh xa cửa kính, cây to." },
  { q: "Quạt gió vào bếp than đang cháy thì lửa cháy mạnh hơn. Vì sao?", choices: ["Gió cung cấp thêm khí ô-xi cho than cháy", "Gió làm than lạnh đi", "Gió biến thành lửa"], a: 0, explain: "Sự cháy cần khí ô-xi; quạt gió đưa thêm không khí chứa ô-xi vào." },
  { q: "Săm lốp xe đạp bơm căng được vì không khí có tính chất nào?", choices: ["Có thể bị nén lại và chiếm chỗ", "Có màu xanh", "Tan hết trong nước"], a: 0, explain: "Không khí bị nén dồn vào săm, chiếm chỗ làm săm căng lên.", emoji: "🚲" },
  { q: "Dấu hiệu nào cho thấy không khí bị ô nhiễm?", choices: ["Trời trong, gió mát", "Có nhiều khói, bụi và mùi khó chịu", "Có nhiều cây xanh xung quanh"], a: 1, explain: "Khói, bụi, mùi khó chịu là dấu hiệu không khí ô nhiễm." },
  { q: "Khi hít vào, cơ thể lấy khí ô-xi từ không khí.", choices: ["Đúng", "Sai"], a: 0, explain: "Con người hít không khí và dùng khí ô-xi trong đó để duy trì sự sống.", emoji: "🫁" },
  { q: "Đậy vung kín lên nồi dầu đang cháy thì lửa tắt. Vì sao?", choices: ["Vung làm dầu nguội ngay", "Vung ngăn không khí, lửa thiếu ô-xi", "Vung hút hết dầu"], a: 1, explain: "Không còn không khí đi vào thì lửa thiếu ô-xi và tắt.", emoji: "🔥" },
  { q: "Vì sao áo bông, chăn bông giữ ấm tốt?", choices: ["Bông nặng nên giữ được nhiệt", "Giữa các sợi bông có nhiều không khí, không khí dẫn nhiệt kém", "Bông tự sinh ra nhiệt"], a: 1, explain: "Lớp không khí bị giữ giữa các sợi bông dẫn nhiệt kém nên hạn chế mất nhiệt cơ thể." },
  { q: "Mở cửa sổ phòng học thường xuyên có tác dụng gì?", choices: ["Giúp không khí lưu thông, đưa không khí trong lành vào", "Làm phòng ồn hơn nên học tốt hơn", "Làm ô-xi biến mất"], a: 0, explain: "Không khí lưu thông giúp thay không khí cũ bằng không khí trong lành." }
]);

/* ===== Ánh sáng và âm thanh ===== */
EXT.items("kh", 4, "anh-sang-am-thanh", [
  { q: "Vật nào sau đây là nguồn sáng nhân tạo?", choices: ["Mặt Trời", "Ngôi sao", "Bóng đèn điện đang sáng"], a: 2, explain: "Bóng đèn do con người làm ra nên là nguồn sáng nhân tạo.", emoji: "💡" },
  { q: "Kính mờ (kính phòng tắm) thuộc nhóm vật nào?", choices: ["Cho ánh sáng truyền qua một phần", "Cho ánh sáng truyền qua hoàn toàn", "Không cho ánh sáng truyền qua"], a: 0, explain: "Qua kính mờ ta thấy ánh sáng nhưng không nhìn rõ vật phía sau." },
  { q: "Giữa trưa nắng, bóng của một cái cây như thế nào so với buổi sáng sớm?", choices: ["Dài hơn", "Ngắn hơn", "Dài bằng nhau"], a: 1, explain: "Giữa trưa Mặt Trời ở cao nên bóng ngắn nhất trong ngày.", emoji: "🌳" },
  { q: "Ánh sáng bị hắt ngược trở lại khi gặp mặt gương gọi là sự gì? (gõ 1 từ)", answer: "phản xạ", alts: ["sự phản xạ", "phản xạ ánh sáng", "phan xa"], explain: "Ánh sáng bị hắt lại khi gặp gương gọi là sự phản xạ ánh sáng.", emoji: "🪞" },
  { q: "Âm cao còn gọi là âm gì? (gõ 1 từ)", answer: "bổng", alts: ["âm bổng", "bong", "am bong"], explain: "Âm cao gọi là âm bổng, âm thấp gọi là âm trầm." },
  { q: "Vật cản ánh sáng tạo ra vùng không có ánh sáng ở phía sau, gọi là gì? (gõ 1 từ)", answer: "bóng", alts: ["bóng tối", "bong", "bong toi"], explain: "Vùng tối phía sau vật cản sáng gọi là bóng của vật." },
  { q: "Đứng càng xa nguồn âm thì âm thanh nghe thế nào?", choices: ["To hơn", "Không thay đổi", "Nhỏ hơn"], a: 2, explain: "Càng xa nguồn âm, âm thanh truyền đến tai càng yếu nên nghe nhỏ hơn." },
  { q: "Áp tai xuống mặt bàn gỗ, nghe tiếng gõ ở đầu bàn bên kia rõ hơn so với nghe qua không khí. Điều này cho thấy gì?", choices: ["Âm thanh không truyền được qua gỗ", "Chất rắn truyền được âm thanh", "Gỗ tự phát ra âm thanh"], a: 1, explain: "Âm thanh truyền được qua chất rắn như gỗ, đôi khi còn rõ hơn qua không khí.", emoji: "👂" },
  { q: "Vì sao cá giật mình khi có người bước mạnh bên bờ ao?", choices: ["Vì cá nhìn thấy bóng người", "Vì cá ngửi thấy mùi", "Vì âm thanh truyền qua đất và nước tới cá"], a: 2, explain: "Âm thanh từ bước chân truyền qua đất và nước nên cá nhận biết được.", emoji: "🐟" },
  { q: "Tư thế và ánh sáng nào tốt cho mắt khi đọc sách?", choices: ["Nằm đọc sách trong phòng tối", "Ngồi thẳng lưng, nơi đủ ánh sáng, không chói", "Đọc sách dưới ánh nắng gắt chiếu thẳng vào mắt"], a: 1, explain: "Ngồi thẳng, đủ sáng và không chói giúp bảo vệ mắt.", emoji: "📖" },
  { q: "Giờ nghỉ trưa, bạn bật loa rất to. Em nên làm gì?", choices: ["Nhắc bạn nhẹ nhàng giảm âm lượng", "Bật loa to hơn cho vui", "Mặc kệ vì không liên quan"], a: 0, explain: "Tiếng ồn ảnh hưởng người khác nên cần nhắc nhở lịch sự và giảm âm lượng." },
  { q: "Ban đêm ta nhìn thấy Mặt Trăng sáng vì sao?", choices: ["Mặt Trăng phản chiếu ánh sáng của Mặt Trời", "Mặt Trăng tự cháy như Mặt Trời", "Mặt Trăng chứa nhiều đèn"], a: 0, explain: "Mặt Trăng không tự phát sáng mà hắt lại ánh sáng Mặt Trời.", emoji: "🌙" }
]);

  /* ===== Nhiệt ===== */
  EXT.items("kh", 4, "nhiet", [
    { q: "Thả một miếng sắt lạnh vào cốc nước nóng. Miếng sắt sẽ nóng lên hay lạnh đi? (gõ: nóng lên / lạnh đi)", answer: "nóng lên", alts: ["nong len", "nóng"], explain: "Nhiệt truyền từ nước nóng sang miếng sắt lạnh nên miếng sắt nóng lên." },
    { q: "Vật nào sau đây là nguồn nhiệt?", choices: ["Cục nước đá", "Bếp than đang cháy", "Tảng đá trong hang tối"], a: 1, explain: "Bếp than đang cháy toả nhiệt ra xung quanh.", emoji: "🔥" },
    { q: "Mọi vật liệu đều dẫn nhiệt tốt như nhau.", choices: ["Đúng", "Sai"], a: 1, explain: "Kim loại dẫn nhiệt tốt, còn gỗ, nhựa, xốp dẫn nhiệt kém." },
    { q: "Mùa đông, chân trần chạm vào sàn gạch men thấy lạnh hơn chạm vào tấm thảm len. Vì sao?", choices: ["Gạch men dẫn nhiệt tốt hơn nên lấy nhiệt từ chân nhanh hơn", "Gạch men lạnh hơn thảm hàng chục độ", "Thảm len tự toả ra nhiệt"], a: 0, explain: "Gạch dẫn nhiệt tốt hơn thảm len nên nhiệt từ chân truyền đi nhanh, ta thấy lạnh hơn." },
    { q: "Khi đọc nhiệt kế, em cần làm gì?", choices: ["Nhìn từ trên xuống bất kì chỗ nào", "Nhìn ngang tầm với mức chất lỏng trong ống", "Nhắm mắt rồi đoán"], a: 1, explain: "Nhìn ngang tầm với mức chất lỏng giúp đọc kết quả chính xác.", emoji: "🌡️" },
    { q: "Nhiệt kế đo cơ thể bạn Lan chỉ 39 °C. Em nên làm gì?", choices: ["Cho rằng Lan khoẻ mạnh bình thường", "Báo ngay cho người lớn vì Lan có thể bị sốt", "Cho Lan chạy nhảy thật nhiều"], a: 1, explain: "Nhiệt độ cơ thể khoẻ mạnh khoảng 37 °C, 39 °C là sốt cao cần báo người lớn." },
    { q: "Sắp xếp nhiệt độ từ thấp đến cao nào đúng?", choices: ["Nước sôi – nước thường – nước đá", "Nước đá – nước thường – nước sôi", "Nước thường – nước đá – nước sôi"], a: 1, explain: "Nước đá khoảng 0 °C, nước thường khoảng 25–30 °C, nước sôi 100 °C." },
    { q: "Găng tay lót để bưng nồi nóng thường làm bằng vật liệu nào?", choices: ["Kim loại mỏng", "Vải dày, cách nhiệt tốt", "Giấy bạc"], a: 1, explain: "Vật liệu cách nhiệt như vải dày giúp nhiệt khó truyền sang tay em.", emoji: "🧤" },
    { q: "Nước đá (0 °C) và nước sôi (100 °C) chênh nhau bao nhiêu độ C? (gõ 1 số)", answer: "100", alts: ["100 độ", "100 °C"], explain: "100 − 0 = 100 (°C)." },
    { q: "Em cầm cốc nước đá thấy lạnh tay. Nhiệt đã truyền như thế nào?", choices: ["Từ cốc nước đá sang tay", "Từ tay sang cốc nước đá", "Không có nhiệt nào truyền"], a: 1, explain: "Nhiệt truyền từ vật nóng hơn (tay) sang vật lạnh hơn (cốc đá), tay mất nhiệt nên thấy lạnh." },
    { q: "Để đo nhiệt độ cơ thể người, em dùng loại nhiệt kế nào?", choices: ["Nhiệt kế y tế", "Nhiệt kế treo tường đo phòng", "Cân đồng hồ"], a: 0, explain: "Nhiệt kế y tế dùng để đo nhiệt độ cơ thể.", emoji: "🌡️" },
    { q: "Khi vật nhận thêm nhiệt thì nhiệt độ của vật tăng hay giảm? (gõ 1 từ)", answer: "tăng", alts: ["tang"], explain: "Vật nhận nhiệt thì nóng lên, nhiệt độ tăng." }
  ]);

  /* ===== Thực vật và động vật ===== */
  EXT.items("kh", 4, "thuc-vat-dong-vat", [
    { q: "Bộ phận nào của cây xanh chủ yếu làm nhiệm vụ quang hợp? (gõ 1 từ)", answer: "lá", alts: ["lá cây", "la", "la cay"], explain: "Lá cây nhận ánh sáng và khí các-bô-níc để quang hợp.", emoji: "🍃" },
    { q: "Thân cây có nhiệm vụ nào sau đây?", choices: ["Hút khí ô-xi từ đất", "Vận chuyển nước và chất dinh dưỡng đi nuôi cây", "Chỉ để cây đứng cho đẹp"], a: 1, explain: "Thân cây vận chuyển nước, chất khoáng từ rễ lên và chất dinh dưỡng từ lá đi khắp cây." },
    { q: "Cây xanh cần ánh sáng để quang hợp.", choices: ["Đúng", "Sai"], a: 0, explain: "Ánh sáng là một điều kiện cần cho quá trình quang hợp." },
    { q: "Cơ quan sinh sản của cây có hoa là gì?", choices: ["Rễ", "Lá", "Hoa"], a: 2, explain: "Hoa tạo ra quả và hạt giúp cây duy trì nòi giống.", emoji: "🌸" },
    { q: "Động vật nào sau đây là động vật ăn tạp?", choices: ["Trâu", "Lợn", "Hổ"], a: 1, explain: "Lợn ăn cả thực vật lẫn động vật nên là động vật ăn tạp, trâu ăn cỏ, hổ ăn thịt." },
    { q: "Động vật nào sau đây hô hấp bằng phổi?", choices: ["Cá chép", "Tôm", "Chim bồ câu"], a: 2, explain: "Chim hô hấp bằng phổi, còn cá và tôm hô hấp bằng mang.", emoji: "🕊️" },
    { q: "Hạt đậu cần những điều kiện nào để nảy mầm?", choices: ["Nước, không khí và nhiệt độ thích hợp", "Chỉ cần ánh sáng mạnh", "Chỉ cần đất khô"], a: 0, explain: "Hạt nảy mầm cần có nước, không khí và nhiệt độ thích hợp." },
    { q: "Khi hạt nảy mầm, bộ phận nào mọc ra đầu tiên và đâm xuống đất? (gõ 1 từ)", answer: "rễ", alts: ["rễ cây", "re", "re cay"], explain: "Rễ mầm mọc ra đầu tiên để hút nước và giữ cây." },
    { q: "Bướm trưởng thành phát triển từ sâu qua giai đoạn nào? (gõ 1 từ)", answer: "nhộng", alts: ["nhong"], explain: "Vòng đời của bướm: trứng → sâu → nhộng → bướm.", emoji: "🦋" },
    { q: "Phân bón cung cấp cho cây chủ yếu loại chất nào?", choices: ["Chất khoáng", "Khí ô-xi", "Ánh sáng"], a: 0, explain: "Phân bón bổ sung chất khoáng cần thiết cho cây phát triển." },
    { q: "Sắp xếp đúng các giai đoạn phát triển của cây đậu từ hạt:", choices: ["Cây con → hạt → cây ra hoa, kết quả", "Hạt → cây ra hoa, kết quả → cây con", "Hạt → cây con → cây ra hoa, kết quả"], a: 2, explain: "Hạt nảy mầm thành cây con, lớn lên rồi ra hoa, kết quả và tạo hạt mới.", emoji: "🌱" },
    { q: "Cá lấy khí ô-xi để thở từ đâu?", choices: ["Từ ô-xi hoà tan trong nước", "Từ không khí trên bờ", "Từ thức ăn"], a: 0, explain: "Cá dùng mang lấy khí ô-xi hoà tan trong nước.", emoji: "🐟" }
  ]);

  /* ===== Nấm ===== */
  EXT.items("kh", 4, "nam", [
    { q: "Vì sao nấm không tự tạo ra chất dinh dưỡng như cây xanh?", choices: ["Vì nấm không có chất diệp lục (màu xanh)", "Vì nấm sống dưới nước", "Vì nấm không cần ăn"], a: 0, explain: "Nấm không có chất diệp lục nên phải lấy chất dinh dưỡng có sẵn từ sinh vật khác." },
    { q: "Nấm rơm thường được trồng trên nguyên liệu nào? (gõ 1 từ)", answer: "rơm", alts: ["rơm rạ", "rạ", "rom"], explain: "Nấm rơm thường được trồng trên rơm rạ đã ủ.", emoji: "🍄" },
    { q: "Muốn quan sát rõ nấm men, người ta cần dùng dụng cụ nào?", choices: ["Kính hiển vi", "Thước kẻ", "Cân"], a: 0, explain: "Nấm men rất nhỏ, mắt thường không nhìn rõ nên cần kính hiển vi." },
    { q: "Ăn nhầm nấm độc có thể gây ra điều gì?", choices: ["Ngộ độc, đau bụng, nôn mửa, có thể nguy hiểm đến tính mạng", "Giúp cơ thể khoẻ mạnh hơn", "Không có hại gì"], a: 0, explain: "Nấm độc chứa chất độc nguy hiểm; nếu ăn nhầm cần đưa đi bệnh viện ngay." },
    { q: "Nấm mốc phát triển mạnh ở nơi khô ráo, nhiều nắng.", choices: ["Đúng", "Sai"], a: 1, explain: "Nấm mốc phát triển mạnh ở nơi ẩm ướt, ít ánh sáng." },
    { q: "Nấm là thực vật.", choices: ["Đúng", "Sai"], a: 1, explain: "Nấm không phải thực vật vì không có diệp lục và không tự tạo chất dinh dưỡng." },
    { q: "Nấm có vai trò nào sau đây trong tự nhiên?", choices: ["Tạo ra khí ô-xi", "Phân huỷ xác sinh vật chết", "Làm nước biển mặn hơn"], a: 1, explain: "Nhiều loại nấm phân huỷ xác sinh vật chết, trả lại chất cho đất." },
    { q: "Nấm mốc thích môi trường khô hay ẩm? (gõ 1 từ)", answer: "ẩm", alts: ["am", "ẩm ướt", "am uot"], explain: "Nấm mốc phát triển nhanh ở nơi ẩm." },
    { q: "Có thể ăn mọi loại nấm mọc trong vườn nhà.", choices: ["Đúng", "Sai"], a: 1, explain: "Có nhiều loại nấm độc nên không được tự ý ăn nấm lạ." },
    { q: "Nấm ăn là nguồn cung cấp những chất nào cho cơ thể?", choices: ["Chỉ có chất béo", "Chất đạm, vitamin và chất khoáng", "Không có chất nào"], a: 1, explain: "Nấm ăn chứa chất đạm, vitamin, chất khoáng nên có lợi cho cơ thể." },
    { q: "Vì sao nấm thường mọc nhiều trên thân gỗ mục?", choices: ["Gỗ mục khô và nóng", "Gỗ mục ẩm và có chất dinh dưỡng cho nấm", "Vì nấm thích ánh nắng gắt"], a: 1, explain: "Gỗ mục ẩm, có chất hữu cơ cho nấm hấp thụ." },
    { q: "Phần xoè rộng như chiếc ô ở trên cùng của nhiều loài nấm gọi là gì? (gõ 1 từ)", answer: "mũ nấm", alts: ["mũ", "mu nam", "mu"], explain: "Nhiều loài nấm có mũ nấm ở trên và chân nấm ở dưới.", emoji: "🍄" }
  ]);

  /* ===== Con người và sức khoẻ ===== */
  EXT.items("kh", 4, "suc-khoe", [
    { q: "Chất nào giúp xương và răng chắc khoẻ? (gõ tên chất)", answer: "can-xi", alts: ["canxi", "can xi", "calcium", "chất can-xi"], explain: "Can-xi là chất quan trọng giúp xương và răng chắc khoẻ.", emoji: "🦴" },
    { q: "Rau xanh có nhiều chất xơ. Chất xơ giúp ích gì cho cơ thể?", choices: ["Giúp tiêu hoá tốt, hạn chế táo bón", "Làm cơ thể béo nhanh", "Làm xương dài ra"], a: 0, explain: "Chất xơ giúp ruột hoạt động tốt và hạn chế táo bón." },
    { q: "Ăn sáng đầy đủ giúp cơ thể có năng lượng để học tập.", choices: ["Đúng", "Sai"], a: 0, explain: "Bữa sáng cung cấp năng lượng cho buổi học." },
    { q: "Trời nóng, đổ nhiều mồ hôi khi chơi thể thao, em nên làm gì?", choices: ["Nhịn uống nước", "Uống nước từ từ để bù lượng nước đã mất", "Chỉ ăn kẹo"], a: 1, explain: "Mồ hôi làm cơ thể mất nước nên cần uống nước để bù lại.", emoji: "🥤" },
    { q: "Thực phẩm nào giàu vitamin A, tốt cho mắt?", choices: ["Cà rốt", "Đường", "Muối"], a: 0, explain: "Cà rốt chứa nhiều chất tạo vitamin A giúp sáng mắt.", emoji: "🥕" },
    { q: "Lan thích ăn mì gói thay cơm mỗi ngày. Lời khuyên nào đúng nhất?", choices: ["Cứ ăn mì gói vì rất tiện", "Chỉ cần uống nhiều nước ngọt", "Nên ăn đa dạng nhiều loại thức ăn trong bữa cơm"], a: 2, explain: "Cơ thể cần đủ các nhóm chất nên bữa ăn cần đa dạng, cân đối." },
    { q: "Thấy dây điện bị đứt rơi xuống sân, em nên làm gì?", choices: ["Tránh xa và báo ngay người lớn", "Dùng tay nhặt lên xem", "Dùng cây gậy sắt hất đi"], a: 0, explain: "Dây điện có thể gây điện giật nên tuyệt đối không chạm vào.", emoji: "⚡" },
    { q: "Trẻ em ở độ tuổi tiểu học nên ngủ khoảng bao nhiêu giờ mỗi đêm?", choices: ["4–5 giờ", "9–11 giờ", "14–16 giờ"], a: 1, explain: "Trẻ em tuổi tiểu học cần ngủ khoảng 9–11 giờ mỗi đêm để cơ thể phát triển tốt." },
    { q: "Bệnh có biểu hiện đi ngoài nhiều lần, phân lỏng gọi là bệnh gì? (gõ 1 từ)", answer: "tiêu chảy", alts: ["tieu chay", "bệnh tiêu chảy"], explain: "Đi ngoài phân lỏng nhiều lần là biểu hiện của bệnh tiêu chảy." },
    { q: "Em bị lạc bố mẹ trong siêu thị. Em nên làm gì?", choices: ["Chạy ra ngoài đường tìm bố mẹ", "Đi theo người lạ nói biết bố mẹ em", "Đứng yên và nhờ nhân viên hoặc bảo vệ giúp đỡ"], a: 2, explain: "Ở yên trong siêu thị và nhờ nhân viên giúp là an toàn nhất." },
    { q: "Nên đánh răng ít nhất mấy lần mỗi ngày? (gõ 1 số)", answer: "2", alts: ["hai", "2 lần"], explain: "Nên đánh răng ít nhất 2 lần: sáng và tối trước khi đi ngủ.", emoji: "🪥" },
    { q: "Đội mũ bảo hiểm khi đi xe máy, xe đạp điện có tác dụng gì?", choices: ["Làm đẹp", "Bảo vệ đầu khi xảy ra tai nạn", "Che nắng là chính"], a: 1, explain: "Mũ bảo hiểm giúp giảm chấn thương ở đầu khi va chạm.", emoji: "⛑️" }
  ]);

  /* ===== Sinh vật và môi trường ===== */
  EXT.items("kh", 4, "moi-truong", [
    { q: "Sinh vật nào sau đây tự tạo ra chất dinh dưỡng nuôi sống mình?", choices: ["Con thỏ", "Cây cỏ", "Con cáo"], a: 1, explain: "Cây xanh nhờ ánh sáng tự tạo chất dinh dưỡng, là nguồn thức ăn đầu tiên.", emoji: "🌱" },
    { q: "Trong chuỗi thức ăn cỏ → thỏ → cáo, sinh vật nào ăn thỏ? (gõ 1 từ)", answer: "cáo", alts: ["con cáo", "cao"], explain: "Mũi tên chỉ ‘bị ăn → ăn’, nên cáo ăn thỏ." },
    { q: "Trong chuỗi thức ăn lúa → chuột → rắn, chuột ăn gì? (gõ 1 từ)", answer: "lúa", alts: ["lua", "cây lúa"], explain: "Mũi tên đi từ lúa đến chuột, nghĩa là chuột ăn lúa." },
    { q: "Việc làm nào góp phần bảo vệ nguồn nước ở địa phương?", choices: ["Xả rác xuống sông, hồ", "Không đổ rác, chất thải xuống nguồn nước", "Rửa bình thuốc trừ sâu ngay ở ao"], a: 1, explain: "Không xả rác, chất thải xuống nguồn nước giúp giữ nước sạch.", emoji: "🏞️" },
    { q: "Lá cây rụng trong vườn có thể xử lý thế nào để có lợi cho cây trồng?", choices: ["Đốt ngay trong vườn", "Ủ lại thành phân hữu cơ bón cho cây", "Vứt xuống ao"], a: 1, explain: "Lá cây mục thành phân hữu cơ cung cấp chất khoáng cho cây." },
    { q: "Trồng nhiều cây xanh giúp làm mát và giảm bụi.", choices: ["Đúng", "Sai"], a: 0, explain: "Cây xanh toả bóng mát, giữ bụi và cho khí ô-xi.", emoji: "🌳" },
    { q: "Việc làm nào góp phần bảo vệ động vật hoang dã?", choices: ["Không săn bắt, không mua bán động vật hoang dã", "Bắt chim rừng về nuôi trong lồng", "Phá tổ chim để lấy trứng"], a: 0, explain: "Săn bắt và mua bán làm động vật hoang dã suy giảm nên cần bảo vệ." },
    { q: "Vì sao không nên vứt rác xuống cống thoát nước?", choices: ["Làm cống tắc, gây ngập úng khi mưa", "Làm nước mưa trong hơn", "Giúp cống chắc hơn"], a: 0, explain: "Rác làm tắc cống, nước không thoát được nên gây ngập úng." },
    { q: "Rừng được ví như ‘lá phổi xanh’ vì rừng thải ra khí nào? (gõ tên khí)", answer: "ô-xi", alts: ["oxi", "o-xi", "khí ô-xi", "khí oxi", "ô xi", "o xi"], explain: "Cây rừng quang hợp, thải ra khí ô-xi cho sự thở.", emoji: "🌲" },
    { q: "Bạn Nam ăn xong vứt vỏ bim bim xuống sân trường. Em nên làm gì?", choices: ["Mặc kệ", "Nhắc bạn và cùng nhặt bỏ vào thùng rác", "Vứt thêm cho vui"], a: 1, explain: "Giữ gìn vệ sinh chung là trách nhiệm của mỗi người." },
    { q: "Nếu số lượng sinh vật ở mắt xích đầu tiên (cây cỏ) giảm mạnh thì điều gì có thể xảy ra?", choices: ["Các sinh vật ăn chúng có thể thiếu thức ăn", "Mọi sinh vật khác sẽ tăng lên ngay", "Không có ảnh hưởng gì"], a: 0, explain: "Cây cỏ là nguồn thức ăn đầu chuỗi nên giảm sẽ ảnh hưởng đến các sinh vật sau." },
    { q: "Dùng túi vải thay túi ni lông khi đi chợ có lợi gì?", choices: ["Giảm rác thải nhựa", "Làm tăng rác thải", "Làm ô nhiễm không khí hơn"], a: 0, explain: "Túi vải dùng được nhiều lần nên giảm rác thải nhựa.", emoji: "👜" }
  ]);

  /* ===== Dự đoán kết quả thí nghiệm ===== */
  EXT.items("kh", 4, "du-doan", [
    { q: "Cho một thìa cát vào cốc nước, khuấy đều rồi để yên một lúc. Điều gì xảy ra?", choices: ["Cát tan hết, nước vẫn trong", "Cát lắng xuống đáy cốc", "Cát nổi lên mặt nước"], a: 1, explain: "Cát không tan trong nước nên lắng xuống đáy khi để yên." },
    { q: "Dùng túi ni lông trong suốt bọc kín một cành lá trên cây rồi buộc lại, để ngoài nắng vài giờ. Trong túi sẽ có gì?", choices: ["Các giọt nước nhỏ bám vào thành túi", "Một lớp bụi đất", "Không có gì thay đổi"], a: 0, explain: "Lá cây thoát hơi nước; hơi nước gặp thành túi mát ngưng tụ thành giọt nước.", emoji: "🍃" },
    { q: "Áp tai vào đầu một cái bàn gỗ dài, bạn gõ nhẹ ở đầu kia. So với khi nghe qua không khí, tiếng gõ sẽ thế nào?", choices: ["Nghe nhỏ hơn hẳn", "Nghe rõ hơn", "Không nghe thấy gì"], a: 1, explain: "Chất rắn truyền âm tốt nên tiếng gõ qua bàn gỗ thường nghe rõ hơn." },
    { q: "Hai viên nước đá như nhau: một viên bọc khăn len dày, một viên để trần. Viên nào tan chậm hơn?", choices: ["Viên để trần", "Viên bọc khăn len", "Hai viên tan cùng lúc"], a: 1, explain: "Khăn len cách nhiệt nên hạn chế nhiệt truyền từ môi trường vào viên đá." },
    { q: "Pha muối vào nước cho tan hết rồi đun cạn nước (có người lớn giúp). Sau khi nước bay hơi hết, trong đáy nồi còn lại gì?", choices: ["Muối", "Không còn gì", "Nước đá"], a: 0, explain: "Nước bay hơi hết nhưng muối không bay hơi nên còn lại ở đáy nồi.", emoji: "🧂" },
    { q: "Hai chiếc khăn ướt giống nhau: một chiếc trải rộng, một chiếc gấp lại, cùng phơi ngoài nắng. Khăn nào khô nhanh hơn?", choices: ["Khăn gấp lại", "Hai khăn khô cùng lúc", "Khăn trải rộng"], a: 2, explain: "Trải rộng có diện tích tiếp xúc với không khí và nắng lớn hơn nên nước bay hơi nhanh hơn." },
    { q: "Hai miếng bánh mì giống nhau: một miếng để trong túi kín, ẩm; một miếng để trong lọ khô. Sau vài ngày, miếng nào dễ mốc hơn?", choices: ["Miếng trong lọ khô", "Miếng trong túi kín, ẩm", "Cả hai đều không mốc"], a: 1, explain: "Nấm mốc phát triển mạnh ở nơi ẩm." },
    { q: "Hai cốc nước giống nhau: một cốc để ngoài nắng, một cốc để trong bóng râm. Sau một giờ, cốc nào có nhiệt độ cao hơn?", choices: ["Cốc ngoài nắng", "Cốc trong bóng râm", "Hai cốc luôn bằng nhau"], a: 0, explain: "Ánh nắng truyền nhiệt làm nước ngoài nắng nóng hơn." },
    { q: "Đổ nước vào khay rồi đặt vào ngăn đá tủ lạnh một đêm. Nước chuyển thành thể gì? (gõ 1 từ)", answer: "rắn", alts: ["thể rắn", "ran", "the ran"], explain: "Nước đông đặc thành nước đá, là thể rắn.", emoji: "🧊" },
    { q: "Một cốc nước 90 °C để lâu trong phòng có nhiệt độ 25 °C. Sau thật lâu, nhiệt độ nước gần bằng bao nhiêu °C? (gõ 1 số)", answer: "25", alts: ["25 độ", "25 °C"], explain: "Nhiệt truyền dần ra không khí cho đến khi nhiệt độ nước gần bằng nhiệt độ phòng." },
    { q: "Dùng gương hắt ánh sáng đèn pin lên tường. Ánh sáng truyền theo đường nào? (gõ 1 từ)", answer: "thẳng", alts: ["đường thẳng", "thang", "duong thang"], explain: "Ánh sáng truyền theo đường thẳng.", emoji: "🔦" },
    { q: "Em thở mạnh ra mặt kính lạnh. Mặt kính sẽ thế nào?", choices: ["Bị mờ vì hơi nước trong hơi thở ngưng tụ", "Nóng đỏ lên", "Không thay đổi gì"], a: 0, explain: "Hơi thở chứa hơi nước, gặp kính lạnh thì ngưng tụ thành giọt nhỏ làm kính mờ." }
  ]);

  /* ===== Nguyên nhân – kết quả ===== */
  EXT.items("kh", 4, "nguyen-nhan", [
    { q: "Hơi nước trong không khí gặp thành ly nước đá lạnh sẽ xảy ra sự gì? (gõ 1 từ)", answer: "ngưng tụ", alts: ["sự ngưng tụ", "ngung tu", "su ngung tu"], explain: "Hơi nước gặp lạnh ngưng tụ thành giọt nước bám ngoài ly.", emoji: "🥤" },
    { q: "Vì sao ăn nhiều bánh kẹo, không đánh răng dễ bị sâu răng?", choices: ["Vì bánh kẹo làm răng mọc nhanh", "Vì vi khuẩn trong miệng biến đường thành chất làm hỏng răng", "Vì kẹo làm răng ấm lên"], a: 1, explain: "Vi khuẩn trong miệng dùng đường tạo ra chất làm hỏng men răng, gây sâu răng." },
    { q: "Vì sao bàn ghế gỗ để ngoài mưa lâu ngày dễ bị mục và có nấm?", choices: ["Gỗ gặp mưa trở nên cứng hơn", "Gỗ ẩm lâu ngày tạo điều kiện cho nấm phát triển", "Nước mưa chứa nấm giống"], a: 1, explain: "Gỗ ẩm kéo dài là môi trường tốt cho nấm sinh sống và làm gỗ mục." },
    { q: "Vì sao ta nhìn thấy hình mình trong gương?", choices: ["Gương tự phát ra ánh sáng", "Gương hút ánh sáng vào bên trong", "Gương làm ánh sáng từ người ta hắt trở lại mắt"], a: 2, explain: "Ánh sáng từ người ta chiếu vào gương rồi bị hắt lại vào mắt, nên ta thấy ảnh.", emoji: "🪞" },
    { q: "Vì sao nước ở sông, hồ, biển bay hơi mãi mà không cạn hết?", choices: ["Vì nước biển không bao giờ bay hơi", "Vì hơi nước tạo thành mây, rơi xuống thành mưa rồi trở lại sông, hồ, biển", "Vì cá thở ra nước"], a: 1, explain: "Nước luôn được bổ sung nhờ vòng tuần hoàn của nước." },
    { q: "Rửa tay bằng xà phòng giúp loại bỏ bớt loại sinh vật nhỏ nào gây bệnh? (gõ 1 cụm từ)", answer: "vi khuẩn", alts: ["vi khuan", "vi khuẩn gây bệnh"], explain: "Rửa tay bằng xà phòng giúp loại bớt vi khuẩn gây bệnh, ví dụ gây tiêu chảy.", emoji: "🧼" },
    { q: "Vì sao ở thành phố nên trồng nhiều cây xanh?", choices: ["Cây xanh giữ bụi, toả bóng mát và cho thêm khí ô-xi", "Cây xanh làm tăng khói xe", "Cây xanh làm trời nóng hơn"], a: 0, explain: "Cây xanh giúp không khí trong lành hơn." },
    { q: "Vì sao nên dùng nút bịt tai khi ở nơi quá ồn?", choices: ["Để tai nghe rõ hơn mọi âm", "Để giảm âm thanh vào tai, bảo vệ thính giác", "Để tai nóng lên"], a: 1, explain: "Tiếng ồn lớn có hại cho tai; nút bịt tai giúp giảm âm thanh truyền vào." },
    { q: "Cất thịt, cá trong tủ lạnh thì vi khuẩn phát triển nhanh hay chậm? (gõ 1 từ)", answer: "chậm", alts: ["cham", "chậm hơn"], explain: "Nhiệt độ thấp làm vi khuẩn phát triển chậm nên thức ăn lâu hỏng hơn.", emoji: "🧊" },
    { q: "Vì sao dây điện thường được bọc bằng nhựa?", choices: ["Vì nhựa dẫn điện rất tốt", "Vì nhựa cách điện nên giúp an toàn khi chạm vào", "Vì nhựa làm dây nóng lên"], a: 1, explain: "Nhựa không cho dòng điện đi qua nên bảo vệ người dùng khỏi điện giật." },
    { q: "Vì sao vào mùa lạnh, ta thấy làn khói trắng khi thở ra ngoài trời?", choices: ["Vì cơ thể đang cháy", "Vì hơi nước trong hơi thở gặp lạnh ngưng tụ thành giọt nhỏ", "Vì ta thở ra khí lạnh"], a: 1, explain: "Hơi nước trong hơi thở ngưng tụ khi gặp không khí lạnh." },
    { q: "Vì sao ngồi trước quạt thấy mát hơn?", choices: ["Quạt làm mồ hôi bay hơi nhanh hơn nên lấy bớt nhiệt của cơ thể", "Quạt làm không khí nóng hơn", "Quạt làm ta đổ mồ hôi nhiều hơn mà không bay hơi"], a: 0, explain: "Gió làm mồ hôi bay hơi nhanh, mang đi nhiệt từ da nên ta thấy mát." }
  ]);

  /* ===== Phân loại và so sánh ===== */
  EXT.items("kh", 4, "phan-loai", [
    { q: "Nhóm nào gồm toàn nguồn sáng nhân tạo?", choices: ["Mặt Trời, ngọn nến, Mặt Trăng", "Đèn pin, ngọn nến đang cháy, màn hình ti vi", "Ngôi sao, đom đóm, tấm gương"], a: 1, explain: "Đèn pin, nến cháy và màn hình ti vi do con người tạo ra và tự phát sáng." },
    { q: "Nhóm nào gồm toàn vật ở thể rắn (ở điều kiện bình thường)?", choices: ["Nước mưa, hòn đá, dầu ăn", "Hòn đá cuội, cây bút chì, chiếc thìa", "Sữa, không khí, quyển vở"], a: 1, explain: "Hòn đá, bút chì, thìa đều ở thể rắn và có hình dạng xác định." },
    { q: "Nhóm nào gồm toàn chất ở thể khí?", choices: ["Khí ô-xi, khí ni-tơ, hơi nước", "Nước, khí ô-xi, dầu", "Muối, khí ni-tơ, hơi nước"], a: 0, explain: "Khí ô-xi, khí ni-tơ và hơi nước đều là chất khí." },
    { q: "Nhóm nào gồm toàn động vật ăn thịt?", choices: ["Hổ, trâu, bò", "Sư tử, cá mập, đại bàng", "Thỏ, nai, sư tử"], a: 1, explain: "Sư tử, cá mập, đại bàng ăn thịt các động vật khác.", emoji: "🦁" },
    { q: "Sinh vật nào sau đây KHÔNG phải là nấm?", choices: ["Mộc nhĩ", "Nấm men", "Cây rau muống"], a: 2, explain: "Rau muống là thực vật có diệp lục, còn mộc nhĩ và nấm men là nấm." },
    { q: "Điểm giống nhau giữa nước (thể lỏng) và không khí là gì?", choices: ["Đều không có hình dạng nhất định", "Đều có màu xanh", "Đều có hình dạng cố định"], a: 0, explain: "Nước và không khí đều có hình dạng của vật chứa chúng." },
    { q: "Nhóm môi trường nào mà âm thanh đều truyền qua được?", choices: ["Gỗ, nước, không khí", "Chân không, nước, gỗ", "Chân không, không khí, gỗ"], a: 0, explain: "Âm thanh truyền được qua chất rắn, lỏng, khí nhưng không truyền được qua chân không." },
    { q: "Nhóm nào gồm toàn rác thải nguy hại cần thu gom riêng?", choices: ["Vỏ chuối, lá úa, vỏ trứng", "Pin cũ, bóng đèn huỳnh quang hỏng, ắc quy hỏng", "Giấy báo, vỏ chai nhựa, hộp giấy"], a: 1, explain: "Pin, bóng đèn huỳnh quang, ắc quy chứa chất độc hại nên phải thu gom riêng.", emoji: "🔋" },
    { q: "Nhóm nào gồm toàn động vật thở bằng mang?", choices: ["Cá chép, tôm, cua", "Cá chép, chim sẻ, tôm", "Chó, mèo, cá chép"], a: 0, explain: "Cá, tôm, cua sống dưới nước và thở bằng mang." },
    { q: "Trong ba chiếc thìa: nhôm, sắt, gỗ, chiếc nào cách nhiệt tốt nhất? (gõ 1 từ)", answer: "gỗ", alts: ["thìa gỗ", "go"], explain: "Gỗ dẫn nhiệt kém nên cách nhiệt tốt hơn kim loại." },
    { q: "Trong các vật: mộc nhĩ, nấm rơm, rau muống, nấm hương, có mấy vật là nấm? (gõ 1 số)", answer: "3", alts: ["ba"], explain: "Mộc nhĩ, nấm rơm, nấm hương là nấm; rau muống là thực vật." },
    { q: "Trong các vật: Mặt Trời, đèn pin đang bật, Mặt Trăng, ngọn nến đang cháy, có mấy vật tự phát ra ánh sáng? (gõ 1 số)", answer: "3", alts: ["ba"], explain: "Mặt Trời, đèn pin đang bật và nến đang cháy tự phát sáng; Mặt Trăng chỉ phản chiếu ánh sáng." }
  ]);

  /* ===== Đọc số liệu và vận dụng ===== */
  EXT.items("kh", 4, "so-lieu-van-dung", [
    { q: "Nhiệt độ cơ thể bạn An lúc 7 giờ là 36,8 °C, lúc 12 giờ là 38,5 °C. Nhận xét nào hợp lí?", choices: ["Lúc 12 giờ An có thể bị sốt, cần báo người lớn", "Nhiệt độ không đổi nên không sao", "An khoẻ mạnh hơn vào buổi trưa"], a: 0, explain: "Nhiệt độ 38,5 °C cao hơn mức bình thường (khoảng 37 °C) nên có thể bị sốt." },
    { q: "Nước lúc đầu đo được 20 °C, sau 10 phút đo được 70 °C. Nước nóng thêm bao nhiêu °C? (gõ 1 số)", answer: "50", alts: ["50 độ", "50 °C"], explain: "70 − 20 = 50 (°C)." },
    { q: "Lớp 4A thu gom giấy cũ: thứ hai 5 kg, thứ ba 8 kg, thứ tư 7 kg. Cả ba ngày được bao nhiêu ki-lô-gam?", choices: ["15 kg", "25 kg", "20 kg"], a: 2, explain: "5 + 8 + 7 = 20 (kg)." },
    { q: "Cây A đặt nơi có ánh sáng cao 12 cm; cây B (cùng loại, cùng được tưới nước) đặt trong tối cao 8 cm, lá vàng nhạt. Kết luận hợp lí là gì?", choices: ["Cây cần ánh sáng để phát triển tốt", "Cây phát triển tốt nhất trong tối", "Ánh sáng không ảnh hưởng gì đến cây"], a: 0, explain: "Hai cây chỉ khác nhau ở ánh sáng, và cây thiếu sáng kém phát triển hơn.", emoji: "🌱" },
    { q: "Mỗi lần rửa tay, Bình mở vòi chảy suốt dùng 2 lít. Nếu khoá vòi lúc xoa xà phòng thì chỉ dùng 1 lít. Sau 3 lần rửa, tiết kiệm được bao nhiêu lít? (gõ 1 số)", answer: "3", alts: ["3 lít", "ba"], explain: "Mỗi lần tiết kiệm 1 lít, 3 lần tiết kiệm 3 lít.", emoji: "🚰" },
    { q: "Nhãn bánh ghi: “Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng”. Em nên để bánh ở đâu?", choices: ["Ngoài sân nắng", "Trong ngăn tủ bếp khô ráo, thoáng mát", "Trong chậu nước"], a: 1, explain: "Ngăn tủ khô, thoáng và không có nắng đúng theo hướng dẫn." },
    { q: "Trong rừng có cỏ 1000 cây, thỏ 100 con, cáo 10 con. Nếu cáo bị săn hết thì số thỏ lúc đầu có xu hướng thế nào?", choices: ["Giảm mạnh", "Tăng lên", "Không đổi"], a: 1, explain: "Không còn kẻ ăn thỏ nên số thỏ tăng, nhưng sau đó có thể thiếu cỏ." },
    { q: "Bữa ăn của Nam chỉ có cơm trắng và nước tương. Bữa ăn này thiếu chủ yếu nhóm nào?", choices: ["Chất bột đường", "Thức ăn giàu chất đạm và rau xanh", "Tất cả các nhóm chất đều đủ"], a: 1, explain: "Cơm cung cấp chất bột đường, còn thiếu thức ăn giàu chất đạm, rau xanh và hoa quả." },
    { q: "Nhiệt độ trong ngày: 6 giờ 24 °C, 12 giờ 34 °C, 18 giờ 29 °C. Mấy giờ nóng nhất trong các mốc đo? (gõ 1 số)", answer: "12", alts: ["12 giờ", "12h"], explain: "34 °C là nhiệt độ cao nhất, đo lúc 12 giờ." },
    { q: "Số hạt nảy mầm mỗi ngày: ngày 1 có 0 hạt, ngày 2 có 3 hạt, ngày 3 có 7 hạt, ngày 4 có 9 hạt (số hạt tích luỹ). Ngày nào có thêm nhiều hạt nảy mầm nhất?", choices: ["Ngày 2", "Ngày 4", "Ngày 3"], a: 2, explain: "Số hạt thêm: ngày 2 là 3, ngày 3 là 4, ngày 4 là 2 nên ngày 3 nhiều nhất." },
    { q: "Nam đi ngủ lúc 21 giờ và dậy lúc 6 giờ sáng hôm sau. Nam ngủ bao nhiêu giờ?", choices: ["9 giờ", "7 giờ", "11 giờ"], a: 0, explain: "Từ 21 giờ đến 24 giờ là 3 giờ, thêm 6 giờ đến sáng là 9 giờ." },
    { q: "Ba dây đàn giống nhau, căng như nhau, dài 20 cm, 30 cm, 40 cm. Dây nào phát ra âm trầm nhất?", choices: ["Dây 20 cm", "Dây 30 cm", "Dây 40 cm"], a: 2, explain: "Dây càng dài rung càng chậm nên âm càng trầm.", emoji: "🎸" }
  ]);
