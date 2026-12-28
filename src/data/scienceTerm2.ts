import { ScienceLesson } from '../types';

/**
 * Tự nhiên và Xã hội 2 (Kết nối tri thức với cuộc sống)
 * HỌC KÌ 2 (Chủ đề 4, 5, 6: Bài 16–19, 21–26, 28–30)
 * & ÔN TẬP HK2 (Bài 20, Bài 27, Bài 31)
 * 100% bám sát SGK đính kèm (tr.58–117).
 */
export const SCIENCE_TERM_2_LESSONS: ScienceLesson[] = [
  /* =====================================================================
   * CHỦ ĐỀ 4: THỰC VẬT VÀ ĐỘNG VẬT (Bài 16–20, tr.58–77)
   * ===================================================================== */
  {
    id: 'sci-b16',
    category: 'term-2',
    themeNumber: 4,
    themeTitle: 'Chủ đề 4: Thực vật và động vật',
    lessonNumber: 16,
    order: 16,
    badge: 'Bài 16 · tr.58–61',
    title: 'Thực vật sống ở đâu?',
    subtitle: 'Nhận biết nơi sống và phân loại thực vật sống trên cạn, thực vật sống dưới nước',
    symbol: '🪷',
    sourcePages: 'SGK tr.58–61',
    sunNote:
      'Thực vật có thể sống ở nhiều nơi trên Trái Đất. Có loài sống trên cạn, có loài sống dưới nước.',
    keyPoints: [
      'Hình tr.58–59: Cây hoa sen (dưới nước - ao, hồ), cây rau muống nước (dưới nước - ao, hồ), cây xương rồng (trên cạn - sa mạc, đất khô), cây đước (dưới nước - vùng ngập mặn ven biển), cây chuối (trên cạn - vườn), cây dừa (trên cạn - đất ven biển, vườn), cây rêu (trên cạn - mái ngói ẩm ướt).',
      'Thẻ hình tr.60: Đu đủ (trên cạn), hoa súng (dưới nước), lúa (trên ruộng nước/ẩm ướt), bèo cái (dưới nước), cây xấu hổ/trinh nữ (trên cạn).',
      'Cây lục bình sống dưới nước khi đưa lên cạn trồng trong đất một thời gian sẽ bị héo, chết; cây sống trên cạn nếu tưới ngập úng cũng sẽ chết.',
    ],
    questions: [
      {
        id: 'b16-q1',
        activityLabel: 'Khám phá · tr.58–59',
        type: 'true-false',
        prompt:
          'Quan sát 7 loài cây trong bài học (tr.58–59). Hãy phân loại mỗi loài cây vào đúng môi trường sống: TRÊN CẠN hay DƯỚI NƯỚC?',
        visualId: 'plants-habitat',
        tfTrueLabel: 'Trên cạn',
        tfFalseLabel: 'Dưới nước',
        tfRows: [
          {
            id: 'p16-1',
            statement: 'Cây hoa sen và cây hoa súng',
            answer: 'F',
            explanation: 'Sống dưới nước (ao, đầm, hồ).',
          },
          {
            id: 'p16-2',
            statement: 'Cây xương rồng, cây chuối, cây dừa',
            answer: 'T',
            explanation: 'Sống trên cạn (sa mạc khô cằn, vườn, đồng bằng).',
          },
          {
            id: 'p16-3',
            statement: 'Cây bèo cái và cây lục bình',
            answer: 'F',
            explanation: 'Sống trôi nổi trên mặt nước (dưới nước).',
          },
          {
            id: 'p16-4',
            statement: 'Cây đu đủ, cây rau cải, cây xấu hổ (trinh nữ)',
            answer: 'T',
            explanation: 'Sống trên cạn (vườn, ruộng, bãi đất).',
          },
        ],
        hint: 'Hoa sen, hoa súng, bèo cái, lục bình sống dưới nước; xương rồng, chuối, dừa, đu đủ sống trên cạn.',
        solution:
          'Trên cạn: xương rồng, chuối, dừa, đu đủ, rau cải, xấu hổ, rêu trên mái ngói. Dưới nước: hoa sen, rau muống nước, hoa súng, bèo cái, lục bình, cây đước ngập nước.',
      },
      {
        id: 'b16-q2',
        activityLabel: 'Thực hành · tr.60',
        type: 'match',
        prompt:
          'Quan sát 5 thẻ hình trang 60 (Đu đủ, Hoa súng, Lúa, Bèo cái, Cây xấu hổ). Nối tên cây với nơi sống phù hợp:',
        matchLeftTitle: 'Tên cây',
        matchRightTitle: 'Nơi sống phù hợp',
        matchPairs: [
          { id: 'pl1', left: '1. Cây đu đủ', right: 'Vườn đất trên cạn' },
          { id: 'pl2', left: '2. Cây hoa súng', right: 'Ao, hồ dưới nước' },
          { id: 'pl3', left: '3. Cây lúa', right: 'Ruộng lúa ngập nước nông' },
          { id: 'pl4', left: '4. Cây bèo cái', right: 'Nổi trên mặt ao, hồ' },
        ],
        hint: 'Nhìn bức tranh 3 vùng đất (đất vườn, ruộng nước, ao hồ) ở trang 60 SGK.',
        solution:
          'Cây đu đủ và cây xấu hổ: đất vườn trên cạn; Cây lúa: ruộng nước; Cây hoa súng và bèo cái: ao hồ dưới nước.',
      },
      {
        id: 'b16-q3',
        activityLabel: 'Vận dụng · tr.61',
        type: 'mcq',
        prompt:
          'Quan sát thí nghiệm cây lục bình (tr.61): Khi đưa cây lục bình từ dưới nước lên trồng trong chậu đất trên cạn một thời gian thì cây bị héo. Vì sao vậy?',
        visualId: 'water-hyacinth-experiment',
        options: [
          { key: 'A', text: 'Vì chậu đất quá nhỏ không đủ đẹp' },
          { key: 'B', text: 'Vì lục bình là loài cây sống dưới nước, khi bị thay đổi môi trường sống lên cạn cây không đủ nước và không thích nghi được nên bị héo, chết' },
          { key: 'C', text: 'Vì cây lục bình không thích ánh sáng mặt trời' },
          { key: 'D', text: 'Vì cây lục bình chỉ sống được vào mùa đông' },
        ],
        correctKeys: ['B'],
        hint: 'Mỗi loài cây chỉ thích nghi với môi trường sống phù hợp của nó (trên cạn hoặc dưới nước).',
        solution:
          'Đáp án B. Cây lục bình vốn sống dưới nước; nếu thay đổi môi trường sống (đưa lên cạn), cây sẽ không phát triển được, bị héo và chết. Ngược lại, cây sống trên cạn như hoa dâm bụt nếu tưới ngập nước cũng sẽ chết.',
      },
      {
        id: 'b16-q4',
        activityLabel: 'Vận dụng · tr.61',
        type: 'open-voice',
        prompt:
          'Điều gì sẽ xảy ra nếu môi trường sống của cây bị thay đổi? Kể tên 2 loài cây nơi em sống và nói chúng sống trên cạn hay dưới nước.',
        guidePrompts: [
          'Nếu thay đổi môi trường sống của cây (ví dụ cây dưới nước đưa lên cạn, hoặc cây trên cạn bị ngập úng) thì cây sẽ ra sao?',
          'Kể tên 2 loài cây quanh nhà hoặc sân trường em và môi trường sống của chúng.',
        ],
        hint: 'Khi môi trường sống bị thay đổi không phù hợp, cây sẽ chậm lớn, héo úa và có thể chết.',
        solution:
          'Gợi ý: Nếu môi trường sống bị thay đổi, cây không thích nghi được sẽ bị héo úa và chết. Xung quanh em có cây phượng, cây bàng sống trên cạn và cây hoa sen, cây bèo sống dưới nước.',
      },
    ],
  },

  {
    id: 'sci-b17',
    category: 'term-2',
    themeNumber: 4,
    themeTitle: 'Chủ đề 4: Thực vật và động vật',
    lessonNumber: 17,
    order: 17,
    badge: 'Bài 17 · tr.62–65',
    title: 'Động vật sống ở đâu?',
    subtitle: 'Phân loại động vật sống trên cạn, dưới nước và vừa trên cạn vừa dưới nước',
    symbol: '🐸',
    sourcePages: 'SGK tr.62–65',
    sunNote:
      'Động vật có thể sống trên cạn, dưới nước hoặc vừa sống trên cạn, vừa sống dưới nước.',
    keyPoints: [
      'Tranh ao hồ & bờ cỏ (tr.62–63): Trên cạn (bò, ong, chim én, chuồn chuồn); Dưới nước (cá, tôm); Vừa trên cạn vừa dưới nước (ếch, vịt, cua).',
      '6 ảnh trang 64: Hổ (rừng, trên cạn), cá heo (biển, dưới nước), voi (rừng, trên cạn), mèo (nhà, trên cạn), bò sữa (đồng cỏ, trên cạn), rùa biển (vừa dưới nước vừa lên bãi cát đẻ trứng / dưới nước).',
      'Tình huống nguy hiểm (tr.65): Mèo rơi xuống nước sẽ bị chết đuối; cá bị bắt lên bờ sẽ bị chết ngạt vì không có nước.',
    ],
    questions: [
      {
        id: 'b17-q1',
        activityLabel: 'Khám phá · tr.62–63',
        type: 'match',
        prompt:
          'Quan sát bức tranh thiên nhiên ao hồ và đồng cỏ (tr.62–63). Hãy nối từng nhóm con vật với đúng môi trường sống của chúng:',
        visualId: 'animals-habitat',
        matchLeftTitle: 'Con vật trong tranh',
        matchRightTitle: 'Môi trường sống',
        matchPairs: [
          { id: 'an1', left: 'Bò, chim én, ong', right: 'Sống trên cạn' },
          { id: 'an2', left: 'Cá, tôm', right: 'Sống dưới nước' },
          { id: 'an3', left: 'Ếch, vịt, cua', right: 'Vừa sống trên cạn, vừa sống dưới nước' },
        ],
        hint: 'Xem bảng mẫu trang 63 có 3 cột: Trên cạn; Dưới nước; Vừa trên cạn, vừa dưới nước.',
        solution:
          'Trên cạn: bò, chim én, ong (chuồn chuồn); Dưới nước: cá, tôm; Vừa trên cạn, vừa dưới nước: ếch, vịt, cua.',
      },
      {
        id: 'b17-q2',
        activityLabel: 'Thực hành · tr.64',
        type: 'true-false',
        prompt:
          'Quan sát 6 con vật ở trang 64 (hổ, cá heo, voi, mèo, bò sữa, rùa biển). Kiểm tra các nhận định sau là ĐÚNG hay SAI:',
        tfTrueLabel: 'Đúng',
        tfFalseLabel: 'Sai',
        tfRows: [
          {
            id: 'a17-1',
            statement: 'Hổ và voi sống trong rừng (môi trường trên cạn)',
            answer: 'T',
            explanation: 'Đúng: hổ và voi là động vật sống trên cạn trong rừng.',
          },
          {
            id: 'a17-2',
            statement: 'Cá heo sống dưới đại dương/biển (môi trường dưới nước)',
            answer: 'T',
            explanation: 'Đúng: cá heo là động vật sống dưới nước ở biển.',
          },
          {
            id: 'a17-3',
            statement: 'Mèo và bò sữa là động vật sống dưới nước',
            answer: 'F',
            explanation: 'Sai: mèo sống trong nhà, bò sữa sống trên đồng cỏ — đều là môi trường trên cạn.',
          },
          {
            id: 'a17-4',
            statement: 'Rùa biển có thể sống dưới nước biển và bò lên bãi cát trên cạn để đẻ trứng',
            answer: 'T',
            explanation: 'Đúng: rùa biển thuộc nhóm vừa sống dưới nước vừa có thể lên cạn.',
          },
        ],
        hint: 'Xem kỹ 6 bức ảnh 1–6 ở trang 64 SGK nhé!',
        solution:
          'Đúng: câu 1, 2, 4. Sai: câu 3 (mèo và bò sữa sống trên cạn).',
      },
      {
        id: 'b17-q3',
        activityLabel: 'Vận dụng · tr.65',
        type: 'mcq',
        prompt:
          'Quan sát 2 hình ở trang 65: Hình 1 là chú mèo đang vùng vẫy giữa hồ nước; Hình 2 là con cá đang nằm trên bãi đất cạn. Điều gì sẽ xảy ra nếu hai con vật này không được giải cứu?',
        visualId: 'animal-danger',
        options: [
          { key: 'A', text: 'Cả hai con vật đều vẫn sống khoẻ mạnh bình thường' },
          { key: 'B', text: 'Mèo sống trên cạn rơi xuống nước có thể bị chết đuối; cá sống dưới nước lên cạn sẽ bị ngạt thở và chết' },
          { key: 'C', text: 'Chỉ có cá bị chết còn mèo sống được dưới nước' },
          { key: 'D', text: 'Cá sẽ mọc chân để chạy trên bờ' },
        ],
        correctKeys: ['B'],
        hint: 'Đọc lời chị gái nhắc em ở góc dưới trang 65: "Đừng em! Bắt ra khỏi nước cá sẽ chết đấy!"',
        solution:
          'Đáp án B. Mỗi loài động vật chỉ thích nghi với môi trường sống phù hợp. Nếu môi trường sống bị thay đổi đột ngột, động vật không thích nghi được sẽ bị nguy hiểm đến tính mạng và chết.',
      },
      {
        id: 'b17-q4',
        activityLabel: 'Vận dụng · tr.65',
        type: 'open-voice',
        prompt:
          'Nơi em đang sống có những con vật nào? Chúng sống ở môi trường nào? Điều gì sẽ xảy ra nếu môi trường sống của động vật bị thay đổi?',
        guidePrompts: [
          'Kể tên 2–3 con vật quanh nơi em sống (chó, mèo, gà, cá cảnh, chim...).',
          'Mỗi con vật đó sống trên cạn, dưới nước hay cả hai?',
          'Nếu mất nơi sống phù hợp, động vật sẽ ra sao?',
        ],
        hint: 'Nếu môi trường sống bị thay đổi hoặc phá huỷ, động vật sẽ mất thức ăn, nơi ở và có thể bị chết.',
        solution:
          'Gợi ý: Quanh nhà em có chó, mèo, gà sống trên cạn; cá vàng trong bể sống dưới nước; vịt và ếch sống vừa trên cạn vừa dưới nước. Nếu môi trường sống bị thay đổi hay ô nhiễm, các loài động vật sẽ không sống được và dần chết đi.',
      },
    ],
  },

  {
    id: 'sci-b18',
    category: 'term-2',
    themeNumber: 4,
    themeTitle: 'Chủ đề 4: Thực vật và động vật',
    lessonNumber: 18,
    order: 18,
    badge: 'Bài 18 · tr.66–71',
    title: 'Cần làm gì để bảo vệ môi trường sống của thực vật và động vật?',
    subtitle: 'Phân biệt việc làm có lợi – gây hại và trách nhiệm chung tay bảo vệ thiên nhiên',
    symbol: '🌍',
    sourcePages: 'SGK tr.66–71',
    sunNote:
      'Ngoài một số việc làm có ảnh hưởng không tốt đến môi trường sống của thực vật và động vật, con người cũng có thể cải tạo làm cho môi trường sống của chúng tốt hơn. Bảo vệ môi trường sống của thực vật và động vật là trách nhiệm chung của mỗi người.',
    keyPoints: [
      'Việc làm gây hại (tr.67, 69): vứt rác bừa bãi, chặt phá rừng, sử dụng thuốc trừ sâu, xả nước thải trực tiếp ra môi trường, sử dụng phân hoá học quá mức, lấp ao hồ.',
      'Việc làm có lợi (tr.68, 69): trồng và chăm sóc rừng, nhặt rác, bảo tồn thiên nhiên, xử lí rác thải, chăm sóc và bảo vệ cây, vớt rác ở sông hồ, để rác đúng nơi quy định, phân loại rác (hữu cơ – tái chế – vô cơ).',
    ],
    questions: [
      {
        id: 'b18-q1',
        activityLabel: 'Thực hành sơ đồ · tr.69',
        type: 'true-false',
        prompt:
          'Lựa chọn 6 thẻ chữ ở trang 69 SGK vào đúng nhóm: VIỆC LÀM CÓ LỢI hay VIỆC LÀM GÂY HẠI cho môi trường sống của thực vật và động vật?',
        visualId: 'env-protection',
        tfTrueLabel: 'Việc làm có lợi',
        tfFalseLabel: 'Việc làm gây hại',
        tfRows: [
          {
            id: 'e18-1',
            statement: 'Chăm sóc và bảo vệ cây',
            answer: 'T',
            explanation: 'Có lợi: giúp cây xanh phát triển tốt, làm sạch không khí và tạo nơi sống cho động vật.',
          },
          {
            id: 'e18-2',
            statement: 'Chặt phá rừng',
            answer: 'F',
            explanation: 'Gây hại: phá huỷ nơi ở của thực vật và động vật rừng, dễ gây lũ lụt, sạt lở.',
          },
          {
            id: 'e18-3',
            statement: 'Vớt rác ở sông, hồ',
            answer: 'T',
            explanation: 'Có lợi: làm sạch nguồn nước cho các loài sinh vật sống dưới nước.',
          },
          {
            id: 'e18-4',
            statement: 'Sử dụng phân hoá học (và thuốc trừ sâu quá mức)',
            answer: 'F',
            explanation: 'Gây hại: làm ô nhiễm đất, nước và giết chết nhiều sinh vật có ích.',
          },
          {
            id: 'e18-5',
            statement: 'Lấp ao, hồ',
            answer: 'F',
            explanation: 'Gây hại: làm mất môi trường sống của cá, tôm, ếch, sen, súng...',
          },
          {
            id: 'e18-6',
            statement: 'Để rác đúng nơi quy định (và phân loại rác hữu cơ, tái chế, vô cơ)',
            answer: 'T',
            explanation: 'Có lợi: giữ môi trường đất, nước, không khí luôn sạch sẽ.',
          },
        ],
        hint: '6 thẻ chữ này lấy nguyên văn từ bài Thực hành 1 trang 69 SGK!',
        solution:
          'Việc làm có lợi: Chăm sóc và bảo vệ cây; Vớt rác ở sông, hồ; Để rác đúng nơi quy định. Việc làm gây hại: Chặt phá rừng; Sử dụng phân hoá học; Lấp ao, hồ.',
      },
      {
        id: 'b18-q2',
        activityLabel: 'Khám phá · tr.66–68',
        type: 'mcq',
        prompt:
          'So sánh hai bức tranh trang 66: Hình 1 có cây xanh tốt, hoa nở, chim bay, bướm, ốc sên, kiến; Hình 2 đầy rác thải bốc mùi hôi thối, cây cối héo úa và không còn bướm chim. Vì sao có sự khác nhau đó?',
        options: [
          { key: 'A', text: 'Vì ở hình 2 đang là ban đêm nên các con vật đi ngủ' },
          { key: 'B', text: 'Vì con người vứt rác bừa bãi làm ô nhiễm môi trường sống khiến cây héo úa và động vật phải bỏ đi hoặc chết' },
          { key: 'C', text: 'Vì ở hình 2 trời mưa to quá' },
          { key: 'D', text: 'Vì cây ở hình 2 bị trồng nhầm chậu' },
        ],
        correctKeys: ['B'],
        hint: 'Quan sát đống rác túi ni lông, lon hộp đổ tràn quanh gốc cây và thùng rác ở hình 2 trang 66.',
        solution:
          'Đáp án B. Khi con người xả rác bừa bãi, môi trường bị ô nhiễm nặng nề làm thực vật héo úa và động vật mất nơi sống, phải bỏ đi hoặc chết.',
      },
      {
        id: 'b18-q3',
        activityLabel: 'Vận dụng · tr.70',
        type: 'mcq',
        prompt:
          'Quan sát tình huống trang 70: Khi đang đi dạo bên bờ hồ công viên, bạn gái định ném chai nhựa xuống hồ nước. Nếu là bạn nam đứng cạnh đó, em sẽ làm gì?',
        options: [
          { key: 'A', text: 'Ném thêm vỏ bánh xuống hồ cùng bạn' },
          { key: 'B', text: 'Kịp thời ngăn bạn lại và khuyên bạn bỏ chai nhựa vào thùng rác để bảo vệ nguồn nước và các loài cá dưới hồ' },
          { key: 'C', text: 'Đứng cười và không nói gì' },
          { key: 'D', text: 'Vứt chai nhựa vào bồn hoa cạnh đó' },
        ],
        correctKeys: ['B'],
        hint: 'Vứt chai nhựa xuống hồ sẽ làm ô nhiễm nước và hại cá tôm sống dưới hồ.',
        solution:
          'Đáp án B. Em sẽ nói với bạn: "Đừng vứt chai nhựa xuống hồ bạn ơi! Làm vậy sẽ gây ô nhiễm nước và hại cá dưới hồ đấy, chúng mình mang bỏ vào thùng rác tái chế nhé!"',
      },
      {
        id: 'b18-q4',
        activityLabel: 'Thực hành · tr.70–71',
        type: 'open-voice',
        prompt:
          'Hãy kể những việc em có thể làm để bảo vệ môi trường sống của thực vật và động vật (mẫu SGK: "Để rác đúng nơi quy định").',
        guidePrompts: [
          'Ở nhà và trường, em xử lí rác thải như thế nào (phân loại rác hữu cơ, tái chế, vô cơ)?',
          'Em làm gì với cây cối và các con vật quanh mình?',
        ],
        hint: 'Ví dụ: Bỏ rác đúng nơi quy định, trồng và chăm sóc cây xanh, không bẻ cành ngắt hoa, không săn bắt chim, tiết kiệm nước...',
        solution:
          'Gợi ý: Những việc em có thể làm là: để rác đúng nơi quy định và phân loại rác; trồng và tưới cây xanh; không bẻ cành, ngắt hoa; không xả rác xuống ao hồ; nhắc nhở mọi người cùng bảo vệ cây cối và động vật.',
      },
    ],
  },

  {
    id: 'sci-b19',
    category: 'term-2',
    themeNumber: 4,
    themeTitle: 'Chủ đề 4: Thực vật và động vật',
    lessonNumber: 19,
    order: 19,
    badge: 'Bài 19 · tr.72–75',
    title: 'Thực vật và động vật quanh em',
    subtitle: 'Chuẩn bị và thực hành quan sát thiên nhiên, ghi phiếu quan sát và bảo vệ môi trường',
    symbol: '🔍',
    sourcePages: 'SGK tr.72–75',
    sunNote:
      'Xung quanh ta có rất nhiều loài thực vật và động vật. Chúng mình cùng bảo vệ môi trường sống của thực vật và động vật nhé!',
    keyPoints: [
      'Chuẩn bị đi quan sát (tr.73): trang phục gọn gàng; giày dép để đi bộ, mũ nón; phiếu quan sát; giấy, bút để ghi chép.',
      'An toàn khi quan sát (tr.72–73): chú ý biển "Cảnh báo khu vực nước sâu, nguy hiểm"; không dùng tay không sờ vào sâu róm hay con vật lạ kẻo bị ngứa, đốt.',
      'Phiếu quan sát gồm: Tên cây/con vật, Đặc điểm môi trường sống, Việc làm của con người.',
    ],
    questions: [
      {
        id: 'b19-q1',
        activityLabel: 'Mở đầu & Chuẩn bị · tr.72–73',
        type: 'multi-select',
        prompt:
          'Để chuẩn bị cho buổi quan sát, tìm hiểu môi trường sống của thực vật và động vật ngoài thiên nhiên (khung "Chuẩn bị" tr.73), em cần mang theo những gì?',
        visualId: 'plants-habitat',
        options: [
          { key: 'A', text: 'Trang phục gọn gàng' },
          { key: 'B', text: 'Giày, dép để đi bộ; mũ, nón,...' },
          { key: 'C', text: 'Phiếu quan sát, giấy và bút để ghi chép' },
          { key: 'D', text: 'Bắt hết sâu bọ và hái nhiều hoa mang về' },
        ],
        correctKeys: ['A', 'B', 'C'],
        hint: 'Đọc 4 gạch đầu dòng trong tờ ghi chú "Chuẩn bị:" ở góc trên bên phải trang 73 SGK.',
        solution:
          'Đáp án A, B, C: Cần mặc trang phục gọn gàng, đi giày dép dễ đi bộ, đội mũ nón và mang theo phiếu quan sát, giấy bút để ghi chép.',
      },
      {
        id: 'b19-q2',
        activityLabel: 'Khám phá an toàn · tr.72–73',
        type: 'true-false',
        prompt:
          'Quan sát tranh buổi đi thực tế trang 72–73. Những hành động nào AN TOÀN và hành động nào NGUY HIỂM khi đi quan sát thiên nhiên?',
        tfTrueLabel: 'An toàn',
        tfFalseLabel: 'Nguy hiểm',
        tfRows: [
          {
            id: 'q19-1',
            statement: 'Đứng cách xa mép hồ có biển "Cảnh báo khu vực nước sâu, nguy hiểm"',
            answer: 'T',
            explanation: 'An toàn: tuân thủ biển cảnh báo giúp phòng tránh trượt chân rơi xuống nước sâu.',
          },
          {
            id: 'q19-2',
            statement: 'Đưa tay chạm trực tiếp vào con sâu róm trên cành cây (tr.73)',
            answer: 'F',
            explanation: 'Nguy hiểm: sâu róm có lông độc gây ngứa rát, dị ứng (bạn nữ đã nhắc: "Bạn đừng sờ vào nó. Ngứa đấy!").',
          },
          {
            id: 'q19-3',
            statement: 'Quan sát kĩ bằng mắt và ghi chép cẩn thận vào phiếu quan sát',
            answer: 'T',
            explanation: 'An toàn và khoa học.',
          },
          {
            id: 'q19-4',
            statement: 'Giẫm lên gốc cây và vứt rác xuống nơi cây cối, con vật sinh sống',
            answer: 'F',
            explanation: 'Nguy hiểm/gây hại: phá hoại môi trường sống của thực vật và động vật.',
          },
        ],
        hint: 'Nhớ lời bạn gái ngăn bạn trai ở trang 73: "Bạn đừng sờ vào nó. Ngứa đấy!"',
        solution:
          'An toàn: đứng xa vùng nước sâu nguy hiểm, quan sát bằng mắt và ghi phiếu. Nguy hiểm: chạm tay vào sâu róm, giẫm cây và xả rác.',
      },
      {
        id: 'b19-q3',
        activityLabel: 'Thực hành báo cáo · tr.74',
        type: 'mcq',
        prompt:
          'Đọc Phiếu quan sát của Nhóm 2 (tr.74): Cây lục bình sống ở nơi "Nước đen, có mùi hôi" và cá sống ở nơi "Nước bẩn". Nguyên nhân do việc làm nào của con người ghi trong phiếu?',
        visualId: 'animals-habitat',
        options: [
          { key: 'A', text: 'Con người vớt rác và trồng cây ven hồ' },
          { key: 'B', text: 'Con người vứt rác, đổ nước thải và đổ nước bẩn xuống ao hồ' },
          { key: 'C', text: 'Con người tưới nước sạch cho cây' },
          { key: 'D', text: 'Con người không đi qua bờ hồ' },
        ],
        correctKeys: ['B'],
        hint: 'Xem cột "Việc làm của con người" ở dòng 3 (Lục bình) và dòng 4 (Cá) trong Phiếu quan sát Nhóm 2 trang 74.',
        solution:
          'Đáp án B. Phiếu quan sát Nhóm 2 ghi rõ: nước đen có mùi hôi, nước bẩn là do con người vứt rác và đổ nước thải, nước bẩn ra môi trường.',
      },
      {
        id: 'b19-q4',
        activityLabel: 'Vận dụng sơ đồ · tr.75',
        type: 'open-voice',
        prompt:
          'Hoàn thiện sơ đồ trang 75: Kể 2 việc NÊN LÀM (ngoài "Nhặt rác") và 2 việc KHÔNG NÊN LÀM (ngoài "Lấp ao, hồ") để bảo vệ môi trường sống của thực vật và động vật quanh em.',
        guidePrompts: [
          '2 việc nên làm: ... (ví dụ: trồng cây, tưới hoa, vứt rác đúng nơi quy định)',
          '2 việc không nên làm: ... (ví dụ: vứt rác bừa bãi, giẫm lên cây cỏ, đổ nước thải)',
        ],
        hint: 'Dựa vào sơ đồ 2 nhánh tròn xanh (Việc nên làm) và đỏ (Việc không nên làm) ở trang 75 SGK.',
        solution:
          'Gợi ý:\n• Việc nên làm: Nhặt rác, trồng và chăm sóc cây xanh, bỏ rác đúng nơi quy định, vớt rác ở ao hồ.\n• Việc không nên làm: Lấp ao hồ, vứt rác bừa bãi, giẫm lên gốc cây, đổ nước thải chưa xử lí ra sông hồ.',
      },
    ],
  },

  {
    id: 'sci-b20',
    category: 'review-2',
    themeNumber: 4,
    themeTitle: 'Chủ đề 4: Thực vật và động vật',
    lessonNumber: 20,
    order: 20,
    badge: 'Bài 20 · Ôn tập CĐ4 · tr.76–77',
    title: 'Ôn tập chủ đề Thực vật và động vật',
    subtitle: 'Tổng hợp sơ đồ môi trường sống và biện pháp bảo vệ thực vật, động vật',
    symbol: '🌻',
    sourcePages: 'SGK tr.76–77',
    sunNote:
      'Bây giờ, em có thể: Nêu được tên và môi trường sống của thực vật và động vật; biết phân loại thực vật và động vật theo môi trường sống; thực hiện được các việc làm bảo vệ môi trường sống của thực vật và động vật.',
    keyPoints: [
      'Thực vật: Môi trường sống (trên cạn, dưới nước); Bảo vệ (trồng cây, không vứt rác, không chặt phá rừng).',
      'Động vật: Môi trường sống (trên cạn, dưới nước, vừa trên cạn vừa dưới nước); Bảo vệ (không lấp ao hồ, không đổ nước thải, bảo tồn thiên nhiên).',
    ],
    questions: [
      {
        id: 'b20-q1',
        activityLabel: 'Ôn tập 1 · Sơ đồ Thực vật & Động vật (tr.76)',
        type: 'fill-blanks',
        prompt: 'Hoàn thành sơ đồ tổng kết Chủ đề 4 ở trang 76 SGK:',
        wordBank: ['trên cạn', 'dưới nước', 'vừa trên cạn, vừa dưới nước', 'trồng cây'],
        blanks: [
          {
            id: 'b20-f1',
            before: 'Thực vật có 2 nhóm môi trường sống chính: ',
            after: ' và ',
            acceptedAnswers: ['trên cạn'],
            displayAnswer: 'trên cạn',
          },
          {
            id: 'b20-f2',
            before: '',
            after: '.',
            acceptedAnswers: ['dưới nước'],
            displayAnswer: 'dưới nước',
          },
          {
            id: 'b20-f3',
            before: 'Động vật có 3 nhóm môi trường sống: trên cạn, dưới nước và ',
            after: '.',
            acceptedAnswers: ['vừa trên cạn, vừa dưới nước'],
            displayAnswer: 'vừa trên cạn, vừa dưới nước',
          },
        ],
        hint: 'Nhìn số nhánh ở sơ đồ trang 76: Thực vật có 2 ô môi trường sống; Động vật có 3 ô môi trường sống.',
        solution:
          'Thực vật sống trên cạn hoặc dưới nước. Động vật sống trên cạn, dưới nước hoặc vừa trên cạn, vừa dưới nước.',
      },
      {
        id: 'b20-q2',
        activityLabel: 'Ôn tập 1 · Phân loại tổng hợp (tr.76)',
        type: 'match',
        prompt: 'Nối mỗi đại diện thực vật / động vật với đúng môi trường sống của nó:',
        visualId: 'env-protection',
        matchLeftTitle: 'Thực vật / Động vật',
        matchRightTitle: 'Môi trường sống',
        matchPairs: [
          { id: 'r20-1', left: 'Cây xương rồng, con voi', right: 'Trên cạn' },
          { id: 'r20-2', left: 'Cây hoa sen, con cá heo', right: 'Dưới nước' },
          { id: 'r20-3', left: 'Con ếch, con vịt, con cua', right: 'Vừa trên cạn, vừa dưới nước' },
        ],
        hint: 'Nhớ kiến thức Bài 16 và Bài 17 để nối chính xác nhé.',
        solution:
          'Trên cạn: cây xương rồng, voi; Dưới nước: hoa sen, cá heo; Vừa trên cạn vừa dưới nước: ếch, vịt, cua.',
      },
      {
        id: 'b20-q3',
        activityLabel: 'Vận dụng · tr.77',
        type: 'open-voice',
        prompt:
          'Chia sẻ với các bạn về một việc làm của người dân nơi em ở có ảnh hưởng tốt hoặc không tốt đến môi trường sống của thực vật và động vật.',
        guidePrompts: [
          'Nơi em ở có việc làm tốt nào (trồng cây xanh, tổng vệ sinh đường phố, bỏ rác vào thùng)?',
          'Có việc làm nào chưa tốt cần thay đổi không (vứt rác bừa bãi, xả nước bẩn)?',
        ],
        hint: 'Nêu một ví dụ thực tế gần gũi nơi khu phố, thôn xóm của em.',
        solution:
          'Gợi ý: Ở khu phố em, cuối tuần mọi người thường cùng nhau quét dọn vệ sinh và trồng thêm hoa dọc đường nên cây cối rất xanh tốt. Tuy nhiên vẫn còn vài người vứt rác chưa đúng chỗ, em mong mọi người cùng bỏ rác vào thùng để bảo vệ môi trường.',
      },
    ],
  },

  /* =====================================================================
   * CHỦ ĐỀ 5: CON NGƯỜI VÀ SỨC KHOẺ (Bài 21–27, tr.78–103)
   * ===================================================================== */
  {
    id: 'sci-b21',
    category: 'term-2',
    themeNumber: 5,
    themeTitle: 'Chủ đề 5: Con người và sức khoẻ',
    lessonNumber: 21,
    order: 21,
    badge: 'Bài 21 · tr.78–81',
    title: 'Tìm hiểu cơ quan vận động',
    subtitle: 'Bộ xương, hệ cơ, khớp và chức năng giúp cơ thể cử động, di chuyển',
    symbol: '🦴',
    sourcePages: 'SGK tr.78–81',
    sunNote:
      'Cơ quan vận động gồm bộ xương và hệ cơ. Cơ bám vào xương. Khớp nối giữa các xương. Sự phối hợp giữa bộ xương, hệ cơ và khớp giúp cơ thể cử động và di chuyển.',
    keyPoints: [
      'Bộ xương (tr.78): xương đầu, xương mặt, xương sườn, xương tay, xương cột sống, xương chậu, xương chân; các khớp: khớp vai, khớp khuỷu tay, khớp đầu gối.',
      'Hệ cơ (tr.78): cơ mặt, cơ ngực, cơ cánh tay, cơ bụng, cơ đùi.',
      'Khi co tay: cơ cánh tay trước co lại (ngắn, phồng to, cứng lên). Khi duỗi tay: cơ giãn ra (dài và mềm hơn).',
      'Cơ mặt giúp biểu lộ các cảm xúc: vui vẻ (hình 3), buồn bã (hình 4), tức giận (hình 5).',
    ],
    questions: [
      {
        id: 'b21-q1',
        activityLabel: 'Khám phá · tr.78–79',
        type: 'fill-blanks',
        prompt: 'Hoàn thành câu ghi nhớ của Mặt Trời về cấu tạo cơ quan vận động (tr.79):',
        visualId: 'locomotor-system',
        wordBank: ['bộ xương', 'hệ cơ', 'xương', 'Khớp'],
        blanks: [
          {
            id: 'b21-f1',
            before: 'Cơ quan vận động gồm ',
            after: ' và ',
            acceptedAnswers: ['bộ xương'],
            displayAnswer: 'bộ xương',
          },
          {
            id: 'b21-f2',
            before: '',
            after: '. Cơ bám vào xương. ',
            acceptedAnswers: ['hệ cơ'],
            displayAnswer: 'hệ cơ',
          },
          {
            id: 'b21-f3',
            before: '',
            after: ' nối giữa các xương.',
            acceptedAnswers: ['Khớp', 'khớp'],
            displayAnswer: 'Khớp',
          },
        ],
        hint: 'Đọc lại đám mây Mặt Trời ở góc dưới trang 79 SGK.',
        solution:
          'Cơ quan vận động gồm bộ xương và hệ cơ. Cơ bám vào xương. Khớp nối giữa các xương.',
      },
      {
        id: 'b21-q2',
        activityLabel: 'Khám phá · tr.78',
        type: 'match',
        prompt:
          'Quan sát hình Bộ xương và Hệ cơ (tr.78). Nối tên bộ phận vào đúng nhóm (Xương, Cơ hay Khớp):',
        matchLeftTitle: 'Bộ phận cơ thể',
        matchRightTitle: 'Thuộc nhóm nào?',
        matchPairs: [
          { id: 'm21-1', left: 'Xương đầu, xương sườn, xương cột sống, xương tay, xương chân', right: 'Bộ xương' },
          { id: 'm21-2', left: 'Cơ mặt, cơ ngực, cơ cánh tay, cơ bụng, cơ đùi', right: 'Hệ cơ' },
          { id: 'm21-3', left: 'Khớp vai, khớp khuỷu tay, khớp đầu gối', right: 'Các khớp nối giữa các xương' },
        ],
        hint: 'Dựa vào bảng phân loại 3 cột Cơ | Xương | Khớp mà Minh và Hoa viết trên bảng trang 79.',
        solution:
          'Bộ xương: xương đầu, mặt, sườn, cột sống, chậu, tay, chân; Hệ cơ: cơ mặt, ngực, cánh tay, bụng, đùi; Khớp: khớp vai, khớp khuỷu tay, khớp đầu gối.',
      },
      {
        id: 'b21-q3',
        activityLabel: 'Khám phá · tr.80',
        type: 'mcq',
        prompt:
          'Quan sát hình co và duỗi cánh tay (tr.80). Khi ta CO tay lên (hình 1), cơ ở mặt trước cánh tay thay đổi như thế nào?',
        visualId: 'arm-muscle-flex',
        options: [
          { key: 'A', text: 'Cơ co lại, ngắn hơn, phồng to và săn chắc hơn' },
          { key: 'B', text: 'Cơ biến mất hoàn toàn' },
          { key: 'C', text: 'Cơ dài ra và xẹp đi' },
          { key: 'D', text: 'Xương cánh tay ngắn lại một nửa' },
        ],
        correctKeys: ['A'],
        hint: 'Con có thể tự co tay lên rồi dùng tay kia sờ vào bắp tay trước của mình để cảm nhận đấy!',
        solution:
          'Đáp án A. Khi co tay, cơ ở mặt trước cánh tay co ngắn lại và phồng to, cứng lên; khi duỗi tay thì cơ giãn ra và mềm lại. Sự phối hợp giữa bộ xương, hệ cơ và khớp giúp cơ thể cử động và di chuyển.',
      },
      {
        id: 'b21-q4',
        activityLabel: 'Khám phá · tr.80',
        type: 'match',
        prompt: 'Quan sát 3 khuôn mặt biểu lộ cảm xúc (hình 3, 4, 5 — tr.80). Nối hình với đúng cảm xúc do cơ mặt biểu lộ:',
        matchLeftTitle: 'Hình ở trang 80',
        matchRightTitle: 'Cảm xúc cơ mặt biểu lộ',
        matchPairs: [
          { id: 'f21-1', left: 'Hình 3 (mắt cong, miệng cười tươi)', right: 'Vui vẻ, tươi cười' },
          { id: 'f21-2', left: 'Hình 4 (mắt rũ xuống, mày chùng, miệng xịu)', right: 'Buồn bã' },
          { id: 'f21-3', left: 'Hình 5 (lông mày nhíu chặt, miệng mím)', right: 'Tức giận' },
        ],
        hint: 'Cơ mặt co giãn tạo nên nét mặt vui, buồn, tức giận rất rõ ràng.',
        solution:
          'Hình 3: vui vẻ; Hình 4: buồn bã; Hình 5: tức giận.',
      },
      {
        id: 'b21-q5',
        activityLabel: 'Vận dụng · tr.81',
        type: 'open-voice',
        prompt:
          'Hoa bị vấp ngã, đau chân không đi lại được. Cơ quan nào trên cơ thể Hoa bị tổn thương? Em sẽ làm gì để giúp đỡ bạn?',
        guidePrompts: [
          'Cơ quan nào giúp đi lại nên đang bị tổn thương?',
          'Em sẽ làm gì ngay lúc đó (đỡ bạn ngồi nghỉ, báo thầy cô/người lớn, không tự nắn bóp mạnh)?',
        ],
        hint: 'Cơ quan vận động (xương, cơ hoặc khớp chân) bị tổn thương. Hãy đỡ bạn ngồi yên và gọi thầy cô/y tế/người lớn.',
        solution:
          'Gợi ý: Cơ quan vận động ở chân bạn Hoa bị tổn thương. Em sẽ nhẹ nhàng đỡ bạn ngồi nghỉ, hỏi xem bạn đau ở đâu và báo ngay cho cô giáo, cô y tế hoặc bố mẹ đưa bạn đi kiểm tra; đồng thời giúp bạn mang cặp sách và chép bài.',
      },
    ],
  },

  {
    id: 'sci-b22',
    category: 'term-2',
    themeNumber: 5,
    themeTitle: 'Chủ đề 5: Con người và sức khoẻ',
    lessonNumber: 22,
    order: 22,
    badge: 'Bài 22 · tr.82–85',
    title: 'Chăm sóc, bảo vệ cơ quan vận động',
    subtitle: 'Ăn uống đủ chất, vận động an toàn và giữ tư thế đúng phòng tránh cong vẹo cột sống',
    symbol: '🏃',
    sourcePages: 'SGK tr.82–85',
    sunNote:
      'Để chăm sóc, bảo vệ cơ quan vận động cần ăn uống đầy đủ, vận động đúng tư thế và tránh để bị chấn thương. Cần có tư thế đúng khi đi, đứng, ngồi và mang vác để phòng tránh cong vẹo cột sống.',
    keyPoints: [
      'Việc làm có lợi cho cơ quan vận động (tr.82): tập thể dục thể thao (đánh cầu lông), ngồi học đúng tư thế, ăn uống đầy đủ chất dinh dưỡng (sữa, thịt, trứng, rau, cơm), đạp xe đội mũ và đeo đồ bảo hộ đầu gối/khuỷu tay.',
      'Chấn thương (tr.83): Minh tranh bóng va chạm mạnh dẫn đến gãy xương tay phải bó bột.',
      'Yêu cầu tư thế ngồi học đúng (tr.84): Mắt cách vở khoảng 30 cm; Lưng thẳng; Hai tay đặt trên bàn.',
      'Chọn tư thế đúng (tr.84): 1b (ngồi thẳng lưng), 2b (ngồi xổm lưng thẳng khi nhấc vật nặng), 3b (bê vật sát người lưng thẳng), 4a (đeo ba lô bằng hai quai cân đối).',
    ],
    questions: [
      {
        id: 'b22-q1',
        activityLabel: 'Khám phá · tr.82–83',
        type: 'multi-select',
        prompt:
          'Quan sát 4 hình ở trang 82 SGK. Những việc làm nào dưới đây cần thiết để chăm sóc, bảo vệ cơ quan vận động?',
        options: [
          { key: 'A', text: 'Tập thể dục, chơi thể thao đều đặn (đánh cầu lông, đi xe đạp có đồ bảo hộ)' },
          { key: 'B', text: 'Ngồi học ngay ngắn, lưng thẳng, đúng tư thế' },
          { key: 'C', text: 'Ăn uống đầy đủ chất dinh dưỡng (cơm, thịt, trứng, rau xanh, uống sữa)' },
          { key: 'D', text: 'Tranh bóng va chạm mạnh dễ gây gãy xương' },
        ],
        correctKeys: ['A', 'B', 'C'],
        hint: 'Xem 4 hình 1, 2, 3, 4 ở trang 82 và lời khuyên của bác sĩ ở trang 83.',
        solution:
          'Đáp án A, B, C: Để chăm sóc, bảo vệ cơ quan vận động cần ăn uống đầy đủ, vận động/chơi thể thao an toàn, ngồi học đúng tư thế và tránh va chạm mạnh gây chấn thương.',
      },
      {
        id: 'b22-q2',
        activityLabel: 'Khám phá tư thế ngồi học · tr.84',
        type: 'fill-blanks',
        prompt:
          'Hoàn thành 3 yêu cầu về tư thế ngồi học đúng để cột sống không bị cong vẹo (tr.84):',
        wordBank: ['30', 'Lưng thẳng', 'Hai tay'],
        blanks: [
          {
            id: 'b22-f1',
            before: '• Mắt cách vở khoảng ',
            after: ' cm.',
            acceptedAnswers: ['30'],
            displayAnswer: '30',
          },
          {
            id: 'b22-f2',
            before: '• ',
            after: '.',
            acceptedAnswers: ['Lưng thẳng', 'lưng thẳng'],
            displayAnswer: 'Lưng thẳng',
          },
          {
            id: 'b22-f3',
            before: '• ',
            after: ' đặt trên bàn.',
            acceptedAnswers: ['Hai tay', 'hai tay'],
            displayAnswer: 'Hai tay',
          },
        ],
        hint: 'Đọc khung xanh bên cạnh hình bạn nhỏ ngồi học ở đầu trang 84 SGK.',
        solution:
          '3 yêu cầu ngồi học đúng tư thế: Mắt cách vở khoảng 30 cm; Lưng thẳng; Hai tay đặt trên bàn.',
      },
      {
        id: 'b22-q3',
        activityLabel: 'Thực hành chọn tư thế đúng · tr.84',
        type: 'match',
        prompt:
          'Quan sát 4 cặp tư thế (1, 2, 3, 4 — mỗi cặp có hình a và b ở trang 84). Nối mỗi hoạt động với tư thế ĐÚNG giúp phòng tránh cong vẹo cột sống:',
        visualId: 'posture-check',
        matchLeftTitle: 'Hoạt động hằng ngày',
        matchRightTitle: 'Tư thế ĐÚNG (SGK tr.84)',
        matchPairs: [
          { id: 'po1', left: '1. Khi ngồi viết bài', right: 'Hình 1b: Ngồi thẳng lưng, không cúi gằm mặt' },
          { id: 'po2', left: '2. Khi cúi nhấc vật nặng', right: 'Hình 2b: Ngồi xổm, giữ thẳng lưng rồi mới nhấc' },
          { id: 'po3', left: '3. Khi bê đồ vật', right: 'Hình 3b: Giữ thẳng lưng, bước đi vững vàng' },
          { id: 'po4', left: '4. Khi đeo cặp sách đi học', right: 'Hình 4a: Đeo ba lô cân đối bằng cả hai vai' },
        ],
        hint: 'Chú ý: cặp 1, 2, 3 chọn hình b; riêng cặp 4 (đeo cặp sách) chọn hình a (đeo hai quai cân đối)!',
        solution:
          'Tư thế đúng: 1b (ngồi thẳng lưng), 2b (ngồi xổm thẳng lưng nhấc vật), 3b (bê vật lưng thẳng), 4a (đeo cặp hai quai cân đối hai vai). Nếu làm tư thế sai lâu ngày dễ bị cong vẹo cột sống, đau lưng và mỏi cơ.',
      },
      {
        id: 'b22-q4',
        activityLabel: 'Vận dụng · tr.83 & 85',
        type: 'open-voice',
        prompt:
          '1. Khi chơi thể thao (như đá bóng, đạp xe), cần chú ý điều gì để không bị chấn thương như bạn Minh (tr.83)?\n2. Chia sẻ cách em đã làm để phòng tránh cong vẹo cột sống.',
        guidePrompts: [
          'Khi chơi thể thao cần chú ý điều gì (khởi động, không xô đẩy va chạm mạnh, mang đồ bảo hộ)?',
          'Hằng ngày em ngồi học, đeo cặp sách và tập thể dục như thế nào?',
        ],
        hint: 'Không xô đẩy va chạm mạnh khi chơi thể thao; ngồi thẳng lưng, đeo ba lô hai quai, không mang vật quá nặng và tập thể dục đều đặn.',
        solution:
          'Gợi ý:\n1. Khi chơi thể thao cần khởi động kĩ, chơi đúng luật, tránh xô đẩy va chạm mạnh và đội mũ, đeo bảo hộ khi đạp xe.\n2. Để phòng cong vẹo cột sống, em luôn ngồi học thẳng lưng, đeo ba lô bằng hai quai đều hai vai, không mang vác quá nặng và tập thể dục đều đặn.',
      },
    ],
  },

  {
    id: 'sci-b23',
    category: 'term-2',
    themeNumber: 5,
    themeTitle: 'Chủ đề 5: Con người và sức khoẻ',
    lessonNumber: 23,
    order: 23,
    badge: 'Bài 23 · tr.86–89',
    title: 'Tìm hiểu cơ quan hô hấp',
    subtitle: 'Các bộ phận của cơ quan hô hấp, hoạt động hít vào – thở ra và giữ an toàn đường thở',
    symbol: '🫁',
    sourcePages: 'SGK tr.86–89',
    sunNote:
      'Cơ quan hô hấp gồm các bộ phận: mũi, khí quản, phế quản và phổi. Nhờ hoạt động hít vào và thở ra của cơ quan hô hấp mà cơ thể luôn có đủ không khí để sống. Chúng ta có thể chết nếu đường hô hấp bị tắc. Vì vậy, cần giữ cho đường hô hấp an toàn.',
    keyPoints: [
      '4 bộ phận chính của cơ quan hô hấp (tr.86): mũi, khí quản, phế quản và phổi.',
      'Khi hít vào (hình 3a): không khí đi từ mũi → khí quản → phế quản → phổi; lồng ngực phồng lên.',
      'Khi thở ra (hình 3b): không khí đi từ phổi → phế quản → khí quản → mũi ra ngoài; lồng ngực xẹp xuống.',
      'Mô hình ống hút & bóng bay (tr.88): a = khí quản, b = phế quản, c = phổi. Bóp chặt ống hút không thổi được giống khi có dị vật rơi vào đường thở gây tắc nghẽn cực kì nguy hiểm.',
      'Phòng tránh tắc đường thở (tr.89): không ngậm đồ chơi/hạt nhỏ, không ăn vội hoặc vừa ăn vừa cười đùa.',
    ],
    questions: [
      {
        id: 'b23-q1',
        activityLabel: 'Khám phá & Thực hành · tr.86 & 88',
        type: 'match',
        prompt:
          'Quan sát sơ đồ cơ quan hô hấp (tr.86) và mô hình ống hút – bóng bay (tr.88). Nối ký hiệu a, b, c và mũi với đúng bộ phận:',
        visualId: 'respiratory-system',
        matchLeftTitle: 'Vị trí / Mô hình',
        matchRightTitle: 'Bộ phận cơ quan hô hấp',
        matchPairs: [
          { id: 'r23-1', left: 'Cửa ngõ đón không khí đầu tiên', right: 'Mũi' },
          { id: 'r23-2', left: 'Ống thẳng phía trên (a trên mô hình)', right: 'Khí quản' },
          { id: 'r23-3', left: 'Hai nhánh ống tách đôi (b trên mô hình)', right: 'Phế quản' },
          { id: 'r23-4', left: 'Hai quả bóng phồng xẹp (c trên mô hình)', right: 'Hai lá phổi' },
        ],
        hint: 'Từ trên xuống dưới: Mũi → Khí quản (a) → Phế quản (b) → Phổi (c).',
        solution:
          'Cơ quan hô hấp gồm 4 bộ phận chính: Mũi, Khí quản (a), Phế quản (b) và Phổi (c).',
      },
      {
        id: 'b23-q2',
        activityLabel: 'Khám phá đường đi không khí · tr.87',
        type: 'order',
        prompt:
          'Sắp xếp đúng đường đi của không khí khi chúng ta HÍT VÀO (hình 3a, tr.87):',
        orderDirectionLabel: 'Từ ngoài vào trong phổi',
        orderItems: ['Phổi', 'Khí quản', 'Mũi', 'Phế quản'],
        correctOrder: ['Mũi', 'Khí quản', 'Phế quản', 'Phổi'],
        hint: 'Không khí vào qua mũi trước, xuống ống khí quản, chia ra hai phế quản rồi vào hai lá phổi (lúc này lồng ngực phồng lên).',
        solution:
          'Khi hít vào: Mũi → Khí quản → Phế quản → Phổi (lồng ngực nở to/phồng lên). Khi thở ra thì đi ngược lại: Phổi → Phế quản → Khí quản → Mũi (lồng ngực xẹp xuống).',
      },
      {
        id: 'b23-q3',
        activityLabel: 'Thực hành mô hình · tr.88',
        type: 'mcq',
        prompt:
          'Khi dùng tay giữ chặt ống hút rồi thổi (hình 3, tr.88), hai quả bóng không phồng lên được. Điều đó cho em biết điều gì xảy ra nếu có dị vật rơi vào khí quản hoặc phế quản?',
        options: [
          { key: 'A', text: 'Không ảnh hưởng gì đến việc thở' },
          { key: 'B', text: 'Đường hô hấp bị tắc nghẽn, không khí không vào phổi được khiến cơ thể ngạt thở, rất nguy hiểm đến tính mạng' },
          { key: 'C', text: 'Phổi sẽ to hơn bình thường' },
          { key: 'D', text: 'Chúng ta sẽ thở nhanh và khoẻ hơn' },
        ],
        correctKeys: ['B'],
        hint: 'Đọc lời Mặt Trời trang 89: "Chúng ta có thể chết nếu đường hô hấp bị tắc. Vì vậy, cần giữ cho đường hô hấp an toàn."',
        solution:
          'Đáp án B. Khi có vật rơi vào khí quản hoặc phế quản, đường thở bị tắc làm không khí không thể vào phổi, có thể dẫn đến tử vong nếu không cấp cứu kịp thời.',
      },
      {
        id: 'b23-q4',
        activityLabel: 'Vận dụng xử lí tình huống · tr.89',
        type: 'open-voice',
        prompt:
          'Quan sát các tình huống trang 89:\n• Hình 1: Em bé ngồi chơi đồ chơi lắp ghép và định cho viên bi/hạt nhỏ vào miệng.\n• Hình 2: Bé gái ăn quả có hạt (nhãn/vải) vội vàng.\n• Góc dưới: Bé gái vừa ăn bỏng ngô vừa cười lớn khi xem ti vi.\nEm sẽ nói và làm gì để phòng tránh nguy cơ tắc đường hô hấp?',
        guidePrompts: [
          'Với em bé định ngậm viên bi/đồ chơi nhỏ, em làm gì?',
          'Khi ăn quả có hạt hoặc ăn cơm, chúng ta cần lưu ý điều gì?',
        ],
        hint: 'Không cho em nhỏ ngậm đồ vật nhỏ; nhằn hạt cẩn thận và không vừa ăn vừa cười đùa, chạy nhảy.',
        solution:
          'Gợi ý:\n• Hình 1: Em nhanh chóng ngăn em bé lại, lấy viên đồ chơi ra khỏi tay em và cất đồ nhỏ lên cao để em không nuốt phải gây hóc.\n• Hình 2 & góc dưới: Nhắc em bóc bỏ hạt trước khi ăn, ăn chậm nhai kĩ và không vừa ăn vừa cười nói đùa nghịch để tránh bị sặc, tắc đường thở.',
      },
    ],
  },

  {
    id: 'sci-b24',
    category: 'term-2',
    themeNumber: 5,
    themeTitle: 'Chủ đề 5: Con người và sức khoẻ',
    lessonNumber: 24,
    order: 24,
    badge: 'Bài 24 · tr.90–93',
    title: 'Chăm sóc, bảo vệ cơ quan hô hấp',
    subtitle: 'Cách hít thở đúng, giữ vệ sinh mũi họng và phòng tránh các bệnh đường hô hấp',
    symbol: '😷',
    sourcePages: 'SGK tr.90–93',
    sunNote:
      'Để chăm sóc, bảo vệ cơ quan hô hấp cần giữ ấm cơ thể; vệ sinh mũi, họng; rửa tay đúng cách; tránh xa nơi khói bụi; giữ nơi ở sạch sẽ, đủ ấm, thoáng khí; ăn uống đủ chất; tập thể dục đều đặn.',
    keyPoints: [
      'Việc làm tốt (tr.90, 92, 93): tập hít thở sâu bằng mũi; đeo khẩu trang khi quét sân và đi đường; súc miệng bằng nước muối sinh lí 0,9%; nhỏ mũi vệ sinh; tập thể dục buổi sáng; rửa tay bằng xà phòng; dọn nhà sạch thoáng.',
      'Nên thở bằng mũi vì trong mũi có lông mũi và chất nhầy giúp lọc sạch bụi bẩn, làm ấm và làm ẩm không khí trước khi vào phổi.',
      'Nguyên nhân khiến Minh bị viêm họng (tr.91): ăn nhiều kem lạnh, mặc phong phanh khi trời lạnh, tiếp xúc gần bạn đang ho/hắt hơi không che miệng.',
      'Việc không nên làm (tr.92): chơi gần người hút thuốc lá (hít khói thuốc), để phòng ngủ bừa bộn nhiều bụi mạng nhện, ngoáy mũi bằng tay, uống nước đá lạnh khi trời lạnh.',
    ],
    questions: [
      {
        id: 'b24-q1',
        activityLabel: 'Khám phá · tr.90',
        type: 'mcq',
        prompt:
          'Khi dùng khăn sạch lau hai lỗ mũi thấy có bụi bẩn trên khăn (tr.90). Vì sao chúng ta nên thở bằng MŨI mà không nên thở bằng MIỆNG?',
        visualId: 'respiratory-care',
        options: [
          { key: 'A', text: 'Vì mũi có lông mũi và chất nhầy giúp cản bụi bẩn, làm ấm và làm ẩm không khí trước khi vào phổi' },
          { key: 'B', text: 'Vì miệng không thể hít được không khí' },
          { key: 'C', text: 'Vì thở bằng mũi làm ta không cần uống nước' },
          { key: 'D', text: 'Vì thở bằng miệng dễ bị đau chân' },
        ],
        correctKeys: ['A'],
        hint: 'Trong mũi có lớp lông mũi giúp giữ lại bụi bẩn trong không khí.',
        solution:
          'Đáp án A. Nên thở bằng mũi vì lông mũi và dịch nhầy giúp lọc bụi bẩn, đồng thời làm ấm và làm ẩm luồng không khí đi vào phổi, bảo vệ họng và phổi.',
      },
      {
        id: 'b24-q2',
        activityLabel: 'Khám phá nguyên nhân bệnh · tr.91',
        type: 'multi-select',
        prompt:
          'Quan sát câu chuyện bạn Minh đi khám bác sĩ (tr.91): Minh bị ho, sổ mũi, đau họng và bác sĩ chẩn đoán Minh bị viêm họng. Minh bị bệnh do những nguyên nhân nào trong hình 5, 6, 7?',
        options: [
          { key: 'A', text: 'Hình 5: Ăn quá nhiều kem lạnh' },
          { key: 'B', text: 'Hình 6: Trời gió lạnh nhưng mặc quần áo cộc tay phong phanh nên bị nhiễm lạnh' },
          { key: 'C', text: 'Hình 7: Đứng gần bạn đang hắt hơi mà không che miệng/đeo khẩu trang nên bị lây bệnh' },
          { key: 'D', text: 'Súc miệng bằng nước muối sinh lí 0,9% hằng ngày' },
        ],
        correctKeys: ['A', 'B', 'C'],
        hint: 'Xem 3 vòng tròn hình 5, 6, 7 quanh bạn Minh ở trang 91 SGK.',
        solution:
          'Đáp án A, B, C: Ăn nhiều đồ lạnh, không giữ ấm cơ thể khi trời lạnh và lây vi khuẩn/vi rút khi đứng gần người ho hắt hơi là những nguyên nhân khiến Minh bị viêm họng.',
      },
      {
        id: 'b24-q3',
        activityLabel: 'Thực hành · tr.92',
        type: 'true-false',
        prompt:
          'Quan sát 6 hình ở trang 92 SGK. Việc nào NÊN LÀM và việc nào KHÔNG NÊN LÀM để chăm sóc, bảo vệ cơ quan hô hấp?',
        tfTrueLabel: 'Nên làm',
        tfFalseLabel: 'Không nên',
        tfRows: [
          {
            id: 'r24-1',
            statement: 'Hình 1: Chơi đùa ngay cạnh người đang hút thuốc lá toả khói mù mịt',
            answer: 'F',
            explanation: 'Không nên: hít phải khói thuốc lá rất độc hại cho phổi và đường hô hấp.',
          },
          {
            id: 'r24-2',
            statement: 'Hình 2: Đeo khẩu trang che kín mũi miệng khi ngồi xe máy đi ngoài đường',
            answer: 'T',
            explanation: 'Nên làm: tránh hít phải khói bụi xe cộ và phòng bệnh lây qua đường hô hấp.',
          },
          {
            id: 'r24-3',
            statement: 'Hình 3: Cả gia đình cùng tập thể dục buổi sáng trong công viên nhiều cây xanh',
            answer: 'T',
            explanation: 'Nên làm: rèn luyện cơ quan hô hấp khoẻ mạnh và hít thở không khí trong lành.',
          },
          {
            id: 'r24-4',
            statement: 'Hình 4: Để phòng ngủ bừa bộn, đóng kín cửa, bám đầy bụi bẩn và mạng nhện',
            answer: 'F',
            explanation: 'Không nên: phòng ẩm bụi dễ gây dị ứng, ho và bệnh hô hấp.',
          },
          {
            id: 'r24-5',
            statement: 'Hình 5 & 6: Cho ngón tay ngoáy mũi và uống nhiều nước đá lạnh',
            answer: 'F',
            explanation: 'Không nên: ngoáy mũi dễ gây chảy máu, nhiễm trùng mũi; uống nước đá lạnh dễ gây viêm họng.',
          },
        ],
        hint: 'Nên: đeo khẩu trang, tập thể dục nơi trong lành. Không nên: hít khói thuốc, phòng bụi bẩn, ngoáy mũi, uống nhiều nước đá.',
        solution:
          'Nên làm: Hình 2, Hình 3. Không nên làm: Hình 1, Hình 4, Hình 5, Hình 6.',
      },
      {
        id: 'b24-q4',
        activityLabel: 'Thực hành hít thở & Vận dụng · tr.92–93',
        type: 'open-voice',
        prompt:
          'Hằng ngày, em đã vệ sinh mũi, họng và chăm sóc, bảo vệ cơ quan hô hấp như thế nào? (Gợi ý: rửa tay, súc miệng nước muối, đeo khẩu trang, dọn phòng...)',
        guidePrompts: [
          'Em vệ sinh mũi, họng và rửa tay vào lúc nào?',
          'Khi đi ra đường hoặc trời lạnh em làm gì để bảo vệ đường hô hấp?',
        ],
        hint: 'Kể 2–3 thói quen tốt em thực hiện hằng ngày để giữ mũi họng và phổi luôn khoẻ mạnh.',
        solution:
          'Gợi ý: Hằng ngày em đánh răng, súc miệng bằng nước muối sinh lí, rửa tay sạch bằng xà phòng trước khi ăn và sau khi đi chơi về. Khi ra đường em luôn đeo khẩu trang che kín mũi miệng, trời lạnh mặc áo ấm và cùng bố mẹ lau dọn phòng thoáng sạch.',
      },
    ],
  },

  {
    id: 'sci-b25',
    category: 'term-2',
    themeNumber: 5,
    themeTitle: 'Chủ đề 5: Con người và sức khoẻ',
    lessonNumber: 25,
    order: 25,
    badge: 'Bài 25 · tr.94–97',
    title: 'Tìm hiểu cơ quan bài tiết nước tiểu',
    subtitle: 'Các bộ phận, chức năng của thận và đường đi của nước tiểu ra ngoài cơ thể',
    symbol: '💧',
    sourcePages: 'SGK tr.94–97',
    sunNote:
      'Cơ quan bài tiết nước tiểu gồm thận, ống dẫn nước tiểu, bóng đái và ống đái. Thận có chức năng lọc máu, tạo thành nước tiểu. Nước tiểu xuống bóng đái qua ống dẫn nước tiểu và thải ra ngoài qua ống đái.',
    keyPoints: [
      '4 bộ phận của cơ quan bài tiết nước tiểu (tr.94): hai quả thận, hai ống dẫn nước tiểu, bóng đái và ống đái.',
      'Chức năng từng bộ phận (tr.95–96): Thận (lọc máu, loại bỏ chất thải độc hại, tạo thành nước tiểu); Ống dẫn nước tiểu (dẫn nước tiểu xuống bóng đái); Bóng đái (chứa nước tiểu); Ống đái (thải nước tiểu ra ngoài).',
      'Nếu bóng đái quá đầy không thải ra sẽ gây tức bụng, ảnh hưởng xấu đến bóng đái và thận; nếu có vật cản (như sỏi) trong ống dẫn nước tiểu sẽ gây đau đớn và khó khăn cho việc thải nước tiểu.',
    ],
    questions: [
      {
        id: 'b25-q1',
        activityLabel: 'Khám phá & Thực hành · tr.94–96',
        type: 'match',
        prompt:
          'Quan sát sơ đồ cơ quan bài tiết nước tiểu (tr.94, 96). Hãy ghép 4 thẻ chữ chức năng (tr.96) với đúng bộ phận tương ứng:',
        visualId: 'urinary-system',
        matchLeftTitle: 'Bộ phận cơ quan bài tiết',
        matchRightTitle: 'Chức năng (thẻ chữ SGK tr.96)',
        matchPairs: [
          { id: 'u1', left: '1. Thận', right: 'Lọc máu tạo thành nước tiểu' },
          { id: 'u2', left: '2. Ống dẫn nước tiểu', right: 'Dẫn nước tiểu xuống bóng đái' },
          { id: 'u3', left: '3. Bóng đái', right: 'Chứa nước tiểu' },
          { id: 'u4', left: '4. Ống đái', right: 'Thải nước tiểu ra ngoài' },
        ],
        hint: 'Nhìn 4 thẻ chữ màu xanh lá ở đầu trang 96 SGK và lời bác sĩ giải thích ở trang 95.',
        solution:
          'Thận: lọc máu tạo thành nước tiểu; Ống dẫn nước tiểu: dẫn nước tiểu xuống bóng đái; Bóng đái: chứa nước tiểu; Ống đái: thải nước tiểu ra ngoài.',
      },
      {
        id: 'b25-q2',
        activityLabel: 'Khám phá · tr.95',
        type: 'order',
        prompt: 'Sắp xếp đúng đường đi của nước tiểu từ lúc được tạo ra đến khi thải ra ngoài cơ thể:',
        orderDirectionLabel: 'Từ nơi tạo thành → thải ra ngoài',
        orderItems: ['Bóng đái', 'Thận', 'Ống đái', 'Ống dẫn nước tiểu'],
        correctOrder: ['Thận', 'Ống dẫn nước tiểu', 'Bóng đái', 'Ống đái'],
        hint: 'Đọc câu trả lời của bác sĩ trang 95: "Nước tiểu từ thận theo ống dẫn nước tiểu xuống bóng đái và thải ra ngoài qua ống đái."',
        solution:
          'Đường đi đúng của nước tiểu: Thận → Ống dẫn nước tiểu → Bóng đái → Ống đái (ra ngoài).',
      },
      {
        id: 'b25-q3',
        activityLabel: 'Vận dụng · tr.97',
        type: 'mcq',
        prompt:
          'Quan sát hình trang 97: Điều gì sẽ xảy ra nếu có vật cản (như viên sỏi) nằm trong ống dẫn nước tiểu?',
        options: [
          { key: 'A', text: 'Nước tiểu chảy xuống bóng đái nhanh hơn' },
          { key: 'B', text: 'Gây cản trở, tắc nghẽn khiến nước tiểu khó chảy xuống bóng đái, gây đau đớn và khó khăn cho việc thải nước tiểu' },
          { key: 'C', text: 'Giúp thận lọc máu sạch hơn' },
          { key: 'D', text: 'Không gây ảnh hưởng gì cả' },
        ],
        correctKeys: ['B'],
        hint: 'Đọc bóng lời thoại của bạn nam ở góc dưới trang 97 SGK.',
        solution:
          'Đáp án B. Khi có vật cản trong ống dẫn nước tiểu sẽ làm tắc đường dẫn, gây ứ nước tiểu ở thận, đau đớn và khó khăn cho việc thải nước tiểu ra ngoài.',
      },
      {
        id: 'b25-q4',
        activityLabel: 'Vận dụng · tr.97',
        type: 'open-voice',
        prompt:
          'Điều gì sẽ xảy ra nếu bóng đái quá đầy nước tiểu mà không được thải ra kịp thời? Vì sao chúng ta không nên nhịn tiểu?',
        guidePrompts: [
          'Khi bóng đái quá đầy, em sẽ cảm thấy thế nào (căng tức bụng, khó chịu)?',
          'Nếu thường xuyên nhịn tiểu sẽ có hại gì cho bóng đái và thận?',
        ],
        hint: 'Bóng đái căng tức làm ta rất khó chịu, lâu ngày có thể gây viêm đường tiết niệu và bệnh sỏi thận.',
        solution:
          'Gợi ý: Nếu bóng đái quá đầy nước tiểu mà không được thải ra sẽ làm căng tức bụng dưới, rất khó chịu, dễ bị nhiễm trùng đường tiết niệu và gây hại cho thận. Vì vậy khi buồn đi tiểu cần đi ngay, không được nhịn tiểu.',
      },
    ],
  },

  {
    id: 'sci-b26',
    category: 'term-2',
    themeNumber: 5,
    themeTitle: 'Chủ đề 5: Con người và sức khoẻ',
    lessonNumber: 26,
    order: 26,
    badge: 'Bài 26 · tr.98–101',
    title: 'Chăm sóc, bảo vệ cơ quan bài tiết nước tiểu',
    subtitle: 'Những thói quen tốt phòng tránh bệnh sỏi thận và bảo vệ cơ quan bài tiết',
    symbol: '🚰',
    sourcePages: 'SGK tr.98–101',
    sunNote:
      'Để chăm sóc, bảo vệ cơ quan bài tiết nước tiểu, chúng ta cần: Thường xuyên tắm rửa sạch sẽ, thay quần áo hằng ngày; Uống đủ nước, không ăn mặn, không nhịn tiểu.',
    keyPoints: [
      '4 việc làm tốt (tr.98): tắm rửa và thay đồ lót hằng ngày; không ăn mặn; uống đủ nước mỗi ngày; không nhịn tiểu.',
      'Phiếu điều tra thói quen (tr.99): Uống đủ nước (tốt), Ăn mặn (không tốt), Nhịn tiểu (không tốt), Vệ sinh và thay đồ lót hằng ngày (tốt).',
      'Các hình tr.100: Nên tắm rửa sạch (hình 2), thay quần áo sạch (hình 3), phơi quần áo khô ráo ngoài nắng (hình 5); Không nên để đến lúc quá khát mới uống nước (hình 4) hay nhịn tiểu đến mức vội chạy cuống lên (hình 6).',
      'Uống đủ nước giúp loại bỏ chất thải độc hại và phòng tránh bệnh sỏi thận.',
    ],
    questions: [
      {
        id: 'b26-q1',
        activityLabel: 'Khám phá & Phiếu điều tra · tr.98–99',
        type: 'true-false',
        prompt:
          'Dựa vào tranh trang 98 và Phiếu điều tra trang 99, hãy phân loại thói quen nào TỐT và thói quen nào KHÔNG TỐT cho cơ quan bài tiết nước tiểu:',
        visualId: 'urinary-care',
        tfTrueLabel: 'Thói quen tốt',
        tfFalseLabel: 'Thói quen không tốt',
        tfRows: [
          {
            id: 'u26-1',
            statement: 'Uống đủ nước sạch đều đặn mỗi ngày',
            answer: 'T',
            explanation: 'Thói quen tốt: giúp thận lọc thải chất độc và phòng tránh sỏi thận.',
          },
          {
            id: 'u26-2',
            statement: 'Ăn nhiều thức ăn mặn (cho nhiều muối, nước mắm)',
            answer: 'F',
            explanation: 'Thói quen không tốt: ăn mặn bắt thận phải làm việc quá sức, dễ bị sỏi thận.',
          },
          {
            id: 'u26-3',
            statement: 'Mải chơi hoặc ngại đi nên nhịn tiểu nhiều lần',
            answer: 'F',
            explanation: 'Thói quen không tốt: nhịn tiểu dễ gây viêm bóng đái và sỏi thận.',
          },
          {
            id: 'u26-4',
            statement: 'Tắm rửa sạch sẽ, thay quần áo và đồ lót hằng ngày, phơi khô ngoài nắng',
            answer: 'T',
            explanation: 'Thói quen tốt: giữ vệ sinh sạch sẽ, phòng tránh vi khuẩn gây viêm nhiễm.',
          },
        ],
        hint: 'Đọc lại 4 cột trong Phiếu điều tra trang 99 và lời Mặt Trời trang 101 SGK.',
        solution:
          'Thói quen tốt: uống đủ nước, tắm rửa và thay đồ lót hằng ngày. Thói quen không tốt: ăn mặn, nhịn tiểu.',
      },
      {
        id: 'b26-q2',
        activityLabel: 'Vận dụng · tr.101',
        type: 'mcq',
        prompt:
          'Trong giờ thảo luận (tr.101), cô giáo hỏi: "Vì sao chúng ta phải uống đủ nước?". Câu trả lời nào đúng nhất?',
        options: [
          { key: 'A', text: 'Để không phải ăn cơm nữa' },
          { key: 'B', text: 'Uống đủ nước giúp loại bỏ các chất thải độc hại qua nước tiểu và phòng tránh bệnh sỏi thận' },
          { key: 'C', text: 'Để có thể nhịn tiểu lâu hơn' },
          { key: 'D', text: 'Chỉ cần uống nước khi thấy thật khát là đủ' },
        ],
        correctKeys: ['B'],
        hint: 'Đọc lời trả lời của hai bạn nhỏ ở tranh đầu trang 101 SGK.',
        solution:
          'Đáp án B. Uống đủ nước mỗi ngày giúp thận lọc máu tốt, loại bỏ chất thải độc hại và phòng tránh bệnh sỏi thận.',
      },
      {
        id: 'b26-q3',
        activityLabel: 'Thực hành · tr.100',
        type: 'mcq',
        prompt:
          'Quan sát hình 4 và hình 6 ở trang 100 (bạn nhỏ đợi quá khát mới uống vội và bạn nhỏ nhịn tiểu đến mức vội vã gõ cửa nhà vệ sinh). Chúng ta nên rèn thói quen đúng như thế nào?',
        options: [
          { key: 'A', text: 'Uống nước chia đều nhiều lần trong ngày (không đợi quá khát) và đi tiểu ngay khi có nhu cầu (không nhịn tiểu)' },
          { key: 'B', text: 'Chỉ uống một cốc thật đầy vào buổi tối trước khi ngủ' },
          { key: 'C', text: 'Nhịn tiểu suốt cả buổi học ở trường cho đỡ mất thời gian' },
          { key: 'D', text: 'Uống nước ngọt có ga thay hoàn toàn cho nước lọc' },
        ],
        correctKeys: ['A'],
        hint: 'Uống đủ nước đều đặn cả ngày và đi tiểu đúng lúc giúp cơ quan bài tiết hoạt động khoẻ mạnh.',
        solution:
          'Đáp án A. Nên uống nước lọc đều đặn trong ngày thay vì đợi quá khát và tuyệt đối không nhịn tiểu.',
      },
      {
        id: 'b26-q4',
        activityLabel: 'Vận dụng · tr.101',
        type: 'open-voice',
        prompt:
          'Em hãy nêu những thói quen tốt em sẽ thực hiện hằng ngày để chăm sóc, bảo vệ cơ quan bài tiết nước tiểu (và nhắc bạn khi thấy bạn cho quá nhiều bột canh/nước mắm vào bát phở ở tr.101).',
        guidePrompts: [
          'Em sẽ nhắc bạn ăn nhạt như thế nào?',
          'Bản thân em giữ vệ sinh, uống nước và đi tiểu hằng ngày ra sao?',
        ],
        hint: 'Nhớ lời bạn gái trang 101: "Bạn ơi! Đừng ăn mặn, dễ bị sỏi thận lắm!"',
        solution:
          'Gợi ý: Em sẽ nhắc bạn: "Bạn đừng cho nhiều muối, bột canh quá nhé, ăn mặn dễ bị sỏi thận lắm!". Hằng ngày em luôn uống đủ nước sạch, ăn nhạt vừa phải, không nhịn tiểu, tắm rửa sạch sẽ và thay quần áo hằng ngày.',
      },
    ],
  },

  {
    id: 'sci-b27',
    category: 'review-2',
    themeNumber: 5,
    themeTitle: 'Chủ đề 5: Con người và sức khoẻ',
    lessonNumber: 27,
    order: 27,
    badge: 'Bài 27 · Ôn tập CĐ5 · tr.102–103',
    title: 'Ôn tập chủ đề Con người và sức khoẻ',
    subtitle: 'Tổng hợp 3 cơ quan vận động, hô hấp, bài tiết nước tiểu và cách bảo vệ sức khoẻ',
    symbol: '❤️',
    sourcePages: 'SGK tr.102–103',
    sunNote:
      'Bây giờ, em có thể: Chỉ, nói được tên các bộ phận chính của cơ quan vận động, hô hấp và bài tiết nước tiểu; nêu được chức năng của chúng ở mức độ đơn giản; thực hiện được các việc làm để chăm sóc, bảo vệ các cơ quan đó.',
    keyPoints: [
      '3 cơ quan đã học: Vận động (bộ xương, hệ cơ, khớp); Hô hấp (mũi, khí quản, phế quản, phổi); Bài tiết nước tiểu (thận, ống dẫn nước tiểu, bóng đái, ống đái).',
      'Khi chạy hoặc nhảy tại chỗ 1 phút (tr.102): nhịp thở nhanh hơn so với lúc nghỉ ngơi; cần sự phối hợp của cơ quan vận động và cơ quan hô hấp.',
      'Khuyên người thân bỏ thuốc lá để bảo vệ phổi và sức khoẻ cả nhà (tr.103).',
    ],
    questions: [
      {
        id: 'b27-q1',
        activityLabel: 'Ôn tập 1 · tr.102',
        type: 'match',
        prompt:
          'Nối tên 3 cơ quan của cơ thể đã học với đúng các bộ phận chính và chức năng của chúng:',
        visualId: 'locomotor-system',
        matchLeftTitle: 'Tên cơ quan',
        matchRightTitle: 'Bộ phận chính & Chức năng',
        matchPairs: [
          {
            id: 'o27-1',
            left: 'Cơ quan vận động',
            right: 'Bộ xương, hệ cơ, khớp → Giúp cơ thể cử động, di chuyển',
          },
          {
            id: 'o27-2',
            left: 'Cơ quan hô hấp',
            right: 'Mũi, khí quản, phế quản, phổi → Hít vào và thở ra cung cấp không khí',
          },
          {
            id: 'o27-3',
            left: 'Cơ quan bài tiết nước tiểu',
            right: 'Thận, ống dẫn nước tiểu, bóng đái, ống đái → Lọc máu, thải nước tiểu',
          },
        ],
        hint: 'Tổng kết kiến thức từ Bài 21 đến Bài 26 trong Chủ đề 5.',
        solution:
          'Vận động: bộ xương, hệ cơ, khớp; Hô hấp: mũi, khí quản, phế quản, phổi; Bài tiết nước tiểu: thận, ống dẫn nước tiểu, bóng đái, ống đái.',
      },
      {
        id: 'b27-q2',
        activityLabel: 'Vận dụng 1 · Thực hành đo nhịp thở (tr.102)',
        type: 'mcq',
        prompt:
          'Sau khi chạy hoặc nhảy tại chỗ trong 1 phút (tr.102), nhịp thở của em thay đổi như thế nào và hoạt động đó cần sự phối hợp của các cơ quan nào?',
        options: [
          { key: 'A', text: 'Nhịp thở chậm lại; chỉ cần cơ quan bài tiết nước tiểu' },
          { key: 'B', text: 'Nhịp thở nhanh hơn để lấy thêm không khí; cần sự phối hợp của cơ quan vận động và cơ quan hô hấp' },
          { key: 'C', text: 'Nhịp thở không thay đổi; chỉ cần bộ xương' },
          { key: 'D', text: 'Chúng ta ngừng thở khi chạy nhảy' },
        ],
        correctKeys: ['B'],
        hint: 'Khi vận động mạnh cơ thể cần nhiều không khí hơn nên phổi phải thở nhanh và sâu hơn.',
        solution:
          'Đáp án B. Sau khi chạy hoặc nhảy tại chỗ, nhịp thở tăng nhanh hơn lúc nghỉ ngơi. Hoạt động này cần sự phối hợp nhịp nhàng giữa cơ quan vận động và cơ quan hô hấp.',
      },
      {
        id: 'b27-q3',
        activityLabel: 'Ôn tập 2 · tr.102–103',
        type: 'match',
        prompt: 'Nối mỗi cơ quan với biện pháp chăm sóc, bảo vệ tiêu biểu nhất:',
        visualId: 'respiratory-care',
        matchLeftTitle: 'Cơ quan cần bảo vệ',
        matchRightTitle: 'Cách chăm sóc, bảo vệ',
        matchPairs: [
          { id: 'c27-1', left: 'Cơ quan vận động', right: 'Ngồi thẳng lưng, đeo ba lô hai quai, ăn đủ chất, tránh chấn thương' },
          { id: 'c27-2', left: 'Cơ quan hô hấp', right: 'Đeo khẩu trang tránh khói bụi, giữ ấm, súc miệng nước muối, tránh khói thuốc' },
          { id: 'c27-3', left: 'Cơ quan bài tiết nước tiểu', right: 'Uống đủ nước, không ăn mặn, không nhịn tiểu, tắm rửa sạch sẽ' },
        ],
        hint: 'Mỗi cơ quan có những thói quen chăm sóc đặc trưng ở Bài 22, 24 và 26.',
        solution:
          'Vận động: đúng tư thế, tránh chấn thương; Hô hấp: đeo khẩu trang, giữ ấm, tránh khói thuốc; Bài tiết: uống đủ nước, không ăn mặn, không nhịn tiểu.',
      },
      {
        id: 'b27-q4',
        activityLabel: 'Vận dụng 2 · tr.103',
        type: 'open-voice',
        prompt:
          'Quan sát tranh trang 103: Nếu thấy bố hoặc người thân hút thuốc lá, em sẽ nói và làm gì để khuyên người thân bỏ hút thuốc lá?',
        guidePrompts: [
          'Em sẽ nói lời tình cảm nào với bố/người thân?',
          'Khói thuốc lá có tác hại gì đối với sức khoẻ người hút và cả gia đình?',
        ],
        hint: 'Khói thuốc lá rất độc hại cho phổi, dễ gây ho và các bệnh hô hấp nguy hiểm cho cả người hút lẫn người xung quanh.',
        solution:
          'Gợi ý: Em ôm bố và nhẹ nhàng nói: "Bố ơi, khói thuốc lá rất độc hại cho cơ quan hô hấp của bố và cả mẹ với con nữa. Bố hãy bỏ thuốc lá để cả nhà mình luôn mạnh khoẻ, sống vui bên nhau bố nhé!"',
      },
    ],
  },

  /* =====================================================================
   * CHỦ ĐỀ 6: TRÁI ĐẤT VÀ BẦU TRỜI (Bài 28–31, tr.104–117)
   * ===================================================================== */
  {
    id: 'sci-b28',
    category: 'term-2',
    themeNumber: 6,
    themeTitle: 'Chủ đề 6: Trái Đất và bầu trời',
    lessonNumber: 28,
    order: 28,
    badge: 'Bài 28 · tr.104–107',
    title: 'Các mùa trong năm',
    subtitle: 'Đặc điểm bốn mùa xuân – hạ – thu – đông, mùa mưa – mùa khô và chọn trang phục phù hợp',
    symbol: '🌦️',
    sourcePages: 'SGK tr.104–107',
    sunNote:
      'Nhiều nơi trên Trái Đất, một năm có bốn mùa: xuân, hè, thu, đông; có nơi chỉ có hai mùa: mùa mưa và mùa khô. Mỗi mùa có đặc điểm khác nhau. Cần lựa chọn trang phục phù hợp theo mùa để cơ thể khoẻ mạnh.',
    keyPoints: [
      '4 mùa (tr.104–105): Xuân (ấm áp, hoa đua nở, cây đâm chồi nảy lộc); Hè (nóng nực, cây xanh tốt, nắng chói chang); Thu (mát mẻ, cây rụng lá vàng); Đông (giá rét, cây trơ trụi lá).',
      '2 mùa (tr.105): Mùa mưa (mưa nhiều, cây cối xanh tốt - hình 5) và Mùa khô (nắng nóng, đất khô nứt, phải tưới nước cho cây - hình 6).',
      'Trang phục phù hợp (tr.106–107): Xuân (quần áo dài mỏng, áo khoác nhẹ); Hè (quần áo cộc rộng thoáng mát, đội mũ khi ra nắng); Thu (áo dài tay mỏng); Đông (áo khoác dày, mũ len, khăn quàng, găng tay, giày tất); Mùa mưa (mang áo mưa/ô).',
    ],
    questions: [
      {
        id: 'b28-q1',
        activityLabel: 'Khám phá 1 & 2 · tr.104–105',
        type: 'match',
        prompt:
          'Quan sát 4 bức tranh mùa (tr.104) và bảng gợi ý (tr.105). Nối mỗi mùa trong năm với đúng đặc điểm thời tiết và cây cối:',
        visualId: 'four-seasons',
        matchLeftTitle: 'Mùa trong năm',
        matchRightTitle: 'Đặc điểm (từ gợi ý SGK tr.105)',
        matchPairs: [
          { id: 's28-1', left: '1. Mùa xuân', right: 'Ấm áp, hoa đua nở, cây cối đâm chồi' },
          { id: 's28-2', left: '2. Mùa hè', right: 'Nóng nực, nắng chói chang, cây xanh tốt' },
          { id: 's28-3', left: '3. Mùa thu', right: 'Mát mẻ, gió nhẹ, cây rụng lá vàng' },
          { id: 's28-4', left: '4. Mùa đông', right: 'Giá rét, nhiều cây trơ trụi lá' },
        ],
        hint: 'Dùng đúng các cụm từ trong tờ ghi chú xanh ở trang 105: Nóng nực, Mát mẻ, Ấm áp, Giá rét, Hoa đua nở, Cây rụng lá, Cây trơ trụi lá, Cây xanh tốt.',
        solution:
          'Xuân: ấm áp, hoa đua nở; Hè: nóng nực, cây xanh tốt; Thu: mát mẻ, cây rụng lá; Đông: giá rét, cây trơ trụi lá.',
      },
      {
        id: 'b28-q2',
        activityLabel: 'Khám phá 3 · tr.105',
        type: 'mcq',
        prompt:
          'Quan sát hình 5 và hình 6 trang 105 (nơi có 2 mùa: mùa mưa và mùa khô). Dấu hiệu nào cho biết hình 5 là mùa mưa và hình 6 là mùa khô?',
        options: [
          { key: 'A', text: 'Hình 5 trời đổ mưa nặng hạt, bác nông dân mặc áo mưa, cây cối xanh tốt; Hình 6 trời nắng gắt, đất khô hạn, lá vàng phải dùng vòi tưới nước' },
          { key: 'B', text: 'Hình 5 có tuyết rơi trắng xoá; Hình 6 có mưa phùn' },
          { key: 'C', text: 'Cả hai hình đều có tuyết rơi lạnh buốt' },
          { key: 'D', text: 'Hình 6 là mùa mưa vì có nước phun ra từ vòi' },
        ],
        correctKeys: ['A'],
        hint: 'Nhìn bầu trời, mặt đất và trang phục của người nông dân trong hình 5 và hình 6 trang 105.',
        solution:
          'Đáp án A. Hình 5 thể hiện mùa mưa (mưa to, người mặc áo mưa, vườn tiêu xanh tốt); Hình 6 thể hiện mùa khô (nắng gắt, đất khô cằn, cây héo vàng phải tưới nước).',
      },
      {
        id: 'b28-q3',
        activityLabel: 'Thực hành trang phục theo mùa · tr.106–107',
        type: 'true-false',
        prompt:
          'Nhận xét việc lựa chọn trang phục của các bạn ở trang 107 SGK: Cách mặc nào PHÙ HỢP và cách mặc nào CHƯA PHÙ HỢP với thời tiết?',
        visualId: 'seasonal-clothes',
        tfTrueLabel: 'Phù hợp',
        tfFalseLabel: 'Chưa phù hợp',
        tfRows: [
          {
            id: 'c28-1',
            statement: 'Hình 1 (tr.107): Trời mùa đông gió rét nhưng bạn nữ chỉ mặc áo sơ mi mỏng, co ro vì lạnh',
            answer: 'F',
            explanation: 'Chưa phù hợp: trời rét phải mặc áo khoác dày, quàng khăn, đội mũ ấm để không bị cảm lạnh.',
          },
          {
            id: 'c28-2',
            statement: 'Hình 2 (tr.107): Trời mùa thu mát mẻ, bạn nam mặc áo dài tay mỏng gọn gàng',
            answer: 'T',
            explanation: 'Phù hợp với tiết trời se mát của mùa thu.',
          },
          {
            id: 'c28-3',
            statement: 'Hình 3 (tr.107): Trời đổ mưa rào, bạn nhỏ lấy sẵn áo mưa mang theo trong cặp ra mặc',
            answer: 'T',
            explanation: 'Phù hợp: mang sẵn áo mưa vào mùa mưa giúp không bị ướt và cảm lạnh.',
          },
          {
            id: 'c28-4',
            statement: 'Hình 4 (tr.107): Trời nắng gắt mùa khô, một bạn đội mũ rộng vành mặc áo dài tay chống nắng (bạn đi cạnh không đội mũ mặc áo cộc)',
            answer: 'T',
            explanation: 'Phù hợp với bạn gái đội mũ, mặc áo chống nắng và mang nước uống; còn bạn trai đi dưới nắng gắt không đội mũ là chưa phù hợp.',
          },
        ],
        hint: 'Chọn trang phục phù hợp theo thời tiết từng mùa giúp cơ thể luôn khoẻ mạnh.',
        solution:
          'Phù hợp: Hình 2 (áo dài tay mùa thu), Hình 3 (mang áo mưa khi trời mưa), bạn gái đội mũ chống nắng ở Hình 4. Chưa phù hợp: Hình 1 (mặc quá mỏng khi trời rét) và bạn nam không đội mũ dưới nắng gắt.',
      },
      {
        id: 'b28-q4',
        activityLabel: 'Vận dụng · tr.107',
        type: 'open-voice',
        prompt:
          'Nơi em đang sống có những mùa nào? Vào mùa đông (hoặc mùa mưa), em sẽ chuẩn bị quần áo và đồ dùng đi học như thế nào?',
        guidePrompts: [
          'Nơi em ở có 4 mùa (xuân, hè, thu, đông) hay 2 mùa (mùa mưa, mùa khô)?',
          'Khi trời lạnh vào mùa đông (hoặc khi trời mưa), em mặc trang phục gì và mang theo đồ dùng gì đi học?',
        ],
        hint: 'Mùa đông mặc áo ấm, khăn quàng, mũ len, đi tất giày; mùa mưa mang theo áo mưa hoặc ô.',
        solution:
          'Gợi ý: Vào mùa đông đi học, em sẽ mặc áo khoác dày giữ ấm, quần dài, quàng khăn, đội mũ len, đi tất và giày kín mũi để cơ thể không bị nhiễm lạnh. Nếu trời mưa em chuẩn bị thêm áo mưa bỏ sẵn trong cặp.',
      },
    ],
  },

  {
    id: 'sci-b29',
    category: 'term-2',
    themeNumber: 6,
    themeTitle: 'Chủ đề 6: Trái Đất và bầu trời',
    lessonNumber: 29,
    order: 29,
    badge: 'Bài 29 · tr.108–111',
    title: 'Một số thiên tai thường gặp',
    subtitle: 'Nhận biết các thiên tai, biểu hiện, thiệt hại và vai trò giữ đất giữ nước của rừng',
    symbol: '⛈️',
    sourcePages: 'SGK tr.108–111',
    sunNote:
      'Các hiện tượng thiên tai như: bão, lũ, lụt, giông sét, hạn hán, giá rét, động đất,... có thể gây ra nhiều thiệt hại về người và tài sản,... Rừng có tác dụng giữ đất, giữ nước, cản gió,... làm giảm thiên tai.',
    keyPoints: [
      '6 hiện tượng thiên tai (tr.108): 1. Giông sét; 2. Lũ quét; 3. Bão; 4. Giá rét (băng tuyết); 5. Hạn hán; 6. Lũ lụt (ngập lụt). Ngoài ra còn có lốc xoáy, sạt lở đất (tr.110), động đất.',
      'Biểu hiện (tr.109): Giông sét (có sấm sét, mây đen); Hạn hán (nắng nóng kéo dài, ruộng nứt nẻ, thiếu nước); Lũ, lụt (mưa lớn, nước sông dâng cao, ngập nhà cửa); Bão (gió giật rất mạnh, mưa to).',
      'Thiệt hại (tr.110): Về người (chết, mất tích, bị thương); Về tài sản (nhà sập đổ, cuốn trôi, hư hỏng; cánh đồng lúa và hoa màu bị phá huỷ).',
      'Hoạt động con người (tr.109): Phá rừng và đốt rừng làm tăng thêm thiên tai; Trồng rừng giúp giữ đất, giữ nước, cản gió làm giảm thiên tai.',
    ],
    questions: [
      {
        id: 'b29-q1',
        activityLabel: 'Khám phá 1 · Bảng biểu hiện (tr.108–109)',
        type: 'match',
        prompt:
          'Quan sát 6 hình thiên tai (tr.108) và hoàn thành bảng (tr.109) bằng cách nối mỗi loại thiên tai với đúng biểu hiện đặc trưng:',
        visualId: 'natural-disasters',
        matchLeftTitle: 'Loại thiên tai',
        matchRightTitle: 'Biểu hiện (gợi ý SGK tr.109)',
        matchPairs: [
          { id: 'd29-1', left: 'Giông sét (hình 1)', right: 'Mây đen kéo đến, có sấm sét và mưa rào' },
          { id: 'd29-2', left: 'Hạn hán (hình 5)', right: 'Nắng nóng kéo dài, thiếu nước, ruộng nứt nẻ' },
          { id: 'd29-3', left: 'Lũ, lụt (hình 2, 6)', right: 'Mưa lớn kéo dài, nước sông dâng cao gây ngập lụt' },
          { id: 'd29-4', left: 'Bão (hình 3)', right: 'Gió giật rất mạnh kèm mưa to làm đổ cây, tốc mái nhà' },
        ],
        hint: 'Sử dụng đúng các cụm từ gợi ý ở trang 109: có sấm sét, gió giật, nước sông dâng cao, ruộng nứt nẻ.',
        solution:
          'Giông sét: có sấm sét; Hạn hán: ruộng nứt nẻ, thiếu nước; Lũ lụt: nước sông dâng cao, ngập nhà cửa; Bão: gió giật mạnh, mưa lớn.',
      },
      {
        id: 'b29-q2',
        activityLabel: 'Khám phá 2 · Rừng và thiên tai (tr.109 & 111)',
        type: 'true-false',
        prompt:
          'Quan sát hình 7 (Phá rừng), hình 8 (Trồng rừng), hình 9 (Đốt rừng) ở trang 109. Hoạt động nào làm GIẢM thiên tai, hoạt động nào làm TĂNG THÊM thiên tai?',
        tfTrueLabel: 'Làm giảm thiên tai',
        tfFalseLabel: 'Làm tăng thiên tai',
        tfRows: [
          {
            id: 'r29-1',
            statement: 'Hình 7: Chặt phá rừng bừa bãi',
            answer: 'F',
            explanation: 'Làm tăng thiên tai: mất rừng thì không còn cây giữ đất, cản nước nên dễ xảy ra lũ quét, sạt lở đất.',
          },
          {
            id: 'r29-2',
            statement: 'Hình 8: Trồng rừng và chăm sóc rừng ngập mặn, rừng đầu nguồn',
            answer: 'T',
            explanation: 'Làm giảm thiên tai: rừng có tác dụng giữ đất, giữ nước, cản gió, chắn sóng.',
          },
          {
            id: 'r29-3',
            statement: 'Hình 9: Đốt rừng làm nương rẫy gây cháy rừng',
            answer: 'F',
            explanation: 'Làm tăng thiên tai: thiêu trụi cây rừng, gây xói mòn, hạn hán và lũ lụt nặng hơn.',
          },
        ],
        hint: 'Nhớ lời Mặt Trời trang 111: "Rừng có tác dụng giữ đất, giữ nước, cản gió,... làm giảm thiên tai."',
        solution:
          'Làm giảm thiên tai: Trồng rừng (hình 8). Làm tăng thiên tai: Phá rừng (hình 7) và Đốt rừng (hình 9).',
      },
      {
        id: 'b29-q3',
        activityLabel: 'Thực hành đọc thông tin · tr.110',
        type: 'multi-select',
        prompt:
          'Đọc đoạn thông tin trang 110 (Tổng cục Thống kê tháng 8/2019): Thiên tai (bão, mưa lớn, lũ quét, ngập lụt, lốc xoáy, sạt lở đất) đã gây ra những thiệt hại nào về NGƯỜI và TÀI SẢN?',
        options: [
          { key: 'A', text: 'Về người: Làm 41 người chết và mất tích, 30 người bị thương' },
          { key: 'B', text: 'Về tài sản: Hàng trăm ngôi nhà bị sập đổ, cuốn trôi và rất nhiều ngôi nhà bị hư hỏng' },
          { key: 'C', text: 'Về tài sản: Nhiều cánh đồng lúa và hoa màu bị phá huỷ' },
          { key: 'D', text: 'Không gây ra bất kỳ thiệt hại nào cho người dân' },
        ],
        correctKeys: ['A', 'B', 'C'],
        hint: 'Đọc kỹ khung thông tin trích từ Thời báo Tài chính Việt Nam trang 110 SGK.',
        solution:
          'Đáp án A, B, C: Thiên tai gây thiệt hại rất lớn cả về người (chết, mất tích, bị thương) lẫn tài sản (nhà sập đổ, cuốn trôi, hư hỏng; lúa và hoa màu bị phá huỷ).',
      },
      {
        id: 'b29-q4',
        activityLabel: 'Vận dụng · tr.111',
        type: 'open-voice',
        prompt:
          'Em sẽ làm gì để chia sẻ với các bạn học sinh gặp khó khăn ở những vùng bị thiên tai (như các bạn đang quyên góp ở góc dưới trang 111)?',
        guidePrompts: [
          'Em có thể quyên góp những đồ dùng nào (sách vở, quần áo, đồ dùng học tập, tiền tiết kiệm)?',
          'Em muốn gửi lời động viên gì tới các bạn vùng lũ?',
        ],
        hint: 'Nhìn tranh các bạn nhỏ đứng trước bảng "Ủng hộ các bạn vùng lũ" ở góc dưới trang 111 SGK.',
        solution:
          'Gợi ý: Em sẽ soạn sách vở, bút thước, quần áo sạch đẹp còn dùng tốt hoặc trích một phần tiền nuôi lợn đất để ủng hộ các bạn học sinh vùng lũ, giúp các bạn sớm có sách vở đi học trở lại.',
      },
    ],
  },

  {
    id: 'sci-b30',
    category: 'term-2',
    themeNumber: 6,
    themeTitle: 'Chủ đề 6: Trái Đất và bầu trời',
    lessonNumber: 30,
    order: 30,
    badge: 'Bài 30 · tr.112–115',
    title: 'Luyện tập ứng phó với thiên tai',
    subtitle: 'Các biện pháp phòng tránh thiên tai, xử lí tình huống và kỹ năng sơ tán an toàn',
    symbol: '🔦',
    sourcePages: 'SGK tr.112–115',
    sunNote:
      'Thường xuyên theo dõi bản tin thời tiết để có cách ứng phó kịp thời với thiên tai.',
    keyPoints: [
      '6 biện pháp phòng tránh (tr.112–113): 1. Không trú dưới gốc cây khi có giông sét; 2. Lắng nghe thông tin thiên tai từ ti vi, loa, đài; 3. Đi sơ tán theo hướng dẫn chính quyền địa phương; 4. Chằng chống nhà cửa (ứng phó bão); 5. Tích trữ nước sạch (ứng phó hạn hán, bão lũ); 6. Trồng cây (phòng chống lũ lụt, sạt lở).',
      'Xử lí tình huống đúng (tr.113): Không chạy ra ngoài khi đang mưa gió to (hình 7); không lội xuống nền nhà ngập nước gần ổ điện dễ bị điện giật (hình 8); không trú dưới gốc cây khi có sấm sét (hình 9); ở yên trong phòng nội trú an toàn khi có lũ (hình 10).',
      'Khi sơ tán (tr.114–115): Mang vật dụng thiết yếu (thức ăn/mì tôm/lương khô, nước uống, đèn pin, áo mưa); di chuyển đến nơi an toàn cao ráo (nhà kiên cố, nơi sơ tán); tránh xa vùng trũng thấp, sông, suối, hồ, ao, cây cổ thụ.',
      'Học bơi giúp phòng tránh đuối nước (tr.115).',
    ],
    questions: [
      {
        id: 'b30-q1',
        activityLabel: 'Khám phá 1 · tr.112–113',
        type: 'match',
        prompt:
          'Quan sát 6 biện pháp phòng tránh thiên tai (hình 1–6, tr.112–113). Nối mỗi việc làm với thiên tai tương ứng cần ứng phó:',
        visualId: 'disaster-response',
        matchLeftTitle: 'Biện pháp phòng tránh',
        matchRightTitle: 'Ứng phó với thiên tai nào?',
        matchPairs: [
          { id: 'dr1', left: '1. Không trú dưới gốc cây to', right: 'Giông sét' },
          { id: 'dr2', left: '4. Chằng chống nhà cửa, đặt bao cát lên mái', right: 'Bão, gió giật mạnh' },
          { id: 'dr3', left: '5. Tích trữ nước sạch trong bể, xô chậu', right: 'Hạn hán và bão lũ' },
          { id: 'dr4', left: '3 & 6. Đi sơ tán theo hướng dẫn và trồng cây ven sông', right: 'Lũ, lụt, sạt lở đất' },
        ],
        hint: 'Xem kỹ 6 bức tranh đánh số 1 đến 6 ở trang 112–113 SGK.',
        solution:
          'Không trú dưới gốc cây: giông sét; Chằng chống nhà cửa: bão; Tích trữ nước sạch: hạn hán, bão lũ; Đi sơ tán và trồng cây: lũ lụt, sạt lở. Ngoài ra luôn lắng nghe tin thời tiết từ ti vi, loa, đài cho mọi thiên tai.',
      },
      {
        id: 'b30-q2',
        activityLabel: 'Khám phá 2 · Xử lí tình huống (tr.113)',
        type: 'true-false',
        prompt:
          'Quan sát 4 tình huống (hình 7, 8, 9, 10 — tr.113). Cách xử lí nào AN TOÀN, cách nào NGUY HIỂM khi gặp thiên tai?',
        tfTrueLabel: 'An toàn',
        tfFalseLabel: 'Nguy hiểm',
        tfRows: [
          {
            id: 'r30-1',
            statement: 'Hình 7: Ở yên trong nhà an toàn, không chạy ra ngoài khi đang có mưa bão, gió giật mạnh',
            answer: 'T',
            explanation: 'An toàn: ra ngoài lúc mưa bão dễ bị cây đổ, mái tôn bay trúng người.',
          },
          {
            id: 'r30-2',
            statement: 'Hình 8: Lội xuống nền nhà bị ngập nước để nghịch nước khi trời đang bão',
            answer: 'F',
            explanation: 'Nguy hiểm: rất dễ bị điện giật nếu có dây điện, ổ cắm bị hở rò rỉ điện xuống nước.',
          },
          {
            id: 'r30-3',
            statement: 'Hình 9: Chạy vào đứng trú mưa dưới gốc cây to khi trời có sấm chớp, giông sét',
            answer: 'F',
            explanation: 'Nguy hiểm: cây cao rất dễ thu sét đánh xuống gây nguy hiểm đến tính mạng.',
          },
          {
            id: 'r30-4',
            statement: 'Hình 10: Ở lại phòng nội trú cao ráo theo hướng dẫn, không tự ý lội về nhà khi đang có lũ',
            answer: 'T',
            explanation: 'An toàn: nước lũ chảy xiết cực kì nguy hiểm nếu cố lội qua.',
          },
        ],
        hint: 'Đọc lời khuyên của các bạn trong hình 7, 8, 9, 10 ở trang 113 SGK.',
        solution:
          'An toàn: Hình 7 (ở yên trong nhà khi mưa bão) và Hình 10 (ở lại phòng nội trú khi có lũ). Nguy hiểm: Hình 8 (nghịch nước ngập dễ điện giật) và Hình 9 (trú dưới gốc cây khi có sét).',
      },
      {
        id: 'b30-q3',
        activityLabel: 'Thực hành sơ tán · tr.114–115',
        type: 'multi-select',
        prompt:
          'Khi có lệnh sơ tán khẩn cấp vì lũ sắp tràn về (tr.114–115), em cần chọn mang theo những vật dụng thiết yếu nào và di chuyển đến đâu?',
        options: [
          { key: 'A', text: 'Mang vật dụng thiết yếu: thức ăn (mì tôm, lương khô), nước uống, đèn pin, áo mưa' },
          { key: 'B', text: 'Nhanh chóng di chuyển đến nơi cao ráo, an toàn như Nhà kiên cố, Nơi sơ tán' },
          { key: 'C', text: 'Tránh xa vùng trũng thấp, sông, suối, hồ, ao và cây cổ thụ' },
          { key: 'D', text: 'Chạy ra sát bờ suối hoặc đứng dưới gốc cây cổ thụ' },
        ],
        correctKeys: ['A', 'B', 'C'],
        hint: 'Đọc 3 gạch đầu dòng mục "Khi sơ tán cần lưu ý" ở trang 114 và xem các tấm thẻ Mì tôm, Đèn pin, Lương khô, Nước uống ở trang 114–115.',
        solution:
          'Đáp án A, B, C: Khi sơ tán cần mang thức ăn, nước uống, đèn pin, áo mưa; di chuyển đến nhà kiên cố/nơi cao ráo an toàn; tránh xa vùng trũng thấp, sông suối và cây cổ thụ.',
      },
      {
        id: 'b30-q4',
        activityLabel: 'Vận dụng · tr.115',
        type: 'open-voice',
        prompt:
          'Nếu nơi em sống sắp xảy ra bão lớn, em và gia đình cần làm gì để phòng tránh bão an toàn?',
        guidePrompts: [
          'Trước bão: theo dõi bản tin thời tiết, chằng chống nhà cửa, chuẩn bị đồ thiết yếu gì?',
          'Trong bão: mọi người cần ở đâu và tránh làm việc gì?',
        ],
        hint: 'Theo dõi tin dự báo thời tiết, chằng chống nhà cửa, tích trữ nước sạch và thức ăn, đèn pin; khi bão đến ở trong nhà kiên cố hoặc đi sơ tán theo hướng dẫn.',
        solution:
          'Gợi ý: Nếu nơi em sống sắp có bão lớn, gia đình em sẽ thường xuyên theo dõi bản tin thời tiết, cùng nhau chằng chống nhà cửa, đóng chặt cửa sổ, tích trữ nước sạch, lương khô, mì tôm và đèn pin. Khi bão đổ bộ sẽ ở yên trong nhà kiên cố hoặc đi sơ tán đến nơi an toàn theo hướng dẫn của chính quyền địa phương.',
      },
    ],
  },

  {
    id: 'sci-b31',
    category: 'review-2',
    themeNumber: 6,
    themeTitle: 'Chủ đề 6: Trái Đất và bầu trời',
    lessonNumber: 31,
    order: 31,
    badge: 'Bài 31 · Ôn tập CĐ6 · tr.116–117',
    title: 'Ôn tập chủ đề Trái Đất và bầu trời',
    subtitle: 'Hệ thống hoá đặc điểm – hoạt động – trang phục 4 mùa và ứng phó thiên tai',
    symbol: '🌎',
    sourcePages: 'SGK tr.116–117',
    sunNote:
      'Bây giờ, em có thể: Nêu được đặc điểm của các mùa trong năm; biết lựa chọn trang phục theo mùa; nêu được các biểu hiện và biết cách ứng phó với thiên tai.',
    keyPoints: [
      'Bộ sưu tập 4 mùa (tr.116): Xuân (hoa đào nở, đi du xuân, áo khoác nhẹ); Hè (nắng chói chang, đi bơi, quần áo cộc thoáng mát); Thu (mát mẻ, rước đèn Trung thu, áo dài tay mỏng); Đông (giá rét, sưởi ấm, áo phao, mũ len, khăn quàng).',
      'Khi địa phương sắp có mưa lớn kéo dài (tr.117): dễ xảy ra lũ lụt, sạt lở đất — cần theo dõi thời tiết, sắp sẵn đồ thiết yếu để kịp thời đi sơ tán.',
    ],
    questions: [
      {
        id: 'b31-q1',
        activityLabel: 'Ôn tập 1 & 2 · Bộ sưu tập 4 mùa (tr.116)',
        type: 'match',
        prompt:
          'Quan sát Bộ sưu tập "Các mùa ở địa phương em" (tr.116). Nối từng mùa với đúng hoạt động và trang phục tiêu biểu:',
        visualId: 'four-seasons',
        matchLeftTitle: 'Mùa',
        matchRightTitle: 'Hoạt động & Trang phục tiêu biểu',
        matchPairs: [
          { id: 'r31-1', left: 'Mùa xuân', right: 'Đón Tết, ngắm hoa đào nở · Áo dài tay, áo khoác nhẹ' },
          { id: 'r31-2', left: 'Mùa hè', right: 'Đi bơi, nghỉ hè vui chơi · Quần áo ngắn tay thoáng mát, mũ' },
          { id: 'r31-3', left: 'Mùa thu', right: 'Khai giảng, rước đèn Trung thu · Áo dài tay mỏng' },
          { id: 'r31-4', left: 'Mùa đông', right: 'Sưởi ấm, mặc ấm đi học · Áo khoác dày, mũ len, khăn quàng' },
        ],
        hint: 'Xem 4 nhóm hình Xuân, Hè, Thu, Đông trên bảng triển lãm trang 116 SGK.',
        solution:
          'Xuân: hoa đào, du xuân, áo khoác nhẹ; Hè: đi bơi, quần áo cộc thoáng mát; Thu: rước đèn Trung thu, áo dài tay mỏng; Đông: giá rét, sưởi ấm, áo khoác dày và mũ len.',
      },
      {
        id: 'b31-q2',
        activityLabel: 'Vận dụng · tr.117',
        type: 'mcq',
        prompt:
          'Tình huống trang 117: Nếu địa phương em sắp có MƯA LỚN VÀ KÉO DÀI, thiên tai nào có thể xảy ra nhất?',
        visualId: 'disaster-response',
        options: [
          { key: 'A', text: 'Hạn hán và nắng nóng kéo dài' },
          { key: 'B', text: 'Lũ, lụt (ngập nhà cửa) và sạt lở đất ở vùng đồi núi' },
          { key: 'C', text: 'Băng tuyết giá rét' },
          { key: 'D', text: 'Không xảy ra thiên tai nào' },
        ],
        correctKeys: ['B'],
        hint: 'Đọc lời bạn nữ ở trang 117: "Mưa lũ thường làm ngập nhà..."',
        solution:
          'Đáp án B. Mưa lớn kéo dài làm nước sông dâng cao, dễ gây lũ quét, ngập lụt nhà cửa và sạt lở đất.',
      },
      {
        id: 'b31-q3',
        activityLabel: 'Vận dụng · tr.117',
        type: 'open-voice',
        prompt:
          'Khi địa phương sắp có mưa lớn kéo dài có nguy cơ ngập lụt, em và gia đình cần làm những việc gì để ứng phó, hạn chế thiệt hại? (Gợi ý lời bạn nam tr.117: "Mình phải sắp sẵn đồ, nếu cần có thể đi sơ tán ngay.")',
        guidePrompts: [
          'Cần theo dõi thông tin từ đâu?',
          'Cần chuẩn bị sẵn những đồ dùng thiết yếu nào và di chuyển đi đâu nếu nước dâng cao?',
        ],
        hint: 'Theo dõi bản tin thời tiết, kê cao đồ đạc, ngắt điện nơi ngập nước, chuẩn bị sẵn đồ ăn/nước uống/đèn pin/áo mưa để kịp thời đi sơ tán.',
        solution:
          'Gợi ý: Khi sắp có mưa lớn kéo dài, em và gia đình cần lắng nghe bản tin thời tiết và hướng dẫn của chính quyền, kê đồ đạc lên cao, không nghịch nước ngập gần ổ điện, sắp sẵn thức ăn, nước uống, đèn pin, áo mưa để khi có lệnh là đi sơ tán đến nơi cao ráo, kiên cố ngay.',
      },
    ],
  },
];
