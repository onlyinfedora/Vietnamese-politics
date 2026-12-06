/* ==========================================================================
   Data: Curriculum Tracks + Lessons Part 1 (Track 1 và Track 2: L01 - L06)
   Tailored for Grade 10 learners bridging to University Marxist-Leninist Philosophy
   ========================================================================== */

window.TrietHoc = window.TrietHoc || {};
window.TrietHoc.Data = window.TrietHoc.Data || {};

window.TrietHoc.Data.TRACKS = [
  {
    id: 'track-1',
    number: 'Chặng 01',
    title: 'Nhập môn triết học',
    subtitle: 'Triết học là gì? Tìm hiểu chủ nghĩa duy vật, chủ nghĩa duy tâm và sự ra đời của triết học Mác.',
    cover: 'assets/images/portrait-ancient.jpg',
    color: 'crimson'
  },
  {
    id: 'track-2',
    number: 'Chặng 02',
    title: 'Chủ nghĩa duy vật biện chứng',
    subtitle: 'Vật chất và ý thức, các nguyên lý, quy luật, phạm trù của phép biện chứng và lý luận nhận thức.',
    cover: 'assets/images/concept-dialectics.jpg',
    color: 'gold'
  },
  {
    id: 'track-3',
    number: 'Chặng 03',
    title: 'Duy vật lịch sử và kinh tế chính trị',
    subtitle: 'Lực lượng sản xuất, quan hệ sản xuất, cơ sở hạ tầng, kiến trúc thượng tầng và giá trị thặng dư.',
    cover: 'assets/images/portrait-marx.jpg',
    color: 'crimson'
  },
  {
    id: 'track-4',
    number: 'Chặng 04',
    title: 'Nhà nước và chính sách công',
    subtitle: 'Nhà nước pháp quyền, dân chủ, chính sách công và tư tưởng Hồ Chí Minh.',
    cover: 'assets/images/concept-politics.jpg',
    color: 'sapphire'
  },
  {
    id: 'track-5',
    number: 'Chặng 05',
    title: 'Tư tưởng chính trị và quan hệ quốc tế',
    subtitle: 'Chính trị luận của Aristotle, quan hệ quốc tế, đối ngoại Việt Nam và công cuộc Đổi mới.',
    cover: 'assets/images/tu-lieu/aristotle-portrait.webp',
    color: 'gold'
  }
];

window.TrietHoc.Data.LESSONS_PART1 = [
  {
    id: 'L01',
    trackId: 'track-1',
    code: 'Chương 1.1',
    title: 'Triết học là gì?',
    duration: '12 phút đọc',
    xp: 120,
    level: 'Nhập môn',
    summary: 'Nguồn gốc của triết học và cách đặt câu hỏi về thế giới, con người và đời sống chung.',
    storyHook: 'Một nhóm muốn dùng quỹ chung để tổ chức văn nghệ, nhóm khác muốn hỗ trợ người dân vùng lũ. Khi phải chọn, bạn sẽ dựa vào nguyên tắc nào để dung hòa mong muốn của các bên?',
    coreSections: [
      {
        heading: '1. Nguồn gốc của từ “triết học”',
        body: `<p>Triết học không phải là thứ lý thuyết xa rời cuộc sống. Tên gọi của nó ở cả phương Đông lẫn phương Tây đều chứa đựng khát vọng rất nhân văn:</p>
        <ul>
          <li><strong>Phương Tây (Hy Lạp cổ đại):</strong> <em>Philosophia</em> = <em>Philo</em> (yêu mến) + <em>Sophia</em> (sự thông thái). Triết gia là người <strong>khao khát tìm hiểu bản chất sâu xa của vũ trụ và con người</strong>, chứ không tự nhận mình đã biết hết mọi thứ.</li>
          <li><strong>Phương Đông (Trung Hoa cổ đại):</strong> Chữ <em>Triết</em> (哲) nghĩa là trí tuệ, sự hiểu biết sâu sắc về đạo lý làm người và quy luật trị quốc.</li>
          <li><strong>Ấn Độ cổ đại:</strong> <em>Darshana</em> nghĩa là "chiêm ngưỡng" — con đường nhìn thấu chân lý bằng lý trí tỉnh táo.</li>
        </ul>`
      },
      {
        heading: '2. Hai nguồn gốc của triết học',
        body: `<p>Triết học ra đời vào khoảng thế kỷ VIII – VI trước Công nguyên ở cả phương Đông (Ấn Độ, Trung Quốc) và phương Tây (Hy Lạp) khi hội tụ đủ hai điều kiện:</p>
        <div class="compare-table-wrap">
          <table class="compare-table">
            <thead>
              <tr><th>Nguồn gốc</th><th>Nội dung</th><th>Ví dụ lịch sử</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Nguồn gốc nhận thức</strong></td>
                <td>Trí óc con người đã đạt đến trình độ <em>tư duy trừu tượng</em>: không chỉ nhìn thấy "một cái cây", mà biết khái quát thành quy luật chung của tự nhiên.</td>
                <td>Thales (Hy Lạp) đặt câu hỏi: "Đằng sau muôn vật biến đổi, yếu tố khởi nguyên chung của vũ trụ là gì?" (Ông trả lời: Nước).</td>
              </tr>
              <tr>
                <td><strong>Nguồn gốc xã hội</strong></td>
                <td>Xã hội xuất hiện <em>phân công lao động trí óc và lao động chân tay</em>, có giai cấp và nhà nước. Một tầng lớp trí thức có thời gian suy tư và hệ thống hóa tư tưởng.</td>
                <td>Quảng trường Agora ở Athens hay thời Xuân Thu - Chiến Quốc ở Trung Hoa (Bách gia chư tử tranh luận về cách trị nước).</td>
              </tr>
            </tbody>
          </table>
        </div>`
      },
      {
        heading: '3. Triết học khác gì các khoa học cụ thể?',
        body: `<p>Mỗi khoa học cụ thể giống như một chiếc <strong>kính hiển vi</strong> soi cực kỹ vào một lĩnh vực (Vật lý nghiên cứu vật chất chuyển động cơ học/điện từ; Sinh học nghiên cứu sự sống; Sử học nghiên cứu quá khứ). Còn <strong>Triết học giống như bản đồ vệ tinh toàn cầu</strong>: nó nghiên cứu <em>những quy luật chung nhất</em> chi phối cả Tự nhiên, Xã hội và Tư duy con người.</p>
        <p>Từ đó, Triết học trao cho bạn hai vũ khí tối thượng:</p>
        <ul>
          <li><strong>Thế giới quan (Worldview):</strong> Toàn bộ quan điểm của bạn về thế giới và vị trí của con người trong thế giới đó (từ thế giới quan thần thoại → tôn giáo → triết học khoa học).</li>
          <li><strong>Phương pháp luận (Methodology):</strong> Hệ thống nguyên tắc chỉ đạo cách bạn quan sát, đặt câu hỏi, phân tích chính sách và giải quyết khủng hoảng.</li>
        </ul>`
      }
    ],
    diagramSvg: `<svg viewBox="0 0 760 300" width="100%" role="img" aria-label="Cấu trúc Triết học và các khoa học cụ thể">
      <rect x="180" y="16" width="400" height="82" rx="12" fill="#9B1C1C"/>
      <text x="380" y="43" text-anchor="middle" fill="#FFFDF8" font-weight="700" font-size="15">TRIẾT HỌC MÁC - LÊNIN</text>
      <text x="380" y="65" text-anchor="middle" fill="#F3D185" font-size="12"><tspan x="380">Quy luật chung nhất:</tspan><tspan x="380" dy="18">Tự nhiên • Xã hội • Tư duy</tspan></text>
      <path d="M 380 98 L 140 138 M 380 98 L 380 138 M 380 98 L 620 138" fill="none" stroke="#B4842E" stroke-width="2"/>
      <rect x="20" y="138" width="240" height="142" rx="12" fill="var(--bg-surface)" stroke="#B4842E" stroke-width="1.5"/>
      <text x="140" y="165" text-anchor="middle" fill="var(--ink-primary)" font-weight="700" font-size="14"><tspan x="140">Chức năng</tspan><tspan x="140" dy="20">Thế giới quan</tspan></text>
      <text x="140" y="216" text-anchor="middle" fill="var(--ink-secondary)" font-size="12"><tspan x="140">Định hướng niềm tin, lý tưởng,</tspan><tspan x="140" dy="19">nhân sinh quan khoa học</tspan></text>
      <rect x="280" y="138" width="200" height="142" rx="12" fill="var(--bg-surface)" stroke="#9B1C1C" stroke-width="1.5"/>
      <text x="380" y="165" text-anchor="middle" fill="var(--ink-primary)" font-weight="700" font-size="14"><tspan x="380">Chức năng</tspan><tspan x="380" dy="20">Phương pháp luận</tspan></text>
      <text x="380" y="216" text-anchor="middle" fill="var(--ink-secondary)" font-size="12"><tspan x="380">Nguyên tắc toàn diện,</tspan><tspan x="380" dy="19">phát triển, lịch sử - cụ thể</tspan><tspan x="380" dy="19">khi hành động</tspan></text>
      <rect x="500" y="138" width="240" height="142" rx="12" fill="var(--bg-surface)" stroke="#1E4E79" stroke-width="1.5"/>
      <text x="620" y="165" text-anchor="middle" fill="var(--ink-primary)" font-weight="700" font-size="14"><tspan x="620">Soi đường cho</tspan><tspan x="620" dy="20">Khoa học và Chính trị</tspan></text>
      <text x="620" y="216" text-anchor="middle" fill="var(--ink-secondary)" font-size="12"><tspan x="620">Nền tảng lý luận cho chính sách,</tspan><tspan x="620" dy="19">pháp luật và chiến lược</tspan><tspan x="620" dy="19">quốc gia</tspan></text>
    </svg>`,
    diagramCaption: 'Sơ đồ 1.1: Triết học đóng vai trò hạt nhân lý luận của thế giới quan và phương pháp luận chung nhất.',
    universityDeepDive: {
      definition: 'Theo Giáo trình Triết học Mác - Lênin (Bộ Giáo dục và Đào tạo): "Triết học là hệ thống quan điểm lý luận chung nhất về thế giới và vị trí con người trong thế giới đó, là khoa học về những quy luật vận động, phát triển chung nhất của tự nhiên, xã hội và tư duy."',
      keyPoints: [
        'Phân biệt rõ: Triết học là <strong>hạt nhân lý luận của thế giới quan</strong>, không đồng nhất hoàn toàn với thế giới quan (vì thế giới quan còn có niềm tin, tình cảm, kinh nghiệm đời thường).',
        'Trong lịch sử, quan niệm về đối tượng của triết học thay đổi qua các thời kỳ: Cổ đại ("khoa học của mọi khoa học"), Trung cổ (Triết học kinh viện phục vụ thần học), Phục hưng - Cận đại (tách các khoa học tự nhiên), và đến Triết học Mác đã xác định dứt khoát đối tượng nghiên cứu là giải quyết mối quan hệ giữa vật chất - ý thức và tìm ra quy luật chung nhất.'
      ],
      examTip: 'Giải thích cách quan niệm triết học về thế giới và con người ảnh hưởng đến cách chúng ta lý giải sự việc và lựa chọn hành động.'
    },
    statesmanCorner: 'Khi nhiều nhóm có lợi ích khác nhau, hãy nêu rõ giả định của từng bên và xem quyết định hôm nay có thể ảnh hưởng đến ai về lâu dài.',
    miniQuiz: {
      question: 'Điểm khác biệt cốt lõi nhất giữa Triết học với các khoa học cụ thể (như Vật lý, Sinh học) là gì?',
      options: [
        'Triết học chỉ dùng trí tưởng tượng, không cần thực tiễn',
        'Triết học nghiên cứu những quy luật vận động, phát triển chung nhất của tự nhiên, xã hội và tư duy',
        'Triết học ra đời muộn hơn tất cả các ngành khoa học khác',
        'Triết học chỉ dành cho người làm văn học'
      ],
      correctIndex: 1,
      explanation: 'Chính xác! Trong khi khoa học cụ thể đi sâu vào một lát cắt riêng biệt, Triết học khái quát những quy luật chung nhất chi phối toàn bộ tự nhiên, xã hội và tư duy.'
    }
  },

  {
    id: 'L02',
    trackId: 'track-1',
    code: 'Chương 1.2',
    title: 'Vấn đề cơ bản của triết học',
    duration: '14 phút đọc',
    xp: 140,
    level: 'Duy vật và duy tâm',
    summary: 'Nắm trọn luận điểm kinh điển của Ph. Ăngghen về 2 mặt của vấn đề cơ bản của triết học, phân biệt sắc bén Duy vật - Duy tâm và Biện chứng - Siêu hình.',
    storyHook: 'Bạn từng tranh cãi với bạn bè câu hỏi "Con gà có trước hay quả trứng có trước?" chưa? Trong Triết học, có một câu hỏi vĩ đại hơn gấp ngàn lần, chia toàn bộ lịch sử tư tưởng 2.500 năm qua thành hai "đại bản doanh": Vật chất (thế giới khách quan) hay Ý thức (tinh thần, ý niệm) có trước và quyết định cái nào?',
    coreSections: [
      {
        heading: '1. Ph. Ăngghen nêu vấn đề cơ bản của triết học',
        body: `<div class="callout callout-quote">
          "Vấn đề cơ bản lớn của mọi triết học, đặc biệt là của triết học hiện đại, là vấn đề quan hệ giữa tư duy với tồn tại."
          <div style="margin-top:0.5rem;font-family:var(--font-sans);font-style:normal;font-size:0.8rem;color:var(--ink-muted)">— Ph. Ăngghen, <em>Lútvích Phơbách và sự cáo chung của triết học cổ điển Đức</em> (1886)</div>
        </div>
        <p>Vấn đề cơ bản này chỉ có <strong>một vấn đề</strong> nhưng gồm <strong>hai mặt</strong>:</p>
        <ul>
          <li><strong>Mặt thứ nhất (Bản thể luận):</strong> Giữa vật chất và ý thức, cái nào có trước, cái nào có sau, cái nào quyết định cái nào? Trả lời câu hỏi này chia các nhà triết học thành <em>Chủ nghĩa duy vật</em> và <em>Chủ nghĩa duy tâm</em>.</li>
          <li><strong>Mặt thứ hai (Nhận thức luận):</strong> Con người có khả năng nhận thức được thế giới hay không? Trả lời câu hỏi này chia thành <em>Thuyết khả tri</em> (biết được) và <em>Thuyết bất khả tri</em> (không thể biết bản chất thật).</li>
        </ul>`
      },
      {
        heading: '2. Phân biệt chủ nghĩa duy vật và chủ nghĩa duy tâm',
        body: `<div class="compare-table-wrap">
          <table class="compare-table">
            <thead>
              <tr><th>Trường phái</th><th>Quan điểm cốt lõi</th><th>Các hình thức chính</th><th>Ví dụ dễ nhớ</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Chủ nghĩa duy vật</strong> (Materialism)</td>
                <td>Vật chất có trước, ý thức có sau; vật chất quyết định ý thức.</td>
                <td><ol><li>Duy vật chất phác (cổ đại)</li><li>Duy vật siêu hình (thế kỷ XVII–XVIII)</li><li>Duy vật biện chứng (Mác và Ăngghen sáng lập)</li></ol></td>
                <td>"Có thực mới vực được đạo": Đời sống kinh tế, hoàn cảnh thực tế quyết định nếp nghĩ xã hội.</td>
              </tr>
              <tr>
                <td><strong>Chủ nghĩa duy tâm</strong> (Idealism)</td>
                <td>Ý thức / tinh thần có trước và sản sinh, quyết định thế giới vật chất.</td>
                <td><ol><li><em>Duy tâm chủ quan</em> (Berkeley: “Tồn tại nghĩa là được tri giác”)</li><li><em>Duy tâm khách quan</em> (Plato: ý niệm; Hegel: ý niệm tuyệt đối)</li></ol></td>
                <td>Câu thơ Nguyễn Du: "Người buồn cảnh có vui đâu bao giờ" (gợi tinh thần chủ quan) hay tin số mệnh an bài từ siêu nhiên.</td>
              </tr>
            </tbody>
          </table>
        </div>`
      },
      {
        heading: '3. Phương pháp biện chứng và phương pháp siêu hình',
        body: `<p>Ngoài câu hỏi "cái nào có trước", các triết gia còn khác nhau ở <strong>cách nhìn thế giới</strong>:</p>
        <ul>
          <li><strong>Phương pháp siêu hình:</strong> Nhìn sự vật <em>cô lập, đứng im, cứng nhắc</em> — "Hoặc là cái này, hoặc là cái kia", không thấy sự chuyển hóa. (Ví dụ: Đánh giá một học sinh thi kém 1 lần liền kết luận cả đời bạn ấy dốt).</li>
          <li><strong>Phương pháp biện chứng:</strong> Nhìn sự vật trong <em>mối liên hệ chằng chịt, luôn vận động, phát triển nhờ mâu thuẫn bên trong</em>. (Ví dụ: Nhìn điểm kém hôm nay để tìm nguyên nhân phương pháp học, tạo bước nhảy bứt phá ở kỳ sau!).</li>
        </ul>`
      }
    ],
    diagramSvg: `<svg viewBox="0 0 760 330" width="100%" role="img" aria-label="Sơ đồ 2 mặt vấn đề cơ bản của triết học">
      <rect x="160" y="12" width="440" height="66" rx="10" fill="#9B1C1C"/>
      <text x="380" y="39" text-anchor="middle" fill="#FFFDF8" font-weight="700" font-size="14"><tspan x="380">VẤN ĐỀ CƠ BẢN CỦA TRIẾT HỌC</tspan><tspan x="380" dy="21">(Tư duy ↔ Tồn tại)</tspan></text>
      <path d="M 290 78 L 190 108 M 470 78 L 570 108" fill="none" stroke="#B4842E" stroke-width="2"/>
      <rect x="30" y="108" width="320" height="70" rx="9" fill="var(--bg-surface)" stroke="#9B1C1C" stroke-width="1.5"/>
      <text x="190" y="135" text-anchor="middle" fill="var(--crimson-700)" font-weight="700" font-size="14">MẶT 1: BẢN THỂ LUẬN</text>
      <text x="190" y="158" text-anchor="middle" fill="var(--ink-secondary)" font-size="12">Vật chất hay Ý thức có trước?</text>
      <rect x="410" y="108" width="320" height="70" rx="9" fill="var(--bg-surface)" stroke="#1E4E79" stroke-width="1.5"/>
      <text x="570" y="135" text-anchor="middle" fill="#1E4E79" font-weight="700" font-size="14">MẶT 2: NHẬN THỨC LUẬN</text>
      <text x="570" y="158" text-anchor="middle" fill="var(--ink-secondary)" font-size="12">Con người có nhận thức được thế giới?</text>
      <path d="M 120 178 L 100 212 M 260 178 L 280 212 M 500 178 L 480 212 M 640 178 L 660 212" fill="none" stroke="#8C621B" stroke-width="1.5"/>
      <rect x="20" y="212" width="160" height="98" rx="9" fill="var(--crimson-soft)" stroke="#9B1C1C"/>
      <text x="100" y="240" text-anchor="middle" fill="var(--crimson-700)" font-weight="700" font-size="13"><tspan x="100">Chủ nghĩa</tspan><tspan x="100" dy="19">Duy vật</tspan></text>
      <text x="100" y="288" text-anchor="middle" fill="var(--ink-secondary)" font-size="12">Vật chất quyết định</text>
      <rect x="200" y="212" width="160" height="98" rx="9" fill="var(--gold-soft)" stroke="#B4842E"/>
      <text x="280" y="240" text-anchor="middle" fill="var(--gold-700)" font-weight="700" font-size="13"><tspan x="280">Chủ nghĩa Duy tâm</tspan></text>
      <text x="280" y="269" text-anchor="middle" fill="var(--ink-secondary)" font-size="12"><tspan x="280">Chủ quan</tspan><tspan x="280" dy="19">và Khách quan</tspan></text>
      <rect x="400" y="212" width="160" height="98" rx="9" fill="var(--emerald-soft)" stroke="#1F6E4A"/>
      <text x="480" y="240" text-anchor="middle" fill="#1F6E4A" font-weight="700" font-size="13">Thuyết Khả tri</text>
      <text x="480" y="269" text-anchor="middle" fill="var(--ink-secondary)" font-size="12"><tspan x="480">Con người</tspan><tspan x="480" dy="19">biết được</tspan></text>
      <rect x="580" y="212" width="160" height="98" rx="9" fill="var(--bg-surface-alt)" stroke="#78716C"/>
      <text x="660" y="240" text-anchor="middle" fill="var(--ink-primary)" font-weight="700" font-size="13">Bất khả tri luận</text>
      <text x="660" y="269" text-anchor="middle" fill="var(--ink-secondary)" font-size="12"><tspan x="660">Hoài nghi /</tspan><tspan x="660" dy="19">không thể biết</tspan></text>
    </svg>`,
    diagramCaption: 'Sơ đồ 1.2: Cấu trúc hai mặt của vấn đề cơ bản của mọi triết học.',
    universityDeepDive: {
      definition: 'Cần nhớ rõ khái niệm "Nhất nguyên luận" (thừa nhận chỉ 1 bản nguyên — hoặc vật chất hoặc ý thức) và "Nhị nguyên luận" (như Descartes cho rằng cả vật chất và ý thức tồn tại độc lập song song, nhưng cuối cùng vẫn trượt về duy tâm).',
      keyPoints: [
        'Hạn chế của <strong>Chủ nghĩa duy vật chất phác cổ đại</strong>: Đồng nhất vật chất với một hoặc vài dạng cụ thể (nước, lửa, nguyên tử, ngũ hành), mang tính trực quan cảm tính.',
        'Hạn chế của <strong>Chủ nghĩa duy vật siêu hình (TK XVII-XVIII)</strong>: Nhìn thế giới như cỗ máy cơ học khổng lồ, thiếu liên hệ hữu cơ và phủ nhận tự thân vận động; hơn nữa khi giải thích lịch sử xã hội lại rơi vào duy tâm.',
        'Chỉ đến <strong>Chủ nghĩa duy vật biện chứng</strong> (Mác - Ăngghen) mới thống nhất được thế giới quan duy vật triệt để với phép biện chứng khoa học trên cả tự nhiên lẫn lịch sử.'
      ],
      examTip: 'Phân biệt chủ nghĩa duy vật siêu hình với chủ nghĩa duy vật lịch sử của C. Mác khi giải thích sự biến đổi của xã hội.'
    },
    statesmanCorner: 'Một nhà lãnh đạo theo chủ nghĩa duy tâm chủ quan sẽ áp đặt chính sách theo ý muốn cảm tính ("tôi nghĩ thế là tốt") bất chấp thực tế ngân sách và đời sống dân sinh. Ngược lại, một chính khách duy vật biện chứng luôn đi thực tế, đo đạc số liệu khách quan, lắng nghe phản hồi xã hội rồi mới ban hành nghị quyết!',
    miniQuiz: {
      question: 'Theo Ph. Ăngghen, việc giải quyết mặt thứ nhất vấn đề cơ bản của triết học là tiêu chuẩn để phân chia:',
      options: [
        'Thuyết khả tri và thuyết bất khả tri',
        'Chủ nghĩa duy vật và chủ nghĩa duy tâm',
        'Triết học phương Đông và triết học phương Tây',
        'Kinh tế học và Chính trị học'
      ],
      correctIndex: 1,
      explanation: 'Chuẩn xác! Mặt thứ nhất (Bản thể luận: Vật chất hay Ý thức có trước?) chia các nhà triết học thành Chủ nghĩa duy vật và Chủ nghĩa duy tâm.'
    }
  },

  {
    id: 'L03',
    trackId: 'track-1',
    code: 'Chương 1.3',
    title: 'Sự ra đời của triết học Mác - Lênin',
    duration: '15 phút đọc',
    xp: 150,
    level: 'Cốt lõi lịch sử tư tưởng',
    summary: 'Khám phá 3 nguồn gốc lý luận vĩ đại, bối cảnh châu Âu thế kỷ XIX và cách C. Mác, Ph. Ăngghen, V.I. Lênin tạo nên một hệ thống lý luận không chỉ giải thích mà còn cải tạo thế giới.',
    storyHook: 'Trong quá trình công nghiệp hóa ở châu Âu thế kỷ XIX, sản lượng tăng nhưng nhiều công nhân, kể cả trẻ em, vẫn làm việc nhiều giờ với điều kiện khó khăn. C. Mác và Ph. Ăngghen gặp nhau ở Paris năm 1844 và cùng tìm cách giải thích những mâu thuẫn ấy.',
    coreSections: [
      {
        heading: '1. Ba nhóm tiền đề cho sự ra đời của chủ nghĩa Mác',
        body: `<ul>
          <li><strong>Điều kiện kinh tế - xã hội:</strong> Cuộc Cách mạng Công nghiệp làm phương thức sản xuất tư bản chủ nghĩa phát triển mạnh mẽ. Giai cấp vô sản xuất hiện trên vũ đài lịch sử với các phong trào lớn (khởi nghĩa Lyon ở Pháp 1831-1834, phong trào Hiến chương ở Anh, khởi nghĩa Silesia ở Đức 1844) → đòi hỏi cấp bách một <em>học thuyết khoa học dẫn đường</em>.</li>
          <li><strong>Tiền đề khoa học tự nhiên (3 phát minh vĩ đại thế kỷ XIX):</strong>
            <ol>
              <li><em>Định luật bảo toàn và chuyển hóa năng lượng</em> (chứng minh vật chất không tự sinh ra hay mất đi, chỉ chuyển hóa).</li>
              <li><em>Học thuyết tế bào</em> (chứng minh sự thống nhất nguồn gốc của thế giới sinh vật).</li>
              <li><em>Học thuyết tiến hóa của Charles Darwin</em> (chứng minh sinh giới phát triển từ thấp đến cao theo quy luật tự nhiên).</li>
            </ol>
          </li>
          <li><strong>Tiền đề lý luận — 3 nguồn gốc kinh điển:</strong>
            <ol>
              <li><em>Triết học cổ điển Đức:</em> Kế thừa "hạt nhân hợp lý" là <strong>Phép biện chứng của Hegel</strong> (gạt bỏ vỏ duy tâm) + <strong>Chủ nghĩa duy vật của Feuerbach</strong> (khắc phục tính siêu hình).</li>
              <li><em>Kinh tế chính trị học cổ điển Anh</em> (Adam Smith, David Ricardo): Kế thừa học thuyết giá trị - lao động để xây dựng học thuyết Giá trị thặng dư.</li>
              <li><em>Chủ nghĩa xã hội không tưởng Pháp</em> (Saint-Simon, Charles Fourier, Robert Owen): Kế thừa tinh thần nhân đạo phê phán bất công, biến chủ nghĩa xã hội từ không tưởng thành khoa học.</li>
            </ol>
          </li>
        </ul>`
      },
      {
        heading: '2. Điểm mới trong triết học của C. Mác',
        body: `<div class="callout callout-quote">
          "Các nhà triết học đã chỉ giải thích thế giới bằng nhiều cách khác nhau, song vấn đề là cải tạo thế giới."
          <div style="margin-top:0.5rem;font-family:var(--font-sans);font-style:normal;font-size:0.8rem;color:var(--ink-muted)">— C. Mác, <em>Luận cương về Phơbách</em> (Luận cương số 11, năm 1845)</div>
        </div>
        <p>Sự vĩ đại của C. Mác và Ph. Ăngghen nằm ở 4 đột phá:</p>
        <ul>
          <li>Thống nhất hữu cơ giữa <strong>Chủ nghĩa duy vật</strong> và <strong>Phép biện chứng</strong>.</li>
          <li>Sáng tạo ra <strong>Chủ nghĩa duy vật lịch sử</strong> — lần đầu tiên giải mã lịch sử xã hội như một tiến trình có quy luật khách quan.</li>
          <li>Thống nhất <strong>tính khoa học</strong> nghiêm ngặt với <strong>tính cách mạng</strong> và mục tiêu giải phóng con người.</li>
          <li>Gắn chặt lý luận với thực tiễn phong trào công nhân (<em>Tuyên ngôn của Đảng Cộng sản</em> — tháng 2/1848).</li>
        </ul>`
      },
      {
        heading: '3. V.I. Lênin phát triển triết học Mác cuối thế kỷ XIX và đầu thế kỷ XX',
        body: `<p>Khi chủ nghĩa tư bản chuyển sang giai đoạn đế quốc chủ nghĩa và vật lý học hiện đại phát hiện ra điện tử (1897), hiện tượng phóng xạ khiến nhiều người khủng hoảng tưởng "vật chất tiêu tan", <strong>V.I. Lênin</strong> đã xuất hiện:</p>
        <ul>
          <li>Đưa ra <strong>Định nghĩa Vật chất kinh điển</strong> (1909) bảo vệ chủ nghĩa duy vật trước cuộc cách mạng khoa học tự nhiên.</li>
          <li>Phát triển học thuyết về Đảng kiểu mới, Nhà nước và Cách mạng, chính sách Kinh tế mới (NEP), và lãnh đạo Cách mạng Tháng Mười Nga (1917) — biến lý luận thành hiện thực sinh động.</li>
          <li>Từ ánh sáng của Lênin (<em>Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa</em>, 1920), <strong>Nguyễn Ái Quốc - Hồ Chí Minh</strong> đã tìm thấy con đường cứu nước cho dân tộc Việt Nam!</li>
        </ul>`
      }
    ],
    diagramSvg: `<svg viewBox="0 0 760 310" width="100%" role="img" aria-label="3 nguồn gốc lý luận của Chủ nghĩa Mác">
      <rect x="20" y="20" width="225" height="132" rx="10" fill="var(--bg-surface)" stroke="#9B1C1C" stroke-width="1.5"/>
      <text x="132" y="48" text-anchor="middle" fill="var(--crimson-700)" font-weight="700" font-size="14"><tspan x="132">Triết học</tspan><tspan x="132" dy="20">Cổ điển Đức</tspan></text>
      <text x="132" y="99" text-anchor="middle" fill="var(--ink-secondary)" font-size="12"><tspan x="132">Hegel (Biện chứng)</tspan><tspan x="132" dy="19">+ Feuerbach (Duy vật)</tspan></text>
      <rect x="267" y="20" width="225" height="132" rx="10" fill="var(--bg-surface)" stroke="#B4842E" stroke-width="1.5"/>
      <text x="380" y="48" text-anchor="middle" fill="var(--gold-700)" font-weight="700" font-size="14"><tspan x="380">Kinh tế chính trị</tspan><tspan x="380" dy="20">Cổ điển Anh</tspan></text>
      <text x="380" y="99" text-anchor="middle" fill="var(--ink-secondary)" font-size="12"><tspan x="380">Adam Smith và David Ricardo</tspan><tspan x="380" dy="19">(Lý luận Giá trị - Lao động)</tspan></text>
      <rect x="515" y="20" width="225" height="132" rx="10" fill="var(--bg-surface)" stroke="#1E4E79" stroke-width="1.5"/>
      <text x="627" y="48" text-anchor="middle" fill="#1E4E79" font-weight="700" font-size="14"><tspan x="627">Chủ nghĩa xã hội</tspan><tspan x="627" dy="20">Không tưởng Pháp</tspan></text>
      <text x="627" y="99" text-anchor="middle" fill="var(--ink-secondary)" font-size="12"><tspan x="627">Saint-Simon, Fourier, Owen</tspan><tspan x="627" dy="19">(Khát vọng công bằng xã hội)</tspan></text>
      <path d="M 132 152 L 320 196 M 380 152 L 380 196 M 627 152 L 440 196" fill="none" stroke="#B4842E" stroke-width="2"/>
      <rect x="100" y="196" width="560" height="94" rx="14" fill="#9B1C1C"/>
      <text x="380" y="223" text-anchor="middle" fill="#FFFDF8" font-weight="700" font-size="15"><tspan x="380">CHỦ NGHĨA MÁC - LÊNIN</tspan><tspan x="380" dy="21">(3 Bộ phận cấu thành)</tspan></text>
      <text x="380" y="271" text-anchor="middle" fill="#F3D185" font-size="12">Triết học Mác - Lênin • Kinh tế Chính trị • Chủ nghĩa Xã hội Khoa học</text>
    </svg>`,
    diagramCaption: 'Sơ đồ 1.3: Kế thừa có phê phán tinh hoa tư tưởng nhân loại để tạo ra 3 bộ phận cấu thành Chủ nghĩa Mác - Lênin.',
    universityDeepDive: {
      definition: 'Chủ nghĩa Mác không xuất hiện bên lề văn minh nhân loại mà là sự kế thừa biện chứng những đỉnh cao trí tuệ của thế kỷ XIX: Triết học cổ điển Đức, kinh tế chính trị cổ điển Anh và chủ nghĩa xã hội không tưởng Pháp.',
      keyPoints: [
        'Tác phẩm đánh dấu sự hình thành cơ bản của Triết học Mác: <em>Bản thảo kinh tế - triết học 1844</em>, <em>Luận cương về Phơbách</em> (1845), <em>Hệ tư tưởng Đức</em> (1845-1846), và chín muồi ở <em>Tuyên ngôn của Đảng Cộng sản</em> (1848).',
        'Trong <em>Tư bản</em> (Das Kapital, tập 1 năm 1867), C. Mác đã vận dụng đỉnh cao phép biện chứng duy vật để giải phẫu toàn bộ cơ chế vận hành của nền kinh tế tư bản chủ nghĩa.'
      ],
      examTip: 'Tìm hiểu ý nghĩa của định luật bảo toàn và chuyển hóa năng lượng, học thuyết tế bào và thuyết tiến hóa Darwin trong bối cảnh khoa học thế kỷ XIX.'
    },
    statesmanCorner: 'Bài học lớn cho một chính khách từ C. Mác: Đừng bao giờ khép kín hay bảo thủ! Ngay cả những hệ tư tưởng của đối thủ (như Hegel duy tâm hay Adam Smith kinh tế tư sản), Mác đều đọc cực kỳ thấu đáo để chắt lọc hạt nhân hợp lý và vượt qua hạn chế của họ. Chính trị gia vĩ đại là người đứng trên vai những người khổng lồ của trí tuệ nhân loại.',
    miniQuiz: {
      question: 'C. Mác và Ph. Ăngghen đã kế thừa "hạt nhân hợp lý" nào từ triết học của G.W.F. Hegel?',
      options: [
        'Chủ nghĩa duy vật siêu hình',
        'Phép biện chứng (tư tưởng về sự vận động, mâu thuẫn và phát triển)',
        'Học thuyết giá trị thặng dư',
        'Thuyết bất khả tri'
      ],
      correctIndex: 1,
      explanation: 'Tuyệt vời! Hegel là nhà duy tâm khách quan nhưng sở hữu Phép biện chứng cực kỳ sâu sắc. C. Mác đã "lộn ngược phép biện chứng đang đứng bằng đầu của Hegel lại cho nó đứng vững trên đôi chân" của chủ nghĩa duy vật!'
    }
  },

  {
    id: 'L04',
    trackId: 'track-2',
    code: 'Chương 2.1',
    title: 'Vật chất và ý thức',
    duration: '16 phút đọc',
    xp: 160,
    level: 'Duy vật biện chứng',
    summary: 'Giải mã từng câu chữ trong Định nghĩa Vật chất của Lênin, hiểu nguồn gốc của Ý thức và vận dụng mối quan hệ biện chứng Vật chất ↔ Ý thức trong học tập và quản trị.',
    storyHook: 'Sóng Wi-Fi hay từ trường không thể cầm nắm. Vậy chúng có phải vật chất không? Còn giấc mơ và kế hoạch tương lai thì sao? Định nghĩa của V.I. Lênin giúp phân biệt các trường hợp này.',
    coreSections: [
      {
        heading: '1. Định nghĩa vật chất của V.I. Lênin (1909)',
        body: `<div class="callout callout-quote">
          "Vật chất là một phạm trù triết học dùng để chỉ <strong>thực tại khách quan</strong> được đem lại cho con người trong cảm giác, được cảm giác của chúng ta chép lại, chụp lại, phản ánh, và <strong>tồn tại không lệ thuộc vào cảm giác</strong>."
          <div style="margin-top:0.5rem;font-family:var(--font-sans);font-style:normal;font-size:0.8rem;color:var(--ink-muted)">— V.I. Lênin, <em>Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán</em></div>
        </div>
        <p>Hãy "bóc tách" 3 ý thiên tài trong định nghĩa này:</p>
        <ol>
          <li><strong>"Phạm trù triết học":</strong> Không được đồng nhất vật chất với cái bàn, viên đá hay nguyên tử. Mọi dạng cụ thể đều có thể sinh ra - mất đi, nhưng cái chung nhất của tất cả chúng là <strong>thực tại khách quan</strong>.</li>
          <li><strong>Thuộc tính cơ bản nhất là Thực tại khách quan:</strong> Tồn tại bên ngoài, độc lập với ý muốn của con người (dù bạn có thích hay không, sóng Wi-Fi, lực hấp dẫn, khủng hoảng kinh tế hay nguyên tử vẫn tồn tại thật!).</li>
          <li><strong>Khả năng nhận thức được:</strong> Khi tác động vào giác quan ta, vật chất gây ra cảm giác; ý thức con người có thể "chép lại, chụp lại, phản ánh" nó → bác bỏ thuyết bất khả tri!</li>
        </ol>
        <p><em>Ghi nhớ thêm:</em> <strong>Vận động</strong> là phương thức tồn tại của vật chất (vật chất luôn vận động qua 5 hình thức: cơ học → vật lý → hóa học → sinh học → xã hội); <strong>Không gian và Thời gian</strong> là hình thức tồn tại của vật chất.</p>`
      },
      {
        heading: '2. Nguồn gốc của ý thức',
        body: `<p>Ý thức không từ trên trời rơi xuống. Nó là sản phẩm của <strong>hai nguồn gốc</strong>:</p>
        <ul>
          <li><strong>Nguồn gốc tự nhiên:</strong> Bộ óc người (cơ quan vật chất tinh vi nhất) + Thế giới khách quan tác động lên bộ óc tạo ra sự <em>phản ánh năng động, sáng tạo</em>.</li>
          <li><strong>Nguồn gốc xã hội (quyết định trực tiếp!):</strong> <strong>Lao động</strong> và <strong>Ngôn ngữ</strong> ("vỏ vật chất của tư duy"). Một đứa trẻ nếu lớn lên hoàn toàn tách khỏi xã hội loài người sẽ không thể hình thành ý thức người bình thường.</li>
        </ul>
        <p><strong>Bản chất của ý thức:</strong> Là <em>hình ảnh chủ quan của thế giới khách quan</em>, mang tính tích cực, chủ động, sáng tạo (không phải chiếc gương thụ động, mà có thể dự báo tương lai, thiết kế bản vẽ rồi biến bản vẽ thành tòa nhà thật!).</p>`
      },
      {
        heading: '3. Mối quan hệ biện chứng giữa vật chất và ý thức',
        body: `<div class="compare-table-wrap">
          <table class="compare-table">
            <thead>
              <tr><th>Chiều tác động</th><th>Nội dung khoa học</th><th>Ví dụ thực tế</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Vật chất quyết định Ý thức</strong></td>
                <td>Quyết định nguồn gốc, nội dung, bản chất và sự vận động biến đổi của ý thức.</td>
                <td>Phải có bộ não khỏe, sách vở, điều kiện sống và thực tế xã hội thì tư duy mới nảy sinh. Đường lối chính trị đúng phải xuất phát từ thực trạng đất nước.</td>
              </tr>
              <tr>
                <td><strong>Ý thức độc lập tương đối và tác động trở lại Vật chất</strong></td>
                <td>Thông qua <em>hoạt động thực tiễn</em> của con người, ý thức đúng sẽ <strong>thúc đẩy</strong> vật chất phát triển; ý thức sai lầm sẽ <strong>kìm hãm</strong> sự phát triển.</td>
                <td>Ý chí quyết tâm + phương pháp học khoa học biến một học sinh trung bình thành thủ khoa. Một chiến lược phát triển quốc gia sáng suốt có thể đưa đất nước hóa rồng trong vài thập kỷ!</td>
              </tr>
            </tbody>
          </table>
        </div>`
      }
    ],
    diagramSvg: `<svg viewBox="0 0 760 270" width="100%" role="img" aria-label="Mối quan hệ biện chứng giữa Vật chất và Ý thức">
      <defs>
        <marker id="l04-arrRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#9B1C1C"/></marker>
        <marker id="l04-arrGold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#B4842E"/></marker>
      </defs>
      <text x="380" y="26" text-anchor="middle" fill="var(--crimson-700)" font-weight="700" font-size="13"><tspan x="380">QUYẾT ĐỊNH</tspan><tspan x="380" dy="19">(Nguồn gốc, nội dung, bản chất)</tspan></text>
      <path d="M 270 100 Q 380 45 490 100" fill="none" stroke="#9B1C1C" stroke-width="2.5" marker-end="url(#l04-arrRed)"/>
      <rect x="30" y="85" width="240" height="110" rx="14" fill="#9B1C1C"/>
      <text x="150" y="116" text-anchor="middle" fill="#FFFDF8" font-weight="700" font-size="16">VẬT CHẤT</text>
      <text x="150" y="143" text-anchor="middle" fill="#F3D185" font-size="12"><tspan x="150">Thực tại khách quan</tspan><tspan x="150" dy="21">(Có trước • Nền tảng)</tspan></text>
      <rect x="490" y="85" width="240" height="110" rx="14" fill="var(--bg-surface)" stroke="#B4842E" stroke-width="2"/>
      <text x="610" y="116" text-anchor="middle" fill="var(--ink-primary)" font-weight="700" font-size="16">Ý THỨC</text>
      <text x="610" y="143" text-anchor="middle" fill="var(--ink-secondary)" font-size="12"><tspan x="610">Phản ánh năng động, sáng tạo</tspan><tspan x="610" dy="21">(Lao động và Ngôn ngữ)</tspan></text>
      <path d="M 490 175 Q 380 230 270 175" fill="none" stroke="#B4842E" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#l04-arrGold)"/>
      <text x="380" y="235" text-anchor="middle" fill="var(--gold-700)" font-weight="700" font-size="13"><tspan x="380">TÁC ĐỘNG TRỞ LẠI</tspan><tspan x="380" dy="19">thông qua Hoạt động Thực tiễn</tspan></text>
    </svg>`,
    diagramCaption: 'Sơ đồ 2.1: Mối quan hệ biện chứng Vật chất ↔ Ý thức — Hạt nhân của Chủ nghĩa duy vật biện chứng.',
    universityDeepDive: {
      definition: 'Ý nghĩa phương pháp luận kinh điển (BẮT BUỘC THUỘC KHI THI ĐẠI HỌC): "Tôn trọng tính khách quan kết hợp phát huy tính năng động chủ quan."',
      keyPoints: [
        '<strong>Xuất phát từ thực tế khách quan:</strong> Nhận thức và hành động phải căn cứ vào điều kiện vật chất, quy luật khách quan; chống bệnh <em>chủ quan duy ý chí</em> (làm theo cảm tính, đốt cháy giai đoạn).',
        '<strong>Phát huy tính năng động chủ quan:</strong> Coi trọng tri thức khoa học, lý tưởng, giáo dục, đạo đức; chống thái độ <em>thụ động, ỷ lại, trông chờ vào hoàn cảnh</em>.',
        '<strong>Liên hệ Đổi mới ở Việt Nam (Đại hội VI - 1986):</strong> Đảng ta rút ra bài học đầu tiên là "Nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật" — chính là vận dụng chuẩn mực nguyên tắc tôn trọng khách quan!'
      ],
      examTip: 'Dùng một ví dụ để chỉ ra vì sao ý thức chỉ tác động trở lại hiện thực thông qua hoạt động thực tiễn.'
    },
    statesmanCorner: 'Nguyên tắc "Tôn trọng khách quan + Phát huy năng động chủ quan" là công thức vàng của mọi nhà lãnh đạo kiệt xuất. Trước khi đặt ra mục tiêu phát triển địa phương hay quốc gia, hãy khảo sát số liệu thật (khách quan), sau đó khơi dậy khát vọng, trí tuệ và sức sáng tạo của toàn dân (năng động chủ quan)!',
    miniQuiz: {
      question: 'Theo Định nghĩa Vật chất của V.I. Lênin, thuộc tính chung nhất, cơ bản nhất để phân biệt vật chất với ý thức là gì?',
      options: [
        'Có khối lượng và trọng lượng',
        'Tồn tại khách quan, độc lập với ý thức/cảm giác của con người',
        'Có thể nhìn thấy bằng mắt thường',
        'Không bao giờ vận động thay đổi'
      ],
      correctIndex: 1,
      explanation: 'Xuất sắc! "Thực tại khách quan tồn tại không lệ thuộc vào cảm giác" là thuộc tính duy nhất giúp định nghĩa của Lênin luôn đứng vững trước mọi phát minh mới nhất của vật lý lượng tử hay vũ trụ học!'
    }
  },

  {
    id: 'L05',
    trackId: 'track-2',
    code: 'Chương 2.2',
    title: 'Hai nguyên lý và ba quy luật của phép biện chứng duy vật',
    duration: '20 phút đọc',
    xp: 200,
    level: 'Phép biện chứng',
    summary: 'Làm chủ bộ công cụ phân tích sắc bén nhất nhân loại: Mối liên hệ phổ biến, Sự phát triển, Quy luật Lượng - Chất, Quy luật Mâu thuẫn và Quy luật Phủ định của phủ định.',
    storyHook: 'Tại sao bạn học Tiếng Anh ròng rã 4 tháng thấy mình chẳng tiến bộ bao nhiêu, bỗng đến tháng thứ 5 lại nghe hiểu được cả một bài diễn thuyết chính trị bằng tiếng Anh? Tại sao xã hội luôn có tranh luận mà chính nhờ tranh luận mới văn minh hơn? Câu trả lời nằm gọn trong 2 Nguyên lý và 3 Quy luật cực đỉnh dưới đây — công cụ giải mã mọi biến động của lịch sử và chính trị!',
    coreSections: [
      {
        heading: '1. Hai nguyên lý cơ bản',
        body: `<ul>
          <li><strong>Mối liên hệ phổ biến:</strong> Mọi sự vật, hiện tượng đều có những mối liên hệ khách quan, phổ biến và đa dạng.
          <em>→ Phương pháp luận:</em> <strong>Quan điểm toàn diện</strong> (xem xét đủ mọi mặt, tránh phiến diện hay chiết trung) và <strong>Quan điểm lịch sử - cụ thể</strong> (đặt vấn đề vào đúng bối cảnh thời gian, không gian).</li>
          <li><strong>Sự phát triển:</strong> Phát triển là quá trình vận động từ thấp đến cao, từ đơn giản đến phức tạp, có thể trải qua những bước quanh co hoặc thụt lùi tạm thời.
          <em>→ Phương pháp luận:</em> <strong>Quan điểm phát triển</strong> (nhìn thấy xu hướng tương lai, ủng hộ cái mới hợp quy luật, chống bảo thủ trì trệ).</li>
        </ul>`
      },
      {
        heading: '2. Ba quy luật cơ bản',
        body: `<div class="compare-table-wrap">
          <table class="compare-table">
            <thead>
              <tr><th>Quy luật</th><th>Trả lời câu hỏi gì?</th><th>Cơ chế cốt lõi</th><th>Ví dụ vận dụng</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. Quy luật Lượng - Chất</strong></td>
                <td><strong>CÁCH THỨC</strong> của sự phát triển</td>
                <td>Tích lũy <em>Lượng</em> trong giới hạn <em>Độ</em> → chạm <em>Điểm nút</em> → thực hiện <em>Bước nhảy</em> → hình thành <em>Chất mới</em> (và chất mới lại tạo lượng mới).</td>
                <td>Muốn lên Đại học top đầu hay cải cách thành công, phải kiên trì tích lũy hằng ngày. Tránh <strong>tả khuynh</strong> (nôn nóng đốt cháy giai đoạn) và <strong>hữu khuynh</strong> (chần chừ không dám bước nhảy khi đã chín muồi).</td>
              </tr>
              <tr>
                <td><strong>2. Quy luật mâu thuẫn</strong></td>
                <td><strong>NGUỒN GỐC, ĐỘNG LỰC</strong> của sự phát triển</td>
                <td>Mọi sự vật đều chứa các <em>mặt đối lập</em> vừa <em>thống nhất</em> (nương tựa nhau) vừa <em>đấu tranh</em> (bài trừ nhau) → mâu thuẫn được giải quyết khiến cái cũ mất đi, cái mới ra đời.</td>
                <td>Đừng sợ mâu thuẫn hay phản biện! Một tổ chức không có phản biện sẽ trì trệ. Chính khách giỏi là người phát hiện đúng <strong>mâu thuẫn chủ yếu</strong> để giải quyết bằng phương pháp phù hợp.</td>
              </tr>
              <tr>
                <td><strong>3. Quy luật Phủ định của phủ định</strong></td>
                <td><strong>KHUYNH HƯỚNG</strong> của sự phát triển</td>
                <td>Phát triển không đi theo đường thẳng cũng không vòng tròn khép kín mà theo <strong>đường xoắn ốc</strong>: dường như quay lại điểm xuất phát nhưng trên cơ sở cao hơn, nhờ <em>phủ định biện chứng</em> (khách quan và có kế thừa).</td>
                <td>Cải cách không phải đập bỏ sạch trơn quá khứ (phủ định sạch trơn), mà giữ lại tinh hoa cũ và nâng lên tầm cao mới!</td>
              </tr>
            </tbody>
          </table>
        </div>`
      }
    ],
    diagramSvg: `<svg viewBox="0 0 760 290" width="100%" role="img" aria-label="Ba quy luật cơ bản của Phép biện chứng duy vật">
      <rect x="20" y="20" width="225" height="250" rx="14" fill="var(--bg-surface)" stroke="#B4842E" stroke-width="1.8"/>
      <text x="132" y="49" text-anchor="middle" fill="var(--gold-700)" font-weight="700" font-size="14"><tspan x="132">QUY LUẬT</tspan><tspan x="132" dy="20">LƯỢNG - CHẤT</tspan></text>
      <text x="132" y="97" text-anchor="middle" fill="var(--ink-muted)" font-size="12">Chỉ ra CÁCH THỨC phát triển</text>
      <text x="132" y="128" text-anchor="middle" fill="var(--crimson-700)" font-weight="700" font-size="12">Bước nhảy → Chất mới</text>
      <path d="M 45 207 L 125 207 L 145 157 L 220 157" fill="none" stroke="#9B1C1C" stroke-width="2.5"/>
      <circle cx="125" cy="207" r="5" fill="#B4842E"/>
      <text x="132" y="245" text-anchor="middle" fill="var(--ink-secondary)" font-size="12">Tích lũy Lượng (Độ)</text>
      <rect x="267" y="20" width="225" height="250" rx="14" fill="var(--crimson-soft)" stroke="#9B1C1C" stroke-width="2"/>
      <text x="380" y="49" text-anchor="middle" fill="var(--crimson-700)" font-weight="700" font-size="14"><tspan x="380">QUY LUẬT</tspan><tspan x="380" dy="20">MÂU THUẪN</tspan></text>
      <text x="380" y="97" text-anchor="middle" fill="var(--ink-muted)" font-size="12">NGUỒN GỐC và ĐỘNG LỰC</text>
      <circle cx="345" cy="172" r="33" fill="none" stroke="#9B1C1C" stroke-width="2"/>
      <circle cx="415" cy="172" r="33" fill="none" stroke="#1E4E79" stroke-width="2"/>
      <text x="345" y="177" text-anchor="middle" fill="var(--crimson-700)" font-size="12" font-weight="700">Mặt A</text>
      <text x="415" y="177" text-anchor="middle" fill="#1E4E79" font-size="12" font-weight="700">Mặt B</text>
      <text x="380" y="245" text-anchor="middle" fill="var(--ink-secondary)" font-size="12">Thống nhất và Đấu tranh</text>
      <rect x="515" y="20" width="225" height="250" rx="14" fill="var(--bg-surface)" stroke="#1E4E79" stroke-width="1.8"/>
      <text x="627" y="49" text-anchor="middle" fill="#1E4E79" font-weight="700" font-size="14"><tspan x="627">PHỦ ĐỊNH</tspan><tspan x="627" dy="20">CỦA PHỦ ĐỊNH</tspan></text>
      <text x="627" y="97" text-anchor="middle" fill="var(--ink-muted)" font-size="12">Chỉ ra KHUYNH HƯỚNG</text>
      <path d="M 550 212 C 550 185, 700 185, 700 163 C 700 145, 565 145, 565 128 C 565 116, 650 116, 675 110" fill="none" stroke="#B4842E" stroke-width="2.5"/>
      <circle cx="550" cy="212" r="4" fill="#1E4E79"/><circle cx="700" cy="163" r="4" fill="#9B1C1C"/><circle cx="675" cy="110" r="5" fill="#B4842E"/>
      <text x="627" y="245" text-anchor="middle" fill="var(--ink-secondary)" font-size="12">Xoắn ốc đi lên • Kế thừa</text>
    </svg>`,
    diagramCaption: 'Sơ đồ 2.2: Bộ ba Quy luật cơ bản — Vận dụng sắc bén để phân tích mọi hiện tượng chính trị, kinh tế và xã hội!',
    universityDeepDive: {
      definition: 'V.I. Lênin khẳng định: "Có thể định nghĩa vắn tắt phép biện chứng là học thuyết về sự thống nhất của các mặt đối lập. Như thế là nắm được hạt nhân của phép biện chứng."',
      keyPoints: [
        '<strong>Thống nhất của các mặt đối lập là TƯƠNG ĐỐI, tạm thời</strong>; còn <strong>Đấu tranh của các mặt đối lập là TUYỆT ĐỐI</strong> (gắn với sự vận động tuyệt đối của vật chất).',
        'Phân loại <strong>Bước nhảy</strong>: Bước nhảy đột biến (phản ứng hạt nhân, cách mạng chính trị) vs Bước nhảy dần dần (chuyển hóa từ vượn thành người, công nghiệp hóa từng bước); Bước nhảy toàn bộ vs Bước nhảy cục bộ.',
        '<strong>Phủ định biện chứng</strong> có 2 đặc trưng vàng: <em>Tính khách quan</em> (tự thân sự vật phủ định do mâu thuẫn bên trong) và <em>Tính kế thừa</em> (giữ lại yếu tố tích cực, lọc bỏ cái lạc hậu).'
      ],
      examTip: 'Khi vận dụng một quy luật vào việc học hoặc chính sách kinh tế, hãy nêu nội dung quy luật và giải thích tại sao ví dụ minh họa được cho lập luận.'
    },
    statesmanCorner: 'Hãy nhớ công thức vàng khi đọc bất kỳ bản tin thời sự hay đề xuất chính sách nào: (1) Đặt nó trong mối liên hệ toàn diện (kinh tế, xã hội, môi trường, đối ngoại); (2) Tìm xem đâu là mâu thuẫn cốt lõi đang cản trở; (3) Hỏi xem điều kiện lượng đã đủ để thực hiện bước nhảy cải cách chưa!',
    miniQuiz: {
      question: 'Trong 3 quy luật cơ bản của Phép biện chứng duy vật, quy luật nào được V.I. Lênin gọi là "hạt nhân của phép biện chứng"?',
      options: [
        'Quy luật chuyển hóa từ những sự thay đổi về lượng thành những sự thay đổi về chất',
        'Quy luật thống nhất và đấu tranh của các mặt đối lập (Quy luật Mâu thuẫn)',
        'Quy luật phủ định của phủ định',
        'Quy luật bảo toàn năng lượng'
      ],
      correctIndex: 1,
      explanation: 'Quá chuẩn! Quy luật Mâu thuẫn vạch ra nguồn gốc, động lực bên trong của mọi sự vận động và phát triển, nên nó chính là "hạt nhân của phép biện chứng".'
    }
  },

  {
    id: 'L06',
    trackId: 'track-2',
    code: 'Chương 2.3',
    title: 'Các cặp phạm trù và lý luận nhận thức',
    duration: '17 phút đọc',
    xp: 170,
    level: 'Phép biện chứng',
    summary: 'Trang bị 6 cặp kính hiển vi tư duy giúp nhìn thấu Bản chất qua Hiện tượng, phân biệt Nguyên nhân với Nguyên cớ, và nắm vững chân lý từ Thực tiễn.',
    storyHook: 'Một bản tin trên mạng có thể nêu một sự kiện có thật nhưng giải thích sai nguyên nhân. Các cặp phạm trù như hiện tượng và bản chất, ngẫu nhiên và tất nhiên giúp ta đặt câu hỏi trước khi kết luận.',
    coreSections: [
      {
        heading: '1. Sáu cặp phạm trù cơ bản',
        body: `<div class="compare-table-wrap">
          <table class="compare-table">
            <thead>
              <tr><th>Cặp phạm trù</th><th>Ý nghĩa cô đọng</th><th>Ví dụ thực tế và Ứng dụng</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. Cái riêng – Cái chung – Cái đơn nhất</strong></td>
                <td>Cái chung chỉ tồn tại <em>trong</em> cái riêng và thông qua cái riêng; cái riêng phong phú hơn cái chung, nhưng cái chung sâu sắc hơn.</td>
                <td>Mỗi tỉnh (cái riêng) có đặc thù riêng, nhưng đều tuân thủ quy luật phát triển kinh tế chung của cả nước (cái chung) → Áp dụng chính sách không được rập khuôn máy móc!</td>
              </tr>
              <tr>
                <td><strong>2. Nguyên nhân – Kết quả</strong></td>
                <td>Nguyên nhân sinh ra kết quả; một nguyên nhân có thể sinh nhiều kết quả và ngược lại; kết quả có thể tác động trở lại nguyên nhân.</td>
                <td>Phân biệt <em>Nguyên nhân</em> (sâu xa, sinh ra sự kiện) với <em>Nguyên cớ</em> (giọt nước tràn ly). VD: Vụ ám sát Thái tử Áo-Hung 1914 chỉ là nguyên cớ; nguyên nhân thật của Thế chiến I là mâu thuẫn chia lại thuộc địa giữa các đế quốc!</td>
              </tr>
              <tr>
                <td><strong>3. Tất nhiên – Ngẫu nhiên</strong></td>
                <td>Tất nhiên do nguyên nhân bên trong quyết định (chắc chắn xảy ra); ngẫu nhiên do nguyên nhân bên ngoài. Tất nhiên vạch đường đi qua vô số ngẫu nhiên.</td>
                <td>Học tập nghiêm túc đạt kết quả cao là tất nhiên; đề thi trúng đúng phần vừa đọc hôm qua là ngẫu nhiên. Hoạch định chính sách phải dựa vào cái tất nhiên, nhưng luôn có phương án dự phòng cho cái ngẫu nhiên!</td>
              </tr>
              <tr>
                <td><strong>4. Nội dung – Hình thức</strong></td>
                <td>Nội dung quyết định hình thức; hình thức phù hợp sẽ thúc đẩy nội dung, hình thức lạc hậu sẽ kìm hãm nội dung.</td>
                <td>Một bài phát biểu chính trị có hình thức hùng hồn nhưng nội dung sáo rỗng sẽ sớm mất lòng tin.</td>
              </tr>
              <tr>
                <td><strong>5. Bản chất – Hiện tượng</strong></td>
                <td>Bản chất là cái bên trong, ổn định, sâu sắc; hiện tượng là biểu hiện ra bên ngoài (đôi khi có thể xuyên tạc bản chất như "giả tượng").</td>
                <td>Đừng phán xét một chính sách chỉ qua 1 dòng tiêu đề giật gân (hiện tượng) — hãy đọc toàn văn dự luật và dữ liệu tác động (bản chất).</td>
              </tr>
              <tr>
                <td><strong>6. Khả năng – Hiện thực</strong></td>
                <td>Hiện thực là cái đang tồn tại; khả năng là cái chưa có nhưng sẽ có khi đủ điều kiện.</td>
                <td>Một đề xuất cho cộng đồng là <em>khả năng</em>; nguồn lực, sự đồng thuận và việc thực hiện mới có thể biến nó thành <em>hiện thực</em>.</td>
              </tr>
            </tbody>
          </table>
        </div>`
      },
      {
        heading: '2. Lý luận nhận thức: Thực tiễn là tiêu chuẩn của chân lý',
        body: `<p><strong>Thực tiễn</strong> là toàn bộ hoạt động vật chất có mục đích, mang tính lịch sử - xã hội của con người nhằm cải tạo tự nhiên và xã hội, gồm <strong>3 hình thức cơ bản</strong>:</p>
        <ol>
          <li><strong>Hoạt động sản xuất vật chất</strong> (hình thức cơ bản nhất, quyết định nhất).</li>
          <li><strong>Hoạt động chính trị - xã hội</strong> (xây dựng nhà nước, cải cách xã hội, phong trào thanh niên, bầu cử, lập pháp...).</li>
          <li><strong>Hoạt động thực nghiệm khoa học</strong> (thí nghiệm phòng lab, thử nghiệm chính sách ở quy mô thí điểm — sandbox!).</li>
        </ol>
        <div class="callout callout-quote">
          "Từ trực quan sinh động đến tư duy trừu tượng, và từ tư duy trừu tượng đến thực tiễn — đó là con đường biện chứng của sự nhận thức chân lý, của sự nhận thức thực tại khách quan."
          <div style="margin-top:0.5rem;font-family:var(--font-sans);font-style:normal;font-size:0.8rem;color:var(--ink-muted)">— V.I. Lênin, <em>Bút ký triết học</em></div>
        </div>
        <p><strong>4 vai trò của Thực tiễn đối với Nhận thức:</strong> Là <em>cơ sở</em>, <em>động lực</em>, <em>mục đích</em> của nhận thức, và là <strong>tiêu chuẩn duy nhất để kiểm tra chân lý</strong>!</p>`
      }
    ],
    diagramSvg: `<svg viewBox="0 0 760 290" width="100%" role="img" aria-label="Con đường biện chứng của nhận thức theo Lênin">
      <defs><marker id="l06-arrStep" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#9B1C1C"/></marker></defs>
      <rect x="20" y="30" width="210" height="164" rx="14" fill="var(--gold-soft)" stroke="#B4842E" stroke-width="1.8"/>
      <text x="125" y="59" text-anchor="middle" fill="var(--gold-700)" font-weight="700" font-size="14"><tspan x="125">1. TRỰC QUAN</tspan><tspan x="125" dy="20">SINH ĐỘNG</tspan></text>
      <text x="125" y="108" text-anchor="middle" fill="var(--ink-secondary)" font-size="12">(Nhận thức cảm tính)</text>
      <text x="125" y="140" text-anchor="middle" fill="var(--ink-primary)" font-size="12"><tspan x="125">Cảm giác → Tri giác</tspan><tspan x="125" dy="20">→ Biểu tượng</tspan></text>
      <line x1="234" y1="112" x2="269" y2="112" stroke="#9B1C1C" stroke-width="2.5" marker-end="url(#l06-arrStep)"/>
      <rect x="275" y="30" width="210" height="164" rx="14" fill="var(--crimson-soft)" stroke="#9B1C1C" stroke-width="1.8"/>
      <text x="380" y="59" text-anchor="middle" fill="var(--crimson-700)" font-weight="700" font-size="14"><tspan x="380">2. TƯ DUY</tspan><tspan x="380" dy="20">TRỪU TƯỢNG</tspan></text>
      <text x="380" y="108" text-anchor="middle" fill="var(--ink-secondary)" font-size="12">(Nhận thức lý tính)</text>
      <text x="380" y="140" text-anchor="middle" fill="var(--ink-primary)" font-size="12"><tspan x="380">Khái niệm → Phán đoán</tspan><tspan x="380" dy="20">→ Suy lý</tspan></text>
      <line x1="489" y1="112" x2="524" y2="112" stroke="#9B1C1C" stroke-width="2.5" marker-end="url(#l06-arrStep)"/>
      <rect x="530" y="30" width="210" height="164" rx="14" fill="#9B1C1C"/>
      <text x="635" y="59" text-anchor="middle" fill="#FFFDF8" font-weight="700" font-size="14"><tspan x="635">3. QUAY VỀ</tspan><tspan x="635" dy="20">THỰC TIỄN</tspan></text>
      <text x="635" y="108" text-anchor="middle" fill="#F3D185" font-size="12">Kiểm nghiệm chân lý</text>
      <text x="635" y="140" text-anchor="middle" fill="#FFFDF8" font-size="12"><tspan x="635">Cải tạo thế giới</tspan><tspan x="635" dy="20">và vòng nhận thức mới</tspan></text>
      <path d="M 635 198 C 635 245, 125 245, 125 200" fill="none" stroke="#B4842E" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#l06-arrStep)"/>
      <text x="380" y="265" text-anchor="middle" fill="var(--gold-700)" font-weight="600" font-size="12">Quá trình lặp lại vô tận ở trình độ ngày càng sâu sắc hơn</text>
    </svg>`,
    diagramCaption: 'Sơ đồ 2.3: Hai giai đoạn của quá trình nhận thức và vòng tuần hoàn biện chứng quay về Thực tiễn.',
    universityDeepDive: {
      definition: 'Chân lý theo Triết học Mác - Lênin là tri thức phù hợp với hiện thực khách quan và đã được thực tiễn kiểm nghiệm. Chân lý có 3 tính chất: Tính khách quan, Tính tương đối và tuyệt đối, và Tính cụ thể ("Không có chân lý trừu tượng, chân lý luôn luôn cụ thể").',
      keyPoints: [
        'Phân biệt 2 sai lầm nhận thức: <strong>Bệnh kinh nghiệm</strong> (tuyệt đối hóa cảm tính, coi thường lý luận) và <strong>Bệnh giáo điều</strong> (tuyệt đối hóa sách vở, lý thuyết suông xa rời thực tiễn).',
        'Trong quan hệ <em>Cái riêng - Cái chung</em>: Cái đơn nhất có thể chuyển hóa thành cái chung (ví dụ: một sáng kiến cải cách hành chính xuất sắc ở 1 địa phương được nhân rộng thành mô hình toàn quốc) và ngược lại!'
      ],
      examTip: 'Giải thích vì sao sản xuất vật chất được coi là hình thức cơ bản của thực tiễn, rồi nêu ví dụ về cách thực tiễn kiểm nghiệm một nhận định.'
    },
    statesmanCorner: 'Chủ tịch Hồ Chí Minh từng căn dặn rất thấm thía: "Lý luận mà không liên hệ với thực tiễn là lý luận suông." Một chính khách xuất sắc không ngồi mãi trong phòng lạnh đọc báo cáo — mà xuống tận công trường, trường học, bệnh viện để lắng nghe hơi thở đời sống rồi mới tổng kết thành lý luận và chính sách!',
    miniQuiz: {
      question: 'Sự kiện Thái tử Áo-Hung bị ám sát năm 1914 châm ngòi Thế chiến I là ví dụ kinh điển phân biệt giữa:',
      options: [
        'Nội dung và Hình thức',
        'Nguyên nhân sâu xa và Nguyên cớ trực tiếp',
        'Khả năng và Hiện thực',
        'Vật chất và Ý thức'
      ],
      correctIndex: 1,
      explanation: 'Chính xác! Nguyên nhân thực sự sinh ra Thế chiến I là mâu thuẫn kinh tế - thuộc địa giữa các nước đế quốc; vụ ám sát chỉ là nguyên cớ (cái cớ bề ngoài châm ngòi).'
    }
  }
];
