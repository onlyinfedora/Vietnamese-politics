/* Nội dung tham khảo cho ba chuyên mục về chính trị Việt Nam. */

window.TrietHoc = window.TrietHoc || {};
window.TrietHoc.Data = window.TrietHoc.Data || {};

window.TrietHoc.Data.VN_PORTAL = {
  sources: {
    charter: 'https://tulieuvankien.dangcongsan.vn/van-kien-tu-lieu-ve-dang/dieu-le-dang/dieu-le-dang-do-dai-hoi-dai-bieu-toan-quoc-lan-thu-xi-cua-dang-thong-qua-3431',
    charterRules: 'https://dangcongsan.vn/van-ban-cua-dang/quy-dinh-so-208-qd-tw-ngay-26-7-2026-cua-ban-chap-hanh-trung-uong-dang-ve-thi-hanh-dieu-le-dang.html',
    charterGuide: 'https://dangcongsan.vn/van-ban-cua-dang/huong-dan-so-02-hd-tw-ngay-07-8-2026-cua-ban-bi-thu-mot-so-van-de-cu-the-thi-hanh-dieu-le-dang.html',
    antiCorruption: 'https://dangcongsan.vn/tin-tuc/huong-dan-cong-tac-dang/nhiem-vu-cua-ban-chi-dao-trung-uong-ve-phong-chong-tham-nhung-lang-phi-tieu-cuc.html',
    congressXIV: 'https://baochinhphu.vn/toan-van-nghi-quyet-dai-hoi-dai-bieu-toan-quoc-lan-thu-xiv-cua-dang-102260206211344712.htm',
    constitution: 'https://vbpl.vn/van-ban/chi-tiet/hien-phap-nam-2013--32801',
    constitutionAmendment: 'https://baochinhphu.vn/nghi-quyet-sua-doi-bo-sung-mot-so-dieu-cua-hien-phap-nuoc-cong-hoa-xa-hoi-chu-nghia-viet-nam-102250616182817701.htm',
    localGovernment: 'https://xaydungchinhsach.chinhphu.vn/toan-van-luat-so-72-2025-qh15-to-chuc-chinh-quyen-dia-phuong-119250618161434371.htm',
    legislativeLaw: 'https://xaydungchinhsach.chinhphu.vn/toan-van-luat-so-64-2025-qh15-ban-hanh-van-ban-quy-pham-phap-luat-119250311155839688.htm',
    legislativeAmendment: 'https://vbpl.vn/van-ban/chi-tiet/178717',
    nextLegislativeLaw: 'https://xaydungchinhsach.chinhphu.vn/quoc-hoi-thong-qua-luat-van-ban-quy-pham-phap-luat-119261120092232114.htm',
    statistics: 'https://www.nso.gov.vn/du-lieu-va-so-lieu-thong-ke/2026/01/bao-cao-tinh-hinh-kinh-te-xa-hoi-quy-iv-va-nam-2025/',
    nationalPlan: 'https://quochoi.vn/tintuc/Pages/su-kien-noi-bat.aspx?ItemID=97818'
  },

  partyOrg: [
    {
      id: 'congress',
      level: 'Cơ quan lãnh đạo cao nhất',
      name: 'Đại hội đại biểu toàn quốc của Đảng',
      cycle: 'Thường lệ 5 năm một lần',
      role: 'Đánh giá nhiệm kỳ trước, quyết định đường lối và chính sách nhiệm kỳ tới, sửa đổi Cương lĩnh và Điều lệ khi cần, bầu Ban Chấp hành Trung ương.',
      note: 'Đại hội XIV diễn ra từ ngày 19 đến 23/1/2026 tại Hà Nội. Đại hội quyết định không sửa đổi Điều lệ hiện hành và bầu Ban Chấp hành Trung ương khóa XIV.'
    },
    {
      id: 'central',
      level: 'Lãnh đạo giữa hai kỳ đại hội',
      name: 'Ban Chấp hành Trung ương Đảng',
      cycle: 'Họp thường lệ 6 tháng một lần',
      role: 'Chỉ đạo thực hiện Cương lĩnh, Điều lệ và nghị quyết của Đại hội; quyết định các chủ trương của Đảng về đối nội, đối ngoại, công tác quần chúng và xây dựng Đảng.',
      note: 'Ban Chấp hành Trung ương bầu Bộ Chính trị, bầu Tổng Bí thư trong số Ủy viên Bộ Chính trị, thành lập Ban Bí thư và bầu Ủy ban Kiểm tra Trung ương.'
    },
    {
      id: 'politburo',
      level: 'Lãnh đạo và chỉ đạo thường xuyên',
      name: 'Bộ Chính trị và Ban Bí thư',
      role: 'Bộ Chính trị lãnh đạo, kiểm tra và giám sát việc thực hiện nghị quyết của Đại hội và Trung ương, đồng thời chuẩn bị các kỳ họp Trung ương. Ban Bí thư lãnh đạo công việc hằng ngày của Đảng.',
      note: 'Tổng Bí thư là thành viên Ban Bí thư. Ban Bí thư còn có một số Ủy viên Bộ Chính trị được phân công và một số Ủy viên Ban Bí thư do Ban Chấp hành Trung ương bầu.'
    },
    {
      id: 'inspection',
      level: 'Kiểm tra, giám sát và kỷ luật',
      name: 'Ủy ban Kiểm tra Trung ương',
      role: 'Thực hiện công tác kiểm tra, giám sát trong Đảng; xem xét, kết luận vi phạm và quyết định hoặc đề nghị thi hành kỷ luật theo thẩm quyền.',
      note: 'Ban Chỉ đạo Trung ương về phòng, chống tham nhũng, lãng phí, tiêu cực là một tổ chức khác, có nhiệm vụ tham mưu, chỉ đạo và phối hợp công tác phòng, chống tham nhũng, lãng phí, tiêu cực.'
    },
    {
      id: 'grassroots',
      level: 'Tổ chức đảng ở địa phương',
      name: 'Cấp ủy cấp tỉnh, đảng ủy cấp xã và chi bộ',
      role: 'Theo Quy định 208-QĐ/TW, cấp ủy cấp tỉnh quyết định thành lập đảng bộ cơ sở xã, phường, đặc khu trực thuộc mình. Đảng ủy cấp xã thành lập các tổ chức đảng trực thuộc theo quy định.',
      note: 'Chi bộ có thể được tổ chức tại thôn, tổ dân phố hoặc cơ quan, đơn vị. Đây là tổ chức đảng, không phải cơ quan chính quyền địa phương.'
    }
  ],

  partyPrinciples: [
    { name: 'Tập trung dân chủ', desc: 'Thành viên được thảo luận trước khi biểu quyết. Khi nghị quyết được thông qua theo quy định, thiểu số phục tùng đa số và cấp dưới phục tùng cấp trên.' },
    { name: 'Tự phê bình và phê bình', desc: 'Tổ chức đảng và đảng viên xem xét việc đã làm, chỉ ra hạn chế và góp ý để sửa chữa.' },
    { name: 'Đoàn kết thống nhất', desc: 'Giữ sự thống nhất trong tổ chức và hành động trên cơ sở Cương lĩnh và Điều lệ.' },
    { name: 'Gắn bó mật thiết với Nhân dân', desc: 'Theo Điều 4 Hiến pháp, Đảng phục vụ Nhân dân, chịu sự giám sát và chịu trách nhiệm trước Nhân dân về những quyết định của mình.' },
    { name: 'Hoạt động trong khuôn khổ Hiến pháp và pháp luật', desc: 'Điều 4 Hiến pháp quy định tổ chức đảng và đảng viên hoạt động trong khuôn khổ Hiến pháp và pháp luật.' }
  ],

  partyMilestones: [
    { year: '1930', title: 'Thành lập Đảng Cộng sản Việt Nam', detail: 'Đảng lấy ngày 3/2/1930 làm ngày thành lập. Hội nghị hợp nhất do Nguyễn Ái Quốc chủ trì thông qua những văn kiện hợp thành Cương lĩnh chính trị đầu tiên.', source: 'https://tulieuvankien.dangcongsan.vn/upload/3000006/20251024/df2c18f39190a1025c6059b61ae9ced5cuonglinhcachmang.pdf', sourceLabel: 'Các cương lĩnh cách mạng (PDF)' },
    { year: '1945', title: 'Cách mạng Tháng Tám và thành lập nước Việt Nam Dân chủ Cộng hòa', detail: 'Ngày 2/9, tại Quảng trường Ba Đình, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập, công bố sự ra đời của nước Việt Nam Dân chủ Cộng hòa.', source: 'https://tulieuvankien.dangcongsan.vn/van-kien-tu-lieu-ve-dang/book/lich-su-dang/lich-su-bien-nien-dang-cong-san-viet-nam-tap-3-176', sourceLabel: 'Lịch sử biên niên, tập 3' },
    { year: '1975–1976', title: 'Kết thúc chiến tranh và thống nhất về mặt nhà nước', detail: 'Chiến tranh kết thúc ngày 30/4/1975. Sau tổng tuyển cử năm 1976, Quốc hội khóa VI quyết định tên nước là Cộng hòa xã hội chủ nghĩa Việt Nam ngày 2/7/1976.', source: 'https://quochoi.vn/tulieuquochoi/anpham/Pages/anpham.aspx?AnPhamItemID=233', sourceLabel: 'Lịch sử Quốc hội Việt Nam' },
    { year: '1986', title: 'Đại hội VI khởi xướng Đổi mới', detail: 'Đại hội đề ra đường lối Đổi mới, trong đó có việc từng bước thay đổi cơ chế quản lý kinh tế tập trung quan liêu, bao cấp.', source: 'https://tulieuvankien.dangcongsan.vn/ban-chap-hanh-trung-uong-dang/dai-hoi-dang/lan-thu-vi/nien-bieu-toan-khoa-1497', sourceLabel: 'Niên biểu Đại hội VI' },
    { year: '2021', title: 'Đại hội XIII đặt mục tiêu đến năm 2030 và 2045', detail: 'Đại hội thông qua mục tiêu trở thành nước đang phát triển có công nghiệp hiện đại, thu nhập trung bình cao vào năm 2030 và nước phát triển, thu nhập cao vào năm 2045.', source: 'https://tulieuvankien.dangcongsan.vn/ban-chap-hanh-trung-uong-dang/dai-hoi-dang/lan-thu-xiii/nghi-quyet-dai-hoi-dai-bieu-toan-quoc-lan-thu-xiii-cua-dang-3663', sourceLabel: 'Nghị quyết Đại hội XIII' },
    { year: '2026', title: 'Đại hội XIV xác định nhiệm vụ giai đoạn 2026–2030', detail: 'Đại hội tiếp tục xác định các mục tiêu cho năm 2030 và 2045, đồng thời đề ra các chỉ tiêu và ba đột phá chiến lược cho nhiệm kỳ mới.', source: 'https://baochinhphu.vn/toan-van-nghi-quyet-dai-hoi-dai-bieu-toan-quoc-lan-thu-xiv-cua-dang-102260206211344712.htm', sourceLabel: 'Nghị quyết Đại hội XIV' }
  ],

  constitutionChapters: [
    {
      id: 'c1', code: 'Chương I', title: 'Chế độ chính trị',
      highlight: 'Điều 1–13',
      content: 'Hiến pháp xác định Việt Nam là quốc gia độc lập, có chủ quyền, thống nhất và toàn vẹn lãnh thổ. Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam là của Nhân dân, do Nhân dân, vì Nhân dân.',
      articles: [
        '<strong>Điều 2:</strong> Quyền lực nhà nước thuộc về Nhân dân. Quyền lực nhà nước là thống nhất, có sự phân công, phối hợp và kiểm soát giữa các cơ quan nhà nước trong việc thực hiện quyền lập pháp, hành pháp và tư pháp.',
        '<strong>Điều 4:</strong> Đảng Cộng sản Việt Nam là lực lượng lãnh đạo Nhà nước và xã hội; chịu sự giám sát và chịu trách nhiệm trước Nhân dân về những quyết định của mình.',
        '<strong>Điều 6:</strong> Nhân dân thực hiện quyền lực nhà nước bằng dân chủ trực tiếp và bằng dân chủ đại diện thông qua Quốc hội, Hội đồng nhân dân và các cơ quan khác của Nhà nước.',
        '<strong>Điều 9 và Điều 10, sửa đổi năm 2025:</strong> Mặt trận Tổ quốc Việt Nam thực hiện giám sát, phản biện xã hội và phản ánh kiến nghị của Nhân dân. Công đoàn Việt Nam là một trong năm tổ chức chính trị - xã hội trực thuộc Mặt trận, đồng thời là đại diện duy nhất của người lao động ở cấp quốc gia trong quan hệ lao động và quan hệ quốc tế về công đoàn.'
      ]
    },
    {
      id: 'c2', code: 'Chương II', title: 'Quyền con người, quyền và nghĩa vụ cơ bản của công dân',
      highlight: 'Điều 14–49',
      content: 'Quyền con người và quyền công dân được công nhận, tôn trọng, bảo vệ và bảo đảm theo Hiến pháp và pháp luật.',
      articles: [
        '<strong>Điều 16:</strong> Mọi người đều bình đẳng trước pháp luật; không ai bị phân biệt đối xử trong đời sống chính trị, dân sự, kinh tế, văn hóa và xã hội.',
        '<strong>Điều 25 và Điều 27:</strong> Công dân có các quyền như tự do ngôn luận, tiếp cận thông tin và hội họp. Công dân đủ 18 tuổi có quyền bầu cử; đủ 21 tuổi có quyền ứng cử vào Quốc hội và Hội đồng nhân dân. Việc thực hiện các quyền này do pháp luật quy định.',
        '<strong>Điều 39 và các điều 44–47:</strong> Công dân có quyền và nghĩa vụ học tập. Chương này cũng quy định các nghĩa vụ như trung thành với Tổ quốc, bảo vệ Tổ quốc, tuân theo Hiến pháp và pháp luật; mọi người có nghĩa vụ nộp thuế theo luật định.'
      ]
    },
    {
      id: 'c3', code: 'Chương III', title: 'Kinh tế, xã hội, văn hóa, giáo dục, khoa học, công nghệ và môi trường',
      highlight: 'Điều 50–63',
      content: 'Hiến pháp xác định nền kinh tế thị trường định hướng xã hội chủ nghĩa với nhiều hình thức sở hữu và nhiều thành phần kinh tế. Các chủ thể thuộc các thành phần kinh tế bình đẳng, hợp tác và cạnh tranh theo pháp luật.',
      articles: [
        '<strong>Điều 51:</strong> Kinh tế nhà nước giữ vai trò chủ đạo. Tài sản hợp pháp của cá nhân, tổ chức đầu tư, sản xuất, kinh doanh được pháp luật bảo hộ và không bị quốc hữu hóa.',
        '<strong>Điều 61 và Điều 62:</strong> Phát triển giáo dục và phát triển khoa học, công nghệ là quốc sách hàng đầu.',
        '<strong>Điều 63:</strong> Nhà nước có chính sách bảo vệ môi trường và chủ động phòng, chống thiên tai, ứng phó với biến đổi khí hậu. Điều 43 ở Chương II quy định quyền được sống trong môi trường trong lành và nghĩa vụ bảo vệ môi trường.'
      ]
    },
    {
      id: 'c5', code: 'Chương V–IX', title: 'Một số cơ quan nhà nước ở trung ương và địa phương',
      highlight: 'Tổ chức và thẩm quyền',
      content: 'Đọc cùng Điều 2: quyền lực nhà nước thống nhất, có phân công, phối hợp và kiểm soát trong việc thực hiện các quyền lập pháp, hành pháp và tư pháp.',
      articles: [
        '<strong>Quốc hội (Chương V):</strong> Là cơ quan đại biểu cao nhất của Nhân dân và cơ quan quyền lực nhà nước cao nhất; thực hiện quyền lập hiến, lập pháp, quyết định các vấn đề quan trọng và giám sát tối cao đối với hoạt động của Nhà nước.',
        '<strong>Khoản 1 Điều 84, sửa đổi năm 2025:</strong> Quy định các chủ thể có quyền trình dự án luật và dự án pháp lệnh, trong đó có Ủy ban Trung ương Mặt trận Tổ quốc Việt Nam và cơ quan trung ương của tổ chức chính trị - xã hội. Quyền của đại biểu Quốc hội được quy định riêng tại khoản 2.',
        '<strong>Chủ tịch nước (Chương VI):</strong> Là người đứng đầu Nhà nước, thay mặt nước Cộng hòa xã hội chủ nghĩa Việt Nam về đối nội và đối ngoại.',
        '<strong>Chính phủ (Chương VII):</strong> Là cơ quan hành chính nhà nước cao nhất, thực hiện quyền hành pháp và là cơ quan chấp hành của Quốc hội.',
        '<strong>Tòa án và Viện kiểm sát (Chương VIII):</strong> Tòa án nhân dân là cơ quan xét xử, thực hiện quyền tư pháp. Viện kiểm sát nhân dân thực hành quyền công tố và kiểm sát hoạt động tư pháp.',
        '<strong>Chính quyền địa phương (Chương IX):</strong> Điều 110 và Điều 111 được sửa đổi năm 2025. Theo Luật Tổ chức chính quyền địa phương, đơn vị hành chính gồm cấp tỉnh (tỉnh, thành phố trực thuộc trung ương) và cấp xã (xã, phường, đặc khu). Cấp huyện kết thúc hoạt động từ ngày 1/7/2025. Cấp chính quyền địa phương gồm Hội đồng nhân dân và Ủy ban nhân dân, có ngoại lệ do luật quy định.'
      ]
    }
  ],

  lawHierarchy: [
    { rank: 1, name: 'Hiến pháp', issuer: 'Quốc hội', width: 60, color: '#8B1515', desc: 'Hiến pháp có hiệu lực pháp lý cao nhất. Mọi văn bản pháp luật khác phải phù hợp với Hiến pháp (Điều 119).' },
    { rank: 2, name: 'Bộ luật, luật và nghị quyết của Quốc hội', issuer: 'Quốc hội', width: 70, color: '#A52020', desc: 'Ví dụ: Bộ luật Hình sự và Luật Đất đai. Đọc nội dung và căn cứ ban hành để xác định phạm vi của văn bản.' },
    { rank: 3, name: 'Văn bản của Ủy ban Thường vụ Quốc hội và Chủ tịch nước', issuer: 'Ủy ban Thường vụ Quốc hội hoặc Chủ tịch nước', width: 80, color: '#795615', desc: 'Ủy ban Thường vụ Quốc hội ban hành pháp lệnh, nghị quyết theo thẩm quyền. Chủ tịch nước có hình thức văn bản là lệnh và quyết định.' },
    { rank: 4, name: 'Văn bản của Chính phủ và Thủ tướng Chính phủ', issuer: 'Chính phủ hoặc Thủ tướng Chính phủ', width: 90, color: '#1E4E79', desc: 'Nghị định và nghị quyết là các hình thức văn bản của Chính phủ. Thủ tướng Chính phủ ban hành quyết định theo thẩm quyền.' },
    { rank: 5, name: 'Thông tư và văn bản quy phạm ở địa phương', issuer: 'Chủ thể có thẩm quyền ở trung ương hoặc địa phương', width: 100, color: '#1F6E4A', desc: 'Bộ trưởng là một trong các chủ thể ban hành thông tư. Ở địa phương, Hội đồng nhân dân ban hành nghị quyết và Ủy ban nhân dân ban hành quyết định theo thẩm quyền; pháp luật cũng quy định trường hợp Chủ tịch Ủy ban nhân dân cấp tỉnh ban hành quyết định quy phạm pháp luật.' }
  ],

  lawmakingSteps: [
    { step: '1', title: 'Xác định nhu cầu và chương trình lập pháp', desc: 'Chủ thể có quyền trình dự án luật đề xuất việc xây dựng luật. Khoản 1 và khoản 2 Điều 84 Hiến pháp quy định các chủ thể có quyền trình và quyền kiến nghị về luật.' },
    { step: '2', title: 'Xây dựng chính sách và soạn thảo', desc: 'Cơ quan chủ trì xây dựng dự thảo. Một số dự án phải thực hiện quy trình xây dựng chính sách và đánh giá tác động trước khi soạn thảo.' },
    { step: '3', title: 'Lấy ý kiến và thẩm định', desc: 'Cơ quan chủ trì lấy ý kiến theo quy định, tổng hợp, giải trình và tiếp thu. Hồ sơ được thẩm định theo trình tự áp dụng với dự án.' },
    { step: '4', title: 'Thẩm tra trước khi Quốc hội xem xét', desc: 'Hội đồng Dân tộc hoặc Ủy ban của Quốc hội được giao chủ trì thẩm tra dự án, trong đó xem xét tính hợp hiến, tính thống nhất và tính khả thi.' },
    { step: '5', title: 'Quốc hội xem xét và biểu quyết', desc: 'Quốc hội thảo luận và biểu quyết sau khi dự thảo được tiếp thu, chỉnh lý. Trình tự xem xét không mặc định kéo dài hai kỳ họp.' },
    { step: '6', title: 'Công bố và tổ chức thi hành', desc: 'Chủ tịch nước công bố luật. Cơ quan có thẩm quyền ban hành văn bản quy định chi tiết khi được giao và tổ chức thi hành.' }
  ],

  econBreakthroughs: [
    {
      id: 'inst', roman: 'Đột phá thứ nhất', title: 'Thể chế phát triển',
      details: 'Nghị quyết đề ra việc hoàn thiện pháp luật và chính sách, nâng cao năng lực thực thi, đồng thời phân cấp, phân quyền rõ hơn giữa trung ương và địa phương. Khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số được dùng để hỗ trợ phát triển.',
      prompt: 'Khi giao thêm thẩm quyền cho một địa phương, cần quy định trách nhiệm như thế nào để người dân biết cơ quan nào giải quyết công việc?'
    },
    {
      id: 'human', roman: 'Đột phá thứ hai', title: 'Nâng cao chất lượng nguồn nhân lực',
      details: 'Nghị quyết đặt trọng tâm vào chuyển đổi cơ cấu lao động, đào tạo nhân lực có trình độ cao, thu hút và trọng dụng nhân tài, đồng thời đổi mới công tác đánh giá và sử dụng cán bộ.',
      prompt: 'Chọn một ngành như công nghiệp bán dẫn hoặc năng lượng sạch. Ngành đó cần những kỹ năng nào ngoài kiến thức chuyên môn?'
    },
    {
      id: 'infra', roman: 'Đột phá thứ ba', title: 'Kết cấu hạ tầng kinh tế - xã hội',
      details: 'Nghị quyết ưu tiên kết nối các phương thức vận tải; phát triển hạ tầng công nghệ, năng lượng, văn hóa, giáo dục và thể thao; đầu tư hạ tầng phục vụ chuyển đổi số, chuyển đổi xanh và thích ứng với biến đổi khí hậu.',
      prompt: 'Chọn một tuyến giao thông hoặc công trình chống ngập. Ai có thể hưởng lợi, và cần dữ liệu gì để đánh giá tác động?'
    }
  ],

  econRegions: [
    { name: 'Trung du và miền núi phía Bắc', focus: 'Phát triển kinh tế cửa khẩu, chế biến nông lâm sản và du lịch, gắn phát triển kinh tế với bảo vệ rừng.' },
    { name: 'Đồng bằng sông Hồng', focus: 'Phát triển công nghiệp công nghệ cao, dịch vụ và kết nối cảng biển, với Hà Nội là một cực tăng trưởng quốc gia.' },
    { name: 'Bắc Trung Bộ', focus: 'Phát triển kinh tế biển, nâng hiệu quả cảng biển, khu kinh tế ven biển và khu công nghiệp.' },
    { name: 'Duyên hải Nam Trung Bộ và Tây Nguyên', focus: 'Kết nối kinh tế biển và du lịch ven biển với nông nghiệp, công nghiệp chế biến và dịch vụ ở khu vực cao nguyên.' },
    { name: 'Đông Nam Bộ', focus: 'Phát triển công nghiệp công nghệ cao, tài chính, vận tải và kho vận, với Thành phố Hồ Chí Minh là một cực tăng trưởng quốc gia.' },
    { name: 'Đồng bằng sông Cửu Long', focus: 'Phát triển nông nghiệp hiện đại, gắn sản xuất với chế biến và thích ứng với biến đổi khí hậu.' }
  ],

  vision2045: [
    { year: '2024', gdp: 4700, label: 'Số liệu công bố' },
    { year: '2025', gdp: 5026, label: 'Ước tính' },
    { year: '2030', gdp: 8500, label: 'Mục tiêu', target: true }
  ]
};
