import { VietnameseQuestion, VietnameseUnit } from '../types';
import { VIETNAMESE_TERM_1_UNITS } from './vietnameseTerm1';

function cloneExamQuestions(
  unitId: string,
  prefix: string
): VietnameseQuestion[] {
  const source = VIETNAMESE_TERM_1_UNITS.find((u) => u.id === unitId);
  if (!source) return [];
  return source.questions.map((q) => ({
    ...q,
    id: `${prefix}-${q.id}`,
  }));
}

function getSourceUnit(unitId: string): VietnameseUnit | undefined {
  return VIETNAMESE_TERM_1_UNITS.find((u) => u.id === unitId);
}

const sourceDe4 = getSourceUnit('tv-hk1-de4');
const sourceDe5 = getSourceUnit('tv-hk1-de5');
const sourceDe1 = getSourceUnit('tv-hk1-de1');

/**
 * TAB "ÔN TẬP HK1" (review-1)
 * Tuyệt đối bám sát SGK Tiếng Việt 2 – Tập 1 (Kết nối tri thức với cuộc sống):
 * Tuần 9 (Ôn tập Giữa HK1, tr. 71–77), Tuần 18 (Ôn tập Cuối HK1, tr. 137–140),
 * và hệ thống bài Luyện từ & Câu trọng tâm Tập 1 (gồm Bài 32 tr. 135).
 */
export const VIETNAMESE_REVIEW_1_UNITS: VietnameseUnit[] = [
  {
    id: 'tv-rev1-ghk1-p1',
    term: 1,
    category: 'review-1',
    order: 1,
    badge: 'Ôn tập Giữa HK1 · Phần 1',
    title: 'Đọc, Đoán từ, Kiểu câu & Dấu câu (Tuần 9)',
    subtitle:
      'Nối tên bài đọc, nghe – viết “Cô giáo lớp em”, đoán từ, gọi tên 6 đồ vật, 3 kiểu câu & dấu chấm, dấu chấm hỏi',
    sourceLabel: 'SGK Tiếng Việt 2 – Tập 1 (Tuần 9, Tiết 1–8, tr. 71–75)',
    symbol: '📖',
    visualId: 'six-objects-sgk',
    questions: [
      {
        id: 'rev1-g1-b1',
        numberLabel: 'Bài 1 (tr. 71)',
        sectionLabel: 'Ôn tập Giữa HK1 · Nhớ bài đọc',
        type: 'match',
        prompt: 'Tìm tên bài đọc phù hợp với nội dung tương ứng:',
        matchPairs: [
          {
            id: 'm1',
            left: '1. Tôi là học sinh lớp 2',
            right: 'Kể về ngày khai trường của một bạn học sinh lớp 2',
          },
          {
            id: 'm2',
            left: '2. Niềm vui của Bi và Bống',
            right: 'Kể về niềm vui của hai anh em',
          },
          {
            id: 'm3',
            left: '3. Một giờ học',
            right: 'Kể về cậu bé Quang tự tin nói trước lớp',
          },
          {
            id: 'm4',
            left: '4. Cái trống trường em',
            right: 'Nói về một đồ vật thân thuộc ở trường học',
          },
          {
            id: 'm5',
            left: '5. Cuốn sách của em',
            right: 'Giới thiệu về sách',
          },
        ],
        methodHint:
          'Em nhớ lại nội dung chính của từng bài đọc đã học ở Tuần 1 – Tuần 8 để nối cho đúng.',
        detailedSolution:
          '1 – Kể về ngày khai trường của một bạn học sinh lớp 2;\n2 – Kể về niềm vui của hai anh em;\n3 – Kể về cậu bé Quang tự tin nói trước lớp;\n4 – Nói về một đồ vật thân thuộc ở trường học;\n5 – Giới thiệu về sách.',
      },
      {
        id: 'rev1-g1-b3',
        numberLabel: 'Bài 3 (tr. 73)',
        sectionLabel: 'Ôn tập Giữa HK1 · Nghe – viết',
        type: 'dictation',
        prompt: 'Nghe – viết 2 khổ thơ đầu bài “Cô giáo lớp em” (SGK tr. 40, 73).',
        dictationTitle: 'Cô giáo lớp em',
        dictationAuthor: 'Nguyễn Xuân Sanh',
        dictationPoem: true,
        dictationLines: [
          'Sáng nào em đến lớp',
          'Cũng thấy cô đến rồi.',
          'Đáp lời "Chào cô ạ!"',
          'Cô mỉm cười thật tươi.',
          'Cô dạy em tập viết',
          'Gió đưa thoảng hương nhài',
          'Nắng ghé vào cửa lớp',
          'Xem chúng em học bài.',
        ],
        methodHint:
          'Chú ý viết hoa chữ cái đầu mỗi dòng thơ, đặt dấu ngoặc kép và dấu chấm than trong câu "Chào cô ạ!".',
        detailedSolution:
          'Con nghe đọc chậm, viết cẩn thận từng dòng thơ rồi bấm Hiện bài mẫu để tự soát lỗi chính tả nhé!',
      },
      {
        id: 'rev1-g1-b4',
        numberLabel: 'Bài 4 (tr. 73)',
        sectionLabel: 'Ôn tập Giữa HK1 · Trò chơi Đoán từ',
        type: 'fill-blanks',
        prompt: 'Trò chơi Đoán từ: Dựa vào gợi ý trong SGK, viết tên đồ vật thích hợp.',
        blanks: [
          {
            id: 'a',
            before: 'a. Bắt đầu bằng tr · Đồ vật ở trường · Dùng để báo giờ học: ',
            after: '',
            acceptedAnswers: ['trống', 'cái trống', 'trống trường'],
            displayAnswer: 'trống',
            placeholder: 'Nhập tên đồ vật...',
          },
          {
            id: 'b',
            before: 'b. Bắt đầu bằng ch · Đồ vật trong nhà · Dùng để quét nhà: ',
            after: '',
            acceptedAnswers: ['chổi', 'cái chổi'],
            displayAnswer: 'chổi',
            placeholder: 'Nhập tên đồ vật...',
          },
          {
            id: 'c',
            before: 'c. Chứa vần ang · Đồ vật trong lớp · Dùng để viết chữ lên đó: ',
            after: '',
            acceptedAnswers: ['bảng', 'cái bảng', 'bảng lớp'],
            displayAnswer: 'bảng',
            placeholder: 'Nhập tên đồ vật...',
          },
          {
            id: 'd',
            before: 'd. Chứa vần an · Đồ vật ở góc học tập · Dùng để bày sách vở: ',
            after: '',
            acceptedAnswers: ['bàn', 'cái bàn', 'bàn học'],
            displayAnswer: 'bàn',
            placeholder: 'Nhập tên đồ vật...',
          },
        ],
        methodHint:
          'Em kết hợp gợi ý về âm đầu/vần (tr, ch, ang, an) với công dụng của đồ vật để đoán chính xác.',
        detailedSolution: 'a. trống · b. chổi · c. bảng · d. bàn.',
      },
      {
        id: 'rev1-g1-b5',
        numberLabel: 'Bài 5 (tr. 73)',
        sectionLabel: 'Ôn tập Giữa HK1 · Gọi tên đồ vật',
        type: 'fill-blanks',
        prompt: 'Tìm từ ngữ chỉ các đồ vật trong tranh (SGK tr. 73):',
        visualId: 'six-objects-sgk',
        blanks: [
          {
            id: 'o1',
            before: 'Hình 1: ',
            after: '',
            acceptedAnswers: ['kéo', 'cái kéo', 'chiếc kéo'],
            displayAnswer: 'kéo',
            placeholder: 'Tên đồ vật 1...',
          },
          {
            id: 'o2',
            before: 'Hình 2: ',
            after: '',
            acceptedAnswers: ['khăn', 'khăn mặt', 'cái khăn', 'cái khăn mặt'],
            displayAnswer: 'khăn mặt',
            placeholder: 'Tên đồ vật 2...',
          },
          {
            id: 'o3',
            before: 'Hình 3: ',
            after: '',
            acceptedAnswers: ['đồng hồ', 'cái đồng hồ', 'chiếc đồng hồ', 'đồng hồ báo thức'],
            displayAnswer: 'đồng hồ',
            placeholder: 'Tên đồ vật 3...',
          },
          {
            id: 'o4',
            before: 'Hình 4: ',
            after: '',
            acceptedAnswers: ['thìa', 'muỗng', 'cái thìa', 'cái muỗng'],
            displayAnswer: 'thìa (muỗng)',
            placeholder: 'Tên đồ vật 4...',
          },
          {
            id: 'o5',
            before: 'Hình 5: ',
            after: '',
            acceptedAnswers: ['bút màu', 'hộp bút màu', 'bút sáp màu', 'bút chì màu'],
            displayAnswer: 'bút màu',
            placeholder: 'Tên đồ vật 5...',
          },
          {
            id: 'o6',
            before: 'Hình 6: ',
            after: '',
            acceptedAnswers: ['đĩa', 'cái đĩa', 'chiếc đĩa', 'dĩa'],
            displayAnswer: 'đĩa',
            placeholder: 'Tên đồ vật 6...',
          },
        ],
        methodHint: 'Em quan sát thật kĩ 6 đồ vật từ hình 1 đến hình 6.',
        detailedSolution:
          '1. kéo · 2. khăn mặt · 3. đồng hồ · 4. thìa (muỗng) · 5. bút màu · 6. đĩa.',
      },
      {
        id: 'rev1-g1-b7',
        numberLabel: 'Bài 7 (tr. 74)',
        sectionLabel: 'Ôn tập Giữa HK1 · Ghép câu nêu đặc điểm',
        type: 'match',
        prompt: 'Kết hợp từ ngữ ở cột A với từ ngữ ở cột B để tạo câu nêu đặc điểm:',
        matchPairs: [
          { id: 'p1', left: 'Đôi mắt của bé', right: 'to tròn, đen láy.' },
          { id: 'p2', left: 'Những vì sao', right: 'lấp lánh trong đêm.' },
          { id: 'p3', left: 'Cầu vồng', right: 'rực rỡ sau cơn mưa.' },
          { id: 'p4', left: 'Tóc bà', right: 'đã bạc.' },
        ],
        methodHint: 'Em chọn đặc điểm phù hợp với mỗi sự vật ở cột A.',
        detailedSolution:
          'Đôi mắt của bé to tròn, đen láy.\nNhững vì sao lấp lánh trong đêm.\nCầu vồng rực rỡ sau cơn mưa.\nTóc bà đã bạc.',
      },
      {
        id: 'rev1-g1-b9',
        numberLabel: 'Bài 9 (tr. 74)',
        sectionLabel: 'Ôn tập Giữa HK1 · Kiểu câu',
        type: 'match',
        prompt: 'Xếp các câu sau vào đúng nhóm kiểu câu:',
        matchPairs: [
          { id: 'k1', left: 'Bác An là nông dân.', right: 'Câu giới thiệu' },
          { id: 'k2', left: 'Bác đang gặt lúa.', right: 'Câu nêu hoạt động' },
          { id: 'k3', left: 'Bác rất chăm chỉ và cẩn thận.', right: 'Câu nêu đặc điểm' },
        ],
        methodHint:
          'Câu giới thiệu có từ “là”; câu nêu hoạt động có từ chỉ việc làm; câu nêu đặc điểm có từ chỉ tính chất.',
        detailedSolution:
          'Bác An là nông dân. → Câu giới thiệu.\nBác đang gặt lúa. → Câu nêu hoạt động.\nBác rất chăm chỉ và cẩn thận. → Câu nêu đặc điểm.',
      },
      {
        id: 'rev1-g1-b10',
        numberLabel: 'Bài 10 (tr. 74–75)',
        sectionLabel: 'Ôn tập Giữa HK1 · Dấu câu',
        type: 'fill-blanks',
        prompt: 'Chọn dấu chấm (.) hoặc dấu chấm hỏi (?) thay cho ô vuông:',
        excerpt: 'Ăn gì trước? (Trung Nguyên sưu tầm)',
        blanks: [
          {
            id: 'd1',
            before:
              'Hai anh em vừa ăn bánh quy vừa trò chuyện:\nAnh: – Nếu cái bánh này hình chiếc ô tô, em sẽ ăn phần nào trước ',
            after: '',
            acceptedAnswers: ['?'],
            displayAnswer: '?',
            options: ['.', '?'],
          },
          {
            id: 'd2',
            before: 'Em: – Em sẽ ăn bốn cái bánh xe ạ ',
            after: '',
            acceptedAnswers: ['.'],
            displayAnswer: '.',
            options: ['.', '?'],
          },
          {
            id: 'd3',
            before: 'Anh: – Tại sao vậy ',
            after: '',
            acceptedAnswers: ['?'],
            displayAnswer: '?',
            options: ['.', '?'],
          },
          {
            id: 'd4',
            before: 'Em: – Em phải ăn bánh xe trước để cái xe không chạy được nữa ',
            after:
              ' Nếu ăn các bộ phận khác, anh nghĩ cái xe chịu đứng yên cho em ăn nó hay sao?',
            acceptedAnswers: ['.'],
            displayAnswer: '.',
            options: ['.', '?'],
          },
        ],
        methodHint:
          'Cuối câu hỏi đặt dấu chấm hỏi (?); cuối câu kể đặt dấu chấm (.).',
        detailedSolution:
          'Anh: – Nếu cái bánh này hình chiếc ô tô, em sẽ ăn phần nào trước?\nEm: – Em sẽ ăn bốn cái bánh xe ạ.\nAnh: – Tại sao vậy?\nEm: – Em phải ăn bánh xe trước để cái xe không chạy được nữa.',
      },
    ],
  },
  {
    id: 'tv-rev1-ghk1-bodua',
    term: 1,
    category: 'review-1',
    order: 2,
    badge: 'Ôn tập Giữa HK1 · Phần 2',
    title: 'Đọc hiểu “Câu chuyện bó đũa” (Tuần 9)',
    subtitle:
      'Đọc hiểu toàn văn Câu chuyện bó đũa, giải nghĩa từ, phân loại từ sự vật – hoạt động & viết đoạn giới thiệu đồ vật',
    sourceLabel: 'SGK Tiếng Việt 2 – Tập 1 (Tuần 9, Tiết 9–10, tr. 76–77)',
    symbol: '🥢',
    visualId: 'cau-chuyen-bo-dua',
    passage: {
      title: 'Câu chuyện bó đũa',
      author: 'Theo Ngụ ngôn Việt Nam',
      visualId: 'cau-chuyen-bo-dua',
      paragraphs: [
        'Ngày xưa, ở một gia đình kia, có hai anh em. Lúc nhỏ, anh em rất hoà thuận. Khi lớn lên, anh có vợ, em có chồng. Tuy mỗi người một nhà nhưng vẫn hay va chạm.',
        'Thấy các con không yêu thương nhau, người cha rất buồn phiền. Một hôm, ông đặt một bó đũa và một túi tiền lên mặt bàn rồi gọi các con lại và bảo: – Ai bẻ gãy được bó đũa này thì cha thưởng cho túi tiền.',
        'Bốn người con lần lượt bẻ bó đũa. Ai cũng cố hết sức mà không sao bẻ gãy được.',
        'Người cha bèn cởi bó đũa ra, rồi thong thả bẻ gãy từng chiếc một cách dễ dàng. Thấy vậy, bốn người con cùng nói: – Thưa cha, lấy từng chiếc mà bẻ thì có khó gì!',
        'Người cha liền bảo: – Đúng. Như thế là các con đều thấy rằng chia lẻ ra thì yếu, hợp lại thì mạnh. Vậy các con phải biết yêu thương, đùm bọc lẫn nhau. Có đoàn kết thì mới có sức mạnh.',
      ],
    },
    questions: [
      {
        id: 'rev1-bd-a',
        numberLabel: 'Câu 13a (tr. 77)',
        sectionLabel: 'Đọc hiểu · Câu chuyện bó đũa',
        type: 'mcq',
        prompt: 'Khi lớn lên, tình cảm giữa anh và em như thế nào?',
        options: [
          { key: 'A', text: 'hoà thuận' },
          { key: 'B', text: 'không thay đổi' },
          { key: 'C', text: 'không hoà thuận' },
        ],
        correctKeys: ['C'],
        methodHint: 'Em đọc đoạn 1: “Tuy mỗi người một nhà nhưng vẫn hay va chạm.”',
        detailedSolution:
          'Khi lớn lên, tuy mỗi người một nhà nhưng hai anh em vẫn hay va chạm, tức là không hoà thuận. Đáp án C.',
      },
      {
        id: 'rev1-bd-b',
        numberLabel: 'Câu 13b (tr. 77)',
        sectionLabel: 'Đọc hiểu · Tự luận',
        type: 'open-voice',
        prompt: 'Người cha nghĩ ra cách gì để khuyên bảo các con?',
        methodHint: 'Em đọc đoạn 2 xem người cha đã đặt những gì lên bàn và nói gì với các con.',
        detailedSolution:
          'Người cha đặt một bó đũa và một túi tiền lên mặt bàn rồi gọi các con lại và bảo ai bẻ gãy được bó đũa này thì cha thưởng cho túi tiền.',
      },
      {
        id: 'rev1-bd-c',
        numberLabel: 'Câu 13c (tr. 77)',
        sectionLabel: 'Đọc hiểu · Tự luận',
        type: 'open-voice',
        prompt: 'Vì sao bốn người con không bẻ gãy được bó đũa?',
        methodHint: 'Em suy nghĩ xem nhiều chiếc đũa buộc chặt lại cùng nhau thì thế nào.',
        detailedSolution:
          'Bốn người con không bẻ gãy được bó đũa vì tất cả các chiếc đũa được buộc chặt lại thành một bó rất chắc chắn (hợp lại thì mạnh).',
      },
      {
        id: 'rev1-bd-d',
        numberLabel: 'Câu 13d (tr. 77)',
        sectionLabel: 'Đọc hiểu · Tự luận',
        type: 'open-voice',
        prompt: 'Người cha bẻ gãy bó đũa bằng cách nào?',
        methodHint: 'Em đọc câu đầu đoạn 4 để trả lời chính xác.',
        detailedSolution:
          'Người cha cởi bó đũa ra, rồi thong thả bẻ gãy từng chiếc một cách dễ dàng.',
      },
      {
        id: 'rev1-bd-e',
        numberLabel: 'Câu 13e (tr. 77)',
        sectionLabel: 'Đọc hiểu · Tự luận',
        type: 'open-voice',
        prompt: 'Người cha muốn khuyên các con điều gì?',
        methodHint: 'Em đọc lời nói cuối cùng của người cha ở đoạn 5.',
        detailedSolution:
          'Người cha muốn khuyên các con: chia lẻ ra thì yếu, hợp lại thì mạnh; anh em phải biết yêu thương, đùm bọc, đoàn kết lẫn nhau vì có đoàn kết thì mới có sức mạnh.',
      },
      {
        id: 'rev1-bd-g',
        numberLabel: 'Câu 13g (tr. 77)',
        sectionLabel: 'Từ vựng · Nối từ với nghĩa',
        type: 'match',
        prompt: 'Nối từ ngữ ở cột A với lời giải nghĩa phù hợp ở cột B:',
        matchPairs: [
          { id: 'm1', left: 'hoà thuận', right: 'êm ấm, không có xích mích' },
          {
            id: 'm2',
            left: 'yêu thương',
            right: 'có tình cảm gắn bó tha thiết, quan tâm, chăm sóc hết lòng',
          },
          { id: 'm3', left: 'buồn phiền', right: 'buồn và lo nghĩ, không yên lòng' },
        ],
        methodHint: 'Em đọc kĩ lời giải nghĩa ở cột B để nối đúng từng từ.',
        detailedSolution:
          'hoà thuận – êm ấm, không có xích mích;\nyêu thương – có tình cảm gắn bó tha thiết, quan tâm, chăm sóc hết lòng;\nbuồn phiền – buồn và lo nghĩ, không yên lòng.',
      },
      {
        id: 'rev1-bd-h',
        numberLabel: 'Câu 13h (tr. 77)',
        sectionLabel: 'Luyện từ và câu · Phân nhóm từ',
        type: 'group-sort',
        prompt: 'Xếp các từ ngữ sau vào 2 nhóm thích hợp:',
        groupSort: {
          groups: [
            { id: 'su-vat', label: 'Từ ngữ chỉ sự vật' },
            { id: 'hoat-dong', label: 'Từ chỉ hoạt động' },
          ],
          items: [
            { text: 'nhà', groupId: 'su-vat' },
            { text: 'gọi', groupId: 'hoat-dong' },
            { text: 'bó đũa', groupId: 'su-vat' },
            { text: 'bẻ', groupId: 'hoat-dong' },
            { text: 'túi', groupId: 'su-vat' },
            { text: 'đặt', groupId: 'hoat-dong' },
            { text: 'nói', groupId: 'hoat-dong' },
          ],
        },
        methodHint:
          'Từ chỉ sự vật gọi tên đồ vật/nơi chốn; từ chỉ hoạt động gọi tên các việc làm.',
        detailedSolution:
          '- Từ ngữ chỉ sự vật: nhà, bó đũa, túi.\n- Từ chỉ hoạt động: gọi, bẻ, đặt, nói.',
      },
      {
        id: 'rev1-bd-b14',
        numberLabel: 'Bài 14 (tr. 77)',
        sectionLabel: 'Viết đoạn văn · Tự luận',
        type: 'open-voice',
        prompt: 'Viết 3 – 4 câu giới thiệu một đồ chơi hoặc một đồ dùng gia đình.',
        visualId: 'do-dac-trong-nha',
        guidePrompts: [
          'Đồ vật em muốn giới thiệu là gì?',
          'Đồ vật đó từ đâu mà có?',
          'Em có suy nghĩ gì về ích lợi của đồ vật đó?',
        ],
        methodHint:
          'Em dựa theo 3 câu hỏi gợi ý trong SGK tr. 77 để viết 3 – 4 câu giới thiệu thật rõ ràng nhé.',
        detailedSolution:
          'Gợi ý tham khảo: Ở nhà em có một chiếc đồng hồ báo thức màu hồng rất xinh. Chiếc đồng hồ ấy do bố mua tặng em nhân dịp vào lớp 2. Mỗi sáng, đồng hồ kêu reo vang giúp em thức dậy đúng giờ đi học. Em rất quý chiếc đồng hồ và luôn giữ gìn cẩn thận.',
      },
    ],
  },
  {
    id: 'tv-rev1-chk1-p1',
    term: 1,
    category: 'review-1',
    order: 3,
    badge: 'Ôn tập Cuối HK1 · Tiết 1–4',
    title: 'Nhớ 8 bài đọc, Phân loại sự vật & Luyện nói (Tuần 18)',
    subtitle:
      'Nối 8 tranh bài đọc, xếp từ chỉ người – chỉ vật, đọc lời chim hải âu & thực hành giới thiệu làm quen',
    sourceLabel: 'SGK Tiếng Việt 2 – Tập 1 (Tuần 18, Phần I Ôn tập, tr. 137–138)',
    symbol: '🕊️',
    visualId: 'chim-hai-au',
    questions: [
      {
        id: 'rev1-c1-b1',
        numberLabel: 'Bài 1 (tr. 137)',
        sectionLabel: 'Ôn tập Cuối HK1 · Nhớ bài đọc',
        type: 'match',
        prompt: 'Tìm tên bài đọc phù hợp với mỗi bức tranh đã học ở Học kì 1:',
        matchPairs: [
          {
            id: 't1',
            left: 'Tranh 1: Nhà sàn & 2 chị em bên bụi hoa đỏ',
            right: 'g. Sự tích hoa tỉ muội',
          },
          {
            id: 't2',
            left: 'Tranh 2: Kiến viết thư & Sóc trên cành cây',
            right: 'b. Tớ nhớ cậu',
          },
          {
            id: 't3',
            left: 'Tranh 3: Dê trắng và bê vàng bên dòng suối',
            right: 'a. Gọi bạn',
          },
          {
            id: 't4',
            left: 'Tranh 4: Các bạn nhỏ thả diều trên cánh đồng',
            right: 'e. Thả diều',
          },
          {
            id: 't5',
            left: 'Tranh 5: Bà và cháu bên cánh cửa gỗ',
            right: 'h. Cánh cửa nhớ bà',
          },
          {
            id: 't6',
            left: 'Tranh 6: Hai chú nhím nâu và trắng bắt tay nhau',
            right: 'd. Nhím nâu kết bạn',
          },
          {
            id: 't7',
            left: 'Tranh 7: Các chữ cái trên trang sách mở',
            right: 'c. Chữ A và những người bạn',
          },
          {
            id: 't8',
            left: 'Tranh 8: Ông chống gậy đi cùng cháu nhỏ',
            right: 'i. Thương ông',
          },
        ],
        methodHint:
          'Em nhớ lại các nhân vật và hình ảnh đặc trưng của 8 bài đọc từ Tuần 10 đến Tuần 17.',
        detailedSolution:
          'Tranh 1 – g. Sự tích hoa tỉ muội · Tranh 2 – b. Tớ nhớ cậu · Tranh 3 – a. Gọi bạn · Tranh 4 – e. Thả diều · Tranh 5 – h. Cánh cửa nhớ bà · Tranh 6 – d. Nhím nâu kết bạn · Tranh 7 – c. Chữ A và những người bạn · Tranh 8 – i. Thương ông.',
      },
      {
        id: 'rev1-c1-b2',
        numberLabel: 'Bài 2 (tr. 137)',
        sectionLabel: 'Ôn tập Cuối HK1 · Phân loại từ chỉ sự vật',
        type: 'group-sort',
        prompt:
          'Xếp các từ ngữ chỉ sự vật có trong các bức tranh ở Bài 1 vào 2 nhóm (Từ ngữ chỉ người / Từ ngữ chỉ vật):',
        groupSort: {
          groups: [
            { id: 'nguoi', label: 'Từ ngữ chỉ người' },
            { id: 'vat', label: 'Từ ngữ chỉ vật (con vật, cây cối, đồ vật)' },
          ],
          items: [
            { text: 'bà', groupId: 'nguoi' },
            { text: 'Nết', groupId: 'nguoi' },
            { text: 'ông', groupId: 'nguoi' },
            { text: 'cháu', groupId: 'nguoi' },
            { text: 'các bạn nhỏ', groupId: 'nguoi' },
            { text: 'nhím nâu', groupId: 'vat' },
            { text: 'cây cau', groupId: 'vat' },
            { text: 'cánh cửa', groupId: 'vat' },
            { text: 'dòng suối', groupId: 'vat' },
            { text: 'cánh diều', groupId: 'vat' },
            { text: 'cuốn sách', groupId: 'vat' },
          ],
        },
        methodHint:
          'Phân biệt từ ngữ gọi tên người (ông, bà, cháu, Nết, các bạn nhỏ) với từ ngữ gọi tên con vật, cây cối, đồ vật.',
        detailedSolution:
          '- Từ ngữ chỉ người: bà, Nết, ông, cháu, các bạn nhỏ.\n- Từ ngữ chỉ vật: nhím nâu, cây cau, cánh cửa, dòng suối, cánh diều, cuốn sách.',
      },
      {
        id: 'rev1-c1-b3',
        numberLabel: 'Bài 3 (tr. 138)',
        sectionLabel: 'Ôn tập Cuối HK1 · Đọc & Nêu cảm nhận',
        type: 'open-voice',
        prompt:
          'Đọc lại một bài đọc em thích ở Học kì 1. Nêu chi tiết, nhân vật hoặc hình ảnh trong bài khiến em nhớ nhất.',
        guidePrompts: [
          'Tên bài đọc em yêu thích nhất là gì?',
          'Nhân vật hoặc hình ảnh nào trong bài làm em ấn tượng nhất?',
          'Vì sao em lại thích chi tiết, nhân vật đó?',
        ],
        methodHint:
          'Em bấm nút ghi âm để kể lại thật tự nhiên về bài đọc mình yêu thích nhất nhé!',
        detailedSolution:
          'Gợi ý tham khảo: Em thích nhất bài đọc “Nhím nâu kết bạn”. Em nhớ nhất chi tiết nhím nâu và nhím trắng cùng nhau thu dọn tổ ấm và đi tìm quả cây. Câu chuyện giúp em hiểu rằng có bạn bè ở bên sẽ rất vui và ấm áp.',
      },
      {
        id: 'rev1-c1-b4',
        numberLabel: 'Bài 4 (tr. 138)',
        sectionLabel: 'Ôn tập Cuối HK1 · Nói và nghe',
        type: 'open-voice',
        prompt:
          'Đọc lời chim hải âu và trả lời: Chim hải âu nói với ai, trong tình huống nào? Đóng vai một loài chim khác nói lời đáp của mình với chim hải âu.',
        excerpt:
          '“Xin chào các bạn! Mọi người gọi tớ là ‘hải âu vui tính’. Tớ sống ở biển. Tớ thích bay lượn, ca hát, đùa giỡn với sóng biển.”',
        visualId: 'chim-hai-au',
        guidePrompts: [
          'Chim hải âu đang nói chuyện với ai? Trong tình huống nào (làm quen, giới thiệu bản thân)?',
          'Nếu em đóng vai chim sơn ca, chim sẻ hay chim én, em sẽ chào và giới thiệu về mình ra sao?',
        ],
        methodHint:
          'Chim hải âu nói với các bạn chim khác khi mới gặp mặt để tự giới thiệu bản thân.',
        detailedSolution:
          '- Chim hải âu nói với các bạn chim khác trong tình huống làm quen, giới thiệu về bản thân.\n- Đóng vai đáp lời (ví dụ chim sơn ca): “Chào bạn hải âu vui tính! Tớ là sơn ca. Tớ sống trên những cánh đồng rộng lớn. Tớ rất thích cất cao tiếng hót mỗi buổi bình minh. Rất vui được kết bạn với cậu!”',
      },
      {
        id: 'rev1-c1-b5',
        numberLabel: 'Bài 5 (tr. 138)',
        sectionLabel: 'Ôn tập Cuối HK1 · Luyện nói theo tình huống',
        type: 'open-voice',
        prompt:
          'Thực hành nói lời giới thiệu và kết bạn trong 2 tình huống sau:\na. Nếu em chuyển lớp hoặc chuyển trường, em sẽ giới thiệu về mình như thế nào?\nb. Lớp em có bạn mới chuyển đến, em sẽ nói gì để thể hiện sự thân thiện?',
        guidePrompts: [
          'Tình huống a: Chào các bạn, giới thiệu tên, sở thích và mong muốn làm quen.',
          'Tình huống b: Chào đón bạn mới, giới thiệu tên mình và rủ bạn cùng học, cùng chơi.',
        ],
        methodHint:
          'Khi nói chuyện với bạn bè cần giọng nói vui vẻ, lễ phép, gần gũi và thân thiện.',
        detailedSolution:
          'a. “Xin chào cả lớp! Mình tên là …, mình mới chuyển tới lớp mình. Mình rất thích đọc sách và vẽ tranh. Rất mong được làm quen và học tập cùng các bạn!”\nb. “Chào mừng cậu đến với lớp 2A! Tớ tên là …, ngồi ngay bàn bên cạnh. Có gì chưa rõ cậu cứ hỏi tớ nhé, giờ ra chơi chúng mình cùng xuống sân chơi nha!”',
      },
    ],
  },
  {
    id: 'tv-rev1-chk1-p2',
    term: 1,
    category: 'review-1',
    order: 4,
    badge: 'Ôn tập Cuối HK1 · Tiết 5–8',
    title: 'Tranh chợ Tết, Dấu câu, Chính tả & Kể chuyện (Tuần 18)',
    subtitle:
      'Tìm từ qua tranh chợ Tết – tò he, điền dấu . ? !, nghe – viết “Niềm vui là gì?”, vần iên/yên & kể chuyện Gà mẹ',
    sourceLabel: 'SGK Tiếng Việt 2 – Tập 1 (Tuần 18, Phần I Ôn tập, tr. 139–140)',
    symbol: '🏮',
    visualId: 'cho-tet-to-he',
    questions: [
      {
        id: 'rev1-c2-b6',
        numberLabel: 'Bài 6 (tr. 139)',
        sectionLabel: 'Ôn tập Cuối HK1 · Quan sát tranh tìm từ',
        type: 'open-voice',
        prompt:
          'Quan sát bức tranh chợ hoa Tết và ông nặn tò he, tìm từ ngữ:\na. Chỉ người, chỉ vật.\nb. Chỉ hoạt động.',
        visualId: 'cho-tet-to-he',
        guidePrompts: [
          'Từ ngữ chỉ người: ông lão nặn tò he, bạn nhỏ, cô bán hoa, bố mẹ đi chợ Tết...',
          'Từ ngữ chỉ vật: hoa đào, cây quất, tò he, câu đối đỏ, đèn lồng...',
          'Từ ngữ chỉ hoạt động: nặn tò he, mua hoa, xem tò he, cười nói, đi chợ Tết...',
        ],
        methodHint:
          'Em quan sát kĩ từng nhân vật, đồ vật và việc làm của mọi người trong bức tranh.',
        detailedSolution:
          'a. Từ ngữ chỉ người, chỉ vật: ông lão (nghệ nhân), bạn nhỏ, bố, mẹ, người bán hàng; tò he, hoa đào, cây quất, đèn lồng, câu đối đỏ.\nb. Từ ngữ chỉ hoạt động: nặn tò he, đứng xem, mua bán, trò chuyện, mỉm cười, đi chợ Tết.',
      },
      {
        id: 'rev1-c2-b7',
        numberLabel: 'Bài 7 (tr. 139)',
        sectionLabel: 'Ôn tập Cuối HK1 · Nói về nhân vật trong tranh',
        type: 'open-voice',
        prompt: 'Nói 2 – 3 câu về một nhân vật trong bức tranh ở Bài 6:',
        visualId: 'cho-tet-to-he',
        guidePrompts: [
          'Người đó là ai?',
          'Người đó đang làm gì?',
          'Em có nhận xét gì về cử chỉ, hành động... của người đó?',
        ],
        methodHint:
          'Em chọn 1 nhân vật trong tranh (ví dụ ông lão nặn tò he hoặc bạn nhỏ) rồi trả lời theo 3 gợi ý SGK.',
        detailedSolution:
          'Gợi ý tham khảo: Trong tranh có một ông lão tóc bạc đang ngồi bên góc chợ hoa Tết. Đôi bàn tay ông rất khéo léo, đang tỉ mỉ nặn những chú tò he nhiều màu sắc rực rỡ. Gương mặt ông hiền hậu, mỉm cười rất vui khi các bạn nhỏ đứng quanh chăm chú ngắm nhìn.',
      },
      {
        id: 'rev1-c2-b8',
        numberLabel: 'Bài 8 (tr. 139)',
        sectionLabel: 'Ôn tập Cuối HK1 · Dấu câu',
        type: 'fill-blanks',
        prompt:
          'Chọn dấu chấm (.), dấu chấm hỏi (?) hoặc dấu chấm than (!) thay cho ô vuông:',
        excerpt: 'Theo Tiếng cười học trò (SGK tr. 139)',
        blanks: [
          {
            id: 'p1',
            before: 'Chị: – Em đang viết gì đấy ',
            after: '',
            acceptedAnswers: ['?'],
            displayAnswer: '?',
            options: ['.', '?', '!'],
          },
          {
            id: 'p2',
            before: 'Em: – Em đang viết thư cho em ',
            after: '',
            acceptedAnswers: ['.'],
            displayAnswer: '.',
            options: ['.', '?', '!'],
          },
          {
            id: 'p3',
            before: 'Chị: – Hay đấy ',
            after: '',
            acceptedAnswers: ['!'],
            displayAnswer: '!',
            options: ['.', '?', '!'],
          },
          {
            id: 'p4',
            before: 'Trong thư nói gì ',
            after: '',
            acceptedAnswers: ['?'],
            displayAnswer: '?',
            options: ['.', '?', '!'],
          },
          {
            id: 'p5',
            before: 'Em: – Ngày mai, nhận được thư em mới biết ',
            after: '',
            acceptedAnswers: ['.'],
            displayAnswer: '.',
            options: ['.', '?', '!'],
          },
        ],
        methodHint:
          'Câu hỏi dùng (?); câu bộc lộ cảm xúc/khen ngợi dùng (!); câu kể dùng (.).',
        detailedSolution:
          'Chị: – Em đang viết gì đấy?\nEm: – Em đang viết thư cho em.\nChị: – Hay đấy! Trong thư nói gì?\nEm: – Ngày mai, nhận được thư em mới biết.',
      },
      {
        id: 'rev1-c2-b9',
        numberLabel: 'Bài 9 (tr. 139–140)',
        sectionLabel: 'Ôn tập Cuối HK1 · Nghe – viết',
        type: 'dictation',
        prompt: 'Nghe – viết đoạn văn “Niềm vui là gì?” (SGK tr. 139–140).',
        dictationTitle: 'Niềm vui là gì?',
        dictationAuthor: 'Theo Truyện hay cho bé',
        dictationPoem: false,
        dictationLines: [
          'Gấu hỏi sóc:',
          '– Sóc ơi, niềm vui là gì?',
          '– Niềm vui là được nằm trong vòng tay mẹ đếm sao trời. – Sóc trả lời gấu.',
          'Thấy kiến đi qua, gấu hỏi:',
          '– Bạn kiến ơi, niềm vui là gì?',
          '– Niềm vui là trời tạnh ráo, chúng tớ không phải chuyển nhà.',
        ],
        methodHint:
          'Chú ý dấu hai chấm (:), gạch đầu dòng (–) trước lời nhân vật, dấu phẩy và dấu chấm hỏi cuối câu hỏi.',
        detailedSolution:
          'Con kiểm tra lại các tiếng dễ viết nhầm: sóc, vòng tay, sao trời, trả lời, tạnh ráo, chuyển nhà.',
      },
      {
        id: 'rev1-c2-b10',
        numberLabel: 'Bài 10 (tr. 140)',
        sectionLabel: 'Ôn tập Cuối HK1 · Chính tả vần iên / yên',
        type: 'fill-blanks',
        prompt:
          'Quan sát 3 bức tranh và tìm tiếng chứa vần “iên” hoặc “yên” thích hợp thay cho ô vuông:',
        visualId: 'bien-xom-mien',
        blanks: [
          {
            id: 'i1',
            before: '1. ',
            after: ' rộng mênh mông.',
            acceptedAnswers: ['biển'],
            displayAnswer: 'Biển',
            placeholder: 'Tiếng chứa iên/yên...',
          },
          {
            id: 'i2',
            before: '2. Xóm làng bình ',
            after: '.',
            acceptedAnswers: ['yên'],
            displayAnswer: 'yên',
            placeholder: 'Tiếng chứa iên/yên...',
          },
          {
            id: 'i3',
            before: '3. ',
            after: ' núi có ruộng bậc thang.',
            acceptedAnswers: ['miền'],
            displayAnswer: 'Miền',
            placeholder: 'Tiếng chứa iên/yên...',
          },
        ],
        methodHint:
          'Không có âm đầu thì viết vần “yên” (bình yên); có âm đầu viết vần “iên” (biển, miền).',
        detailedSolution:
          '1. Biển rộng mênh mông.\n2. Xóm làng bình yên.\n3. Miền núi có ruộng bậc thang.',
      },
      {
        id: 'rev1-c2-b11',
        numberLabel: 'Bài 11 (tr. 140)',
        sectionLabel: 'Ôn tập Cuối HK1 · Kể chuyện theo tranh',
        type: 'open-voice',
        prompt:
          'Quan sát 4 bức tranh và nói tiếp câu để kể lại sự việc trong mỗi tranh:\n1. Sáng tinh mơ, gà mẹ ...\n2. Gà mẹ cho đàn con ...\n3. Gà mẹ dẫn con đi ...\n4. Buổi trưa, gà mẹ và đàn con ...',
        visualId: 'ga-me-dan-con',
        guidePrompts: [
          'Tranh 1: Sáng tinh mơ, gà mẹ đánh thức đàn con dậy (hoặc gọi đàn con ra sân đón bình minh).',
          'Tranh 2: Gà mẹ cho đàn con ăn thóc và uống nước (hoặc tìm mồi cho đàn con ăn).',
          'Tranh 3: Gà mẹ dẫn con đi kiếm ăn ngoài vườn / dạo chơi trên bãi cỏ.',
          'Tranh 4: Buổi trưa, gà mẹ và đàn con nghỉ ngơi dưới bóng râm tán cây mát mẻ.',
        ],
        methodHint:
          'Em quan sát lần lượt từ tranh 1 đến tranh 4 và kể thành 4 câu liền mạch nhau nhé!',
        detailedSolution:
          'Gợi ý kể trọn vẹn:\n1. Sáng tinh mơ, gà mẹ âu yếm đánh thức đàn con thức dậy đón ánh nắng sớm.\n2. Gà mẹ mổ thóc cho đàn con ăn no nê.\n3. Sau đó, gà mẹ dẫn đàn con ra bãi cỏ xanh mướt để kiếm mồi và vui chơi.\n4. Buổi trưa, gà mẹ và đàn con quây quần nghỉ ngơi dưới gốc cây râm mát.',
      },
    ],
  },
  {
    id: 'tv-rev1-ltvc-tonghop',
    term: 1,
    category: 'review-1',
    order: 5,
    badge: 'Ôn tập Luyện từ & Câu HK1',
    title: 'Tổng ôn Luyện từ & Câu Tập 1 (Gồm Bài 32 tr. 135)',
    subtitle:
      'Tình cảm anh chị em, đặt dấu phẩy, đặc điểm 4 đồ dùng học tập, mục đích câu & sắp xếp từ thành câu',
    sourceLabel: 'SGK Tiếng Việt 2 – Tập 1 (tr. 68, 84, 100, 115, 135)',
    symbol: '✏️',
    visualId: 'four-school-items',
    questions: [
      {
        id: 'rev1-lt-135-2',
        numberLabel: 'Bài 2 (tr. 135)',
        sectionLabel: 'Luyện tập Tuần 17 · Mở rộng vốn từ',
        type: 'multi-mcq',
        prompt:
          'Chọn tất cả những câu tục ngữ, ca dao nói về tình cảm anh chị em (Bài 32, SGK tr. 135):',
        options: [
          { key: 'A', text: 'Chị ngã em nâng.' },
          { key: 'B', text: 'Anh thuận em hoà là nhà có phúc.' },
          { key: 'C', text: 'Lá lành đùm lá rách.' },
          {
            key: 'D',
            text: 'Anh em như thể chân tay / Rách lành đùm bọc, dở hay đỡ đần.',
          },
        ],
        correctKeys: ['A', 'B', 'D'],
        methodHint:
          'Em tìm những câu có nhắc trực tiếp tới anh, chị, em yêu thương, nâng đỡ nhau. (“Lá lành đùm lá rách” nói chung về sự giúp đỡ mọi người trong cộng đồng.)',
        detailedSolution:
          'Các câu nói về tình cảm anh chị em là: A. Chị ngã em nâng; B. Anh thuận em hoà là nhà có phúc; D. Anh em như thể chân tay / Rách lành đùm bọc, dở hay đỡ đần.',
      },
      {
        id: 'rev1-lt-135-3',
        numberLabel: 'Bài 3 (tr. 135)',
        sectionLabel: 'Luyện tập Tuần 17 · Dấu phẩy',
        type: 'fill-blanks',
        prompt:
          'Chọn dấu phẩy (,) hoặc không điền dấu (—) vào các vị trí để ngắt đúng các bộ phận cùng chức vụ (Bài 32, SGK tr. 135):',
        blanks: [
          {
            id: 'c1',
            before: 'a. Sóc anh ',
            after: ' sóc em sống rất hoà thuận.',
            acceptedAnswers: [','],
            displayAnswer: ',',
            options: [',', '.'],
          },
          {
            id: 'c2',
            before: 'Hạt vừa ',
            after: ' hạt nhỏ chúng đều chia đôi công bằng.',
            acceptedAnswers: [','],
            displayAnswer: ',',
            options: [',', '.'],
          },
          {
            id: 'c3',
            before: 'b. Anh trai thường hướng dẫn tớ làm bài tập ',
            after: ' chơi với tớ',
            acceptedAnswers: [','],
            displayAnswer: ',',
            options: [',', '.'],
          },
          {
            id: 'c4',
            before: 'chơi với tớ ',
            after: ' cùng tớ làm việc nhà.',
            acceptedAnswers: [','],
            displayAnswer: ',',
            options: [',', '.'],
          },
        ],
        methodHint:
          'Dấu phẩy dùng để ngăn cách các từ ngữ cùng chỉ sự vật hoặc cùng chỉ hoạt động liệt kê liền nhau trong câu.',
        detailedSolution:
          'a. Sóc anh, sóc em sống rất hoà thuận. Hạt vừa, hạt nhỏ chúng đều chia đôi công bằng.\nb. Anh trai thường hướng dẫn tớ làm bài tập, chơi với tớ, cùng tớ làm việc nhà.',
      },
      {
        id: 'rev1-lt-68',
        numberLabel: 'Bài 16 (tr. 68)',
        sectionLabel: 'Luyện từ và câu · Đặc điểm đồ dùng học tập',
        type: 'match',
        prompt:
          'Quan sát 4 đồ dùng học tập và nối mỗi đồ dùng với từ chỉ đặc điểm phù hợp:',
        visualId: 'four-school-items',
        matchPairs: [
          { id: 'p1', left: 'Thước kẻ', right: 'thẳng tắp' },
          { id: 'p2', left: 'Cuốn vở', right: 'trắng tinh' },
          { id: 'p3', left: 'Bút chì', right: 'nhọn hoắt' },
          { id: 'p4', left: 'Lọ mực', right: 'tím ngắt' },
        ],
        methodHint: 'Em quan sát đặc điểm nổi bật của từng đồ dùng học tập trong hình.',
        detailedSolution:
          'Thước kẻ – thẳng tắp · Cuốn vở – trắng tinh · Bút chì – nhọn hoắt · Lọ mực – tím ngắt.',
      },
      {
        id: 'rev1-lt-84',
        numberLabel: 'Bài 18 (tr. 84)',
        sectionLabel: 'Luyện từ và câu · Mục đích của câu',
        type: 'match',
        prompt: 'Nối mỗi câu với tác dụng phù hợp của câu đó:',
        matchPairs: [
          {
            id: 'p1',
            left: 'Hằng ngày, hai bạn thường rủ nhau đi học.',
            right: 'Kể lại sự việc',
          },
          {
            id: 'p2',
            left: 'Vì sao lúc chia tay sóc, kiến rất buồn?',
            right: 'Hỏi điều chưa biết',
          },
          {
            id: 'p3',
            left: 'Sóc ơi, tớ cũng nhớ cậu!',
            right: 'Bộc lộ cảm xúc',
          },
        ],
        methodHint:
          'Chú ý dấu câu cuối mỗi câu: dấu chấm (.), dấu chấm hỏi (?), dấu chấm than (!).',
        detailedSolution:
          'Hằng ngày, hai bạn thường rủ nhau đi học. → Kể lại sự việc.\nVì sao lúc chia tay sóc, kiến rất buồn? → Hỏi điều chưa biết.\nSóc ơi, tớ cũng nhớ cậu! → Bộc lộ cảm xúc.',
      },
      {
        id: 'rev1-lt-100',
        numberLabel: 'Bài 22 (tr. 100)',
        sectionLabel: 'Luyện từ và câu · Sắp xếp từ thành câu',
        type: 'sentence-order',
        prompt: 'Sắp xếp lại các từ ngữ dưới đây để tạo thành câu nêu đặc điểm:',
        sentenceOrderRows: [
          {
            id: 's1',
            label: 'a.',
            givenTokens: ['rất', 'mềm mại', 'chú gấu bông'],
            orderedTokens: ['chú gấu bông', 'rất', 'mềm mại'],
            correctSentence: 'Chú gấu bông rất mềm mại.',
          },
          {
            id: 's2',
            label: 'b.',
            givenTokens: ['sặc sỡ', 'có nhiều màu sắc', 'đồ chơi lê-gô'],
            orderedTokens: ['đồ chơi lê-gô', 'có nhiều màu sắc', 'sặc sỡ'],
            correctSentence: 'Đồ chơi lê-gô có nhiều màu sắc sặc sỡ.',
          },
          {
            id: 's3',
            label: 'c.',
            givenTokens: ['xinh xắn', 'bạn búp bê', 'và dễ thương'],
            orderedTokens: ['bạn búp bê', 'xinh xắn', 'và dễ thương'],
            correctSentence: 'Bạn búp bê xinh xắn và dễ thương.',
          },
        ],
        methodHint:
          'Đặt từ ngữ chỉ đồ chơi lên đầu câu, sau đó ghép các từ chỉ đặc điểm phía sau.',
        detailedSolution:
          'a. Chú gấu bông rất mềm mại.\nb. Đồ chơi lê-gô có nhiều màu sắc sặc sỡ.\nc. Bạn búp bê xinh xắn và dễ thương.',
      },
      {
        id: 'rev1-lt-115',
        numberLabel: 'Bài 26 (tr. 115)',
        sectionLabel: 'Luyện từ và câu · Đặc điểm người thân',
        type: 'match',
        prompt: 'Nối từ ngữ ở cột A với từ ngữ chỉ đặc điểm phù hợp ở cột B:',
        matchPairs: [
          { id: 'p1', left: 'Đôi mắt em bé', right: 'đen láy.' },
          { id: 'p2', left: 'Mái tóc của mẹ', right: 'mượt mà.' },
          { id: 'p3', left: 'Giọng nói của bố', right: 'trầm ấm.' },
        ],
        methodHint:
          'Em ghép sao cho câu miêu tả đúng đặc điểm của từng người thân trong gia đình.',
        detailedSolution:
          'Đôi mắt em bé đen láy.\nMái tóc của mẹ mượt mà.\nGiọng nói của bố trầm ấm.',
      },
    ],
  },
];

/**
 * TAB "THI THỬ HK1" (exam-1)
 * 4 đề thi thử chuẩn cấu trúc 35 phút (Đọc thành tiếng/Đọc hiểu + Luyện từ & câu + Nghe – viết + Tập làm văn):
 * - Đề số 1: Đề Đánh giá Cuối HK1 chính thức trong SGK Tiếng Việt 2 – Tập 1 (tr. 141–142: Đàn mưa con & Cỏ và lúa)
 * - Đề số 2: Bám sát 100% file đính kèm Đề thi Cuối HK1 – Đề số 4 (Cậu bé và cây si già)
 * - Đề số 3: Bám sát 100% file đính kèm Đề thi Cuối HK1 – Đề số 5 (Có một bầy hươu)
 * - Đề số 4: Bám sát 100% file đính kèm Đề thi Cuối HK1 – Đề số 1 (Thần đồng Lương Thế Vinh)
 */
export const VIETNAMESE_EXAM_1_UNITS: VietnameseUnit[] = [
  {
    id: 'tv-exam1-sgk',
    term: 1,
    category: 'exam-1',
    examDurationMinutes: 35,
    order: 1,
    badge: 'Đề thi thử HK1 · Đề số 1 (Chuẩn SGK)',
    title: 'Đàn mưa con & Cỏ và lúa (SGK tr. 141–142)',
    subtitle:
      'Đề Đánh giá Cuối Học kì 1 chuẩn SGK: Đọc thơ Đàn mưa con, đọc hiểu Cỏ và lúa, dấu câu, nghe – viết & kể việc làm tốt',
    sourceLabel:
      'SGK Tiếng Việt 2 – Tập 1 · Tuần 18 – Phần II: Đánh giá Cuối HK1 (tr. 141–142)',
    symbol: '🌾',
    visualId: 'co-va-lua',
    passage: {
      title: 'Cỏ và lúa',
      author: 'Theo Nguyên Anh',
      visualId: 'co-va-lua',
      paragraphs: [
        'Ngày xưa, cỏ và lúa là hai chị em ruột, dáng dấp giống hệt nhau. Khi lớn lên, mẹ cho cỏ và lúa ở riêng, mỗi người một cánh đồng.',
        'Lúa chăm chỉ hứng nắng, đón gió, tích luỹ chất màu từ đất, làm ra những hạt thóc vàng. Còn cỏ, chỉ mải đùa nghịch với những giọt sương long lanh đọng trên lá. Dần dần, cỏ ốm o gầy còm, chẳng làm ra sản phẩm gì có ích.',
        'Một hôm, lúa mời cỏ và bạn bè tới chơi. Sau khi ăn uống đủ đầy, cỏ lăn ra ngủ. Thấy nhà của chị lúa sáng sủa, mát mẻ, cỏ xin ở lại. Lúa vốn hiền lành và thương em, nên đã đồng ý. Từ đấy, cỏ sống chung với lúa. Cỏ còn dựa dẫm vào những người láng giềng như ngô, khoai, sắn,...',
        'Cho đến bây giờ, tính tình cỏ vẫn không thay đổi. Chẳng ai ưa cái tính lười nhác của cỏ.',
      ],
    },
    questions: [
      {
        id: 'ex1-sgk-a1a',
        numberLabel: 'Phần A · Câu 1a',
        sectionLabel: 'A. Đọc thành tiếng · Bài thơ “Đàn mưa con”',
        type: 'mcq',
        prompt:
          'Đọc bài thơ “Đàn mưa con” (Phi Tuyết Ba) và trả lời: Trong bài thơ, những giọt mưa được gọi là gì?',
        excerpt:
          'Đàn mưa con\nTách... tách... đàn mưa con\nRơi xuống cành khế ngọt\nLòng khế ấm và thơm\nƯớp từng giọt trong suốt.\n\nTách... tách... đàn mưa con\nRơi xuống cánh đồng lúa\nGội tươi từng lá mầm\nCây lúa lớn nhanh nữa.\n\nĐàn mưa con rơi mãi\nXuống mái phố, dòng sông\nTiếng mưa nghe vui lắm\nNhư tiếng trẻ đến trường.\n(Phi Tuyết Ba)',
        options: [
          { key: 'A', text: 'Đàn mưa con' },
          { key: 'B', text: 'Hạt sương mai' },
          { key: 'C', text: 'Đám mây nhỏ' },
        ],
        correctKeys: ['A'],
        methodHint: 'Em đọc ngay dòng đầu của khổ thơ 1 và nhan đề bài thơ.',
        detailedSolution:
          'Trong bài thơ, những giọt mưa được gọi là “Đàn mưa con”. Đáp án A.',
      },
      {
        id: 'ex1-sgk-a1b',
        numberLabel: 'Phần A · Câu 1b',
        sectionLabel: 'A. Đọc thành tiếng · Bài thơ “Đàn mưa con”',
        type: 'multi-mcq',
        prompt: 'Chọn tất cả những nơi giọt mưa rơi xuống có trong bài thơ “Đàn mưa con”:',
        options: [
          { key: 'A', text: 'Cành khế ngọt' },
          { key: 'B', text: 'Cánh đồng lúa' },
          { key: 'C', text: 'Mái phố, dòng sông' },
          { key: 'D', text: 'Đỉnh núi tuyết' },
        ],
        correctKeys: ['A', 'B', 'C'],
        methodHint:
          'Em đọc kĩ cả 3 khổ thơ: rơi xuống cành khế ngọt, cánh đồng lúa, mái phố, dòng sông.',
        detailedSolution:
          'Những giọt mưa rơi xuống: cành khế ngọt, cánh đồng lúa, mái phố, dòng sông (Chọn A, B, C).',
      },
      {
        id: 'ex1-sgk-a2a',
        numberLabel: 'Phần A · Câu 2a',
        sectionLabel: 'A. Đọc hiểu · Cỏ và lúa',
        type: 'mcq',
        prompt: 'Trong câu chuyện, lúa và cỏ có mối quan hệ như thế nào?',
        options: [
          { key: 'A', text: 'Là bạn của nhau' },
          { key: 'B', text: 'Là hai chị em ruột' },
          { key: 'C', text: 'Là láng giềng của nhau' },
        ],
        correctKeys: ['B'],
        methodHint: 'Em đọc câu đầu tiên của bài đọc “Cỏ và lúa”.',
        detailedSolution:
          'Ngày xưa, cỏ và lúa là hai chị em ruột, dáng dấp giống hệt nhau. Đáp án B.',
      },
      {
        id: 'ex1-sgk-a2b',
        numberLabel: 'Phần A · Câu 2b',
        sectionLabel: 'A. Đọc hiểu · Phân biệt Cỏ và Lúa',
        type: 'group-sort',
        prompt:
          'Sau một thời gian ra ở riêng, cỏ và lúa khác nhau như thế nào? Xếp mỗi ý vào đúng nhóm Cỏ hoặc Lúa:',
        groupSort: {
          groups: [
            { id: 'lua', label: 'Lúa' },
            { id: 'co', label: 'Cỏ' },
          ],
          items: [
            { text: 'làm ra những hạt thóc vàng', groupId: 'lua' },
            {
              text: 'ốm o gầy còm, chẳng làm ra sản phẩm gì',
              groupId: 'co',
            },
            {
              text: 'sống dựa dẫm vào ngô, khoai, sắn,...',
              groupId: 'co',
            },
          ],
        },
        methodHint: 'Em đọc lại đoạn 2 và đoạn 3 bài đọc “Cỏ và lúa”.',
        detailedSolution:
          '- Lúa: làm ra những hạt thóc vàng.\n- Cỏ: ốm o gầy còm, chẳng làm ra sản phẩm gì; sống dựa dẫm vào ngô, khoai, sắn,...',
      },
      {
        id: 'ex1-sgk-a2c',
        numberLabel: 'Phần A · Câu 2c',
        sectionLabel: 'A. Đọc hiểu · Cỏ và lúa',
        type: 'mcq',
        prompt: 'Vì sao lúa làm ra được sản phẩm có ích?',
        options: [
          { key: 'A', text: 'Vì lúa chăm chỉ' },
          { key: 'B', text: 'Vì lúa hiền lành' },
          { key: 'C', text: 'Vì lúa ở nơi sáng sủa' },
        ],
        correctKeys: ['A'],
        methodHint:
          'Em đọc câu đầu đoạn 2: “Lúa chăm chỉ hứng nắng, đón gió, tích luỹ chất màu từ đất, làm ra những hạt thóc vàng.”',
        detailedSolution:
          'Lúa làm ra được những hạt thóc vàng có ích vì lúa rất chăm chỉ. Đáp án A.',
      },
      {
        id: 'ex1-sgk-a2d',
        numberLabel: 'Phần A · Câu 2d',
        sectionLabel: 'A. Đọc hiểu · Tự luận',
        type: 'open-voice',
        prompt: 'Vì sao cỏ không được ai ưa thích?',
        methodHint: 'Em đọc đoạn cuối bài đọc “Cỏ và lúa”.',
        detailedSolution:
          'Cỏ không được ai ưa thích vì tính tình cỏ lười nhác, chỉ mải đùa nghịch và sống dựa dẫm vào người khác.',
      },
      {
        id: 'ex1-sgk-a2e',
        numberLabel: 'Phần A · Câu 2e',
        sectionLabel: 'A. Đọc hiểu · Dấu câu',
        type: 'fill-blanks',
        prompt:
          'Chọn dấu chấm (.), dấu chấm hỏi (?) hoặc dấu chấm than (!) thay cho ô vuông trong đoạn đối thoại dưới đây:',
        blanks: [
          {
            id: 'b1',
            before: 'Cỏ: – Chị lúa ơi, chị cho em ở lại nhà chị được không ',
            after: '',
            acceptedAnswers: ['?'],
            displayAnswer: '?',
            options: ['.', '?', '!'],
          },
          {
            id: 'b2',
            before:
              'Lúa: – Ừ, em ở lại đây, chị em mình sẽ cùng nhau làm việc ',
            after: '',
            acceptedAnswers: ['.'],
            displayAnswer: '.',
            options: ['.', '?', '!'],
          },
          {
            id: 'b3',
            before: 'Cỏ: – Cảm ơn chị nhé ',
            after: '',
            acceptedAnswers: ['!'],
            displayAnswer: '!',
            options: ['.', '?', '!'],
          },
        ],
        methodHint:
          'Câu hỏi xin ở lại dùng dấu chấm hỏi (?); câu đồng ý kể việc sẽ làm dùng dấu chấm (.); câu cảm ơn bộc lộ cảm xúc dùng dấu chấm than (!).',
        detailedSolution:
          'Cỏ: – Chị lúa ơi, chị cho em ở lại nhà chị được không?\nLúa: – Ừ, em ở lại đây, chị em mình sẽ cùng nhau làm việc.\nCỏ: – Cảm ơn chị nhé!',
      },
      {
        id: 'ex1-sgk-b1',
        numberLabel: 'Phần B · Bài 1',
        sectionLabel: 'B. Kiểm tra viết · Nghe – viết',
        type: 'dictation',
        prompt:
          'Nghe – viết đoạn văn trong bài “Cỏ và lúa” (từ “Lúa chăm chỉ” đến “có ích”).',
        visualId: 'co-va-lua',
        dictationTitle: 'Cỏ và lúa (trích)',
        dictationAuthor: 'Theo Nguyên Anh',
        dictationPoem: false,
        dictationLines: [
          'Lúa chăm chỉ hứng nắng, đón gió, tích luỹ chất màu từ đất, làm ra những hạt thóc vàng. Còn cỏ, chỉ mải đùa nghịch với những giọt sương long lanh đọng trên lá. Dần dần, cỏ ốm o gầy còm, chẳng làm ra sản phẩm gì có ích.',
        ],
        methodHint:
          'Chú ý viết đúng chính tả các từ khó: tích luỹ, chất màu, đùa nghịch, giọt sương, long lanh, gầy còm, sản phẩm.',
        detailedSolution:
          'Con nghe đọc chậm, viết cẩn thận từng câu rồi bấm Hiện bài mẫu để kiểm tra lỗi chính tả nhé!',
      },
      {
        id: 'ex1-sgk-b2',
        numberLabel: 'Phần B · Bài 2',
        sectionLabel: 'B. Kiểm tra viết · Tập làm văn',
        type: 'open-voice',
        prompt:
          'Viết 3 – 4 câu kể về một việc làm tốt của em ở nhà hoặc ở trường.',
        guidePrompts: [
          'Việc tốt em đã làm là việc gì?',
          'Em làm việc đó ở đâu, khi nào?',
          'Em có suy nghĩ, cảm xúc gì sau khi làm việc đó?',
        ],
        methodHint:
          'Em dựa theo 3 câu hỏi gợi ý trong SGK tr. 142 để viết thành đoạn văn 3 – 4 câu thật tự nhiên nhé!',
        detailedSolution:
          'Em có thể tham khảo 2 đoạn văn mẫu dưới đây để viết thêm ý hay cho bài của mình nhé!',
        sampleAnswers: [
          {
            title: 'Bài tham khảo 1 (Ở nhà)',
            content:
              'Chủ nhật tuần trước, thấy mẹ bận nấu cơm trưa, em đã tự giác quét nhà và lau sạch bàn học. Em còn nhặt rau giúp mẹ và dọn bát đũa ngay ngắn lên mâm. Mẹ mỉm cười xoa đầu khen em ngoan và chăm chỉ. Em cảm thấy rất vui vì đã làm được việc tốt giúp đỡ mẹ.',
          },
          {
            title: 'Bài tham khảo 2 (Ở trường)',
            content:
              'Hôm qua, trong giờ ra chơi ở sân trường, em nhìn thấy một bạn lớp 1 bị vấp ngã. Em liền chạy lại đỡ bạn đứng dậy, phủi bụi trên quần áo và hỏi thăm xem bạn có đau không. Bạn nhỏ cảm ơn em rối rít rồi mỉm cười rất tươi. Em cảm thấy thật hạnh phúc vì đã giúp đỡ được bạn.',
          },
        ],
      },
    ],
  },
  {
    id: 'tv-exam1-de4',
    term: 1,
    category: 'exam-1',
    examDurationMinutes: 35,
    order: 2,
    badge: 'Đề thi thử HK1 · Đề số 2 (Theo file đính kèm)',
    title: 'Đề số 4: Cậu bé và cây si già',
    subtitle:
      'Đủ 10 phần chuẩn đề thi: Đọc thầm Cậu bé và cây si già, 8 câu Đọc hiểu – LTVC, Nghe viết “Thì thầm” & Tập làm văn',
    sourceLabel: 'Đề thi cuối Học kì I – Đề số 4 (Kết nối tri thức)',
    symbol: '🌳',
    visualId: 'cay-si-gia',
    passage: sourceDe4?.passage,
    questions: cloneExamQuestions('tv-hk1-de4', 'ex4'),
  },
  {
    id: 'tv-exam1-de5',
    term: 1,
    category: 'exam-1',
    examDurationMinutes: 35,
    order: 3,
    badge: 'Đề thi thử HK1 · Đề số 3 (Theo file đính kèm)',
    title: 'Đề số 5: Có một bầy hươu',
    subtitle:
      'Đủ 10 phần chuẩn đề thi: Đọc thầm Có một bầy hươu, 8 câu Đọc hiểu – LTVC, Nghe viết “Giọng hót chim sơn ca” & Tập làm văn',
    sourceLabel: 'Đề thi cuối Học kì I – Đề số 5 (Kết nối tri thức)',
    symbol: '🦌',
    visualId: 'bay-huou',
    passage: sourceDe5?.passage,
    questions: cloneExamQuestions('tv-hk1-de5', 'ex5'),
  },
  {
    id: 'tv-exam1-de1',
    term: 1,
    category: 'exam-1',
    examDurationMinutes: 35,
    order: 4,
    badge: 'Đề thi thử HK1 · Đề số 4 (Theo file đính kèm)',
    title: 'Đề số 1: Thần đồng Lương Thế Vinh',
    subtitle:
      'Đủ 10 phần chuẩn đề thi: Đọc thầm Thần đồng Lương Thế Vinh, 8 câu Đọc hiểu – LTVC, Nghe viết “Đồ đạc trong nhà” & Tập làm văn',
    sourceLabel: 'Đề thi cuối Học kì I – Đề số 1 (Kết nối tri thức)',
    symbol: '🍊',
    visualId: 'luong-the-vinh',
    passage: sourceDe1?.passage,
    questions: cloneExamQuestions('tv-hk1-de1', 'ex1'),
  },
];
