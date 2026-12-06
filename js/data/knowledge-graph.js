/* ==========================================================================
   Data: Interactive Concept Knowledge Graph (22 Interconnected Concepts)
   ========================================================================== */

window.TrietHoc = window.TrietHoc || {};
window.TrietHoc.Data = window.TrietHoc.Data || {};

window.TrietHoc.Data.KNOWLEDGE_GRAPH = {
  categories: {
    ontology: { label: 'Thế giới quan và bản thể', color: '#9B1C1C' },
    dialectics: { label: 'Phép biện chứng duy vật', color: '#B4842E' },
    history: { label: 'Duy vật lịch sử và kinh tế chính trị', color: '#1F6E4A' },
    politics: { label: 'Khoa học chính trị', color: '#1E4E79' }
  },
  nodes: [
    {
      id: 'triet-hoc', label: 'Triết học', x: 460, y: 70, cat: 'ontology', r: 30, lessonId: 'L01',
      short: 'Hệ thống quan điểm lý luận chung nhất về thế giới và vị trí con người.',
      analogy: 'Giống như bản đồ vệ tinh toàn cầu dẫn đường cho mọi khoa học cụ thể và mọi chiến lược chính trị.',
      formula: 'Hạt nhân lý luận của Thế giới quan + Phương pháp luận chung nhất'
    },
    {
      id: 'vat-chat', label: 'Vật chất', x: 250, y: 165, cat: 'ontology', r: 32, lessonId: 'L04',
      short: 'Thực tại khách quan được đem lại cho con người trong cảm giác và tồn tại không lệ thuộc vào cảm giác (V.I. Lênin).',
      analogy: 'Dù bạn có thích hay không, trọng lực, sóng Wi-Fi hay tình hình kinh tế thật vẫn tồn tại độc lập với ý muốn của bạn.',
      formula: 'Thuộc tính cơ bản nhất: Thực tại khách quan • Phương thức tồn tại: Vận động'
    },
    {
      id: 'y-thuc', label: 'Ý thức', x: 670, y: 165, cat: 'ontology', r: 30, lessonId: 'L04',
      short: 'Hình ảnh chủ quan của thế giới khách quan; sản phẩm của bộ óc người cùng Lao động và Ngôn ngữ.',
      analogy: 'Không chỉ là tấm gương soi thụ động mà như kiến trúc sư có thể vẽ bản thiết kế tương lai rồi hiện thực hóa nó.',
      formula: 'Vật chất quyết định Ý thức ↔ Ý thức tác động trở lại qua Thực tiễn'
    },
    {
      id: 'thuc-tien', label: 'Thực tiễn', x: 460, y: 225, cat: 'dialectics', r: 28, lessonId: 'L06',
      short: 'Hoạt động vật chất có mục đích, mang tính lịch sử - xã hội của con người nhằm cải tạo tự nhiên và xã hội.',
      analogy: 'Cầu nối biến kế hoạch trong đầu thành kết quả ngoài đời, và là "thước đo" duy nhất kiểm chứng ai đúng ai sai.',
      formula: 'Cơ sở • Động lực • Mục đích của Nhận thức • Tiêu chuẩn của Chân lý'
    },
    {
      id: 'chan-ly', label: 'Chân lý', x: 785, y: 255, cat: 'dialectics', r: 23, lessonId: 'L06',
      short: 'Tri thức phù hợp với hiện thực khách quan và đã được thực tiễn kiểm nghiệm.',
      analogy: 'Chân lý không đứng yên bất biến trên giấy mà luôn gắn với bối cảnh lịch sử - cụ thể.',
      formula: 'Tính khách quan • Tương đối và Tuyệt đối • Tính cụ thể'
    },
    {
      id: 'mlh-pho-bien', label: 'Mối liên hệ phổ biến', x: 115, y: 275, cat: 'dialectics', r: 26, lessonId: 'L05',
      short: 'Mọi sự vật, hiện tượng đều tác động, quy định và chuyển hóa lẫn nhau trong chỉnh thể thống nhất.',
      analogy: 'Một quyết định tăng giá xăng lập tức kéo theo chi phí vận tải, giá rau chợ, lạm phát và thu nhập người dân.',
      formula: 'Rút ra: Quan điểm Toàn diện và Quan điểm Lịch sử - Cụ thể'
    },
    {
      id: 'phat-trien', label: 'Sự phát triển', x: 295, y: 310, cat: 'dialectics', r: 27, lessonId: 'L05',
      short: 'Quá trình vận động tiến lên từ thấp đến cao, từ kém hoàn thiện đến hoàn thiện hơn.',
      analogy: 'Giống hành trình học tập: không đi đường thẳng tắp mà có lúc vấp ngã, nhưng tổng thể luôn tiến lên tầm cao mới.',
      formula: 'Rút ra: Quan điểm Phát triển — ủng hộ cái mới hợp quy luật'
    },
    {
      id: 'luong-chat', label: 'Quy luật Lượng - Chất', x: 115, y: 405, cat: 'dialectics', r: 26, lessonId: 'L05',
      short: 'Tích lũy đủ về Lượng trong giới hạn Độ đến Điểm nút sẽ tạo ra Bước nhảy về Chất.',
      analogy: 'Nước nóng từ 1°C đến 99°C vẫn là lỏng (Độ); chạm 100°C (Điểm nút) hóa hơi (Bước nhảy sang Chất mới).',
      formula: 'Chỉ ra CÁCH THỨC phát triển • Chống tả khuynh và hữu khuynh'
    },
    {
      id: 'mau-thuan', label: 'Quy luật Mâu thuẫn', x: 295, y: 430, cat: 'dialectics', r: 29, lessonId: 'L05',
      short: 'Hạt nhân của phép biện chứng: sự thống nhất và đấu tranh giữa các mặt đối lập tạo nên động lực tự thân.',
      analogy: 'Cung và Cầu trong kinh tế, hay Phản biện và Bảo vệ luận điểm trong tranh luận giúp tư duy tiến bộ.',
      formula: 'Chỉ ra NGUỒN GỐC và ĐỘNG LỰC bên trong của sự phát triển'
    },
    {
      id: 'phu-dinh', label: 'Phủ định của Phủ định', x: 465, y: 360, cat: 'dialectics', r: 25, lessonId: 'L05',
      short: 'Sự phát triển đi lên theo đường xoắn ốc thông qua phủ định biện chứng (khách quan và có kế thừa).',
      analogy: 'Hạt thóc → Cây lúa (phủ định 1) → Bông lúa nhiều hạt mới (phủ định 2 — cao hơn điểm xuất phát!).',
      formula: 'Chỉ ra KHUYNH HƯỚNG phát triển theo đường xoắn ốc đi lên'
    },
    {
      id: 'sx-vat-chat', label: 'Sản xuất Vật chất', x: 640, y: 365, cat: 'history', r: 27, lessonId: 'L07',
      short: 'Hoạt động nền tảng quyết định sự sinh tồn và vận động của toàn bộ lịch sử xã hội loài người.',
      analogy: 'Trước khi làm thơ hay làm chính trị, con người phải sản xuất lương thực, nhà ở và công cụ lao động.',
      formula: 'Phương thức sản xuất = Lực lượng sản xuất + Quan hệ sản xuất'
    },
    {
      id: 'llsx', label: 'Lực lượng Sản xuất', x: 545, y: 480, cat: 'history', r: 28, lessonId: 'L07',
      short: 'Tổng hợp Người lao động và Tư liệu sản xuất (nhất là Công cụ lao động và Khoa học Công nghệ).',
      analogy: 'Từ cái cày gỗ đến máy kéo rồi đến chip bán dẫn và AI — đây là động cơ năng động nhất của lịch sử.',
      formula: 'Người lao động (hàng đầu) + Công cụ lao động (năng động nhất)'
    },
    {
      id: 'qhsx', label: 'Quan hệ Sản xuất', x: 750, y: 480, cat: 'history', r: 27, lessonId: 'L07',
      short: 'Quan hệ giữa người với người trong sản xuất: Sở hữu TLSX, Tổ chức quản lý và Phân phối sản phẩm.',
      analogy: 'Chiếc áo thể chế kinh tế: phải vừa vặn với tầm vóc công nghệ thì đất nước mới tăng tốc.',
      formula: 'Quy luật: QHSX phải phù hợp với trình độ phát triển của LLSX'
    },
    {
      id: 'csht', label: 'Cơ sở Hạ tầng', x: 635, y: 585, cat: 'history', r: 27, lessonId: 'L08',
      short: 'Toàn bộ các Quan hệ sản xuất hợp thành cơ cấu kinh tế của một xã hội nhất định (KHÔNG phải cầu đường!).',
      analogy: 'Phần móng kinh tế của cả "tòa nhà xã hội" — nơi quyết định hệ thống chính trị và luật pháp phía trên.',
      formula: 'CSHT (Kinh tế) quyết định KTTT (Chính trị - Tư tưởng)'
    },
    {
      id: 'gia-tri-thang-du', label: 'Giá trị Thặng dư (m)', x: 855, y: 585, cat: 'history', r: 25, lessonId: 'L09',
      short: 'Phần giá trị mới dôi ra ngoài giá trị sức lao động do công nhân tạo ra trong nền sản xuất tư bản chủ nghĩa.',
      analogy: 'Bí mật kinh tế mà C. Mác giải mã trong bộ Tư bản: nguồn gốc lợi nhuận tư bản đến từ sức lao động sống.',
      formula: 'G = c + v + m  |  Tỷ suất m\' = (m / v) × 100%'
    },
    {
      id: 'kttt', label: 'Kiến trúc Thượng tầng', x: 430, y: 585, cat: 'politics', r: 29, lessonId: 'L08',
      short: 'Hệ thống quan điểm tư tưởng (chính trị, pháp quyền, đạo đức...) và các thiết chế tương ứng (Nhà nước, Đảng...).',
      analogy: 'Bộ não điều hành và khung luật lệ của xã hội: có sức tác động ngược cực mạnh lên kinh tế!',
      formula: 'Tác động trở lại CSHT — mạnh mẽ nhất thông qua NHÀ NƯỚC'
    },
    {
      id: 'nha-nuoc', label: 'Nhà nước Pháp quyền', x: 245, y: 585, cat: 'politics', r: 30, lessonId: 'L10',
      short: 'Thiết chế quyền lực công đặc biệt ra đời từ tư hữu và phân hóa giai cấp; ngày nay hướng tới thượng tôn Hiến pháp.',
      analogy: 'Nhạc trưởng của xã hội: vừa giữ kỷ cương pháp luật, vừa kiến tạo hạ tầng, giáo dục, y tế cho toàn dân.',
      formula: 'Của nhân dân • Do nhân dân • Vì nhân dân (Lập pháp • Hành pháp • Tư pháp)'
    },
    {
      id: 'dan-chu', label: 'Dân chủ và Công dân', x: 95, y: 545, cat: 'politics', r: 24, lessonId: 'L11',
      short: 'Quyền lực thuộc về nhân dân: Dân biết, dân bàn, dân làm, dân kiểm tra, dân giám sát, dân thụ hưởng.',
      analogy: 'Năng lượng giúp nhà nước luôn trong sạch, tránh xa quan liêu và lắng nghe hơi thở đời sống.',
      formula: 'Dân chủ trực tiếp + Dân chủ đại diện + Trách nhiệm giải trình'
    },
    {
      id: 'chinh-sach', label: 'Chính sách Công', x: 245, y: 700, cat: 'politics', r: 25, lessonId: 'L11',
      short: 'Chuỗi quyết định có mục đích của Nhà nước nhằm giải quyết vấn đề chung của cộng đồng.',
      analogy: 'Từ giảm ùn tắc giao thông đến miễn học phí phổ thông: mọi giấc mơ đẹp đều phải hóa thành chính sách khả thi.',
      formula: '5 bước: Nhận diện → Hoạch định → Quyết định → Thực thi → Đánh giá'
    },
    {
      id: 'tu-tuong-hcm', label: 'Tư tưởng Hồ Chí Minh', x: 455, y: 700, cat: 'politics', r: 28, lessonId: 'L12',
      short: 'Vận dụng sáng tạo Chủ nghĩa Mác - Lênin vào thực tiễn Việt Nam: Độc lập dân tộc gắn liền với chủ nghĩa xã hội.',
      analogy: 'Kim chỉ nam đạo đức và bản lĩnh cho thế hệ trẻ Việt Nam: Cần - Kiệm - Liêm - Chính, Lấy dân làm gốc.',
      formula: 'Dĩ bất biến, ứng vạn biến • Đức là gốc, gắn chặt Đức với Tài'
    },
    {
      id: 'aristotle-politics', label: 'Chính trị luận', x: 85, y: 670, cat: 'politics', r: 27, lessonId: 'L13',
      short: 'Kiệt tác của Aristotle: Con người là Động vật Chính trị (Zoon Politikon), mục đích Nhà nước là Hạnh phúc chung (Eudaimonia).',
      analogy: 'Soi chiếu 6 thể chế bằng 1 câu hỏi vàng: Cầm quyền vì Lợi ích chung hay vì Lợi ích ích kỷ?',
      formula: 'Polity (Chính thể Hỗn hợp) • Trung dung • Pháp luật là lý trí không dục vọng'
    },
    {
      id: 'ngoai-giao-cay-tre', label: 'Đối ngoại Việt Nam', x: 675, y: 700, cat: 'politics', r: 26, lessonId: 'L14',
      short: 'Việt Nam theo đường lối đối ngoại độc lập, tự chủ, đa phương hóa và đa dạng hóa quan hệ.',
      analogy: 'Hình tượng cây tre kết hợp sự kiên định về nguyên tắc với linh hoạt trong cách ứng xử.',
      formula: 'Đối tác – Đối tượng biện chứng • Hòa bình, hợp tác cùng phát triển'
    },
    {
      id: 'llct-3-cap', label: 'Lý luận chính trị', x: 855, y: 700, cat: 'politics', r: 25, lessonId: 'L15',
      short: 'Giáo trình bậc đại học và đào tạo lý luận chính trị cho cán bộ là hai hệ thống riêng.',
      analogy: 'Chẳng hạn, học môn Triết học Mác - Lênin ở đại học không tương đương với đào tạo trung cấp lý luận chính trị.',
      formula: 'Quy định số 350-QĐ/TW quy định hai trình độ đào tạo cán bộ: trung cấp và cao cấp.'
    }
  ],
  edges: [
    { from: 'triet-hoc', to: 'vat-chat', label: 'Mặt 1 vấn đề cơ bản' },
    { from: 'triet-hoc', to: 'y-thuc', label: 'Mặt 1 và 2 vấn đề cơ bản' },
    { from: 'vat-chat', to: 'y-thuc', label: 'Quyết định ↔ Tác động lại' },
    { from: 'y-thuc', to: 'thuc-tien', label: 'Tác động qua thực tiễn' },
    { from: 'vat-chat', to: 'thuc-tien', label: 'Cải tạo thực tại' },
    { from: 'thuc-tien', to: 'chan-ly', label: 'Tiêu chuẩn kiểm nghiệm' },
    { from: 'vat-chat', to: 'mlh-pho-bien', label: 'Vận động trong liên hệ' },
    { from: 'mlh-pho-bien', to: 'phat-trien', label: 'Hai nguyên lý cơ bản' },
    { from: 'phat-trien', to: 'luong-chat', label: 'Cách thức' },
    { from: 'phat-trien', to: 'mau-thuan', label: 'Nguồn gốc và Động lực' },
    { from: 'phat-trien', to: 'phu-dinh', label: 'Khuynh hướng xoắn ốc' },
    { from: 'thuc-tien', to: 'sx-vat-chat', label: 'Hình thức cơ bản nhất' },
    { from: 'sx-vat-chat', to: 'llsx', label: 'Nội dung vật chất' },
    { from: 'sx-vat-chat', to: 'qhsx', label: 'Hình thức xã hội' },
    { from: 'llsx', to: 'qhsx', label: 'Quyết định ↔ Phù hợp' },
    { from: 'qhsx', to: 'csht', label: 'Tổng hòa tạo nên' },
    { from: 'qhsx', to: 'gia-tri-thang-du', label: 'Bóc tách trong CNTB' },
    { from: 'csht', to: 'kttt', label: 'Quyết định ↔ Tác động lại' },
    { from: 'kttt', to: 'nha-nuoc', label: 'Thiết chế mạnh nhất' },
    { from: 'nha-nuoc', to: 'dan-chu', label: 'Quyền lực của dân' },
    { from: 'nha-nuoc', to: 'chinh-sach', label: 'Công cụ quản trị' },
    { from: 'kttt', to: 'tu-tuong-hcm', label: 'Sáng tạo tại Việt Nam' },
    { from: 'tu-tuong-hcm', to: 'chinh-sach', label: 'Đạo đức và Đường lối' },
    { from: 'aristotle-politics', to: 'nha-nuoc', label: 'Ma trận 6 Thể chế và Pháp quyền' },
    { from: 'aristotle-politics', to: 'dan-chu', label: 'Polity và Công dân' },
    { from: 'tu-tuong-hcm', to: 'ngoai-giao-cay-tre', label: 'Dĩ bất biến, ứng vạn biến' },
    { from: 'ngoai-giao-cay-tre', to: 'llct-3-cap', label: 'Liên hệ với công cuộc Đổi mới' },
    { from: 'csht', to: 'llct-3-cap', label: '40 năm Đổi mới VN' }
  ]
};
