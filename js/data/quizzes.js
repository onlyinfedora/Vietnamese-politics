/* ==========================================================================
   Data: Quizzes (24 Qs), Political Dilemma Simulator (5 Scenarios),
   3D Flashcards (20 Cards), Worldview Compass (8 Scenarios), Daily Quotes
   ========================================================================== */

window.TrietHoc = window.TrietHoc || {};
window.TrietHoc.Data = window.TrietHoc.Data || {};

window.TrietHoc.Data.DAILY_QUOTES = [
  { text: 'Các nhà triết học đã chỉ giải thích thế giới bằng nhiều cách khác nhau, song vấn đề là cải tạo thế giới.', author: 'C. Mác — Luận cương về Phơbách (1845)' },
  { text: 'Việc gì lợi cho dân, ta phải hết sức làm. Việc gì hại đến dân, ta phải hết sức tránh.', author: 'Chủ tịch Hồ Chí Minh (1945)' },
  { text: 'Con người về bản chất là một động vật chính trị.', author: 'Aristotle — Chính trị luận (Politics)' },
  { text: 'Học, học nữa, học mãi!', author: 'V.I. Lênin' },
  { text: 'Lý luận mà không liên hệ với thực tiễn là lý luận suông.', author: 'Chủ tịch Hồ Chí Minh' },
  { text: 'Để không ai lạm dụng quyền lực, phải dùng quyền lực để kiểm soát quyền lực.', author: 'Montesquieu — Tinh thần pháp luật' },
  { text: 'Không có chân lý trừu tượng, chân lý luôn luôn cụ thể.', author: 'V.I. Lênin' },
  { text: 'Sống một cuộc đời không tự soi xét thì không đáng sống.', author: 'Socrates' }
];

window.TrietHoc.Data.QUIZZES = [
  // Track 1
  { id: 'Q01', trackId: 'track-1', difficulty: 'lop10', q: 'Theo nghĩa gốc tiếng Hy Lạp cổ đại, "Philosophia" (Triết học) có nghĩa là gì?', options: ['Nghệ thuật cai trị bằng vũ lực', 'Yêu mến sự thông thái', 'Nghiên cứu riêng về văn học cổ', 'Khoa học đo đạc ruộng đất'], ans: 1, exp: 'Philosophia ghép từ Philo (yêu mến) và Sophia (sự thông thái) — khát vọng tìm kiếm bản chất sâu xa của vũ trụ và con người.' },
  { id: 'Q02', trackId: 'track-1', difficulty: 'lop10', q: 'Hai nguồn gốc cơ bản dẫn tới sự ra đời của Triết học là:', options: ['Nguồn gốc nhận thức và nguồn gốc xã hội', 'Nguồn gốc tôn giáo và nguồn gốc khí hậu', 'Nguồn gốc ngôn ngữ và nguồn gốc thương mại', 'Nguồn gốc quân sự và nguồn gốc nghệ thuật'], ans: 0, exp: 'Triết học ra đời khi tư duy trừu tượng đạt trình độ khái quát cao (nhận thức) và xã hội có phân công lao động trí óc - chân tay (xã hội).' },
  { id: 'Q03', trackId: 'track-1', difficulty: 'daihoc', q: 'Theo Ph. Ăngghen, vấn đề cơ bản lớn của mọi triết học là mối quan hệ giữa:', options: ['Cá nhân và cộng đồng', 'Tư duy với tồn tại (Ý thức và Vật chất)', 'Kinh tế và nghệ thuật', 'Lý thuyết và toán học'], ans: 1, exp: 'Mặt 1 hỏi Vật chất hay Ý thức có trước; Mặt 2 hỏi con người có nhận thức được thế giới hay không.' },
  { id: 'Q04', trackId: 'track-1', difficulty: 'daihoc', q: 'Điểm hạn chế lớn nhất của Chủ nghĩa duy vật siêu hình thế kỷ XVII–XVIII khi giải thích lịch sử xã hội là:', options: ['Quá chú trọng đấu tranh giai cấp', 'Lại trượt sang lập trường duy tâm khi giải thích các hiện tượng xã hội', 'Phủ nhận sự tồn tại của khoa học cơ học', 'Ủng hộ thuyết bất khả tri'], ans: 1, exp: 'Duy vật siêu hình đứng trên lập trường duy vật ở tự nhiên, nhưng khi giải thích lịch sử xã hội lại quy về ý chí vĩ nhân hay tư tưởng (duy tâm)!' },
  { id: 'Q05', trackId: 'track-1', difficulty: 'daihoc', q: 'Ba phát minh lớn của Khoa học Tự nhiên thế kỷ XIX làm tiền đề cho sự ra đời Triết học Mác là:', options: ['Thuyết tương đối, Cơ học lượng tử, Bản đồ gen', 'Định luật bảo toàn và chuyển hóa năng lượng, Học thuyết tế bào, Học thuyết tiến hóa Darwin', 'Định luật vạn vật hấp dẫn, Kính viễn vọng, Máy in', 'Tia X, Điện tử học, Phóng xạ tự nhiên'], ans: 1, exp: 'Ba phát minh này chứng minh thế giới vật chất thống nhất, liên hệ và phát triển biện chứng!' },
  { id: 'Q06', trackId: 'track-1', difficulty: 'lop10', q: 'C. Mác đã kế thừa trực tiếp 3 nguồn gốc lý luận nào của thế kỷ XIX?', options: ['Triết học cổ điển Đức, Kinh tế chính trị cổ điển Anh, Chủ nghĩa xã hội không tưởng Pháp', 'Triết học Trung cổ, Kinh tế trọng nông, Thần học Hy Lạp', 'Chủ nghĩa hiện sinh, Chủ nghĩa thực dụng, Kinh tế học Keynes', 'Nho giáo, Đạo giáo, Pháp gia'], ans: 0, exp: 'Hegel và Feuerbach (Đức) + Adam Smith và David Ricardo (Anh) + Saint-Simon, Fourier, Owen (Pháp).' },

  // Track 2
  { id: 'Q07', trackId: 'track-2', difficulty: 'daihoc', q: 'Theo Định nghĩa Vật chất của V.I. Lênin (1909), thuộc tính chung nhất và cơ bản nhất của Vật chất là:', options: ['Có khối lượng và chiếm một khoảng không gian hữu hình', 'Tồn tại khách quan, độc lập với ý thức và cảm giác của con người', 'Không bao giờ bị phân chia thành hạt nhỏ hơn', 'Chỉ gồm các nguyên tử hóa học'], ans: 1, exp: 'Nhờ lấy "thực tại khách quan" làm thuộc tính duy nhất, định nghĩa của Lênin luôn đúng kể cả với sóng điện từ, trường hấp dẫn hay vật chất tối!' },
  { id: 'Q08', trackId: 'track-2', difficulty: 'lop10', q: 'Yếu tố nào giữ vai trò quyết định trực tiếp đến nguồn gốc xã hội của Ý thức?', options: ['Khí hậu ôn hòa và rừng rậm', 'Lao động và Ngôn ngữ', 'Bản năng sinh tồn đơn thuần', 'Giấc mơ ban đêm'], ans: 1, exp: 'Lao động giúp hoàn thiện bộ óc, giác quan và tạo nhu cầu giao tiếp; từ đó Ngôn ngữ ra đời làm "vỏ vật chất của tư duy".' },
  { id: 'Q09', trackId: 'track-2', difficulty: 'daihoc', q: 'Từ mối quan hệ biện chứng giữa Vật chất và Ý thức, nguyên tắc phương pháp luận hàng đầu là:', options: ['Chỉ cần có quyết tâm cao là làm được mọi thứ bất chấp hoàn cảnh', 'Ngồi chờ điều kiện vật chất tự chín muồi mới hành động', 'Tôn trọng tính khách quan kết hợp phát huy tính năng động chủ quan', 'Tuyệt đối hóa ý thức cá nhân'], ans: 2, exp: 'Vừa chống bệnh chủ quan duy ý chí (coi thường thực tế), vừa chống thụ động, ỷ lại!' },
  { id: 'Q10', trackId: 'track-2', difficulty: 'lop10', q: 'Một học sinh nóng vội muốn giỏi tiếng Anh sau 3 ngày mà bỏ qua quá trình rèn luyện tích lũy hằng ngày là vi phạm quy luật nào và mắc bệnh gì?', options: ['Quy luật Lượng - Chất; mắc bệnh tả khuynh (nôn nóng, đốt cháy giai đoạn)', 'Quy luật Lượng - Chất; mắc bệnh hữu khuynh (bảo thủ)', 'Quy luật Phủ định; phủ định sạch trơn', 'Quy luật Giá trị; cạnh tranh không lành mạnh'], ans: 0, exp: 'Chưa tích lũy đủ Lượng trong giới hạn Độ đã đòi thực hiện Bước nhảy là bệnh tả khuynh (chủ quan nóng vội).' },
  { id: 'Q11', trackId: 'track-2', difficulty: 'daihoc', q: 'Trong Quy luật thống nhất và đấu tranh của các mặt đối lập, nhận định nào sau đây CHÍNH XÁC nhất?', options: ['Thống nhất là tuyệt đối, đấu tranh là tương đối', 'Thống nhất là tương đối, tạm thời; còn đấu tranh là tuyệt đối', 'Cả hai đều là tuyệt đối', 'Mâu thuẫn chỉ có hại nên phải xóa sạch mọi mặt đối lập'], ans: 1, exp: 'Thống nhất gắn với đứng im tương đối; đấu tranh gắn với vận động tuyệt đối của vật chất!' },
  { id: 'Q12', trackId: 'track-2', difficulty: 'lop10', q: 'Hai đặc trưng cơ bản của "Phủ định biện chứng" là gì?', options: ['Tính chủ quan và tính phá hủy hoàn toàn', 'Tính khách quan và tính kế thừa', 'Tính ngẫu nhiên và tính lặp lại y hệt', 'Tính thần bí và tính bất biến'], ans: 1, exp: 'Phủ định biện chứng tự nảy sinh từ mâu thuẫn bên trong (khách quan) và giữ lại, nâng cao hạt nhân tích cực của cái cũ (kế thừa).' },
  { id: 'Q13', trackId: 'track-2', difficulty: 'daihoc', q: 'Hình thức nào của hoạt động Thực tiễn là cơ bản nhất và quyết định nhất?', options: ['Hoạt động thực nghiệm khoa học', 'Hoạt động sản xuất vật chất', 'Hoạt động sáng tác nghệ thuật', 'Hoạt động thể thao'], ans: 1, exp: 'Sản xuất vật chất tạo ra điều kiện sống tối thiểu cho mọi hoạt động chính trị, khoa học và tinh thần khác.' },
  { id: 'Q14', trackId: 'track-2', difficulty: 'daihoc', q: 'Trong cặp phạm trù Nguyên nhân - Kết quả, điều nào sau đây ĐÚNG?', options: ['Kết quả luôn có trước nguyên nhân', 'Cứ cái gì xuất hiện trước đều là nguyên nhân của cái xuất hiện sau', 'Nguyên nhân sinh ra kết quả, nhưng kết quả có thể tác động trở lại nguyên nhân', 'Một nguyên nhân chỉ có thể sinh ra duy nhất một kết quả'], ans: 2, exp: 'Lưu ý: Ngày đến trước đêm nhưng ngày không phải nguyên nhân sinh ra đêm! Và kết quả (vd: giáo dục tốt) có thể quay lại làm nguyên nhân thúc đẩy kinh tế.' },

  // Track 3
  { id: 'Q15', trackId: 'track-3', difficulty: 'daihoc', q: 'Trong Lực lượng sản xuất, nhân tố nào giữ vai trò hàng đầu, quyết định nhất; và yếu tố nào trong Tư liệu sản xuất năng động, cách mạng nhất?', options: ['Người lao động — và Công cụ lao động', 'Đất đai — và Nhà xưởng', 'Tiền vốn — và Kho bãi', 'Pháp luật — và Ngân sách'], ans: 0, exp: 'Ghi nhớ "cặp đôi vàng" thi Đại học này: Người lao động là nhân tố quyết định nhất; Công cụ lao động là yếu tố năng động, cách mạng nhất!' },
  { id: 'Q16', trackId: 'track-3', difficulty: 'lop10', q: 'Trong 3 mặt của Quan hệ sản xuất, quan hệ nào giữ vai trò quyết định nhất?', options: ['Quan hệ phân phối sản phẩm', 'Quan hệ sở hữu đối với tư liệu sản xuất', 'Quan hệ giao tiếp đồng nghiệp', 'Quan hệ quảng cáo sản phẩm'], ans: 1, exp: 'Ai nắm quyền sở hữu tư liệu sản xuất chủ yếu sẽ chi phối cách tổ chức quản lý và cách phân phối thành quả lao động.' },
  { id: 'Q17', trackId: 'track-3', difficulty: 'daihoc', q: 'Trong Kiến trúc thượng tầng của xã hội có giai cấp, bộ phận nào có quyền lực mạnh nhất và tác động trực tiếp nhất đến Cơ sở hạ tầng?', options: ['Nghệ thuật và văn học', 'Nhà nước', 'Các câu lạc bộ thể thao', 'Phong tục tập quán địa phương'], ans: 1, exp: 'Nhà nước nắm quyền lập pháp, hành pháp, tư pháp, ngân sách và sức mạnh cưỡng chế hợp pháp nên tác động mạnh và trực tiếp nhất lên kinh tế.' },
  { id: 'Q18', trackId: 'track-3', difficulty: 'daihoc', q: 'Theo Kinh tế Chính trị Mác - Lênin, tính hai mặt của lao động sản xuất hàng hóa là:', options: ['Lao động nông nghiệp và lao động công nghiệp', 'Lao động cụ thể (tạo giá trị sử dụng) và Lao động trừu tượng (tạo giá trị)', 'Lao động trong nước và lao động xuất khẩu', 'Lao động ban ngày và lao động ban đêm'], ans: 1, exp: 'Đây chính là phát kiến thiên tài giúp C. Mác xây dựng hoàn chỉnh lý luận Giá trị và Giá trị thặng dư.' },
  { id: 'Q19', trackId: 'track-3', difficulty: 'daihoc', q: 'Một xí nghiệp tư bản có ngày làm việc 10 giờ, trong đó thời gian lao động tất yếu (tạo ra v) là 4 giờ, thời gian lao động thặng dư (tạo ra m) là 6 giờ. Tỷ suất giá trị thặng dư (m\') bằng bao nhiêu?', options: ['40%', '60%', '100%', '150%'], ans: 3, exp: 'Áp dụng công thức m\' = (t\' / t) × 100% = (6 / 4) × 100% = 150%! Bạn vừa giải ngon lành một bài tập kinh tế chính trị cấp Đại học rồi đấy!' },
  { id: 'Q20', trackId: 'track-3', difficulty: 'lop10', q: 'Luận điểm nổi tiếng của C. Mác về bản chất con người là:', options: ['Bản chất con người là bất biến từ lúc sinh ra đến lúc chết', 'Trong tính hiện thực của nó, bản chất con người là tổng hòa những quan hệ xã hội', 'Con người chỉ là sinh vật bản năng thuần túy', 'Bản chất con người tách rời hoàn toàn khỏi lịch sử'], ans: 1, exp: 'Con người vừa là sản phẩm của hoàn cảnh xã hội, vừa là chủ thể sáng tạo làm biến đổi chính hoàn cảnh đó!' },

  // Track 4
  { id: 'Q21', trackId: 'track-4', difficulty: 'lop10', q: 'Đâu KHÔNG phải là một trong 3 đặc trưng cơ bản của Nhà nước?', options: ['Quản lý cư dân theo đơn vị hành chính - lãnh thổ', 'Thiết lập bộ máy quyền lực công đặc biệt', 'Ban hành pháp luật và thu thuế bắt buộc', 'Quản lý mọi thành viên hoàn toàn dựa trên quan hệ huyết thống thị tộc'], ans: 3, exp: 'Quản lý theo huyết thống là đặc trưng của thị tộc nguyên thủy; Nhà nước quản lý công dân theo lãnh thổ hành chính.' },
  { id: 'Q22', trackId: 'track-4', difficulty: 'lop10', q: 'Theo Hiến pháp Việt Nam năm 2013, quyền lực nhà nước được tổ chức theo nguyên tắc nào?', options: ['Thống nhất, có sự phân công, phối hợp, kiểm soát giữa các cơ quan nhà nước trong việc thực hiện quyền lập pháp, hành pháp, tư pháp', 'Tập trung toàn bộ vào một cá nhân duy nhất không cần giám sát', 'Chia cắt hoàn toàn thành 3 nhà nước độc lập', 'Không cần Hiến pháp thành văn'], ans: 0, exp: 'Điều 2 nêu nguyên tắc quyền lực nhà nước là thống nhất, có sự phân công, phối hợp và kiểm soát. Điều này không bị sửa đổi bởi Nghị quyết 203/2025/QH15.' },
  { id: 'Q23', trackId: 'track-4', difficulty: 'daihoc', q: 'Khái niệm "Quyền lực mềm" (Soft Power) trong Khoa học Chính trị hiện đại do Joseph Nye đề xuất nói về điều gì?', options: ['Sử dụng vũ khí hạng nhẹ', 'Khả năng thu hút và thuyết phục người khác thông qua giá trị văn hóa, đạo đức, thể chế và uy tín chính sách thay vì ép buộc', 'Cắt giảm toàn bộ ngân sách nhà nước', 'Chỉ dùng truyền thông quảng cáo'], ans: 1, exp: 'Chính khách tài năng biết kết hợp quyền lực cứng (pháp luật, nguồn lực) với quyền lực mềm (uy tín, văn hóa, lòng tin) thành Quyền lực thông minh!' },
  { id: 'Q24', trackId: 'track-4', difficulty: 'lop10', q: 'Bốn chữ vàng đạo đức công vụ trong tác phẩm kinh điển năm 1949 của Chủ tịch Hồ Chí Minh là:', options: ['Nhanh – Mạnh – Rộng – Sâu', 'Cần – Kiệm – Liêm – Chính', 'Giàu – Sang – Quyền – Thế', 'Tĩnh – Lặng – Ẩn – Dật'], ans: 1, exp: 'Cần, Kiệm, Liêm, Chính — gắn với Chí công vô tư — là nền tảng đạo đức bất biến của người cán bộ chính trị.' },

  // Track 5: Aristotle, quan hệ quốc tế và Đổi mới
  { id: 'Q25', trackId: 'track-5', difficulty: 'lop10', q: 'Trong Chính trị luận, Aristotle gọi con người là “động vật chính trị” để nhấn mạnh điều gì?', options: ['Ai cũng phải nắm quyền', 'Con người sống trong cộng đồng và dùng ngôn ngữ để bàn về công bằng và lợi ích chung', 'Con người thích tranh cãi vô nghĩa', 'Chính trị tách rời hoàn toàn khỏi đạo đức'], ans: 1, exp: 'Theo Aristotle, đời sống thành bang là môi trường để con người phát triển và hướng đến đời sống tốt đẹp.' },
  { id: 'Q26', trackId: 'track-5', difficulty: 'daihoc', q: 'Trong quyển IV của Chính trị luận, Aristotle mô tả chính thể hỗn hợp (Polity) kết hợp các yếu tố của hai chính thể nào?', options: ['Đầu sỏ và dân chủ, theo nghĩa Aristotle dùng', 'Quân chủ và quý tộc', 'Quân chủ và bạo chúa', 'Quý tộc và bạo chúa'], ans: 0, exp: 'Aristotle phân tích cách kết hợp các thiết chế và vai trò của tầng lớp trung lưu đối với sự ổn định.' },
  { id: 'Q27', trackId: 'track-5', difficulty: 'lop10', q: 'Quan điểm của Aristotle về vai trò của pháp luật gợi liên hệ đến nguyên tắc hiện đại nào?', options: ['Quyền lực cá nhân không bị giới hạn', 'Thượng tôn hiến pháp và pháp luật', 'Phủ nhận mọi thiết chế nhà nước', 'Tách luật pháp khỏi đời sống cộng đồng'], ans: 1, exp: 'Pháp luật có thể giới hạn sự tùy tiện của người nắm quyền, dù cách hiểu hiện đại không đồng nhất với Aristotle.' },
  { id: 'Q28', trackId: 'track-5', difficulty: 'lop10', q: 'Văn bản quốc tế nào quy định lãnh hải, vùng đặc quyền kinh tế và thềm lục địa?', options: ['Hiệp ước Véc-xai năm 1919', 'Công ước Liên Hợp Quốc về Luật Biển năm 1982', 'Hiệp định thương mại dầu mỏ', 'Công ước về bản quyền âm nhạc'], ans: 1, exp: 'Công ước quy định các vùng biển và quyền của quốc gia ven biển; không quyết định chủ quyền lãnh thổ đối với đảo hay quần đảo.' },
  { id: 'Q29', trackId: 'track-5', difficulty: 'daihoc', q: 'Nguyên tắc nào nằm trong chính sách quốc phòng “bốn không” của Việt Nam?', options: ['Không tham gia liên minh quân sự', 'Không giao thương xuất khẩu hàng hóa', 'Không tham gia Liên Hợp Quốc', 'Không xây dựng lực lượng bảo vệ Tổ quốc'], ans: 0, exp: 'Sách trắng Quốc phòng Việt Nam năm 2019 nêu chính sách này, trong đó có nguyên tắc không tham gia liên minh quân sự.' },
  { id: 'Q30', trackId: 'track-5', difficulty: 'daihoc', q: 'Có thể dùng nguyên tắc nào để phân tích việc khởi xướng Đổi mới tại Đại hội VI năm 1986?', options: ['Chủ quan duy ý chí', 'Tôn trọng điều kiện khách quan và điều chỉnh quan hệ sản xuất phù hợp với trình độ của lực lượng sản xuất', 'Phủ định mọi thành quả trước đó', 'Giữ nguyên cơ chế bất kể tình hình thay đổi'], ans: 1, exp: 'Một cách liên hệ với chủ nghĩa duy vật lịch sử là xem việc điều chỉnh cơ chế quản lý kinh tế đã tác động thế nào đến sản xuất.' }
];

window.TrietHoc.Data.DILEMMAS = [
  {
    id: 'D01',
    title: 'Chọn vị trí khu công nghiệp gần vùng đất ngập nước',
    role: 'Chủ tịch Ủy ban nhân dân tỉnh',
    context: 'Một tập đoàn bán dẫn đề xuất xây nhà máy tại tỉnh bạn và dự kiến tạo thêm việc làm. Khu đất đề xuất nằm sát vùng đất ngập nước giúp thoát lũ và là nguồn sinh kế của khoảng 800 hộ dân ven sông.',
    choices: [
      {
        id: 'A',
        label: 'Duyệt ngay lập tức theo đúng yêu cầu tập đoàn để không mất nhà đầu tư',
        impacts: { economy: 92, equity: 30, trust: 38, sustainability: 25 },
        dialectic: '<strong>Góc nhìn Biện chứng:</strong> Quyết định này rơi vào <em>phiến diện</em> — chỉ thấy mặt tăng trưởng kinh tế ngắn hạn (một mặt của mâu thuẫn) mà bỏ qua mối liên hệ phổ biến với môi trường và đời sống 800 hộ dân. Nếu lũ lụt xảy ra hoặc khiếu kiện kéo dài, chính hạ tầng kinh tế cũng sẽ chịu tổn hại nặng nề!'
      },
      {
        id: 'B',
        label: 'Từ chối thẳng dự án để bảo tồn nguyên trạng 100% vùng đất ngập nước',
        impacts: { economy: 35, equity: 68, trust: 65, sustainability: 92 },
        dialectic: '<strong>Góc nhìn Biện chứng:</strong> Bảo vệ sinh thái là rất đáng quý, nhưng nhìn theo <em>phương pháp siêu hình</em> ("hoặc kinh tế, hoặc môi trường") sẽ bỏ lỡ cơ hội nâng cấp Lực lượng sản xuất địa phương. Chính khách cần tìm cách <em>giải quyết mâu thuẫn ở trình độ cao hơn</em> thay vì đóng cửa!'
      },
      {
        id: 'C',
        label: 'Đàm phán dời vị trí sang vùng đất công nghiệp quy hoạch cách 8km + hỗ trợ hạ tầng kết nối + lập quỹ đào tạo nghề miễn phí cho con em 800 hộ dân và yêu cầu nhà máy đạt chuẩn xả thải tuần hoàn',
        impacts: { economy: 84, equity: 88, trust: 91, sustainability: 86 },
        dialectic: '<strong>Góc nhìn Biện chứng — XUẤT SẮC!</strong> Bạn đã vận dụng hoàn hảo <em>Quan điểm Toàn diện</em> và <em>Phủ định biện chứng</em>: không đánh đổi môi trường lấy tăng trưởng đơn thuần, mà dùng năng lực quản trị của Kiến trúc thượng tầng để chuyển hóa xung đột thành giải pháp cùng thắng (win-win) bền vững!'
      }
    ]
  },
  {
    id: 'D02',
    title: 'Phân bổ ngân sách giáo dục địa phương',
    role: 'Giám đốc Sở Giáo dục và Đào tạo',
    context: 'Tỉnh vừa được cấp thêm 500 tỷ đồng phát triển giáo dục. Hội đồng tranh luận gay gắt giữa 2 đề xuất: (1) Xây 1 trường trung học phổ thông Chuyên siêu hiện đại ở trung tâm để săn huy chương quốc tế; (2) Nâng cấp toàn bộ 45 trường vùng sâu vùng xa đang thiếu phòng tin học, thư viện và nhà bán trú.',
    choices: [
      {
        id: 'A',
        label: 'Dồn toàn bộ 500 tỷ xây siêu trường Chuyên tại trung tâm thành phố',
        impacts: { economy: 68, equity: 28, trust: 42, sustainability: 50 },
        dialectic: '<strong>Góc nhìn Biện chứng:</strong> Coi trọng mũi nhọn nhưng làm khoét sâu bất bình đẳng cơ hội học tập (mâu thuẫn giữa trung tâm và vùng khó khăn). Giáo dục công lập mang sứ mệnh thúc đẩy công bằng xã hội — không thể để hàng vạn học sinh vùng xa tụt lại!'
      },
      {
        id: 'B',
        label: 'Phân bổ 75% nâng cấp trường vùng xa + thiết lập hệ thống lớp học kết nối trực tuyến từ trường Chuyên về các trường xã, 25% đầu tư phòng Lab chuẩn quốc tế dùng chung cho học sinh giỏi toàn tỉnh',
        impacts: { economy: 82, equity: 92, trust: 93, sustainability: 90 },
        dialectic: '<strong>Góc nhìn Biện chứng — BẢN LĨNH CHÍNH KHÁCH!</strong> Bạn giải quyết hài hòa cặp phạm trù <em>Cái chung (mặt bằng dân trí toàn tỉnh)</em> và <em>Cái riêng (bồi dưỡng nhân tài)</em> bằng công nghệ kết nối, lan tỏa tri thức đỉnh cao tới cả học sinh vùng khó khăn!'
      },
      {
        id: 'C',
        label: 'Chia đều tăm tắp 500 tỷ cho tất cả 200 trường trong tỉnh, mỗi trường 2,5 tỷ',
        impacts: { economy: 55, equity: 60, trust: 58, sustainability: 52 },
        dialectic: '<strong>Góc nhìn Biện chứng:</strong> Đây là biểu hiện của <em>chủ nghĩa bình quân (chiết trung)</em>! Chia đều dàn trải khiến trường giàu thừa tiền còn trường nghèo vẫn chưa đủ Lượng để tạo Bước nhảy về cơ sở vật chất. Chính sách công đúng phải phân bổ theo <em>trọng tâm và nhu cầu lịch sử - cụ thể</em>!'
      }
    ]
  },
  {
    id: 'D03',
    title: 'Xử lý tin sai về quy định giao thông',
    role: 'Người phát ngôn của chính quyền thành phố',
    context: 'Thành phố vừa thông qua quy định mới siết chặt nồng độ cồn và xe máy đi vào làn buýt nhanh. Trong 24 giờ, nhiều tài khoản mạng xã hội tung tin đồn thất thiệt rằng "sẽ cấm toàn bộ xe máy cá nhân vào tháng tới", gây hoang mang lớn cho người lao động tự do.',
    choices: [
      {
        id: 'A',
        label: 'Im lặng chờ tin đồn tự lắng xuống vì "mình làm đúng rồi không cần giải thích"',
        impacts: { economy: 50, equity: 45, trust: 26, sustainability: 40 },
        dialectic: '<strong>Góc nhìn Biện chứng:</strong> Bỏ quên vai trò của <em>Ý thức xã hội</em> và truyền thông chính sách! Trong kỷ nguyên số, khoảng trống thông tin chính thống sẽ lập tức bị tin giả lấp đầy, làm xói mòn niềm tin nhân dân.'
      },
      {
        id: 'B',
        label: 'Công bố ngay infographic + video 60 giây dễ hiểu giải thích đúng quy định, mở tọa đàm livestream đối thoại trực tiếp với tài xế công nghệ và xử lý nghiêm tài khoản cố tình bịa đặt theo đúng pháp luật',
        impacts: { economy: 84, equity: 86, trust: 94, sustainability: 88 },
        dialectic: '<strong>Góc nhìn Biện chứng — QUYỀN LỰC THÔNG MINH!</strong> Bạn kết hợp nhuần nhuyễn <em>Quyền lực mềm</em> (minh bạch, đối thoại lắng nghe người lao động) với <em>Quyền lực cứng</em> (pháp quyền xử lý tin giả có chủ đích), biến khủng hoảng thành cơ hội củng cố đồng thuận xã hội!'
      },
      {
        id: 'C',
        label: 'Tạm hủy luôn toàn bộ quy định mới vì sợ dư luận phản ứng',
        impacts: { economy: 48, equity: 50, trust: 40, sustainability: 35 },
        dialectic: '<strong>Góc nhìn Biện chứng:</strong> Đây là thái độ <em>chạy theo hiện tượng bề nổi</em> mà đánh mất bản chất đúng đắn của chính sách bảo vệ tính mạng người dân. Chính khách bản lĩnh lắng nghe góp ý hợp lý, nhưng không dao động trước tin giả!'
      }
    ]
  },
  {
    id: 'D04',
    title: 'Tự động hóa và việc làm trong ngành dệt may',
    role: 'Thành viên tổ công tác về việc làm',
    context: 'Các doanh nghiệp dệt may đang đầu tư vào máy móc tự động và trí tuệ nhân tạo. Trong tình huống này, tổ công tác dự báo khoảng 30.000 lao động phổ thông có nguy cơ mất việc trong ba năm tới.',
    choices: [
      {
        id: 'A',
        label: 'Cấm doanh nghiệp dùng AI và robot để giữ nguyên toàn bộ việc làm thủ công',
        impacts: { economy: 25, equity: 52, trust: 45, sustainability: 22 },
        dialectic: '<strong>Góc nhìn Biện chứng:</strong> Đi ngược lại <em>Quy luật QHSX phù hợp với trình độ phát triển của LLSX</em>! Cản trở công nghệ sẽ khiến doanh nghiệp trong nước thua sạch trên thị trường quốc tế — cuối cùng cả 30.000 công nhân vẫn mất việc khi nhà máy phá sản!'
      },
      {
        id: 'B',
        label: 'Thả nổi hoàn toàn theo thị trường: ai không theo kịp công nghệ thì tự chịu',
        impacts: { economy: 86, equity: 20, trust: 28, sustainability: 42 },
        dialectic: '<strong>Góc nhìn Biện chứng:</strong> Đây là mặt trái cực đoan của thị trường không có sự điều tiết xã hội. Để 30.000 gia đình rơi vào thất nghiệp sẽ gây bất ổn xã hội nghiêm trọng và vi phạm mục tiêu nhân văn của Nhà nước vì nhân dân.'
      },
      {
        id: 'C',
        label: 'Khuyến khích doanh nghiệp nâng cấp AI nhưng yêu cầu trích một phần quỹ chuyển đổi + Nhà nước tài trợ chương trình đào tạo lại (Reskilling) thành kỹ thuật viên vận hành hệ thống, thương mại điện tử và dịch vụ chăm sóc cộng đồng',
        impacts: { economy: 88, equity: 90, trust: 92, sustainability: 92 },
        dialectic: '<strong>Góc nhìn Biện chứng — ĐỈNH CAO QUẢN TRỊ HIỆN ĐẠI!</strong> Bạn mở đường cho Lực lượng sản xuất (AI) tiến lên đồng thời nâng cấp chính <em>Người lao động</em> và điều chỉnh <em>Quan hệ phân phối</em> để không ai bị bỏ lại phía sau trong kỷ nguyên số!'
      }
    ]
  },
  {
    id: 'D05',
    title: 'Xung đột lợi ích khi đấu thầu dự án cầu vượt',
    role: 'Trưởng ban quản lý dự án',
    context: 'Có 2 nhà thầu vào vòng cuối xây cây cầu huyết mạch: Nhà thầu X có năng lực kỹ thuật cao nhất, giá hợp lý, tiến độ chuẩn; Nhà thầu Y (là người quen thân của một lãnh đạo cấp trên) đề nghị "lại quả" 5% và ngỏ ý sẽ giúp bạn thăng tiến nhanh nếu cho họ trúng thầu dù năng lực yếu hơn.',
    choices: [
      {
        id: 'A',
        label: 'Chọn Nhà thầu X dựa trên tiêu chí kỹ thuật minh bạch, công khai toàn bộ hồ sơ chấm thầu lên cổng thông tin điện tử và kiên quyết từ chối mọi tác động không đúng luật',
        impacts: { economy: 92, equity: 95, trust: 96, sustainability: 95 },
        dialectic: '<strong>Tư tưởng Hồ Chí Minh — CẦN, KIỆM, LIÊM, CHÍNH!</strong> Bạn đã giữ trọn phẩm chất tối thượng của người chính khách chân chính: <em>Liêm khiết và Chí công vô tư</em>. Một cây cầu an toàn cho hàng triệu người dân và sự minh bạch của pháp quyền quý giá hơn mọi chức tước đổi bằng tham nhũng!'
      },
      {
        id: 'B',
        label: 'Chia đôi gói thầu cho cả hai để "dĩ hòa vi quý", không mất lòng cấp trên',
        impacts: { economy: 55, equity: 45, trust: 42, sustainability: 48 },
        dialectic: '<strong>Góc nhìn Biện chứng:</strong> Thỏa hiệp vô nguyên tắc với tiêu cực không phải là "hài hòa" mà là dung túng cho mầm mống tham nhũng phát triển (lượng sai phạm nhỏ tích tụ thành chất tha hóa!).'
      },
      {
        id: 'C',
        label: 'Ưu ái Nhà thầu Y để đổi lấy cơ hội thăng tiến cho bản thân',
        impacts: { economy: 30, equity: 15, trust: 10, sustainability: 18 },
        dialectic: '<strong>Cảnh báo lịch sử:</strong> Khi người làm chính trị đặt lợi ích cá nhân lên trên lợi ích nhân dân, mọi kiến thức triết học đều trở nên vô nghĩa. Phản bội niềm tin nhân dân là con đường dẫn tới sự sụp đổ tất yếu của mọi sự nghiệp công quyền!'
      }
    ]
  }
];

window.TrietHoc.Data.FLASHCARDS = [
  { id: 'FC01', tag: 'Nhập môn', term: 'Vấn đề cơ bản của Triết học', def: 'Mối quan hệ giữa Tư duy và Tồn tại (Ý thức và Vật chất), gồm 2 mặt: Bản thể luận (cái nào có trước?) và Nhận thức luận (có nhận thức được thế giới không?).', tip: 'Trích tác phẩm của Ph. Ăngghen (1886).' },
  { id: 'FC02', tag: 'DVBC', term: 'Định nghĩa Vật chất (V.I. Lênin)', def: 'Vật chất là phạm trù triết học dùng để chỉ thực tại khách quan được đem lại cho con người trong cảm giác, được cảm giác chép lại, chụp lại, phản ánh và tồn tại không lệ thuộc vào cảm giác.', tip: 'Thuộc tính cốt lõi: THỰC TẠI KHÁCH QUAN.' },
  { id: 'FC03', tag: 'DVBC', term: 'Ý thức', def: 'Hình ảnh chủ quan của thế giới khách quan; là sự phản ánh năng động, sáng tạo hiện thực khách quan vào bộ óc người trên cơ sở Lao động và Ngôn ngữ.', tip: 'Nguồn gốc xã hội (Lao động + Ngôn ngữ) quyết định trực tiếp.' },
  { id: 'FC04', tag: 'DVBC', term: 'Vận động', def: 'Mọi sự biến đổi nói chung — là phương thức tồn tại và thuộc tính cố hữu của vật chất (5 hình thức: cơ học, vật lý, hóa học, sinh học, xã hội).', tip: 'Đứng im chỉ là tương đối, tạm thời; vận động là tuyệt đối.' },
  { id: 'FC05', tag: 'Biện chứng', term: 'Nguyên lý Mối liên hệ phổ biến', def: 'Mọi sự vật, hiện tượng không tồn tại cô lập mà luôn quy định, tác động và chuyển hóa lẫn nhau một cách khách quan, phổ biến, đa dạng.', tip: 'Rút ra: Quan điểm Toàn diện và Lịch sử - Cụ thể.' },
  { id: 'FC06', tag: 'Biện chứng', term: 'Độ — Điểm nút — Bước nhảy', def: 'Độ: khoảng giới hạn mà lượng đổi chưa làm chất đổi. Điểm nút: giới hạn tại đó lượng đổi đủ làm chất đổi. Bước nhảy: sự chuyển hóa từ chất cũ sang chất mới.', tip: 'Nằm trong Quy luật Lượng - Chất (chỉ ra CÁCH THỨC phát triển).' },
  { id: 'FC07', tag: 'Biện chứng', term: 'Bệnh Tả khuynh vs. Hữu khuynh', def: 'Tả khuynh: chủ quan nóng vội, muốn nhảy vọt khi chưa tích lũy đủ Lượng. Hữu khuynh: bảo thủ trì trệ, không dám thực hiện Bước nhảy khi lượng đã chín muồi.', tip: 'Ứng dụng cực hay trong học tập và cải cách chính sách!' },
  { id: 'FC08', tag: 'Biện chứng', term: 'Quy luật Mâu thuẫn', def: 'Hạt nhân của phép biện chứng: sự thống nhất (tương đối) và đấu tranh (tuyệt đối) giữa các mặt đối lập là nguồn gốc, động lực bên trong của sự phát triển.', tip: 'Trả lời câu hỏi NGUỒN GỐC và ĐỘNG LỰC.' },
  { id: 'FC09', tag: 'Biện chứng', term: 'Phủ định biện chứng', def: 'Quá trình tự thân phủ định do mâu thuẫn bên trong (tính khách quan) và giữ lại, cải biến các yếu tố tích cực của cái cũ (tính kế thừa), tạo đường xoắn ốc đi lên.', tip: 'Đối lập với "phủ định sạch trơn" siêu hình.' },
  { id: 'FC10', tag: 'Nhận thức', term: 'Thực tiễn', def: 'Toàn bộ hoạt động vật chất có mục đích, mang tính lịch sử - xã hội của con người nhằm cải tạo tự nhiên và xã hội (3 hình thức: sản xuất vật chất, chính trị - xã hội, thực nghiệm khoa học).', tip: 'Tiêu chuẩn DUY NHẤT kiểm tra Chân lý!' },
  { id: 'FC11', tag: 'Phạm trù', term: 'Nguyên nhân vs. Nguyên cớ', def: 'Nguyên nhân là sự tác động bên trong thực sự sinh ra kết quả; Nguyên cớ chỉ là sự kiện bề ngoài ngẫu nhiên làm cái cớ châm ngòi.', tip: 'VD: Mâu thuẫn đế quốc (nguyên nhân) vs Vụ ám sát 1914 (nguyên cớ).' },
  { id: 'FC12', tag: 'Phạm trù', term: 'Bản chất vs. Hiện tượng', def: 'Bản chất là tổng hợp mối liên hệ tất nhiên, ổn định bên trong; Hiện tượng là biểu hiện ra bên ngoài (có thể xuyên tạc bản chất thành giả tượng).', tip: 'Chính khách không bao giờ chỉ đọc tiêu đề bề nổi!' },
  { id: 'FC13', tag: 'DVLS', term: 'Lực lượng Sản xuất (LLSX)', def: 'Biểu hiện mối quan hệ giữa con người với tự nhiên trong sản xuất, gồm Người lao động (hàng đầu) và Tư liệu sản xuất (trong đó Công cụ lao động năng động nhất).', tip: 'Khoa học - Công nghệ và AI ngày nay là LLSX trực tiếp.' },
  { id: 'FC14', tag: 'DVLS', term: 'Quan hệ Sản xuất (QHSX)', def: 'Quan hệ giữa người với người trong quá trình sản xuất, gồm 3 mặt: Sở hữu TLSX (quyết định nhất), Tổ chức quản lý, và Phân phối sản phẩm.', tip: 'Quy luật cơ bản nhất: QHSX phải phù hợp với trình độ LLSX.' },
  { id: 'FC15', tag: 'DVLS', term: 'Cơ sở Hạ tầng (CSHT)', def: 'Toàn bộ những Quan hệ sản xuất hợp thành cơ cấu kinh tế của một xã hội nhất định (gồm QHSX thống trị, tàn dư, mầm mống).', tip: 'TUYỆT ĐỐI KHÔNG NHẦM với hạ tầng cầu đường, điện nước!' },
  { id: 'FC16', tag: 'DVLS', term: 'Kiến trúc Thượng tầng (KTTT)', def: 'Toàn bộ hệ thống quan điểm tư tưởng (chính trị, pháp quyền, triết học, đạo đức...) cùng các thiết chế tương ứng (Nhà nước, Đảng, Tòa án...) hình thành trên CSHT.', tip: 'Nhà nước là yếu tố tác động mạnh nhất lên CSHT.' },
  { id: 'FC17', tag: 'kinh tế chính trị', term: 'Giá trị Thặng dư (m)', def: 'Bộ phận giá trị mới dôi ra ngoài giá trị sức lao động (v) do công nhân làm thuê sáng tạo ra và bị nhà tư bản chiếm không.', tip: 'G = c + v + m  |  m\' = (m / v) × 100%.' },
  { id: 'FC18', tag: 'Chính trị', term: 'Nhà nước Pháp quyền', def: 'Kiểu tổ chức nhà nước mà ở đó Hiến pháp và Pháp luật giữ vị trí tối thượng, quyền lực được kiểm soát và bảo vệ quyền con người, quyền công dân.', tip: 'Đối lập với "nhân trị" chuyên chế.' },
  { id: 'FC19', tag: 'Chính trị', term: 'Chu trình Chính sách Công', def: '5 giai đoạn khép kín: (1) Nhận diện vấn đề → (2) Hoạch định → (3) Ban hành quyết định → (4) Tổ chức thực thi → (5) Đánh giá hậu kiểm.', tip: 'Luôn kiểm chứng bằng đời sống thực tế của dân!' },
  { id: 'FC20', tag: 'Hồ Chí Minh', term: 'Cần – Kiệm – Liêm – Chính', def: 'Bốn trụ cột đạo đức cách mạng của người cán bộ chính trị gắn với "Chí công vô tư" và tư tưởng "Lấy dân làm gốc".', tip: 'Tác phẩm kinh điển năm 1949 của Chủ tịch Hồ Chí Minh.' },
  { id: 'FC21', tag: 'Aristotle', term: 'Zoon Politikon (Động vật Chính trị)', def: 'Luận điểm nổi tiếng trong "Chính trị luận" của Aristotle: con người có ngôn ngữ và lương tri công lý, chỉ phát triển trọn vẹn trong cộng đồng thành bang (Polis).', tip: 'Mục đích tối cao của Polis là Eudaimonia (Hạnh phúc chung)!' },
  { id: 'FC22', tag: 'Aristotle', term: 'Chính thể hỗn hợp (Polity)', def: 'Trong Chính trị luận, Aristotle mô tả chính thể hỗn hợp như một sự kết hợp các yếu tố dân chủ và đầu sỏ.', tip: 'Quyển IV cũng bàn về vai trò của tầng lớp trung lưu đối với sự ổn định của chính thể.' },
  { id: 'FC23', tag: 'Đối ngoại Việt Nam', term: 'Ngoại giao cây tre Việt Nam', def: 'Hình tượng gốc vững, thân chắc và cành uyển chuyển diễn tả sự kiên định về nguyên tắc, sức mạnh từ nội lực và sự linh hoạt trong đối ngoại.', tip: 'Liên hệ với đường lối độc lập, tự chủ, đa phương hóa và đa dạng hóa quan hệ đối ngoại.' },
  { id: 'FC24', tag: 'Luật quốc tế', term: 'Công ước Liên Hợp Quốc về Luật Biển năm 1982', def: 'Công ước quy định các vùng biển, quyền và nghĩa vụ của các quốc gia. Chiều rộng lãnh hải tối đa là 12 hải lý, vùng đặc quyền kinh tế tối đa là 200 hải lý tính từ đường cơ sở.', tip: 'Phân biệt chủ quyền đối với lãnh thổ với quyền chủ quyền trong vùng đặc quyền kinh tế.' },
  { id: 'FC25', tag: 'Lý luận chính trị', term: 'Quy định số 350-QĐ/TW', def: 'Quy định ngày 29/8/2025 của Ban Bí thư về đối tượng, tiêu chuẩn và phân cấp đào tạo lý luận chính trị trình độ trung cấp và cao cấp.', tip: 'Quy định này thay Quy định số 57-QĐ/TW và không còn quy định đào tạo sơ cấp. Đào tạo cán bộ không đồng nhất với các môn lý luận chính trị ở đại học.' }
];

window.TrietHoc.Data.COMPASS_QUESTIONS = [
  {
    q: 'Khi bắt đầu giải quyết một vấn đề nóng ở trường hoặc xã hội, phản xạ đầu tiên của bạn là:',
    a: { text: 'Đi thu thập số liệu thực tế, lắng nghe người trong cuộc rồi mới rút ra giải pháp', axis: 'mat', val: 1 },
    b: { text: 'Suy ngẫm theo lý tưởng hoàn hảo trong đầu trước rồi tìm cách đưa thực tế theo khuôn đó', axis: 'mat', val: -1 }
  },
  {
    q: 'Khi thấy một quan điểm trái ngược hoàn toàn với mình trong buổi tranh biện:',
    a: { text: 'Phân tích xem họ có "hạt nhân hợp lý" nào không để tổng hợp thành góc nhìn sâu hơn', axis: 'dia', val: 1 },
    b: { text: 'Phân rạch ròi 100% trắng - đen: đã trái ý mình thì chắc chắn sai hoàn toàn', axis: 'dia', val: -1 }
  },
  {
    q: 'Bạn nhìn nhận sự thay đổi của xã hội trong 20 năm tới như thế nào?',
    a: { text: 'Công nghệ (AI, năng lượng sạch) thay đổi cách sản xuất tất yếu kéo theo luật pháp và chính trị phải đổi mới', axis: 'mat', val: 1 },
    b: { text: 'Chỉ cần thay đổi khẩu hiệu đạo đức là xã hội tự khắc biến đổi mà không cần thay đổi kinh tế', axis: 'mat', val: -1 }
  },
  {
    q: 'Khi đánh giá một nhân vật lịch sử cách đây 200 năm:',
    a: { text: 'Đặt họ vào đúng bối cảnh lịch sử - cụ thể thời đó để thấy cả công lao lẫn hạn chế khách quan', axis: 'dia', val: 1 },
    b: { text: 'Dùng nguyên thước đo hiện đại ngày nay để phán xét cứng nhắc hoàn toàn tốt hoặc xấu', axis: 'dia', val: -1 }
  },
  {
    q: 'Khi muốn chinh phục điểm A+ Triết học Đại học hoặc mục tiêu chính trị lớn:',
    a: { text: 'Lập kế hoạch tích lũy từng bước mỗi tuần để chờ thời điểm chín muồi tạo bước nhảy', axis: 'dia', val: 1 },
    b: { text: 'Chờ cảm hứng bất chợt trỗi dậy rồi học dồn 1 đêm là đủ bứt phá', axis: 'dia', val: -1 }
  },
  {
    q: 'Theo bạn, sức mạnh bền vững nhất của một nhà lãnh đạo chính trị đến từ đâu?',
    a: { text: 'Từ việc thấu hiểu thực tiễn đời sống, pháp luật minh bạch và niềm tin của nhân dân', axis: 'mat', val: 1 },
    b: { text: 'Từ sự bí ẩn, uy quyền tuyệt đối không cần giải trình với ai', axis: 'mat', val: -1 }
  }
];
