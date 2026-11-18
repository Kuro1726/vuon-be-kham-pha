const listenPrompt = 'Con chạm vào từng chiếc loa để nghe nhé. Chiếc loa nào đọc giống Thỏ nhỉ?';
const picturePrompt = 'Con chạm vào từng bức tranh để nghe tên nhé. Tiếng nào có vần Thỏ đọc nhỉ?';

const anLesson = {
    rhyme: 'an',
    intro: 'Chào con! Cùng Thỏ học vần an và làm hoa nở nhé. Khi nghe xong và muốn trả lời, con bấm dấu tích nha!',
    complete: 'Năm cánh hoa đã nở rồi! Thỏ vui vì được chơi vần an cùng con.',
    questions: [
        {
            type: 'listen',
            title: 'Tai thỏ nghe tài',
            prompt: listenPrompt,
            options: [{ text: 'an' }, { text: 'am' }],
            answer: 'an',
            hint: 'Nghe mẫu rồi chạm từng loa nhé.',
            success: 'Con nghe đúng rồi! Chiếc loa đó đọc vần an.',
        },
        {
            type: 'match',
            title: 'Tìm thẻ giống mẫu',
            prompt: 'Con nhìn thẻ của Thỏ rồi chạm vào thẻ giống hệt nhé!',
            options: [{ text: 'am' }, { text: 'an' }, { text: 'at' }],
            answer: 'an',
            hint: 'Con nhìn kỹ chữ cuối trên thẻ của Thỏ nhé.',
            success: 'Con tìm được hai thẻ giống nhau rồi! Đây là vần an.',
        },
        {
            type: 'picture',
            title: 'Bức tranh biết nói',
            prompt: 'Con chạm vào từng tranh để nghe tên nhé. Tiếng nào có vần an nhỉ?',
            spokenPrompt: picturePrompt,
            options: [{ text: 'bàn', picture: 'table' }, { text: 'mèo', picture: 'cat' }],
            answer: 'bàn',
            hint: 'Nghe mẫu rồi chạm từng tranh nhé.',
            success: 'Con tìm đúng rồi! Tiếng bàn có vần an.',
        },
        {
            type: 'build',
            title: 'Ghép chữ cùng Thỏ',
            prompt: 'Con ghép vần an giống thẻ của Thỏ nhé. Chạm chữ cho ô đầu, rồi chạm chữ cho ô sau.',
            options: [{ text: 'n' }, { text: 'a' }, { text: 'm' }],
            answer: 'an',
            hint: 'Con nhìn chữ trong mẫu ở ô đang sáng rồi thử lại nhé.',
            success: 'Hai chữ đã về đúng chỗ rồi!',
        },
        {
            type: 'picture',
            title: 'Thử với tiếng mới',
            prompt: 'Con chạm vào từng tranh để nghe tên nhé. Tiếng nào có vần an nhỉ?',
            spokenPrompt: picturePrompt,
            options: [{ text: 'đàn', picture: 'guitar' }, { text: 'đèn', picture: 'lamp' }],
            answer: 'đàn',
            hint: 'Nghe mẫu rồi chạm từng tranh nhé.',
            success: 'Hay quá! Tiếng đàn có vần an.',
        },
    ],
};

const amLesson = {
    rhyme: 'am',
    intro: 'Chào con! Cùng Thỏ học vần am và làm hoa nở nhé. Khi nghe xong và muốn trả lời, con bấm dấu tích nha!',
    complete: 'Năm cánh hoa đã nở rồi! Thỏ vui vì được chơi vần am cùng con.',
    questions: [
        {
            type: 'listen',
            title: 'Tai thỏ nghe tài',
            prompt: listenPrompt,
            options: [{ text: 'am' }, { text: 'an' }],
            answer: 'am',
            hint: 'Nghe mẫu rồi chạm từng loa nhé.',
            success: 'Con nghe đúng rồi! Chiếc loa đó đọc vần am.',
        },
        {
            type: 'match',
            title: 'Tìm thẻ giống mẫu',
            prompt: 'Con nhìn thẻ của Thỏ rồi chạm vào thẻ giống hệt nhé!',
            options: [{ text: 'an' }, { text: 'am' }, { text: 'at' }],
            answer: 'am',
            hint: 'Con nhìn kỹ chữ cuối trên thẻ của Thỏ nhé.',
            success: 'Con tìm được hai thẻ giống nhau rồi! Đây là vần am.',
        },
        {
            type: 'picture',
            title: 'Bức tranh biết nói',
            prompt: 'Con chạm vào từng tranh để nghe tên nhé. Tiếng nào có vần am nhỉ?',
            spokenPrompt: picturePrompt,
            options: [{ text: 'cam', picture: 'orange' }, { text: 'cua', picture: 'crab' }],
            answer: 'cam',
            hint: 'Nghe mẫu rồi chạm từng tranh nhé.',
            success: 'Con tìm đúng rồi! Tiếng cam có vần am.',
        },
        {
            type: 'build',
            title: 'Ghép chữ cùng Thỏ',
            prompt: 'Con ghép vần am giống thẻ của Thỏ nhé. Chạm chữ cho ô đầu, rồi chạm chữ cho ô sau.',
            options: [{ text: 'n' }, { text: 'a' }, { text: 'm' }],
            answer: 'am',
            hint: 'Con nhìn chữ trong mẫu ở ô đang sáng rồi thử lại nhé.',
            success: 'Hai chữ đã về đúng chỗ rồi!',
        },
        {
            type: 'picture',
            title: 'Thử với tiếng mới',
            prompt: 'Con chạm vào từng tranh để nghe tên nhé. Tiếng nào có vần am nhỉ?',
            spokenPrompt: picturePrompt,
            options: [{ text: 'thảm', picture: 'rug' }, { text: 'thỏ', picture: 'rabbit' }],
            answer: 'thảm',
            hint: 'Nghe mẫu rồi chạm từng tranh nhé.',
            success: 'Hay quá! Tiếng thảm có vần am.',
        },
    ],
};

const lessons = [anLesson, amLesson];
